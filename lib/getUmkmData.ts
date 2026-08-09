// lib/getUmkmData.ts
// Fetch dan parse data UMKM dari Google Sheets CSV
// ISR: data di-cache dan di-revalidate setiap 5 menit (300 detik)

import type { Umkm, KategoriUmkm } from "@/types/umkm";
import { normalizeKategori } from "@/types/umkm";

// Fallback data untuk development jika Google Sheets belum dikonfigurasi
const FALLBACK_DATA: Umkm[] = [
  {
    id: "umkm-001",
    nama: "Kopi Djimpit Kebonpete",
    kategori: "kopi",
    dusun: "Kebonpete",
    pemilik: "Kelompok Jimpitan RT 04 Kebonpete",
    tagline: "Kopi murni 100% tanpa campuran dari petik merah kebun Dusun Kebonpete, lereng Merbabu.",
    cerita:
      "Kopi Djimpit Kebonpete dirintis tahun 2025 oleh Kelompok Jimpitan RT 04 Dusun Kebonpete. Berawal dari tradisi jimpitan warga, usaha ini mengolah hasil panen kopi petik merah petani lokal Kebonpete menjadi Roast Beans dan Kopi Bubuk Tubruk berkualitas murni — tanpa campuran, tanpa bahan tambahan.",
    jam_buka: "08:00",
    jam_tutup: "17:00",
    hari: "Senin – Minggu",
    lat: -7.3520,
    lng: 110.4530,
    kontak_wa: "6283842082976",
    foto_url: "/images/umkm-placeholder.jpg",
    aktif: true,
    gmaps_url: "",
  },
];

/**
 * Validasi URL foto.
 * Menangani berbagai format yang mungkin keluar dari Google Sheets CSV:
 * - URL biasa: https://cdn.example.com/foto.jpg
 * - Dengan kutip: "https://cdn.example.com/foto.jpg"
 * - Formula HYPERLINK: =HYPERLINK("url","text") → ambil url-nya
 */
function sanitizeFotoUrl(url?: string, defaultFallback = "/images/umkm-placeholder.jpg"): string {
  if (!url) return defaultFallback;
  let trimmed = url.trim();

  // Strip kutip terluar jika ada (sisa parsing CSV)
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
    trimmed = trimmed.slice(1, -1);
  }

  // Handle Google Sheets HYPERLINK formula: =HYPERLINK("url","display")
  // atau format dengan escaped quotes: =HYPERLINK(""url"",""display"")
  const hyperlinkMatch = trimmed.match(/=HYPERLINK\(["]{1,2}([^",]+)["]{1,2}/i);
  if (hyperlinkMatch) {
    trimmed = hyperlinkMatch[1].trim();
  }

  if (
    !trimmed ||
    trimmed.includes("...") ||
    trimmed.includes("URL foto") ||
    trimmed.includes("example.com") ||
    trimmed === "https://" ||
    trimmed === "http://"
  ) {
    return defaultFallback;
  }

  if (trimmed.startsWith("/")) return trimmed;

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.hostname.includes("...") || parsed.hostname.includes(" ")) {
        return defaultFallback;
      }
      return trimmed;
    } catch {
      return defaultFallback;
    }
  }
  return defaultFallback;

}

/**
 * Helper untuk parse koordinat latitude / longitude.
 * Mendukung format desimal koma Indonesia (-7,3520 -> -7.3520).
 */
