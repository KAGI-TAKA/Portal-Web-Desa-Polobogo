// types/umkm.ts
// Type definitions untuk data UMKM yang berasal dari Google Sheets CSV

export type KategoriUmkm =
  | "kopi"
  | "kuliner"
  | "kerajinan"
  | "pertanian"
  | "peternakan"
  | "retail"
  | "agrowisata"
  | "jasa";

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

// Kategori config dengan label dan warna
export const KATEGORI_CONFIG: Record<
  KategoriUmkm,
  { label: string; warna: string; ikonName: string }
> = {
  kopi:       { label: "Kopi & Olahan",           warna: "#5C3A21", ikonName: "coffee"     },
  kuliner:    { label: "Kuliner",                  warna: "#C0521F", ikonName: "utensils"   },
  kerajinan:  { label: "Kerajinan",                warna: "#6B5B95", ikonName: "sparkles"   },
  pertanian:  { label: "Pertanian",                warna: "#2D6A4F", ikonName: "sprout"     },
  peternakan: { label: "Peternakan",               warna: "#4A7C59", ikonName: "sprout"     },
  agrowisata: { label: "Pertanian & Agrowisata",   warna: "#1B6B3A", ikonName: "sprout"     },
  retail:     { label: "Retail & Toko",            warna: "#2563A8", ikonName: "wrench"     },
  jasa:       { label: "Jasa & Lainnya",           warna: "#4A6080", ikonName: "wrench"     },
};

/**
 * Normalisasi nilai kategori dari spreadsheet ke KategoriUmkm yang valid.
 * Menangani berbagai variasi penulisan dari Google Sheets.
 */
export function normalizeKategori(raw?: string): KategoriUmkm {
  const val = raw?.toLowerCase().trim() || "";

  // Exact match dulu
  if (val === "kopi")       return "kopi";
  if (val === "kuliner")    return "kuliner";
  if (val === "kerajinan")  return "kerajinan";
  if (val === "pertanian")  return "pertanian";
  if (val === "peternakan") return "peternakan";
  if (val === "agrowisata") return "agrowisata";
  if (val === "retail")     return "retail";
  if (val === "jasa")       return "jasa";

  // Fuzzy match untuk variasi penulisan dari spreadsheet
  if (val.includes("kopi"))                           return "kopi";
  if (val.includes("kuliner") || val.includes("makanan") || val.includes("minuman")) return "kuliner";
  if (val.includes("kerajinan") || val.includes("craft") || val.includes("tangan")) return "kerajinan";
  if (val.includes("agrowisata") || val.includes("wisata"))                         return "agrowisata";
  if (val.includes("pertanian") || val.includes("tani") || val.includes("kebun"))   return "pertanian";
  if (val.includes("peternakan") || val.includes("ternak") || val.includes("hewan")) return "peternakan";
  if (val.includes("retail") || val.includes("toko") || val.includes("warung") || val.includes("dagang")) return "retail";

  // Fallback
  return "jasa";
}

/**
 * Safe helper to get category config with fallback for unknown categories.
 */
export function getKategoriInfo(kategori?: string) {
  const key = normalizeKategori(kategori);
  return KATEGORI_CONFIG[key] ?? KATEGORI_CONFIG.jasa;
}

export const DUSUN_LIST = [
  "Polobogo", "Metes/Gompyong", "Sodong", "Clowok",
  "Kebonpete", "Karangombo", "Blongoran", "Breyon", "Krasak",
] as const;
