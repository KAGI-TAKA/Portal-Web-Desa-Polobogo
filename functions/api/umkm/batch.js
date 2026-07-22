/**
 * functions/api/umkm/batch.js
 * POST /api/umkm/batch — Update/insert/delete massal (mode Spreadsheet)
 *
 * Body: {
 *   updates: [{ id, changes: { field: value, ... }, _expected_updated_at? }],
 *   inserts: [{ nama, kategori, dusun, ... }],
 *   deletes: ["umkm-004", "umkm-005"]   ← soft delete
 * }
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

const MAX_BATCH = 100;

function validateChanges(data) {
  const errors = [];
  if (data.nama !== undefined && String(data.nama).trim().length < 3) errors.push('nama min 3 karakter');
  if (data.kategori && !KATEGORI_VALID.includes(data.kategori)) errors.push('kategori tidak valid');
  if (data.dusun && !DUSUN_VALID.includes(data.dusun)) errors.push('dusun tidak valid');
  if (data.lat !== undefined && data.lat !== null && data.lat !== '') {
    const v = parseFloat(data.lat);
    if (isNaN(v) || v < -90 || v > 90) errors.push('lat tidak valid');
  }
  if (data.lng !== undefined && data.lng !== null && data.lng !== '') {
    const v = parseFloat(data.lng);
    if (isNaN(v) || v < -180 || v > 180) errors.push('lng tidak valid');
  }
  return errors;
}

function pickAllowed(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(([k]) => ALLOWED_FIELDS.includes(k))
  );
}

function serializeArrays(obj) {
  if (Array.isArray(obj.jam_hari)) obj.jam_hari = JSON.stringify(obj.jam_hari);
  if (Array.isArray(obj.galeri))   obj.galeri   = JSON.stringify(obj.galeri);
  return obj;
}

async function generateNextId(db) {
  const result = await db.prepare("SELECT id FROM umkm ORDER BY id DESC LIMIT 1").first();
  if (!result) return 'umkm-001';
  const lastNum = parseInt((result.id || '').replace('umkm-', '')) || 0;
  return `umkm-${String(lastNum + 1).padStart(3, '0')}`;
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch {
    return Response.json({ success: false, error: 'Body JSON tidak valid' }, { status: 400 });
  }

  const updates = Array.isArray(body.updates) ? body.updates : [];
  const inserts = Array.isArray(body.inserts) ? body.inserts : [];
  const deletes = Array.isArray(body.deletes) ? body.deletes : [];
  const hardDeletes = Array.isArray(body.hardDeletes) ? body.hardDeletes : [];

  const totalOps = updates.length + inserts.length + deletes.length + hardDeletes.length;
  if (totalOps === 0) {
    return Response.json({ success: false, error: 'Tidak ada operasi yang dikirim' }, { status: 400 });
  }
  if (totalOps > MAX_BATCH) {
    return Response.json({ success: false, error: `Maksimal ${MAX_BATCH} operasi per batch` }, { status: 400 });
  }

  const results = { updated: 0, inserted: 0, deleted: 0, errors: [] };
  const stmts = [];

  // ── UPDATES ──────────────────────────────────────────────
  for (const item of updates) {
    if (!item.id || !item.changes || typeof item.changes !== 'object') {
      results.errors.push({ id: item.id, message: 'Format update tidak valid (butuh id dan changes)' });
      continue;
    }

    const errors = validateChanges(item.changes);
    if (errors.length) {
      results.errors.push({ id: item.id, errors });
      continue;
    }

    const filtered = serializeArrays(pickAllowed(item.changes));
    if (Object.keys(filtered).length === 0) continue;

    const setParts = Object.keys(filtered).map(k => `${k} = ?`);
    setParts.push("updated_at = datetime('now')");

    stmts.push(
      env.DB.prepare(`UPDATE umkm SET ${setParts.join(', ')} WHERE id = ?`)
        .bind(...Object.values(filtered), item.id)
    );
    results.updated++;
  }

  // ── INSERTS ──────────────────────────────────────────────
  // Perlu generate ID berurutan — lakukan satu per satu
  let nextIdNum = null;
  if (inserts.length > 0) {
    const lastRow = await env.DB.prepare("SELECT id FROM umkm ORDER BY id DESC LIMIT 1").first();
    nextIdNum = parseInt((lastRow?.id || 'umkm-000').replace('umkm-', '')) || 0;
  }

  for (const item of inserts) {
    // Validasi required fields
    if (!item.nama || !item.kategori || !item.dusun) {
      results.errors.push({ message: `Insert gagal: nama, kategori, dusun wajib diisi` });
      continue;
    }
    const errors = validateChanges(item);
    if (errors.length) {
      results.errors.push({ nama: item.nama, errors });
      continue;
    }

    nextIdNum++;
    const newId = `umkm-${String(nextIdNum).padStart(3, '0')}`;
    const filtered = serializeArrays(pickAllowed(item));
    const cols = ['id', ...Object.keys(filtered)];
    const vals = [newId, ...Object.values(filtered)];

    stmts.push(
      env.DB.prepare(`INSERT INTO umkm (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`)
        .bind(...vals)
    );
    results.inserted++;
  }

  // ── DELETES (soft) ────────────────────────────────────────
  for (const id of deletes) {
    if (typeof id !== 'string') continue;
    stmts.push(
      env.DB.prepare("UPDATE umkm SET aktif = 0, updated_at = datetime('now') WHERE id = ?")
        .bind(id)
    );
    results.deleted++;
  }

  // ── HARD DELETES (permanen) ──────────────────────────────
  for (const id of hardDeletes) {
    if (typeof id !== 'string') continue;
    stmts.push(
      env.DB.prepare("DELETE FROM umkm WHERE id = ?")
        .bind(id)
    );
    results.deleted++;
  }

  // Jalankan semua statement dalam satu batch
  if (stmts.length > 0) {
    try {
      await env.DB.batch(stmts);
    } catch (err) {
      return Response.json({
        success: false,
        error: 'Terjadi error saat menyimpan ke database: ' + err.message,
        results
      }, { status: 500 });
    }
  }

  const hasErrors = results.errors.length > 0;
  return Response.json(
    { success: !hasErrors, summary: results },
    { status: hasErrors ? 207 : 200 }
  );
}
