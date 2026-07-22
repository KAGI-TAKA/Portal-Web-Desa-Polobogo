/**
 * functions/_middleware.js
 * Auth middleware — dijalankan sebelum semua request ke /api/*
 * Validasi token dari header Authorization: Bearer <token>
 */

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);

  // Bypass auth untuk endpoint login itu sendiri
  if (url.pathname === '/api/auth' && request.method === 'POST') {
    return next();
  }

  // Semua /api/* lainnya wajib token
  if (url.pathname.startsWith('/api/')) {
    const authHeader = request.headers.get('Authorization') || '';
    const token = authHeader.replace('Bearer ', '').trim();

    if (!token) {
      return Response.json({ success: false, error: 'Token tidak ditemukan' }, { status: 401 });
    }

    // Cek token di database
    const session = await env.DB.prepare(
      `SELECT user_id FROM sessions WHERE token = ? AND expires_at > datetime('now')`
    ).bind(token).first();

    if (!session) {
      return Response.json({ success: false, error: 'Token tidak valid atau sudah expired' }, { status: 401 });
    }

    // Simpan user_id di context untuk dipakai di handler
    context.data = context.data || {};
    context.data.userId = session.user_id;
  }

  return next();
}
