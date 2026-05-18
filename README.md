# PAUD Taman Belajar Sawah Baru - Website

Website profil sekolah dengan panel admin. **Tidak membutuhkan PHP atau server backend apapun.**

## Cara Menjalankan (Development)

```bash
npm install
npm run dev
```

Buka http://localhost:5173 — langsung berjalan!

## Cara Deploy ke Hosting

### Build dulu:
```bash
npm install
npm run build
```

### Upload ke hosting:
Upload **seluruh isi folder `dist/`** beserta `.htaccess` ke `public_html/`:

```
public_html/
├── index.html      ← dari dist/
├── assets/         ← dari dist/assets/
└── .htaccess
```

**Tidak perlu upload `api.php` atau folder `data/`** — data tersimpan di localStorage browser pengunjung.

## Login Admin

| Email | Password |
|---|---|
| `admin@paud.sch.id` | `admin123` |
| `nita@paud.sch.id` | `admin123` |
| `andi@paud.sch.id` | `admin123` |

## Catatan Penting

- Data panel admin tersimpan di **localStorage browser** — persisten selama cache tidak dihapus
- Setiap browser/perangkat punya data sendiri-sendiri
- Foto yang diupload disimpan sebagai base64 di localStorage
- Jika ingin data bersama antar perangkat, perlu backend (hubungi developer)
