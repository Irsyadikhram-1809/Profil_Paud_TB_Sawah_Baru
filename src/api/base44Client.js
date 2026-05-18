/**
 * Supabase Client - PAUD Taman Belajar Sawah Baru
 *
 * Data tersimpan di Supabase (cloud) — semua pengunjung melihat data yang sama.
 * Panel admin yang mengubah data akan langsung terlihat di halaman utama.
 */

const SUPABASE_URL = "https://hlzvbdedwgmtjppkacga.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhsenZiZGVkd2dtdGpwcGthY2dhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2Mzk5MjYsImV4cCI6MjA5NDIxNTkyNn0.RoBit4d9BWKveR8s1uydT2kLXRcyqCor8puwYeBZuJ4";

const AUTH_KEY = "paud_auth_user";

// ============================================================
// HTTP Helper
// ============================================================
async function supaFetch(path, options = {}) {
  const url = `${SUPABASE_URL}/rest/v1/${path}`;
  const preferHeader = options.prefer || "return=representation";
  const res = await fetch(url, {
    ...options,
    headers: {
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      "Prefer": preferHeader,
      ...options.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Supabase error: ${res.status}`);
  }

  if (res.status === 204) return { success: true };
  return res.json();
}

// ============================================================
// AUTH
// ============================================================
function saveAuthUser(user) {
  if (user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_KEY);
  }
}

function loadAuthUser() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// ============================================================
// ENTITY API FACTORY
// ============================================================
function createEntityAPI(tableName) {
  return {
    list: async (sortField) => {
      let path = `${tableName}?select=*`;
      if (sortField) path += `&order=${sortField}.asc`;
      const data = await supaFetch(path);
      if (tableName === "users") return data.map(({ password: _, ...u }) => u);
      return data;
    },

    filter: async (filterObj, sortField) => {
      let path = `${tableName}?select=*`;
      for (const [k, v] of Object.entries(filterObj)) {
        path += `&${k}=eq.${v}`;
      }
      if (sortField) path += `&order=${sortField}.asc`;
      const data = await supaFetch(path);
      if (tableName === "users") return data.map(({ password: _, ...u }) => u);
      return data;
    },

    get: async (id) => {
      const data = await supaFetch(`${tableName}?id=eq.${id}&select=*`);
      const item = data[0] ?? null;
      if (!item) return null;
      if (tableName === "users") { const { password: _, ...safe } = item; return safe; }
      return item;
    },

    create: async (payload) => {
      const data = await supaFetch(tableName, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const item = Array.isArray(data) ? data[0] : data;
      if (tableName === "users") { const { password: _, ...safe } = item; return safe; }
      return item;
    },

    update: async (id, payload) => {
      const data = await supaFetch(`${tableName}?id=eq.${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      const item = Array.isArray(data) ? data[0] : data;
      if (tableName === "users") { const { password: _, ...safe } = item; return safe; }
      return item;
    },

    delete: async (id) => {
      await supaFetch(`${tableName}?id=eq.${id}`, {
        method: "DELETE",
        prefer: "return=minimal",
      });
      return { success: true };
    },
  };
}

// ============================================================
// UPLOAD FILE — base64 inline
// ============================================================
async function uploadFile({ file }) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ file_url: reader.result });
    reader.onerror = () => reject(new Error("Gagal membaca file"));
    reader.readAsDataURL(file);
  });
}

// ============================================================
// EXPORT
// ============================================================
export const base44 = {
  entities: {
    SchoolProfile: createEntityAPI("school_profile"),
    Program:       createEntityAPI("programs"),
    Facility:      createEntityAPI("facilities"),
    GalleryPhoto:  createEntityAPI("gallery_photos"),
    News:          createEntityAPI("news"),
    Teacher:       createEntityAPI("teachers"),
    Contact:       createEntityAPI("contacts"),
    User: {
      list: async () => {
        const data = await supaFetch("users?select=*&order=created_at.asc");
        return data.map(({ password: _, ...u }) => u);
      },
      update: async (id, payload) => {
        const data = await supaFetch(`users?id=eq.${id}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        const item = Array.isArray(data) ? data[0] : data;
        const { password: _, ...safe } = item;
        return safe;
      },
    },
  },

  auth: {
    me: async () => loadAuthUser(),

    login: async (email, password) => {
      const emailLower = email.trim().toLowerCase();
      const results = await supaFetch(
        `users?email=eq.${encodeURIComponent(emailLower)}&select=*`
      );
      if (!results || results.length === 0) throw new Error("Email atau password salah");
      const found = results[0];
      if (found.password !== password) throw new Error("Email atau password salah");
      const { password: _, ...user } = found;
      saveAuthUser(user);
      return user;
    },

    logout: () => saveAuthUser(null),
  },

  users: {
    inviteUser: async (email, role, fullName = "") => {
      const existing = await supaFetch(
        `users?email=eq.${encodeURIComponent(email.toLowerCase())}&select=id`
      );
      if (existing.length > 0) return true;
      await supaFetch("users", {
        method: "POST",
        body: JSON.stringify({
          email: email.toLowerCase(),
          password: "admin123",
          role,
          full_name: fullName || email.split("@")[0],
          photo_url: "",
          jabatan: role === "admin" ? "Admin" : "Guru",
        }),
      });
      return true;
    },
  },

  integrations: {
    Core: { UploadFile: uploadFile },
  },
};

export default base44;
