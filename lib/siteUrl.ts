/**
 * Helper untuk menentukan base URL situs secara konsisten di seluruh halaman,
 * sitemap, robots, metadata, dan Schema.org JSON-LD.
 *
 * Mengutamakan NEXT_PUBLIC_SITE_URL jika di-set di Vercel,
 * lalu VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL, dan fallback ke domain resmi.
 */
export function getSiteUrl(): string {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ||
    "https://portal-web-desa-polobogo.vercel.app";

  return envUrl.replace(/\/$/, "");
}
