// app/api/revalidate/route.ts
// On-demand revalidation endpoint.
// Dipanggil oleh Google Apps Script setiap kali spreadsheet di-edit,
// atau secara manual untuk memaksa refresh data UMKM.
//
// Usage:
//   POST https://your-domain.vercel.app/api/revalidate
//   Header: Content-Type: application/json
//   Body:   { "secret": "nilai-REVALIDATE_SECRET-di-Vercel" }
//
// Response sukses: { "revalidated": true, "paths": [...], "timestamp": "..." }

import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

// Path yang berisi data UMKM dari Google Sheets
const PATHS_TO_REVALIDATE = ["/", "/direktori", "/peta"];

export async function POST(request: NextRequest) {
  // 1. Verifikasi secret
  const secret = process.env.REVALIDATE_SECRET;

  if (!secret) {
    return NextResponse.json(
      { error: "REVALIDATE_SECRET tidak dikonfigurasi di environment variables." },
      { status: 500 }
    );
  }

  let body: { secret?: string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body harus berupa JSON valid." },
      { status: 400 }
    );
  }

  if (body.secret !== secret) {
    return NextResponse.json(
      { error: "Secret tidak valid." },
      { status: 401 }
    );
  }

  // 2. Revalidate semua path yang bergantung pada data UMKM
  try {
    for (const path of PATHS_TO_REVALIDATE) {
      revalidatePath(path);
    }

    console.log(`[revalidate] Revalidated paths: ${PATHS_TO_REVALIDATE.join(", ")}`);

    return NextResponse.json({
      revalidated: true,
      paths: PATHS_TO_REVALIDATE,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error("[revalidate] Error:", err);
    return NextResponse.json(
      { error: "Revalidation gagal.", detail: String(err) },
      { status: 500 }
    );
  }
}

// GET: endpoint informatif (untuk cek apakah route aktif)
export async function GET() {
  return NextResponse.json({
    message: "Portal UMKM Polobogo — Revalidation endpoint aktif.",
    method: "Gunakan POST dengan body JSON { \"secret\": \"...\" } untuk trigger revalidation.",
    paths: PATHS_TO_REVALIDATE,
  });
}
