import Link from "next/link";
import Image from "next/image";
import styles from "./AboutSnippet.module.css";

export default function AboutSnippet() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.grid}>
          {/* Teks */}
          <div className={`${styles.text} reveal`}>
            <p className="section-label">Mengenal Polobogo</p>
            <h2 className="section-title">
              Desa Asri di Lereng<br />Gunung Merbabu
            </h2>
            <p className={styles.desc}>
              Desa Polobogo terletak di Kecamatan Getasan, Kabupaten Semarang,
              pada ketinggian sekitar 700 meter di atas permukaan laut.
              Dengan udara sejuk dan tanah vulkanis yang subur, desa ini
              menjadi rumah bagi petani kopi arabika, kebun lemon, durian lokal, peternakan sapi perah, dan UMKM warga.
            </p>
            <p className={styles.desc}>
              Potensi agrowisata dan produk khas desa terus berkembang,
              didukung oleh komunitas warga yang kuat dan semangat wirausaha lokal.
            </p>
            <div className={styles.actions}>
              <Link href="/desa" className="btn btn--primary">
                Profil Desa Selengkapnya
              </Link>
              <Link href="/tentang" className="btn btn--ghost">
                Tentang Portal →
              </Link>
            </div>
          </div>

          {/* Gambar kolase */}
          <div className={`${styles.images} reveal reveal--delay-2`}>
            <div className={styles.imgMain}>
              <Image
                src="/images/desa-hero.jpg"
                alt="Pemandangan Desa Polobogo dari atas"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className={styles.img}
              />
            </div>
            {/* Overlapping badge */}
            <div className={styles.badge}>
              <span className={styles.badgeNum}>±700</span>
              <span className={styles.badgeLabel}>mdpl</span>
              <span className={styles.badgeSub}>Lereng Merbabu</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
