import { Suspense } from "react";
import type { Metadata } from "next";
import { getUmkmData } from "@/lib/getUmkmData";
import DirekstoriClient from "@/components/umkm/DirekstoriClient";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Direktori UMKM",
  description:
    "Jelajahi seluruh UMKM lokal di Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Cari produk kopi, agrowisata, kuliner, dan kerajinan tangan.",
};

export const revalidate = 300;

export default async function DirektoriPage() {
  const umkmList = await getUmkmData();

  return (
    <main className={styles.main}>
      {/* Page Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <p className="section-label">Katalog Usaha Lokal</p>
          <h1 className="section-title">Direktori UMKM Polobogo</h1>
          <p className={styles.headerSub}>
            Temukan dan dukung produk-produk asli karya warga Desa Polobogo, lereng Gunung Merbabu.
          </p>
        </div>
      </section>

      {/* Directory Content */}
      <section className="section--sm">
        <div className="container">
          <Suspense fallback={<div className="skeleton" style={{ height: "400px", borderRadius: "16px" }} />}>
            <DirekstoriClient umkmList={umkmList} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
