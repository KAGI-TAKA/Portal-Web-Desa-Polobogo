"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import styles from "./HeroSection.module.css";

const EASE_OUT = [0.25, 0.1, 0.25, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: EASE_OUT, delay },
});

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
        <motion.p className={styles.eyebrow} {...fadeUp(0.10)}>
          <span className={styles.eyebrowDot} />
          Desa Polobogo · Getasan · Semarang
        </motion.p>

        {/* Headline */}
        <motion.h1 className={styles.headline} {...fadeUp(0.22)}>
          Potensi Ekonomi <br />
          <em className={styles.headlineAccent}>Desa Polobogo</em>
        </motion.h1>

        {/* Subheadline */}
        <motion.p className={styles.sub} {...fadeUp(0.34)}>
          Dari agrowisata unggulan, kuliner khas, kerajinan warga, hingga produk pertanian —
          jelajahi seluruh katalog usaha lokal di lereng Gunung Merbabu.
        </motion.p>

        {/* CTAs */}
        <motion.div className={styles.ctas} {...fadeUp(0.46)}>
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
        </motion.div>

        {/* Meta strip */}
        <motion.div className={styles.metaStrip} {...fadeUp(0.56)}>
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
            <span className={styles.metaNum}>±700</span>
            <span className={styles.metaLabel}>mdpl Ketinggian</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollHint} aria-hidden="true">
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
