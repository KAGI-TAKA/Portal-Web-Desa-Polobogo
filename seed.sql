-- ============================================================
-- Seed: Migrasi data umkm.json → D1
-- Jalankan SETELAH schema.sql berhasil
-- wrangler d1 execute DB_NAME --file=seed.sql
-- ============================================================

INSERT OR REPLACE INTO umkm (
  id, nama, kategori, dusun, pemilik, lat, lng,
  tagline, cerita, jam_buka, jam_tutup, jam_hari,
  foto_utama, galeri, kontak_wa, kontak_telp,
  produk_unggulan, harga_kisaran, tahun_berdiri, unggulan, aktif
) VALUES
(
  'umkm-001', 'Susu Sapi Segar & Olahan Breyon', 'pertanian', 'Breyon', 'Pak Warno & Kelompok Ternak Breyon',
  -7.3482, 110.4512,
  'Susu murni segar dan keju murni olahan peternakan sapi perah Dusun Breyon lereng Merbabu.',
  'Dusun Breyon di ketinggian 750 mdpl merupakan sentra peternakan sapi perah unggulan di Desa Polobogo. Peternakan rakyat ini memproduksi puluhan liter susu sapi segar murni setiap harinya.',
  '06:00', '18:00', '["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu","Minggu"]',
  'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80","https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80"]',
  '6281234567890', '6281234567890',
  'Susu Sapi Murni Segar, Pasteurisasi & Keju Olahan', 'Rp 8.000 - Rp 35.000',
  2015, 1, 1
),
(
  'umkm-002', 'Sentra Durian Mbok Darmi', 'kuliner', 'Metes/Gompyong', 'Mbok Darmi',
  -7.3532, 110.4578,
  'Durian lokal asli Polobogo berkulit tipis dengan daging buah kuning tebal nan legit. (Musiman).',
  'Mbok Darmi telah menjual durian khas Polobogo selama lebih dari 20 tahun. Pohon durian miliknya tumbuh subur di Dusun Metes. Catatan: Buah durian segar bersifat musiman (Desember s/d Februari).',
  '09:00', '18:00', '["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu","Minggu"]',
  'https://images.unsplash.com/photo-1628859942484-93ad377651a4?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=600&q=80"]',
  '6289876543210', '',
  'Durian Kupas Khas Polobogo & Ketan Durian', 'Rp 25.000 - Rp 100.000',
  2002, 1, 1
),
(
  'umkm-003', 'Agrowisata Lemon & Tani Kuncen', 'pertanian', 'Polobogo', 'Kelompok Tani Makmur Kuncen',
  -7.3508, 110.4552,
  'Kebun edukasi lemon California bebas pestisida kimia di lereng Merbabu — destinasi agrowisata unggulan desa.',
  'Dikelola oleh Kelompok Tani Makmur Kuncen, agrowisata seluas 20 hektar ini memadukan konsep wisata alam dan pertanian modern.',
  '08:00', '16:00', '["Sabtu","Minggu"]',
  'https://images.unsplash.com/photo-1610832958506-ee563361f158?auto=format&fit=crop&w=800&q=80',
  '["https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80","https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80"]',
  '6285511223344', '6285511223344',
  'Lemon California Organik (Petik Sendiri) & Bibit Lemon', 'Rp 10.000 - Rp 30.000',
  2019, 1, 1
),
(
  'umkm-004', 'Anyaman Bambu Mbah Sastro', 'kerajinan', 'Karangombo', 'Mbah Sastro',
  -7.3562, 110.4495,
  'Kerajinan anyaman bambu buatan tangan (besek, tampah, kukusan) kualitas kokoh.',
  'Mbah Sastro adalah salah satu pengrajin anyaman bambu tertua di Dusun Karangombo.',
  '07:00', '16:00', '["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"]',
  'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=800&q=80',
  '[]',
  '6287711223344', '',
  'Besek Makanan Ramah Lingkungan & Tampah Bambu', 'Rp 5.000 - Rp 35.000',
  1985, 0, 1
),
(
  'umkm-005', 'Keripik Singkong Renyah Bu Sri', 'kuliner', 'Clowok', 'Ibu Sri',
  -7.3458, 110.4595,
  'Keripik singkong tradisional aneka rasa, super renyah tanpa bahan pengawet.',
  'Keripik singkong Bu Sri diproduksi berskala rumah tangga di Dusun Clowok.',
  '08:00', '17:00', '["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"]',
  'https://images.unsplash.com/photo-1566478989037-eec170784d20?auto=format&fit=crop&w=800&q=80',
  '[]',
  '6282233445566', '6282233445566',
  'Keripik Singkong Rasa Original & Balado Pedas Manis', 'Rp 5.000 - Rp 15.000',
  2012, 0, 1
),
(
  'umkm-006', 'Bengkel Las Polobogo Jaya', 'jasa', 'Sodong', 'Mas Joko',
  -7.3512, 110.4468,
  'Jasa las listrik panggilan untuk teralis, kanopi, pintu besi, dan perbaikan alat tani.',
  'Bengkel Las Polobogo Jaya yang berlokasi di Dusun Sodong ini digawangi oleh Mas Joko.',
  '08:00', '17:00', '["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"]',
  'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80',
  '[]',
  '6289988776655', '6289988776655',
  'Jasa Las Kanopi & Reparasi Alat Pertanian', 'Rp 50.000 - Rp 2.500.000',
  2018, 0, 1
),
(
  'umkm-007', 'Kopi Djimpit Kebonpete', 'kopi', 'Kebonpete', 'Kelompok Jimpitan RT 04',
  -7.3520, 110.4530,
  'Kopi murni 100% tanpa campuran dari petik merah kebun Dusun Kebonpete.',
  'Kopi Djimpit Kebonpete dirintis tahun 2025 oleh Kelompok Jimpitan RT 04 Dusun Kebonpete. Berawal dari tradisi jimpitan warga, usaha ini mengolah hasil panen kopi petik merah petani lokal Kebonpete menjadi Roast Beans dan Kopi Bubuk Tubruk berkualitas murni.',
  '08:00', '17:00', '["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu","Minggu"]',
  'assets/images/kopi-djimpit-main.jpg',
  '["assets/images/kopi-djimpit-thumb1.jpg","assets/images/kopi-djimpit-thumb2.jpg"]',
  '6283842082976', '6283842082976',
  'Roast Beans & Kopi Bubuk Tubruk Murni', 'Rp 10.000 - Rp 190.000',
  2025, 1, 1
);
