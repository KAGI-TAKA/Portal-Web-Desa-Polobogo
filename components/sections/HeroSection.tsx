import Image from "next/image";
import Link from "next/link";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero} aria-label="Hero — Portal UMKM Desa Polobogo">
      {/* Background Image */}
      <div className={styles.bg}>
        <Image
          src="/images/hero-bg.jpg"
          alt="Pemandangan Desa Polobogo lereng Gunung Merbabu"
          fill
          priority
          quality={85}
          sizes="100vw"
          className={styles.bgImage}
        />
        {/* Grain texture overlay */}
        <div className={styles.grain} aria-hidden="true" />
        {/* Gradient overlay */}
        <div className={styles.overlay} aria-hidden="true" />
      </div>

      {/* Content */}
      <div className={`container ${styles.content}`}>
        {/* Eyebrow */}
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowDot} />
          Desa Polobogo · Getasan · Semarang
        </p>

        {/* Headline */}
        <h1 className={styles.headline}>
          Potensi Lokal <br />
          <em className={styles.headlineAccent}>Desa Polobogo</em>
        </h1>

        {/* Subheadline */}
        <p className={styles.sub}>
          Dari agrowisata lemon Kuncen, kopi petik merah Kebonpete,
          hingga kerajinan tangan warga — temukan UMKM unggulan
          Desa Polobogo di satu portal.
        </p>

        {/* CTAs */}
        <div className={styles.ctas}>
          <Link href="/peta" className="btn btn--primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
            </svg>
            Jelajahi Peta
          </Link>
          <Link href="/direktori" className="btn btn--outline-light">
            Lihat Direktori UMKM
          </Link>
        </div>

        {/* Meta strip */}
        <div className={styles.metaStrip}>
          <div className={styles.metaItem}>
            <span className={styles.metaNum}>9</span>
            <span className={styles.metaLabel}>Dusun</span>
          </div>
          <div className={styles.metaDivider} aria-hidden="true" />
          <div className={styles.metaItem}>
            <span className={styles.metaNum}>5</span>
            <span className={styles.metaLabel}>Kategori Usaha</span>
          </div>
          <div className={styles.metaDivider} aria-hidden="true" />
          <div className={styles.metaItem}>
            <span className={styles.metaNum}>1.200+</span>
            <span className={styles.metaLabel}>mdpl</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollHint} aria-hidden="true">
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
