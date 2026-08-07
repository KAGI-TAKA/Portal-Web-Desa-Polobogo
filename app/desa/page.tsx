import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Profil Desa Polobogo",
  description:
    "Profil lengkap Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Informasi geografi, 9 dusun, potensi pertanian, dan agrowisata lereng Gunung Merbabu.",
};

const DUSUN_DATA = [
  { nama: "Polobogo", desc: "Pusat pemerintahan desa dan lokasi Agrowisata Kuncen." },
  { nama: "Kebonpete", desc: "Sentra penghasil Kopi Djimpit arabika petik merah." },
  { nama: "Breyon", desc: "Sentra peternakan sapi perah dan olahan susu segar." },
  { nama: "Metes / Gompyong", desc: "Kawasan pertanian sayur dan perkebunan durian lokal." },
  { nama: "Sodong", desc: "Pusat UMKM jasa dan pertukangan warga." },
  { nama: "Clowok", desc: "Sentra olahan camilan tradisional keripik rumahan." },
  { nama: "Karangombo", desc: "Kampung pengrajin anyaman bambu tradisional." },
  { nama: "Blongoran", desc: "Kawasan perkebunan kopi dan tanaman hortikultura." },
  { nama: "Krasak", desc: "Kawasan pemukiman dan pertanian lereng sejuk." },
];

export default function DesaPage() {
  return (
    <main className={styles.main}>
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
          <p className="section-label" style={{ color: "var(--color-accent)" }}>Tentang Desa</p>
          <h1 className={styles.heroTitle}>Profil Desa Polobogo</h1>
          <p className={styles.heroSub}>
            Desa sejuk nan asri di lereng Gunung Merbabu dengan potensi agrowisata, perkebunan kopi, dan semangat wirausaha warga.
          </p>
        </div>
      </section>

      {/* Overview & Quick Stats */}
      <section className="section">
        <div className="container">
          <div className={styles.overviewGrid}>
            <div className={styles.overviewText}>
              <h2 className="section-title">Gambaran Umum</h2>
              <p className={styles.p}>
                Desa Polobogo terletak di Kecamatan Getasan, Kabupaten Semarang, Jawa Tengah. Berada di kawasan lereng Gunung Merbabu pada ketinggian berkisar antara 700 hingga 1.200 meter di atas permukaan laut (mdpl).
              </p>
              <p className={styles.p}>
                Udara yang sejuk, curah hujan yang cukup, serta tanah vulkanis yang subur menjadikan Desa Polobogo sangat potensial untuk komoditas pertanian seperti kopi arabika, lemon California, durian lokal, dan sayur-mayur hortikultura.
              </p>
            </div>

            <div className={styles.statsCard}>
              <h3 className={styles.statsTitle}>Informasi Wilayah</h3>
              <ul className={styles.statsList}>
                <li><span>Kecamatan:</span> <strong>Getasan</strong></li>
                <li><span>Kabupaten:</span> <strong>Semarang</strong></li>
                <li><span>Provinsi:</span> <strong>Jawa Tengah</strong></li>
                <li><span>Ketinggian:</span> <strong>700 – 1.200 mdpl</strong></li>
                <li><span>Jumlah Dusun:</span> <strong>9 Dusun</strong></li>
                <li><span>Komoditas Utama:</span> <strong>Kopi, Lemon, Susu, Sayuran</strong></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9 Dusun Section */}
      <section className="section section--dark">
        <div className="container">
          <p className="section-label" style={{ color: "var(--color-accent)" }}>Wilayah Desa</p>
          <h2 className="section-title section-title--on-dark">9 Dusun di Polobogo</h2>
          <p className={styles.dusunIntro}>
            Setiap dusun memiliki keunikan dan potensi ekonomi lokal masing-masing yang saling melengkapi.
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
              <p className="section-label">Lokasi Geografis</p>
              <h2 className="section-title">Akses & Lokasi</h2>
              <p className={styles.p}>
                Desa Polobogo dapat diakses dengan mudah dari Kota Salatiga maupun Kabupaten Magelang melalui jalur lingkar Merbabu. Suasana pedesaan yang asri membuat perjalanan menuju desa ini sangat menyenangkan.
              </p>
              <div style={{ marginTop: "24px" }}>
                <Link href="/peta" className="btn btn--primary">
                  Lihat Peta UMKM Desa →
                </Link>
              </div>
            </div>

            <div className={styles.iframeWrap}>
              <iframe
                title="Peta Lokasi Desa Polobogo"
                src="https://maps.google.com/maps?q=Polobogo,+Getasan,+Semarang&t=&z=13&ie=UTF8&iwloc=&output=embed"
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
