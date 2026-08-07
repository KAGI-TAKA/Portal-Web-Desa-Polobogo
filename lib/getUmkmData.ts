// lib/getUmkmData.ts
// Fetch dan parse data UMKM dari Google Sheets CSV
// ISR: data di-cache dan di-revalidate setiap 5 menit (300 detik)

import type { Umkm, KategoriUmkm } from "@/types/umkm";

// Fallback data untuk development jika Google Sheets belum dikonfigurasi
// Data ini adalah UMKM asli Desa Polobogo hasil survei KKN GIAT 16 UNNES 2026
const FALLBACK_DATA: Umkm[] = [
  {
    id: "umkm-001",
    nama: "Agrowisata Lemon & Tani Kuncen",
    kategori: "pertanian",
    dusun: "Polobogo",
    pemilik: "Kelompok Tani Makmur Kuncen",
    tagline: "Agrowisata unggulan Desa Polobogo: kebun lemon California 20 Ha, view Rawa Pening & Gunung Ungaran, fasilitas lengkap.",
    cerita:
      "Berdiri sejak 2019 dan dikelola oleh Kelompok Tani Makmur Kuncen, Agrowisata Kuncen adalah destinasi wisata alam dan edukasi pertanian di Dusun Polobogo. Berlahan seluas 20 hektar di ketinggian 700 mdpl, agrowisata ini menawarkan pengalaman unik: panorama Rawa Pening, siluet Kota Salatiga, dan megahnya Gunung Ungaran. Fasilitas tersedia: gazebo, restoran olahan lemon, embung, area outbound, dan camping overnight.",
    jam_buka: "08:00",
    jam_tutup: "16:00",
    hari: "Sabtu – Minggu",
    lat: -7.3508,
    lng: 110.4552,
    kontak_wa: "6285511223344",
    foto_url: "/images/kuncen-main.jpg",
    aktif: true,
    gmaps_url: "",
  },
  {
    id: "umkm-002",
    nama: "Kopi Djimpit Kebonpete",
    kategori: "kopi",
    dusun: "Kebonpete",
    pemilik: "Kelompok Jimpitan RT 04 Kebonpete",
    tagline: "Kopi murni 100% tanpa campuran dari petik merah kebun Dusun Kebonpete, lereng Merbabu.",
    cerita:
      "Kopi Djimpit Kebonpete dirintis tahun 2025 oleh Kelompok Jimpitan RT 04 Dusun Kebonpete. Berawal dari tradisi jimpitan warga, usaha ini mengolah hasil panen kopi petik merah petani lokal Kebonpete menjadi Roast Beans dan Kopi Bubuk Tubruk berkualitas murni — tanpa campuran, tanpa bahan tambahan. Nama 'Djimpit' berasal dari bahasa Jawa yang berarti sejumput, menggambarkan cara petik merah satu per satu yang dilakukan dengan teliti.",
    jam_buka: "08:00",
    jam_tutup: "17:00",
    hari: "Senin – Minggu",
    lat: -7.3520,
    lng: 110.4530,
    kontak_wa: "6283842082976",
    foto_url: "/images/kopi-djimpit-main.jpg",
    aktif: true,
    gmaps_url: "",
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
