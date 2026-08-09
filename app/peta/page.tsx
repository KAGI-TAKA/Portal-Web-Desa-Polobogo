import type { Metadata } from "next";
import { getUmkmData } from "@/lib/getUmkmData";
import MapSectionClient from "@/components/map/MapSectionClient";
import styles from "./page.module.css";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Peta UMKM Polobogo",
  description:
    "Peta interaktif sebaran lokasi UMKM Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Cari lokasi usaha langsung di peta dengan koordinat presisi.",
  alternates: {
    canonical: "https://umkm-polobogo.vercel.app/peta",
  },
  openGraph: {
    title: "Peta Interaktif UMKM Desa Polobogo — Getasan, Semarang",
    description:
      "Peta geografis sebaran lokasi UMKM & potensi desa di Desa Polobogo, lereng Gunung Merbabu. Dilengkapi navigasi rute Google Maps.",
    url: "https://umkm-polobogo.vercel.app/peta",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Peta Interaktif UMKM Desa Polobogo",
      },
    ],
  },
};

export const revalidate = 300;

export default async function PetaPage() {
  const umkmList = await getUmkmData();

  const mapSchema = {
    "@context": "https://schema.org",
    "@type": "Map",
    name: "Peta Interaktif Sebaran UMKM Desa Polobogo",
    description:
      "Peta pemetaan lokasi 9 dusun dan titik-titik usaha UMKM Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang.",
    url: "https://umkm-polobogo.vercel.app/peta",
    spatialCoverage: {
      "@type": "Place",
      name: "Desa Polobogo",
      geo: {
        "@type": "GeoCoordinates",
        latitude: -7.3508,
        longitude: 110.4552,
      },
    },
  };

  return (
    <main className={styles.main}>
      <JsonLd data={mapSchema} />

      {/* Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <p className="section-label">Peta Interaktif</p>
          <h1 className="section-title">Sebaran Usaha Desa Polobogo</h1>
          <p className={styles.headerSub}>
            Klik marker pada peta untuk melihat detail UMKM dan petunjuk arah langsung ke lokasi via Google Maps.
          </p>
        </div>
      </section>

      {/* Map Section */}
      <section className="section--sm">
        <div className="container">
          <MapSectionClient umkmList={umkmList} />

          {/* Map Footer Note */}
          <div className={styles.noteBox}>
            <p className={styles.noteText}>
              💡 <strong>Petunjuk:</strong> Klik salah satu penanda (marker) di peta untuk melihat profil singkat UMKM dan membuka rute navigasi di Google Maps.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
