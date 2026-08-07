import Link from "next/link";
import Image from "next/image";
import type { Umkm } from "@/types/umkm";
import { KATEGORI_CONFIG } from "@/types/umkm";
import styles from "./HighlightSection.module.css";

type Props = { umkmList: Umkm[] };

function UmkmMiniCard({ umkm }: { umkm: Umkm }) {
  const kategori = KATEGORI_CONFIG[umkm.kategori];
  return (
    <article className={styles.miniCard}>
      <div className={styles.miniImage}>
        <Image
          src={umkm.foto_url}
          alt={`Foto ${umkm.nama}`}
          fill
          sizes="120px"
          className={styles.miniImg}
        />
      </div>
      <div className={styles.miniBody}>
        <span className={`badge badge--${umkm.kategori} ${styles.miniBadge}`}>
          {kategori.ikon} {kategori.label}
        </span>
        <h4 className={styles.miniNama}>{umkm.nama}</h4>
        <p className={styles.miniTagline}>{umkm.tagline}</p>
        <p className={styles.miniMeta}>📍 {umkm.dusun} · {umkm.hari}</p>
      </div>
    </article>
  );
}

export default function HighlightSection({ umkmList }: Props) {
  // Kuncen (pertanian/agrowisata) diutamakan sebagai featured — kontribusi ekonomi terbesar
  const kuncen = umkmList.find((u) => u.id === "umkm-001") || umkmList[0];
  const others  = umkmList.filter((u) => u.id !== kuncen?.id);

  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.header}>
          <div>
            <p className="section-label">UMKM Unggulan</p>
            <h2 className="section-title">
              Dua Andalan<br />Desa Polobogo
            </h2>
          </div>
          <Link href="/direktori" className={`btn btn--outline ${styles.seeAll}`}>
            Lihat Direktori →
          </Link>
        </div>

        {/* Bento Grid */}
        <div className={styles.bento}>

          {/* Card Besar — Agrowisata Kuncen (featured: kontribusi terbesar) */}
          {kuncen && (
            <article className={`${styles.bentoFeatured} reveal`}>
              <div className={styles.featuredImage}>
                <Image
                  src={kuncen.foto_url}
                  alt={`Foto ${kuncen.nama}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  quality={85}
                  className={styles.featuredImg}
                />
                <div className={styles.featuredOverlay} />

                {/* Label unggulan */}
                <div className={styles.featuredStar}>⭐ Unggulan Desa</div>

                {/* Badge kategori */}
                <span className={`badge badge--${kuncen.kategori} ${styles.featuredBadge}`}>
                  {KATEGORI_CONFIG[kuncen.kategori].ikon} {KATEGORI_CONFIG[kuncen.kategori].label}
                </span>

                {/* Content overlay */}
                <div className={styles.featuredContent}>
                  <p className={styles.featuredDusun}>📍 {kuncen.dusun} · {kuncen.hari}</p>
                  <h3 className={styles.featuredNama}>{kuncen.nama}</h3>
                  <p className={styles.featuredTagline}>{kuncen.tagline}</p>
                  <div className={styles.featuredActions}>
                    <Link href="/direktori" className="btn btn--outline-light btn--sm">
                      Lihat Detail →
                    </Link>
                    {kuncen.kontak_wa && (
                      <a
                        href={`https://wa.me/${kuncen.kontak_wa}`}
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

          {/* Kolom kanan */}
          <div className={styles.bentoRight}>

            {/* Card UMKM lainnya (Kopi Djimpit) */}
            {others.slice(0, 1).map((u, i) => (
              <article key={u.id} className={`${styles.secondCard} reveal reveal--delay-${i + 1}`}>
                <div className={styles.secondImage}>
                  <Image
                    src={u.foto_url}
                    alt={`Foto ${u.nama}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    quality={80}
                    className={styles.featuredImg}
                  />
                  <div className={styles.featuredOverlay} />
                  <span className={`badge badge--${u.kategori} ${styles.featuredBadge}`}>
                    {KATEGORI_CONFIG[u.kategori].ikon} {KATEGORI_CONFIG[u.kategori].label}
                  </span>
                  <div className={`${styles.featuredContent} ${styles.secondContent}`}>
                    <p className={styles.featuredDusun}>📍 {u.dusun}</p>
                    <h3 className={`${styles.featuredNama} ${styles.secondNama}`}>{u.nama}</h3>
                    <p className={styles.featuredTagline}>{u.tagline}</p>
                    {u.kontak_wa && (
                      <a
                        href={`https://wa.me/${u.kontak_wa}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--wa btn--sm"
                        style={{marginTop: "8px", width: "fit-content"}}
                      >
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}

            {/* Daftarkan CTA Card */}
            <article className={`${styles.ctaCard} reveal reveal--delay-2`}>
              <div className={styles.ctaIcon}>✨</div>
              <h3 className={styles.ctaTitle}>Punya usaha di Polobogo?</h3>
              <p className={styles.ctaDesc}>
                Daftarkan UMKM Anda ke portal ini agar mudah ditemukan
                oleh masyarakat dan wisatawan lereng Merbabu.
              </p>
              <a
                href="https://wa.me/6283842082976?text=Halo%2C%20saya%20ingin%20mendaftarkan%20UMKM%20saya%20ke%20Portal%20Polobogo."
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
