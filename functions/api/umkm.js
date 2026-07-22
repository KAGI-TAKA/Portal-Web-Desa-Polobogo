/**
 * functions/api/umkm.js
 * GET  /api/umkm  — Ambil semua UMKM (dengan filter opsional)
 * POST /api/umkm  — Tambah UMKM baru
 */

// Kolom yang boleh diisi saat insert/update
const ALLOWED_FIELDS = [
  'nama', 'kategori', 'dusun', 'pemilik', 'lat', 'lng',
  'tagline', 'cerita', 'jam_buka', 'jam_tutup', 'jam_hari',
  'foto_utama', 'galeri', 'kontak_wa', 'kontak_telp',
  'produk_unggulan', 'harga_kisaran', 'tahun_berdiri',
  'unggulan', 'aktif'
];

const KATEGORI_VALID = ['kopi', 'kuliner', 'kerajinan', 'pertanian', 'jasa'];
const DUSUN_VALID = ['Polobogo','Metes/Gompyong','Sodong','Clowok','Kebonpete','Karangombo','Blongoran','Breyon','Krasak'];

function validateUmkm(data, requireRequired = true) {
  const errors = [];
  if (requireRequired) {
    if (!data.nama || data.nama.trim().length < 3) errors.push('nama wajib diisi (min 3 karakter)');
    if (!data.kategori) errors.push('kategori wajib diisi');
    if (!data.dusun) errors.push('dusun wajib diisi');
  }
  if (data.kategori && !KATEGORI_VALID.includes(data.kategori)) {
    errors.push(`kategori tidak valid. Pilih: ${KATEGORI_VALID.join(', ')}`);
  }
  if (data.dusun && !DUSUN_VALID.includes(data.dusun)) {
    errors.push(`dusun tidak valid`);
  }
  if (data.lat !== undefined && data.lat !== null && data.lat !== '') {
    const lat = parseFloat(data.lat);
    if (isNaN(lat) || lat < -90 || lat > 90) errors.push('lat harus angka antara -90 dan 90');
  }
  if (data.lng !== undefined && data.lng !== null && data.lng !== '') {
    const lng = parseFloat(data.lng);
    if (isNaN(lng) || lng < -180 || lng > 180) errors.push('lng harus angka antara -180 dan 180');
  }
  return errors;
}

// Generate ID UMKM baru berurutan
async function generateId(db) {
  const result = await db.prepare(
    "SELECT id FROM umkm ORDER BY id DESC LIMIT 1"
  ).first();
  if (!result) return 'umkm-001';
  const lastNum = parseInt((result.id || '').replace('umkm-', '')) || 0;
  return `umkm-${String(lastNum + 1).padStart(3, '0')}`;
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const aktif = url.searchParams.get('aktif');
  const kategori = url.searchParams.get('kategori');
  const dusun = url.searchParams.get('dusun');

  let query = 'SELECT * FROM umkm WHERE 1=1';
  const params = [];

  if (aktif !== null) { query += ' AND aktif = ?'; params.push(aktif === '1' ? 1 : 0); }
  if (kategori)       { query += ' AND kategori = ?'; params.push(kategori); }
  if (dusun)          { query += ' AND dusun = ?'; params.push(dusun); }

  query += ' ORDER BY id ASC';

  const { results } = await env.DB.prepare(query).bind(...params).all();

  // Parse JSON fields
  const data = (results || []).map(row => ({
    ...row,
    jam_hari: tryParse(row.jam_hari, []),
    galeri:   tryParse(row.galeri, []),
  }));

  return Response.json({ success: true, data, total: data.length });
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch {
    return Response.json({ success: false, error: 'Body JSON tidak valid' }, { status: 400 });
  }

  const errors = validateUmkm(body, true);
  if (errors.length) {
    return Response.json({ success: false, errors }, { status: 400 });
  }

  const id = await generateId(env.DB);
  const filtered = pickAllowed(body);

  // Serialize array fields
  if (Array.isArray(filtered.jam_hari)) filtered.jam_hari = JSON.stringify(filtered.jam_hari);
  if (Array.isArray(filtered.galeri))   filtered.galeri   = JSON.stringify(filtered.galeri);

  const cols = ['id', ...Object.keys(filtered)];
  const vals = [id, ...Object.values(filtered)];
  const placeholders = cols.map(() => '?').join(', ');

  await env.DB.prepare(
    `INSERT INTO umkm (${cols.join(', ')}) VALUES (${placeholders})`
  ).bind(...vals).run();

  return Response.json({ success: true, id, message: 'UMKM berhasil ditambahkan' }, { status: 201 });
}

// Helpers
function tryParse(val, fallback) {
  try { return val ? JSON.parse(val) : fallback; } catch { return fallback; }
}
function pickAllowed(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(([k]) => ALLOWED_FIELDS.includes(k))
  );
}
