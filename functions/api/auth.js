/**
 * functions/api/auth.js
 * POST /api/auth  — Login, dapat token
 * DELETE /api/auth — Logout, hapus token
 *
 * Password di D1 disimpan sebagai bcrypt hash.
 * Karena Cloudflare Workers tidak punya Node crypto bawaan,
 * kita pakai Web Crypto API untuk verifikasi sederhana berbasis SHA-256
 * atau bisa pakai library bcryptjs via npm (jika pakai Workers bundler).
 *
 * Untuk kesederhanaan deploy Pages Functions (tanpa bundler),
 * kita gunakan PBKDF2 via WebCrypto — lebih aman dari MD5/SHA biasa.
 */

const TOKEN_EXPIRY_HOURS = 24;

// Util: hash password dengan PBKDF2 + salt
async function hashPassword(password, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 100000 },
    keyMaterial, 256
  );
  return Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2, '0')).join('');
}

// Util: generate random token
function generateToken(len = 64) {
  const arr = new Uint8Array(len / 2);
  crypto.getRandomValues(arr);
  return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: 'Body tidak valid' }, { status: 400 });
  }

  const { username, password } = body;
  if (!username || !password) {
    return Response.json({ success: false, error: 'Username dan password wajib diisi' }, { status: 400 });
  }

  // Ambil user dari DB
  const user = await env.DB.prepare(
    'SELECT id, password_hash, nama_lengkap FROM admin_users WHERE username = ?'
  ).bind(username.trim()).first();

  if (!user) {
    // Hindari timing attack: tetap proses hash meski user tidak ada
    await hashPassword(password, 'dummy-salt');
    return Response.json({ success: false, error: 'Username atau password salah' }, { status: 401 });
  }

  // Format hash yang disimpan: "pbkdf2:salt:hash"
  const [, salt, storedHash] = (user.password_hash || '').split(':');
  if (!salt || !storedHash) {
    return Response.json({ success: false, error: 'Konfigurasi akun error, hubungi administrator' }, { status: 500 });
  }

  const inputHash = await hashPassword(password, salt);
  if (inputHash !== storedHash) {
    return Response.json({ success: false, error: 'Username atau password salah' }, { status: 401 });
  }

  // Buat session token
  const token = generateToken();
  const expiresAt = new Date(Date.now() + TOKEN_EXPIRY_HOURS * 3600 * 1000).toISOString();

  await env.DB.prepare(
    'INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)'
  ).bind(token, user.id, expiresAt).run();

  // Update last_login
  await env.DB.prepare(
    "UPDATE admin_users SET last_login = datetime('now') WHERE id = ?"
  ).bind(user.id).run();

  return Response.json({
    success: true,
    token,
    expires_at: expiresAt,
    nama: user.nama_lengkap || username,
  });
}

export async function onRequestDelete({ request, env }) {
  const token = (request.headers.get('Authorization') || '').replace('Bearer ', '').trim();
  if (token) {
    await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run();
  }
  return Response.json({ success: true, message: 'Berhasil logout' });
}
