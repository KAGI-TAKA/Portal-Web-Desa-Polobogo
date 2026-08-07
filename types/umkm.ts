// types/umkm.ts
// Type definitions untuk data UMKM yang berasal dari Google Sheets CSV

export type KategoriUmkm = "kopi" | "kuliner" | "kerajinan" | "pertanian" | "jasa";

export type Umkm = {
  id: string;
  nama: string;
  kategori: KategoriUmkm;
  dusun: string;
  pemilik: string;
  tagline: string;
  cerita: string;
  jam_buka: string;       // e.g. "07:00"
  jam_tutup: string;      // e.g. "17:00"
  hari: string;           // e.g. "Senin-Sabtu" atau "Setiap Hari"
  lat: number;
  lng: number;
  kontak_wa: string;      // format: "6281234567890" (tanpa +)
  foto_url: string;       // URL gambar utama
  aktif: boolean;
  gmaps_url?: string;     // Short link Google Maps (opsional)
};

// Metadata portal
export type PortalMeta = {
  total_umkm: number;
  total_dusun: number;
  total_kategori: number;
  tanggal_update: string;
};

// Konstanta kategori dengan label dan warna
export const KATEGORI_CONFIG: Record<
  KategoriUmkm,
  { label: string; warna: string; ikon: string }
> = {
  kopi:       { label: "Kopi & Minuman",         warna: "#6B3F2A", ikon: "☕" },
  kuliner:    { label: "Kuliner",                warna: "#C0521F", ikon: "🍽️" },
  kerajinan:  { label: "Kerajinan",              warna: "#7B5EA7", ikon: "🧶" },
  pertanian:  { label: "Pertanian & Peternakan", warna: "#4A7C59", ikon: "🌾" },
  jasa:       { label: "Jasa & Lainnya",         warna: "#5B6E8C", ikon: "🔧" },
};

/**
 * Safe helper to get category config with fallback for unknown categories or typos
 */
export function getKategoriInfo(kategori?: string) {
  const key = (kategori?.toLowerCase().trim() || "jasa") as KategoriUmkm;
  return KATEGORI_CONFIG[key] || KATEGORI_CONFIG.jasa;
}

export const DUSUN_LIST = [
  "Polobogo", "Metes/Gompyong", "Sodong", "Clowok",
  "Kebonpete", "Karangombo", "Blongoran", "Breyon", "Krasak",
] as const;
