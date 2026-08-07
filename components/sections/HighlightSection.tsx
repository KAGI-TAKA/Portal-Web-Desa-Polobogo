import Link from "next/link";
import Image from "next/image";
import type { Umkm } from "@/types/umkm";
import styles from "./HighlightSection.module.css";

type Props = { umkmList: Umkm[] };

export default function HighlightSection({ umkmList }: Props) {
  const featured = umkmList[0];

  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.header}>
          <div>
            <p className="section-label">UMKM Unggulan</p>
            <h2 className="section-title">Produk Lokal<br />yang Bisa Anda Temukan</h2>
          </div>
          <Link href="/direktori" className={`btn btn--outline ${styles.seeAll}`}>
            Lihat Semua →
          </Link>
        </div>

        {/* Bento Grid */}
        <div className={styles.bento}>
          {/* Card Besar — Kopi Djimpit Featured */}
          {featured && (
            <article className={`${styles.bentoFeatured} reveal`}>
              <div className={styles.featuredImage}>
                <Image
                  src={featured.foto_url || "/images/kopi-djimpit-main.jpg"}
                  alt={`Foto ${featured.nama}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  quality={85}
                  className={styles.featuredImg}
                />
                <div className={styles.featuredOverlay} />

                {/* Badge */}
                <span className={`badge badge--${featured.kategori} ${styles.featuredBadge}`}>
                  ☕ Kopi & Minuman
                </span>

                {/* Content overlay */}
                <div className={styles.featuredContent}>
                  <p className={styles.featuredDusun}>📍 {featured.dusun}</p>
                  <h3 className={styles.featuredNama}>{featured.nama}</h3>
                  <p className={styles.featuredTagline}>{featured.tagline}</p>
                  <div className={styles.featuredActions}>
                    <Link
                      href="/direktori"
                      className="btn btn--outline-light btn--sm"
                    >
                      Lihat Detail →
                    </Link>
                    {featured.kontak_wa && (
                      <a
                        href={`https://wa.me/${featured.kontak_wa}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--wa btn--sm"
                      >
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Card Kanan — Tentang Singkat */}
          <div className={styles.bentoRight}>
            {/* Info Card */}
            <article className={`${styles.infoCard} reveal reveal--delay-1`}>
              <span className={styles.infoIcon}>🗺️</span>
              <h3 className={styles.infoTitle}>Peta Sebaran UMKM</h3>
              <p className={styles.infoDesc}>
                Temukan lokasi UMKM secara visual di peta interaktif. 
                Klik marker untuk melihat detail dan buka navigasi ke lokasi.
              </p>
              <Link href="/peta" className="btn btn--primary btn--sm">
                Buka Peta →
              </Link>
            </article>

            {/* Daftarkan CTA Card */}
            <article className={`${styles.ctaCard} reveal reveal--delay-2`}>
              <div className={styles.ctaIcon}>✨</div>
              <h3 className={styles.ctaTitle}>Punya usaha di Polobogo?</h3>
              <p className={styles.ctaDesc}>
                Daftarkan UMKM Anda ke portal ini agar mudah ditemukan
                oleh masyarakat dan wisatawan.
              </p>
              <a
                href="https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20mendaftarkan%20UMKM%20saya%20ke%20Portal%20Polobogo."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--sm"
              >
                Daftarkan Sekarang
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
