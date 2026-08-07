import Image from "next/image";
import styles from "./KuncenShowcaseSection.module.css";

export default function KuncenShowcaseSection() {
  const gmapsUrl = "https://maps.google.com/?q=-7.341543061150371,110.4561601401459";

  return (
    <section className={`section ${styles.section}`} aria-label="Sorotan Utama Agrowisata Kuncen">
      <div className="container">
        <div className={styles.card}>
          <div className={styles.grid}>

            {/* Visual & Gallery Column */}
            <div className={styles.visual}>
              <div className={styles.mainImgWrap}>
                <Image
                  src="/images/kuncen-main.jpg"
                  alt="Kebun Lemon California Agrowisata Kuncen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={85}
                  priority
                  className={styles.mainImg}
                />
                <span className={styles.topBadge}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                  Destinasi Utama Agrowisata
                </span>
              </div>

              {/* Thumbnails */}
              <div className={styles.thumbsGrid}>
                <div className={styles.thumbWrap}>
                  <Image
                    src="/images/kuncen-thumb1.jpg"
                    alt="Petik Lemon Organik Kuncen"
                    fill
                    sizes="240px"
                    className={styles.thumbImg}
                  />
                  <span className={styles.thumbLabel}>Petik Lemon Fresh</span>
                </div>
                <div className={styles.thumbWrap}>
                  <Image
                    src="/images/kuncen-thumb2.jpg"
                    alt="Panorama Rawa Pening dari Kuncen"
                    fill
                    sizes="240px"
                    className={styles.thumbImg}
                  />
                  <span className={styles.thumbLabel}>View Rawa Pening &amp; Ungaran</span>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className={styles.content}>
              <p className="section-label" style={{ color: "var(--p-emerald-soft)" }}>Destinasi Spesial</p>
              <h2 className={styles.title}>Agrowisata Lemon &amp; Tani Kuncen</h2>
              <p className={styles.tagline}>
                &quot;Kebun Edukasi Lemon California Organik 20 Hektar di Kaki Gunung Merbabu&quot;
              </p>

              <p className={styles.desc}>
                Agrowisata Kuncen di Dusun Polobogo memadukan keindahan panorama lereng pegunungan dengan pengalaman edukasi pertanian modern. Pengunjung dapat memetik buah lemon segar langsung dari pohonnya, mempelajari metode pertanian organik, hingga menikmati lanskap pegunungan yang sejuk.
              </p>

              {/* Fitur Utama */}
              <ul className={styles.featsList}>
                <li className={styles.featItem}>
                  <span className={styles.featIcon}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 20h10"/>
                      <path d="M10 20c0-4.3 1.4-7 4-10 1.2 2.5 1.5 5 1 10"/>
                      <path d="M14 20a10.5 10.5 0 0 0-4-8 10 10 0 0 0-6 3 10.5 10.5 0 0 0 10 5Z"/>
                    </svg>
                  </span>
                  <div>
                    <strong>Petik Lemon Fresh Organik:</strong> Bebas pestisida kimia, petik langsung dari pohon.
                  </div>
                </li>

                <li className={styles.featItem}>
                  <span className={styles.featIcon}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
                      <line x1="8" y1="2" x2="8" y2="18"/>
                      <line x1="16" y1="6" x2="16" y2="22"/>
                    </svg>
                  </span>
                  <div>
                    <strong>Panorama 360° Merbabu:</strong> Pemandangan Rawa Pening &amp; Gunung Ungaran.
                  </div>
                </li>

                <li className={styles.featItem}>
                  <span className={styles.featIcon}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  </span>
                  <div>
                    <strong>Fasilitas Edukasi &amp; Resto:</strong> Gazebo, resto olahan lemon, embung, outbound &amp; camping.
                  </div>
                </li>
              </ul>

              {/* Actions (Tanpa WhatsApp) */}
              <div className={styles.actions}>
                <a
                  href={gmapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                  </svg>
                  Petunjuk Rute Google Maps →
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
