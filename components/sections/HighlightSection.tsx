import Link from "next/link";
import type { Umkm } from "@/types/umkm";
import UmkmCard from "@/components/umkm/UmkmCard";
import styles from "./HighlightSection.module.css";

type Props = { umkmList: Umkm[] };

export default function HighlightSection({ umkmList }: Props) {
  // Filter out Agrowisata Kuncen agar tidak dobel/duplikat dengan KuncenShowcaseSection di atasnya
  const regularUmkmList = umkmList.filter(
    (u) =>
      !u.nama.toLowerCase().includes("kuncen") &&
      !u.id.toLowerCase().includes("kuncen")
  );

  // Ambil hingga 6 UMKM reguler untuk ditampilkan di grid beranda
  const displayItems = regularUmkmList.slice(0, 6);

  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.header}>
          <div>
            <p className="section-label">Katalog Usaha Lokal</p>
            <h2 className="section-title">UMKM Pilihan Warga</h2>
            <p className={styles.headerSub}>
              Jelajahi beragam produk pertanian, kuliner, kerajinan, dan jasa buatan warga Desa Polobogo.
            </p>
          </div>
          <Link href="/direktori" className={`btn btn--outline ${styles.seeAll}`}>
            Lihat Semua Direktori →
          </Link>
        </div>

        {/* Scalable Grid System — Menampung N UMKM secara fleksibel */}
        {displayItems.length > 0 ? (
          <div className={styles.grid}>
            {displayItems.map((item, index) => (
              <div key={item.id} className="reveal" style={{ transitionDelay: `${index * 80}ms` }}>
                <UmkmCard umkm={item} />
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "40px 0", color: "var(--color-text-subtle)" }}>
            Belum ada UMKM reguler lainnya. Tambahkan baris baru di Google Sheets.
          </div>
        )}

        {/* Bottom Call to Action */}
        <div className={styles.bottomCta}>
          <div className={styles.ctaContent}>
            <h3 className={styles.ctaTitle}>Ingin Usaha Anda Ditampilkan di Portal Ini?</h3>
            <p className={styles.ctaDesc}>
              Daftarkan UMKM Desa Polobogo Anda ke direktori digital ini secara gratis.
            </p>
          </div>
          <a
            href="https://wa.me/6283842082976?text=Halo%2C%20saya%20ingin%20mendaftarkan%20UMKM%20saya%20ke%20Portal%20Polobogo."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            Daftarkan UMKM Sekarang
          </a>
        </div>
      </div>
    </section>
  );
}
