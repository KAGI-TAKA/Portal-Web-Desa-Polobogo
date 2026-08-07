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

// Kategori config dengan label dan warna netral
export const KATEGORI_CONFIG: Record<
  KategoriUmkm,
  { label: string; warna: string; ikonName: string }
> = {
  kopi:       { label: "Kopi & Olahan",         warna: "#5C3A21", ikonName: "coffee" },
  kuliner:    { label: "Kuliner",                warna: "#C0521F", ikonName: "utensils" },
  kerajinan:  { label: "Kerajinan",              warna: "#6B5B95", ikonName: "sparkles" },
  pertanian:  { label: "Pertanian & Peternakan", warna: "#2D6A4F", ikonName: "sprout" },
  jasa:       { label: "Jasa & Lainnya",         warna: "#4A6080", ikonName: "wrench" },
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
