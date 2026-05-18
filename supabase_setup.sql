-- ============================================================
-- PAUD Taman Belajar Sawah Baru - Supabase Setup
-- Jalankan file ini di Supabase SQL Editor
-- ============================================================

-- 1. Tabel profil sekolah
CREATE TABLE IF NOT EXISTS school_profile (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  school_name text DEFAULT 'PAUD Taman Belajar Sawah Baru',
  tagline text DEFAULT 'Menumbuhkan Masa Depan, Berakar pada Nilai',
  description text,
  founded_year text DEFAULT '2021',
  address text DEFAULT 'Desa Laladon, Kec. Ciomas, Kab. Bogor, Jawa Barat',
  logo_url text DEFAULT 'https://media.base44.com/images/public/6a01c08714b19d33b0818818/0c45cbc6d_IMG-20260511-WA0049.jpg',
  hero_image_url text DEFAULT 'https://media.base44.com/images/public/6a01c08714b19d33b0818818/b9e9305bd_generated_d2bcb190.png',
  total_students text DEFAULT '200+',
  vision text,
  mission text,
  created_at timestamptz DEFAULT now()
);

-- 2. Tabel program
CREATE TABLE IF NOT EXISTS programs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  description text,
  icon text DEFAULT 'BookOpen',
  color text DEFAULT 'bg-primary/10 text-primary',
  "order" integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- 3. Tabel fasilitas
CREATE TABLE IF NOT EXISTS facilities (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  description text,
  icon text DEFAULT 'Star',
  "order" integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- 4. Tabel galeri foto
CREATE TABLE IF NOT EXISTS gallery_photos (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  caption text,
  image_url text,
  "order" integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- 5. Tabel kontak
CREATE TABLE IF NOT EXISTS contacts (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  role text,
  phone text,
  whatsapp text,
  "order" integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- 6. Tabel users (admin & guru)
CREATE TABLE IF NOT EXISTS users (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name text,
  email text UNIQUE NOT NULL,
  password text NOT NULL,
  role text DEFAULT 'user',
  jabatan text,
  photo_url text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) - Biarkan semua bisa baca,
-- tapi hanya bisa tulis kalau sudah login (via anon key + password check di app)
-- ============================================================
ALTER TABLE school_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Izinkan semua operasi via anon key (keamanan ditangani di level aplikasi)
CREATE POLICY "allow_all_school_profile" ON school_profile FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_programs" ON programs FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_facilities" ON facilities FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_gallery_photos" ON gallery_photos FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_contacts" ON contacts FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "allow_all_users" ON users FOR ALL TO anon USING (true) WITH CHECK (true);

-- ============================================================
-- DATA AWAL (Seed Data)
-- ============================================================

-- Profil sekolah
INSERT INTO school_profile (school_name, tagline, description, founded_year, address, logo_url, hero_image_url, total_students, vision, mission)
VALUES (
  'PAUD Taman Belajar Sawah Baru',
  'Menumbuhkan Masa Depan, Berakar pada Nilai',
  'PAUD Taman Belajar Sawah Baru hadir untuk memberikan pendidikan berkualitas dan terjangkau bagi anak-anak usia dini di Desa Laladon, Ciomas, Bogor.',
  '2021',
  'Desa Laladon, Kec. Ciomas, Kab. Bogor, Jawa Barat',
  'https://media.base44.com/images/public/6a01c08714b19d33b0818818/0c45cbc6d_IMG-20260511-WA0049.jpg',
  'https://media.base44.com/images/public/6a01c08714b19d33b0818818/b9e9305bd_generated_d2bcb190.png',
  '200+',
  'Menjadi lembaga PAUD yang unggul dalam membentuk generasi yang sehat, cerdas, dan berakhlak mulia.',
  'Memberikan layanan pendidikan anak usia dini yang berkualitas
Menumbuhkan karakter islami sejak dini
Menciptakan lingkungan belajar yang menyenangkan
Melibatkan orang tua dalam proses tumbuh kembang anak'
);

-- Kontak
INSERT INTO contacts (name, role, phone, whatsapp, "order", is_active) VALUES
  ('Nita Lokasari, S.Pd', 'Kepala Sekolah', '0877-1126-0988', '6208771126098', 0, true),
  ('Andi Setiawan, SE', 'Bendahara', '0858-9117-1301', '6208589117131', 1, true);

-- Users admin
INSERT INTO users (full_name, email, password, role, jabatan) VALUES
  ('Administrator', 'admin@paud.sch.id', 'admin123', 'admin', 'Admin'),
  ('Nita Lokasari, S.Pd', 'nita@paud.sch.id', 'admin123', 'admin', 'Kepala Sekolah'),
  ('Andi Setiawan, SE', 'andi@paud.sch.id', 'admin123', 'admin', 'Bendahara');

-- ============================================================
-- UPDATE V2 - Jalankan ini di SQL Editor Supabase
-- ============================================================

-- Tambah kolom description di gallery_photos
ALTER TABLE gallery_photos ADD COLUMN IF NOT EXISTS description text DEFAULT '';

-- Tambah tabel berita kegiatan
CREATE TABLE IF NOT EXISTS news (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  description text,
  event_date date,
  image_url text DEFAULT '',
  is_active boolean DEFAULT true,
  "order" integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE POLICY "allow_all_news" ON news FOR ALL TO anon USING (true) WITH CHECK (true);
ALTER TABLE news ENABLE ROW LEVEL SECURITY;

-- Tambah tabel tenaga pendidik (dynamic, bisa dikelola dari admin)
CREATE TABLE IF NOT EXISTS teachers (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name text NOT NULL,
  role text DEFAULT 'Guru',
  jabatan text DEFAULT 'Tenaga Pendidik',
  description text DEFAULT 'Berdedikasi penuh dalam membimbing dan mendidik anak usia dini dengan metode yang menyenangkan.',
  photo_url text DEFAULT '',
  initial text DEFAULT '',
  "order" integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE POLICY "allow_all_teachers" ON teachers FOR ALL TO anon USING (true) WITH CHECK (true);
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;

-- Seed data tenaga pendidik
INSERT INTO teachers (full_name, role, jabatan, description, photo_url, initial, "order") VALUES
  ('Nita Lokasari, S.Pd', 'Kepala Sekolah', 'Pendidik Utama', 'Berdedikasi penuh dalam membimbing dan mendidik anak usia dini dengan metode yang menyenangkan dan penuh kasih sayang.', '/nita_lokasari.jpg', 'NL', 0),
  ('Andi Setiawan, SE', 'Guru', 'Tenaga Kependidikan', 'Berdedikasi penuh dalam membimbing dan mendidik anak usia dini dengan metode yang menyenangkan.', '/andi_setiawan.jpg', 'AS', 1);

-- Seed berita contoh
INSERT INTO news (title, description, event_date, is_active, "order") VALUES
  ('Wisuda & Penghargaan Siswa 2026', 'Acara wisuda dan penghargaan bagi siswa-siswi berprestasi PAUD Taman Belajar Sawah Baru tahun ajaran 2025/2026 berjalan dengan meriah dan penuh haru.', '2026-05-10', true, 0),
  ('Kegiatan Sholat Berjamaah Rutin', 'Siswa-siswi PAUD Taman Belajar Sawah Baru rutin melaksanakan sholat berjamaah sebagai bagian dari pembentukan karakter islami sejak dini.', '2026-05-05', true, 1);