function parseCoordinate(val?: string): number {
  if (!val) return NaN;
  const clean = val.trim().replace(/"/g, "").replace(",", ".");
  const num = parseFloat(clean);
  return isNaN(num) ? NaN : num;
}

/**
 * Interface mapping indeks kolom berdasarkan header CSV
 */
type ColumnIndexMap = {
  id: number;
  nama: number;
  kategori: number;
  dusun: number;
  pemilik: number;
  tagline: number;
  cerita: number;
  jam_buka: number;
  jam_tutup: number;
  hari: number;
  lat: number;
  lng: number;
  kontak_wa: number;
  foto_url: number;
  aktif: number;
  gmaps_url: number;
};

// Default column mapping (jika tidak ada header)
const DEFAULT_MAP: ColumnIndexMap = {
  id: 0,
  nama: 1,
  kategori: 2,
  dusun: 3,
  pemilik: 4,
  tagline: 5,
  cerita: 6,
  jam_buka: 7,
  jam_tutup: 8,
  hari: 9,
  lat: 10,
  lng: 11,
  kontak_wa: 12,
  foto_url: 13,
  aktif: 14,
  gmaps_url: 15,
};

/**
 * Temukan indeks kolom secara dinamis dari baris header CSV
 */
function createColumnMap(headerRow: string[]): ColumnIndexMap {
  const map = { ...DEFAULT_MAP };
  headerRow.forEach((col, idx) => {
    const key = col.toLowerCase().trim().replace(/[^a-z0-9_]/g, "");
    if (key === "id") map.id = idx;
    else if (key === "nama" || key === "nama_umkm" || key === "nama_usaha") map.nama = idx;
    else if (key === "kategori" || key === "kategori_usaha") map.kategori = idx;
    else if (key === "dusun" || key === "lokasi_dusun") map.dusun = idx;
    else if (key === "pemilik" || key === "nama_pemilik") map.pemilik = idx;
    else if (key === "tagline" || key === "deskripsi_singkat") map.tagline = idx;
    else if (key === "cerita" || key === "deskripsi_lengkap") map.cerita = idx;
    else if (key === "jam_buka" || key === "buka") map.jam_buka = idx;
    else if (key === "jam_tutup" || key === "tutup") map.jam_tutup = idx;
    else if (key === "hari" || key === "hari_operasional") map.hari = idx;
    else if (key === "lat" || key === "latitude" || key === "koordinat_lat") map.lat = idx;
    else if (key === "lng" || key === "long" || key === "longitude" || key === "koordinat_lng") map.lng = idx;
    else if (key === "kontak_wa" || key === "wa" || key === "whatsapp" || key === "no_wa") map.kontak_wa = idx;
    else if (key === "foto_url" || key === "foto" || key === "gambar") map.foto_url = idx;
    else if (key === "aktif" || key === "status") map.aktif = idx;
    else if (key === "gmaps_url" || key === "gmaps" || key === "link_gmaps") map.gmaps_url = idx;
  });
  return map;
}

/**
 * Parse satu baris CSV menjadi objek Umkm.
 */
function parseRow(values: string[], colMap: ColumnIndexMap): Umkm | null {
  const idVal = values[colMap.id]?.trim();
  if (!idVal || idVal.toLowerCase() === "id") return null;

  const aktifRaw = values[colMap.aktif]?.toLowerCase().trim();
  // Hanya skip jika aktif secara eksplisit bernilai false/0/tidak
  if (aktifRaw === "false" || aktifRaw === "0" || aktifRaw === "tidak") return null;

  const lat = parseCoordinate(values[colMap.lat]);
  const lng = parseCoordinate(values[colMap.lng]);

  // Jika koordinat tidak valid, tetap buat objek UMKM tetapi tanpa lat/lng agar tidak merusak direktori
  const fotoRaw = values[colMap.foto_url]?.trim();

  return {
    id: idVal,
    nama: values[colMap.nama]?.trim() || "UMKM Polobogo",
    kategori: normalizeKategori(values[colMap.kategori]) as KategoriUmkm,
    dusun: values[colMap.dusun]?.trim() || "Polobogo",
    pemilik: values[colMap.pemilik]?.trim() || "",
    tagline: values[colMap.tagline]?.trim() || "",
    cerita: values[colMap.cerita]?.trim() || "",
    jam_buka: values[colMap.jam_buka]?.trim() || "",
    jam_tutup: values[colMap.jam_tutup]?.trim() || "",
    hari: values[colMap.hari]?.trim() || "",
    lat: isNaN(lat) ? -7.3508 : lat,
    lng: isNaN(lng) ? 110.4552 : lng,
    kontak_wa: values[colMap.kontak_wa]?.trim().replace(/\D/g, "") || "",
    foto_url: sanitizeFotoUrl(fotoRaw),
    aktif: true,
    gmaps_url: values[colMap.gmaps_url]?.trim() || undefined,
  };
}

/**
 * Parse CSV string menjadi array of string[][].
 * Implementasi RFC 4180 yang benar — parse karakter per karakter
 * sehingga field yang mengandung newline (multi-baris di Google Sheets)
 * tidak memecah baris data dan menyebabkan kolom geser.
 */
function parseRawCsv(csv: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let current = "";
  let inQuotes = false;
  const len = csv.length;

  for (let i = 0; i < len; i++) {
    const ch = csv[i];

    if (inQuotes) {
      if (ch === '"') {
        // Escaped quote: "" di dalam quoted field → satu literal "
        if (csv[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          // Tutup quoted field
          inQuotes = false;
        }
      } else {
        // Newline di dalam quoted field → bagian dari nilai, BUKAN akhir baris
        current += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(current);
        current = "";
      } else if (ch === '\r') {
        // Handle \r\n sebagai satu line ending
        if (csv[i + 1] === '\n') i++;
        row.push(current);
        current = "";
        if (row.length > 0) rows.push(row);
        row = [];
      } else if (ch === '\n') {
        row.push(current);
        current = "";
        if (row.length > 0) rows.push(row);
        row = [];
      } else {
        current += ch;
      }
    }
  }

  // Flush sisa terakhir
  if (current || row.length > 0) {
    row.push(current);
    if (row.some(v => v.trim())) rows.push(row);
  }

  return rows;
}

/**
 * Parse CSV string menjadi array of Umkm.
 */
function parseCsv(csv: string): Umkm[] {
  const rows = parseRawCsv(csv);

  if (rows.length === 0) return [];

  // Cek apakah baris pertama adalah header
  const firstRow = rows[0];
  const isHeader = firstRow[0]?.toLowerCase().trim() === "id" || firstRow[1]?.toLowerCase().trim() === "nama";
  
  const colMap = isHeader ? createColumnMap(firstRow) : DEFAULT_MAP;
  const dataRows = isHeader ? rows.slice(1) : rows;

  const umkmList: Umkm[] = [];
  for (const row of dataRows) {
    const umkm = parseRow(row, colMap);
    if (umkm) umkmList.push(umkm);
  }

  return umkmList;
}

/**
 * Main function: fetch data UMKM dari Google Sheets CSV.
 */
export async function getUmkmData(): Promise<Umkm[]> {
  const csvUrl = process.env.GOOGLE_SHEETS_CSV_URL;

  if (!csvUrl || csvUrl.includes("YOUR_SHEET_ID") || !csvUrl.startsWith("http")) {
    return FALLBACK_DATA;
  }

  try {
    const res = await fetch(csvUrl, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      console.error(`[getUmkmData] Fetch gagal: ${res.status} ${res.statusText}`);
      return FALLBACK_DATA;
    }

    const csv = await res.text();
    const data = parseCsv(csv);

    if (data.length === 0) {
      console.warn("[getUmkmData] CSV berhasil di-fetch tapi tidak ada data valid. Menggunakan fallback.");
      return FALLBACK_DATA;
    }

    return data;
  } catch (error) {
    console.error("[getUmkmData] Error:", error);
    return FALLBACK_DATA;
  }
}

export async function getUmkmById(id: string): Promise<Umkm | undefined> {
  const data = await getUmkmData();
  return data.find((u) => u.id === id);
}

export async function getUmkmUnggulan(limit = 3): Promise<Umkm[]> {
  const data = await getUmkmData();
  return data.slice(0, limit);
}
