import type { Metadata } from "next";
import styles from "./page.module.css";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Tentang Portal UMKM Polobogo",
  description:
    "Informasi pengembangan Portal UMKM Desa Polobogo oleh Tim KKN GIAT 16 UNNES 2026. Metodologi data, transparansi, dan kolaborasi warga desa.",
  alternates: {
    canonical: "https://umkm-polobogo.vercel.app/tentang",
  },
  openGraph: {
    title: "Tentang Portal UMKM Desa Polobogo — KKN GIAT 16 UNNES 2026",
    description:
      "Inisiatif digitalisasi dan pemetaan potensi ekonomi UMKM Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang.",
    url: "https://umkm-polobogo.vercel.app/tentang",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Tentang Portal UMKM Desa Polobogo",
      },
    ],
  },
};

export default function TentangPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Tentang Portal UMKM Desa Polobogo",
    description:
      "Program pengabdian masyarakat dan digitalisasi UMKM Desa Polobogo oleh Tim KKN GIAT 16 Universitas Negeri Semarang (UNNES) 2026.",
    url: "https://umkm-polobogo.vercel.app/tentang",
    publisher: {
      "@type": "EducationalOrganization",
      name: "KKN GIAT 16 Universitas Negeri Semarang (UNNES)",
      url: "https://unnes.ac.id",
    },
  };

  return (
    <main className={styles.main}>
      <JsonLd data={aboutSchema} />

      {/* Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <p className="section-label">Informasi Portal</p>
          <h1 className="section-title">Tentang Portal UMKM Polobogo</h1>
          <p className={styles.headerSub}>
            Inisiatif pemetaan potensi ekonomi lokal Desa Polobogo yang dikembangkan oleh Tim KKN GIAT 16 Universitas Negeri Semarang (UNNES) 2026.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section--sm">
        <div className="container">
          <div className={styles.contentGrid}>

            {/* Left Main Content */}
            <div className={styles.mainText}>

              {/* KKN Card */}
              <div className={styles.kknCard}>
                <div className={styles.kknHeader}>
                  <span className={styles.kknBadgeIcon}>🎓</span>
                  <div>
                    <h2 className={styles.kknTitle}>KKN GIAT 16 UNNES 2026</h2>
                    <p className={styles.kknSub}>Universitas Negeri Semarang</p>
                  </div>
                </div>
                <p className={styles.p}>
                  Portal UMKM ini merupakan salah satu program kerja utama Mahasiswa KKN GIAT 16 UNNES di Desa Polobogo. Berfokus pada digitalisasi UMKM lokal, pemetaan potensi desa, dan pemberdayaan ekonomi masyarakat lereng Merbabu.
                </p>
              </div>

              {/* Program Objectives */}
              <div className={styles.sectionBlock}>
                <h3 className={styles.blockTitle}>🎯 Tujuan Pengembangan</h3>
                <ul className={styles.list}>
                  <li>
                    <strong>Meningkatkan Visibilitas:</strong> Membantu produk unggulan Polobogo seperti Kopi Djimpit dan Agrowisata Kuncen agar lebih dikenal secara luas.
                  </li>
                  <li>
                    <strong>Memudahkan Wisatawan:</strong> Menyediakan peta interaktif lokasi UMKM beserta rute Google Maps dan kontak langsung via WhatsApp.
                  </li>
                  <li>
                    <strong>Pengelolaan Mandiri (Zero Cost):</strong> Sistem terintegrasi langsung dengan Google Sheets sehingga perangkat desa dapat menambah/mengubah data UMKM kapan saja tanpa biaya server.
                  </li>
                </ul>
              </div>

              {/* Metodologi */}
              <div className={styles.sectionBlock}>
                <h3 className={styles.blockTitle}>📋 Metodologi Pengumpulan Data</h3>
                <p className={styles.p}>
                  Data UMKM dalam portal ini dikumpulkan melalui <strong>survei lapangan langsung</strong> ke 9 dusun di Desa Polobogo pada bulan Juli 2026. Setiap data telah diverifikasi bersama pemilik usaha dan tokoh masyarakat setempat.
                </p>
              </div>

              {/* Form Tambah UMKM */}
              <div className={styles.ctaBox}>
                <h3 className={styles.ctaTitle}>Usaha Anda Belum Terdaftar?</h3>
                <p className={styles.ctaDesc}>
                  Jika Anda memiliki UMKM di Desa Polobogo dan ingin ditampilkan di portal ini, silakan hubungi tim pengelola desa atau kirim pesan WhatsApp.
                </p>
                <a
                  href="https://wa.me/6283842082976?text=Halo%2C%20saya%20pemilik%20UMKM%20di%20Polobogo%20dan%20ingin%20mendaftarkan%20usaha%20saya."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--wa"
                >
                  Hubungi Pengelola via WhatsApp
                </a>
              </div>

            </div>

            {/* Right Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.sideCard}>
                <h4 className={styles.sideTitle}>📌 Metadata Proyek</h4>
                <ul className={styles.sideList}>
                  <li><span>Desa:</span> <strong>Polobogo</strong></li>
                  <li><span>Kecamatan:</span> <strong>Getasan</strong></li>
                  <li><span>Kabupaten:</span> <strong>Semarang</strong></li>
                  <li><span>Program:</span> <strong>KKN GIAT 16 UNNES</strong></li>
                  <li><span>Tahun:</span> <strong>2026</strong></li>
                  <li><span>Pengelolaan Data:</span> <strong>Google Sheets CSV</strong></li>
                  <li><span>Hosting:</span> <strong>Vercel (Free Tier)</strong></li>
                </ul>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </main>
  );
}
