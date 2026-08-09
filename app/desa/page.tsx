import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Profil Desa Polobogo",
  description:
    "Profil resmi Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Informasi geografis, 9 dusun, batas wilayah, serta potensi pertanian dan agrowisata lereng Merbabu.",
  alternates: {
    canonical: "https://umkm-polobogo.vercel.app/desa",
  },
  openGraph: {
    title: "Profil Desa Polobogo — Kecamatan Getasan, Kabupaten Semarang",
    description:
      "Informasi resmi geografis, 9 dusun, batas wilayah, serta potensi pertanian & agrowisata Desa Polobogo di lereng Gunung Merbabu.",
    url: "https://umkm-polobogo.vercel.app/desa",
    images: [
      {
        url: "/images/desa-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Panorama Profil Desa Polobogo",
      },
    ],
  },
};

const DUSUN_DATA = [
  { nama: "Polobogo", desc: "Pusat pemerintahan desa dan lokasi destinasi Agrowisata Kuncen." },
  { nama: "Kebonpete", desc: "Sentra perkebunan dan pengolahan Kopi Djimpit petik merah." },
  { nama: "Breyon", desc: "Sentra peternakan sapi perah rakyat dan olahan susu segar murni." },
  { nama: "Metes / Gompyong", desc: "Kawasan pertanian hortikultura dan perkebunan durian khas Polobogo." },
  { nama: "Sodong", desc: "Pusat wirausaha jasa, perbengkelan, dan pertukangan warga." },
  { nama: "Clowok", desc: "Sentra olahan camilan tradisional keripik singkong mentega." },
  { nama: "Karangombo", desc: "Kampung pengrajin kerajinan anyaman bambu ramah lingkungan." },
  { nama: "Blongoran", desc: "Kawasan perkebunan kopi arabika dan tanaman sayur-mayur." },
  { nama: "Krasak", desc: "Kawasan pemukiman asri dan pertanian sayuran hijau lereng sejuk." },
];

