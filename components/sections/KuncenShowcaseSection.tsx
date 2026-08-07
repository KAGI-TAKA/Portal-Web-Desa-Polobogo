import Image from "next/image";
import styles from "./KuncenShowcaseSection.module.css";

export default function KuncenShowcaseSection() {
  const waLink =
    "https://wa.me/6285511223344?text=Halo%20Agrowisata%20Kuncen%2C%20saya%20tertarik%20untuk%20berkunjung%2Freservasi.";
  const gmapsUrl = "https://maps.google.com/?q=-7.3508,110.4552";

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

              {/* Actions */}
              <div className={styles.actions}>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--wa"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Reservasi WhatsApp
                </a>
                <a
                  href={gmapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                  </svg>
                  Petunjuk Google Maps
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
