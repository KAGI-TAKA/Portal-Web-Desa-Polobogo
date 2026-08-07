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
        <div className={styles.grain} aria-hidden="true" />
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
          Potensi Ekonomi <br />
          <em className={styles.headlineAccent}>Desa Polobogo</em>
        </h1>

        {/* Subheadline netral untuk semua kategori usaha */}
        <p className={styles.sub}>
          Dari agrowisata unggulan, kuliner khas, kerajinan warga, hingga produk pertanian —
          jelajahi seluruh katalog usaha lokal di lereng Gunung Merbabu.
        </p>

        {/* CTAs */}
        <div className={styles.ctas}>
          <Link href="/peta" className="btn btn--primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
              <line x1="8" y1="2" x2="8" y2="18"/>
              <line x1="16" y1="6" x2="16" y2="22"/>
            </svg>
            Jelajahi Peta UMKM
          </Link>
          <Link href="/direktori" className="btn btn--outline-light">
            Lihat Katalog Direktori
          </Link>
        </div>

        {/* Meta strip */}
        <div className={styles.metaStrip}>
          <div className={styles.metaItem}>
            <span className={styles.metaNum}>9</span>
            <span className={styles.metaLabel}>Dusun Wilayah</span>
          </div>
          <div className={styles.metaDivider} aria-hidden="true" />
          <div className={styles.metaItem}>
            <span className={styles.metaNum}>5</span>
            <span className={styles.metaLabel}>Kategori Usaha</span>
          </div>
          <div className={styles.metaDivider} aria-hidden="true" />
          <div className={styles.metaItem}>
            <span className={styles.metaNum}>1.200+</span>
            <span className={styles.metaLabel}>mdpl Ketinggian</span>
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
