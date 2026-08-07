// lib/getUmkmData.ts
// Fetch dan parse data UMKM dari Google Sheets CSV
// ISR: data di-cache dan di-revalidate setiap 5 menit (300 detik)

import type { Umkm, KategoriUmkm } from "@/types/umkm";

// Fallback data untuk development jika Google Sheets belum dikonfigurasi
const FALLBACK_DATA: Umkm[] = [
  {
    id: "umkm-001",
    nama: "Kopi Djimpit Kebonpete",
    kategori: "kopi",
    dusun: "Kebonpete",
    pemilik: "Kelompok Tani Kebonpete",
    tagline: "Kopi arabika single origin lereng Merbabu, dipetik merah, diproses natural.",
    cerita:
      "Kopi Djimpit adalah kopi arabika lokal yang tumbuh di ketinggian ±1.200 mdpl di Dusun Kebonpete, Desa Polobogo. Dikelola oleh kelompok tani setempat, kopi ini diproses secara natural — dijemur langsung dengan kulitnya di bawah sinar matahari, menghasilkan cita rasa fruity dan body yang kuat. Nama 'Djimpit' diambil dari kata dalam bahasa Jawa yang berarti 'sejumput' — menggambarkan cara petik merah satu-per-satu yang dilakukan dengan teliti oleh para petani.",
    jam_buka: "08:00",
    jam_tutup: "16:00",
    hari: "Senin – Sabtu",
    lat: -7.3510,
    lng: 110.4542,
    kontak_wa: "6281234567890",
    foto_url: "/images/kopi-djimpit-placeholder.jpg",
    aktif: true,
    gmaps_url: "https://maps.app.goo.gl/example",
  },
];

/**
 * Parse satu baris CSV menjadi objek Umkm.
 * Urutan kolom harus sesuai dengan Google Sheets:
 * id | nama | kategori | dusun | pemilik | tagline | cerita |
 * jam_buka | jam_tutup | hari | lat | lng | kontak_wa | foto_url | aktif | gmaps_url
 */
function parseRow(values: string[]): Umkm | null {
  // Skip baris header atau baris kosong
  if (!values[0] || values[0].toLowerCase() === "id") return null;

  const aktif = values[14]?.toLowerCase();
  
  // Skip baris yang aktif = FALSE
  if (aktif === "false" || aktif === "0" || aktif === "tidak") return null;

  const lat = parseFloat(values[10]);
  const lng = parseFloat(values[11]);

  // Skip baris dengan koordinat tidak valid
  if (isNaN(lat) || isNaN(lng)) return null;

  return {
    id: values[0]?.trim() || "",
    nama: values[1]?.trim() || "",
    kategori: (values[2]?.trim().toLowerCase() || "jasa") as KategoriUmkm,
    dusun: values[3]?.trim() || "",
    pemilik: values[4]?.trim() || "",
    tagline: values[5]?.trim() || "",
    cerita: values[6]?.trim() || "",
    jam_buka: values[7]?.trim() || "",
    jam_tutup: values[8]?.trim() || "",
    hari: values[9]?.trim() || "",
    lat,
    lng,
    kontak_wa: values[12]?.trim() || "",
    foto_url: values[13]?.trim() || "",
    aktif: true,
    gmaps_url: values[15]?.trim() || undefined,
  };
}

/**
 * Parse CSV string menjadi array of Umkm.
 * Menangani quoted fields yang mengandung koma atau newline.
 */
function parseCsv(csv: string): Umkm[] {
  const rows: string[][] = [];
  const lines = csv.split(/\r?\n/);

  for (const line of lines) {
    if (!line.trim()) continue;

    // Simple CSV parse: split by comma, handle quoted fields
    const values: string[] = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        values.push(current);
        current = "";
      } else {
        current += char;
      }
    }
    values.push(current);
    rows.push(values);
  }

  const umkmList: Umkm[] = [];
  for (const row of rows) {
    const umkm = parseRow(row);
    if (umkm) umkmList.push(umkm);
  }

  return umkmList;
}

/**
 * Main function: fetch data UMKM dari Google Sheets CSV.
 * Gunakan ini di semua Server Components dengan ISR revalidate.
 *
 * Contoh penggunaan:
 * const umkmList = await getUmkmData();
 */
export async function getUmkmData(): Promise<Umkm[]> {
  const csvUrl = process.env.GOOGLE_SHEETS_CSV_URL;

  // Development fallback: jika URL belum dikonfigurasi
  if (!csvUrl || csvUrl.includes("YOUR_SHEET_ID")) {
    console.warn(
      "[getUmkmData] GOOGLE_SHEETS_CSV_URL belum dikonfigurasi. Menggunakan data fallback."
    );
    return FALLBACK_DATA;
  }

  try {
    const res = await fetch(csvUrl, {
      next: { revalidate: 300 }, // ISR: revalidate setiap 5 menit
    });

    if (!res.ok) {
      console.error(`[getUmkmData] Fetch gagal: ${res.status} ${res.statusText}`);
      return FALLBACK_DATA;
    }

    const csv = await res.text();
    const data = parseCsv(csv);

    if (data.length === 0) {
      console.warn("[getUmkmData] CSV berhasil di-fetch tapi tidak ada data. Cek format spreadsheet.");
      return FALLBACK_DATA;
    }

    return data;
  } catch (error) {
    console.error("[getUmkmData] Error:", error);
    return FALLBACK_DATA;
  }
}

/**
 * Helper: cari UMKM berdasarkan ID
 */
export async function getUmkmById(id: string): Promise<Umkm | undefined> {
  const data = await getUmkmData();
  return data.find((u) => u.id === id);
}

/**
 * Helper: ambil UMKM yang aktif dan ditandai unggulan (3 pertama)
 */
export async function getUmkmUnggulan(limit = 3): Promise<Umkm[]> {
  const data = await getUmkmData();
  return data.slice(0, limit);
}
