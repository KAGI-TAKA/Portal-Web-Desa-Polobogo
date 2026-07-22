# 🚀 Panduan Setup Admin Panel — Portal Ekonomi Map Desa Polobogo

## Prasyarat
- Akun Cloudflare (gratis)
- Repo GitHub sudah terkoneksi ke Cloudflare Pages
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) terinstal (opsional, bisa pakai dashboard)

---

## Langkah 1: Buat Database D1

### Via Dashboard Cloudflare (Cara Termudah)
1. Buka [dashboard.cloudflare.com](https://dashboard.cloudflare.com)
2. Menu kiri: **Workers & Pages** → **D1**
3. Klik **Create database**
4. Nama database: `portal-polobogo-db`
5. Salin **Database ID** yang muncul

### Via Wrangler CLI (Alternatif)
```bash
npx wrangler d1 create portal-polobogo-db
```
Salin `database_id` dari output.

---

## Langkah 2: Update wrangler.toml

Buka `wrangler.toml` dan ganti `GANTI_DENGAN_DATABASE_ID_DARI_DASHBOARD`:
```toml
[[d1_databases]]
binding = "DB"
database_name = "portal-polobogo-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"  ← isi ini
```

---

## Langkah 3: Jalankan Migration (Buat Tabel)

### Via Dashboard D1
1. Buka database Anda di dashboard D1
2. Klik tab **Console**
3. Copy-paste isi `schema.sql` → klik **Execute**

### Via Wrangler
```bash
npx wrangler d1 execute portal-polobogo-db --file=schema.sql
```

---

## Langkah 4: Set Password Admin

Password disimpan dalam format: `pbkdf2:SALT:HASH`

Jalankan script ini di browser console (F12) untuk generate hash:
```javascript
async function hashPwd(password, salt) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 100000 },
    key, 256
  );
  return Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2,'0')).join('');
}

const salt = crypto.randomUUID().replace(/-/g,'');
const hash = await hashPwd('PASSWORD_ANDA_DI_SINI', salt);
console.log(`pbkdf2:${salt}:${hash}`);
```

Hasil: `pbkdf2:abc123...:def456...`

Masukkan ke database via D1 Console:
```sql
INSERT OR REPLACE INTO admin_users (username, password_hash, nama_lengkap)
VALUES ('admin', 'pbkdf2:SALT_ANDA:HASH_ANDA', 'Admin KKN Polobogo');
```

---

## Langkah 5: Import Data UMKM

### Via Dashboard D1 Console
Copy-paste isi `seed.sql` → Execute

### Via Wrangler
```bash
npx wrangler d1 execute portal-polobogo-db --file=seed.sql
```

---

## Langkah 6: Hubungkan D1 ke Cloudflare Pages

1. Buka Cloudflare Dashboard → **Workers & Pages**
2. Pilih project Pages Anda
3. Menu **Settings** → **Functions**
4. Scroll ke **D1 database bindings**
5. Klik **Add binding**:
   - Variable name: `DB`
   - Database: pilih `portal-polobogo-db`
6. Klik **Save**

---

## Langkah 7: Deploy & Test

```bash
git add .
git commit -m "feat: admin panel dengan D1 backend"
git push
```

Cloudflare Pages akan auto-deploy dalam ~30 detik.

Buka: `https://nama-proyek.pages.dev/admin/`

---

## Troubleshooting

| Error | Penyebab | Solusi |
|---|---|---|
| 401 Unauthorized | Token tidak valid | Login ulang |
| 500 Internal Error | D1 belum di-bind | Cek binding di dashboard |
| Login gagal terus | Hash password salah | Ulangi Langkah 4 |
| API 404 | functions/ belum ter-deploy | Pastikan folder ada di repo |

---

## Struktur File yang Ditambahkan

```
├── admin/index.html          ← Admin panel UI (sudah diupgrade)
├── functions/
│   ├── _middleware.js        ← Auth token validator
│   └── api/
│       ├── auth.js           ← Login/logout
│       ├── umkm.js           ← GET all, POST create
│       └── umkm/
│           ├── [id].js       ← GET one, PUT, DELETE
│           └── batch.js      ← POST batch (mode spreadsheet)
├── schema.sql                ← Definisi tabel D1
├── seed.sql                  ← Data awal (migrasi dari umkm.json)
├── wrangler.toml             ← Konfigurasi Cloudflare
└── _headers                  ← Security headers
```
