/**
 * functions/api/umkm/[id].js
 * GET    /api/umkm/:id  — Ambil satu UMKM
 * PUT    /api/umkm/:id  — Update satu UMKM (partial update)
 * DELETE /api/umkm/:id  — Soft delete (aktif = 0)
 */

const ALLOWED_FIELDS = [
  'nama', 'kategori', 'dusun', 'pemilik', 'lat', 'lng',
  'tagline', 'cerita', 'jam_buka', 'jam_tutup', 'jam_hari',
  'foto_utama', 'galeri', 'kontak_wa', 'kontak_telp',
  'produk_unggulan', 'harga_kisaran', 'tahun_berdiri',
  'unggulan', 'aktif'
];

const KATEGORI_VALID = ['kopi', 'kuliner', 'kerajinan', 'pertanian', 'jasa'];
const DUSUN_VALID = ['Polobogo','Metes/Gompyong','Sodong','Clowok','Kebonpete','Karangombo','Blongoran','Breyon','Krasak'];

function validatePartial(data) {
  const errors = [];
  if (data.nama !== undefined && data.nama.trim().length < 3) errors.push('nama min 3 karakter');
  if (data.kategori && !KATEGORI_VALID.includes(data.kategori)) errors.push('kategori tidak valid');
  if (data.dusun && !DUSUN_VALID.includes(data.dusun)) errors.push('dusun tidak valid');
  if (data.lat !== undefined && data.lat !== null && data.lat !== '') {
    const v = parseFloat(data.lat);
    if (isNaN(v) || v < -90 || v > 90) errors.push('lat harus -90 s/d 90');
  }
  if (data.lng !== undefined && data.lng !== null && data.lng !== '') {
    const v = parseFloat(data.lng);
    if (isNaN(v) || v < -180 || v > 180) errors.push('lng harus -180 s/d 180');
  }
  return errors;
}

function tryParse(val, fallback) {
  try { return val ? JSON.parse(val) : fallback; } catch { return fallback; }
}

function pickAllowed(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(([k]) => ALLOWED_FIELDS.includes(k))
  );
}

export async function onRequestGet({ params, env }) {
  const { id } = params;
  const row = await env.DB.prepare('SELECT * FROM umkm WHERE id = ?').bind(id).first();
  if (!row) return Response.json({ success: false, error: 'UMKM tidak ditemukan' }, { status: 404 });

  return Response.json({
    success: true,
    data: {
      ...row,
      jam_hari: tryParse(row.jam_hari, []),
      galeri:   tryParse(row.galeri, []),
    }
  });
}

export async function onRequestPut({ params, request, env }) {
  const { id } = params;

  // Cek keberadaan UMKM
  const existing = await env.DB.prepare('SELECT id, updated_at FROM umkm WHERE id = ?').bind(id).first();
  if (!existing) return Response.json({ success: false, error: 'UMKM tidak ditemukan' }, { status: 404 });

  let body;
  try { body = await request.json(); } catch {
    return Response.json({ success: false, error: 'Body JSON tidak valid' }, { status: 400 });
  }

  // Optimistic concurrency check (opsional)
  if (body._expected_updated_at && body._expected_updated_at !== existing.updated_at) {
    return Response.json({
      success: false,
      error: 'Data sudah diubah oleh orang lain. Refresh halaman dan coba lagi.'
    }, { status: 409 });
  }

  const errors = validatePartial(body);
  if (errors.length) return Response.json({ success: false, errors }, { status: 400 });

  const filtered = pickAllowed(body);
  if (Object.keys(filtered).length === 0) {
    return Response.json({ success: false, error: 'Tidak ada field yang valid untuk diupdate' }, { status: 400 });
  }

  // Serialize array fields
  if (Array.isArray(filtered.jam_hari)) filtered.jam_hari = JSON.stringify(filtered.jam_hari);
  if (Array.isArray(filtered.galeri))   filtered.galeri   = JSON.stringify(filtered.galeri);

  const setParts = Object.keys(filtered).map(k => `${k} = ?`);
  setParts.push("updated_at = datetime('now')");

  await env.DB.prepare(
    `UPDATE umkm SET ${setParts.join(', ')} WHERE id = ?`
  ).bind(...Object.values(filtered), id).run();

  const updated = await env.DB.prepare('SELECT updated_at FROM umkm WHERE id = ?').bind(id).first();
  return Response.json({ success: true, updated_at: updated?.updated_at });
}

export async function onRequestDelete({ params, request, env }) {
  const { id } = params;
  const url = new URL(request.url);
  const isPermanent = url.searchParams.get('permanent') === 'true';

  const existing = await env.DB.prepare('SELECT id FROM umkm WHERE id = ?').bind(id).first();
  if (!existing) return Response.json({ success: false, error: 'UMKM tidak ditemukan' }, { status: 404 });

  if (isPermanent) {
    // Hard delete: hapus permanen dari database
    await env.DB.prepare('DELETE FROM umkm WHERE id = ?').bind(id).run();
    return Response.json({ success: true, message: `UMKM ${id} telah dihapus permanen` });
  } else {
    // Soft delete: set aktif = 0
    await env.DB.prepare(
      "UPDATE umkm SET aktif = 0, updated_at = datetime('now') WHERE id = ?"
    ).bind(id).run();
    return Response.json({ success: true, message: `UMKM ${id} dinonaktifkan` });
  }
}