export default function DesaPage() {
  const desaSchema = {
    "@context": "https://schema.org",
    "@type": "AdministrativeArea",
    name: "Desa Polobogo",
    description:
      "Desa di Kecamatan Getasan, Kabupaten Semarang, Jawa Tengah. Luas wilayah 486.57 Ha dengan 9 dusun di lereng Gunung Merbabu.",
    url: "https://umkm-polobogo.vercel.app/desa",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Polobogo",
      addressRegion: "Kecamatan Getasan, Kabupaten Semarang, Jawa Tengah",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -7.3508,
      longitude: 110.4552,
      elevation: 700,
    },
    containsPlace: DUSUN_DATA.map((dusun) => ({
      "@type": "Place",
      name: `Dusun ${dusun.nama}`,
      description: dusun.desc,
    })),
  };

  return (
    <main className={styles.main}>
      <JsonLd data={desaSchema} />

      {/* Hero Header */}
      <section className={styles.heroSection}>
        <div className={styles.heroBg}>
          <Image
            src="/images/desa-hero.jpg"
            alt="Pemandangan panorama Desa Polobogo"
            fill
            priority
            className={styles.heroImg}
          />
          <div className={styles.heroOverlay} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <p className="section-label" style={{ color: "var(--p-sage-soft)" }}>Data Resmi Desa</p>
          <h1 className={styles.heroTitle}>Profil Desa Polobogo</h1>
          <p className={styles.heroSub}>
            Desa sejuk nan asri di lereng Gunung Merbabu dengan potensi agrowisata, perkebunan kopi, durian, dan peternakan sapi perah.
          </p>
        </div>
      </section>

      {/* Overview & Quick Stats */}
      <section className="section">
        <div className="container">
          <div className={styles.overviewGrid}>
            <div className={styles.overviewText}>
              <p className="section-label">Gambaran Umum</p>
              <h2 className="section-title">Wilayah &amp; Geografis</h2>
              <p className={styles.p}>
                Desa Polobogo secara administratif berada di Kecamatan Getasan, Kabupaten Semarang, Jawa Tengah. Terletak di kawasan lereng pegunungan pada ketinggian rata-rata <strong>700 meter di atas permukaan laut (mdpl)</strong>.
              </p>
              <p className={styles.p}>
                Total luas wilayah Desa Polobogo mencapai <strong>486,57 Hektar (Ha)</strong>, yang didominasi oleh lahan tegalan/perkebunan produktif seluas 302,4 Ha, kawasan pemukiman warga seluas 99 Ha, serta tanah kas dan fasilitas umum desa seluas 85,1 Ha.
              </p>
              <p className={styles.p}>
                Kondisi iklim yang sejuk dan tanah vulkanis subur menjadikan Polobogo sebagai produsen utama kopi arabika, durian lokal kulit tipis, susu sapi murni, lemon California, dan sayur-mayur hortikultura.
              </p>
            </div>

            <div className={styles.statsCard}>
              <h3 className={styles.statsTitle}>Statistik Resmi Wilayah</h3>
              <ul className={styles.statsList}>
                <li><span>Luas Wilayah:</span> <strong>486,57 Ha</strong></li>
                <li><span>Ketinggian Rata-rata:</span> <strong>±700 mdpl</strong></li>
                <li><span>Kecamatan:</span> <strong>Getasan</strong></li>
                <li><span>Kabupaten:</span> <strong>Semarang</strong></li>
                <li><span>Provinsi:</span> <strong>Jawa Tengah</strong></li>
                <li><span>Jumlah Dusun:</span> <strong>9 Dusun</strong></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Batas Wilayah Section */}
      <section className="section section--sm" style={{ background: "var(--p-surface-card)", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}>
        <div className="container">
          <p className="section-label">Batas Administratif</p>
          <h2 className="section-title" style={{ marginBottom: "24px" }}>Batas Wilayah Desa</h2>
          <div className={styles.batasGrid}>
            <div className={styles.batasCard}>
              <span className={styles.batasLabel}>Utara</span>
              <p className={styles.batasVal}>Kecamatan Tuntang</p>
            </div>
            <div className={styles.batasCard}>
              <span className={styles.batasLabel}>Timur</span>
              <p className={styles.batasVal}>Kota Salatiga</p>
            </div>
            <div className={styles.batasCard}>
              <span className={styles.batasLabel}>Selatan</span>
              <p className={styles.batasVal}>Desa Sumogawe</p>
            </div>
            <div className={styles.batasCard}>
              <span className={styles.batasLabel}>Barat</span>
              <p className={styles.batasVal}>Kecamatan Banyubiru</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9 Dusun Section */}
      <section className="section section--dark">
        <div className="container">
          <p className="section-label" style={{ color: "var(--p-sage-soft)" }}>Pembagian Wilayah</p>
          <h2 className="section-title section-title--on-dark">9 Dusun di Polobogo</h2>
          <p className={styles.dusunIntro}>
            Setiap dusun memiliki keunggulan dan komoditas ekonomi lokal masing-masing yang saling melengkapi.
          </p>

          <div className={styles.dusunGrid}>
            {DUSUN_DATA.map((d, i) => (
              <div key={d.nama} className={styles.dusunCard}>
                <span className={styles.dusunNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.dusunNama}>{d.nama}</h3>
                <p className={styles.dusunDesc}>{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Embed Section */}
      <section className="section">
        <div className="container">
          <div className={styles.mapSectionGrid}>
            <div>
              <p className="section-label">Akses Geografis</p>
              <h2 className="section-title">Lokasi &amp; Aksesibilitas</h2>
              <p className={styles.p}>
                Desa Polobogo terhubung melalui jalan kabupaten dari arah Salatiga menuju kawasan lingkar Merbabu (Getasan/Kopeng). Perjalanan menuju desa disuguhkan dengan udara sejuk dan panorama pegunungan yang asri.
              </p>
              <div style={{ marginTop: "24px" }}>
                <Link href="/peta" className="btn btn--primary">
                  Lihat Peta Interaktif UMKM →
                </Link>
              </div>
            </div>

            <div className={styles.iframeWrap}>
              <iframe
                title="Peta Lokasi Desa Polobogo"
                src="https://maps.google.com/maps?q=-7.3508,110.4552&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="320"
                style={{ border: 0, borderRadius: "16px" }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
