-- ============================================================
-- Schema D1 — Portal Ekonomi Map Desa Polobogo
-- Jalankan di: Cloudflare Dashboard > D1 > Console > Execute SQL
-- Atau via: wrangler d1 execute DB_NAME --file=schema.sql
-- ============================================================

-- Tabel utama UMKM
CREATE TABLE IF NOT EXISTS umkm (
  id              TEXT PRIMARY KEY,
  nama            TEXT NOT NULL,
  kategori        TEXT NOT NULL CHECK(kategori IN ('kopi','kuliner','kerajinan','pertanian','jasa')),
  dusun           TEXT NOT NULL,
  pemilik         TEXT,
  lat             REAL,
  lng             REAL,
  tagline         TEXT,
  cerita          TEXT,
  jam_buka        TEXT,
  jam_tutup       TEXT,
  jam_hari        TEXT,          -- JSON string: ["Senin","Selasa",...]
  foto_utama      TEXT,
  galeri          TEXT,          -- JSON string: ["url1","url2"]
  kontak_wa       TEXT,
  kontak_telp     TEXT,
  produk_unggulan TEXT,
  harga_kisaran   TEXT,
  tahun_berdiri   INTEGER,
  unggulan        INTEGER DEFAULT 0,   -- 0=false, 1=true
  aktif           INTEGER DEFAULT 1,
  created_at      TEXT DEFAULT (datetime('now')),
  updated_at      TEXT DEFAULT (datetime('now'))
);

-- Tabel admin
CREATE TABLE IF NOT EXISTS admin_users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  username      TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  nama_lengkap  TEXT,
  created_at    TEXT DEFAULT (datetime('now')),
  last_login    TEXT
);

-- Tabel session token
CREATE TABLE IF NOT EXISTS sessions (
  token       TEXT PRIMARY KEY,
  user_id     INTEGER REFERENCES admin_users(id) ON DELETE CASCADE,
  expires_at  TEXT NOT NULL,
  created_at  TEXT DEFAULT (datetime('now'))
);

-- Index untuk query yang sering
CREATE INDEX IF NOT EXISTS idx_umkm_aktif    ON umkm(aktif);
CREATE INDEX IF NOT EXISTS idx_umkm_kategori ON umkm(kategori);
CREATE INDEX IF NOT EXISTS idx_umkm_dusun    ON umkm(dusun);
CREATE INDEX IF NOT EXISTS idx_sessions_exp  ON sessions(expires_at);

-- ============================================================
-- SEED: Admin user default
-- Password: polobogo2025 (sudah di-hash dengan bcrypt)
-- GANTI hash ini dengan hash bcrypt yang di-generate sendiri!
-- Tool online: https://bcrypt-generator.com/ (12 rounds)
-- ============================================================
INSERT OR IGNORE INTO admin_users (username, password_hash, nama_lengkap)
VALUES ('admin', '$GANTI_DENGAN_BCRYPT_HASH_SEBENARNYA$', 'Admin KKN Polobogo');
