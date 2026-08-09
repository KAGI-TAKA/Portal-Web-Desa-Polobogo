import { Suspense } from "react";
import type { Metadata } from "next";
import { getUmkmData } from "@/lib/getUmkmData";
import DirekstoriClient from "@/components/umkm/DirekstoriClient";
import styles from "./page.module.css";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Direktori UMKM",
  description:
    "Jelajahi seluruh UMKM lokal di Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Cari produk kopi, agrowisata, kuliner, kerajinan, dan jasa warga.",
  alternates: {
    canonical: "https://umkm-polobogo.vercel.app/direktori",
  },
  openGraph: {
    title: "Direktori UMKM Desa Polobogo — Kecamatan Getasan, Kabupaten Semarang",
    description:
      "Katalog lengkap usaha mikro, kecil, dan menengah Desa Polobogo. Temukan Kopi Djimpit, Agrowisata Kuncen, Boemisora, dan produk lokal lainnya.",
    url: "https://umkm-polobogo.vercel.app/direktori",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Katalog Direktori UMKM Desa Polobogo",
      },
    ],
  },
};

export const revalidate = 300;

export default async function DirektoriPage() {
  const umkmList = await getUmkmData();

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Direktori Lengkap UMKM Desa Polobogo",
    description:
      "Katalog seluruh produk dan usaha warga Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang.",
    itemListElement: umkmList.map((umkm, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "LocalBusiness",
        name: umkm.nama,
        description: umkm.tagline || umkm.cerita,
        address: {
          "@type": "PostalAddress",
          streetAddress: `Dusun ${umkm.dusun}`,
          addressLocality: "Desa Polobogo",
          addressRegion: "Kecamatan Getasan, Kabupaten Semarang",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: umkm.lat,
          longitude: umkm.lng,
        },
      },
    })),
  };

  return (
    <main className={styles.main}>
      <JsonLd data={itemListSchema} />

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
