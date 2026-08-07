import type { Metadata } from "next";
import { getUmkmData } from "@/lib/getUmkmData";
import MapSectionClient from "@/components/map/MapSectionClient";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Peta UMKM Polobogo",
  description:
    "Peta interaktif sebaran lokasi UMKM Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Cari lokasi usaha langsung di peta.",
};

export const revalidate = 300;

export default async function PetaPage() {
  const umkmList = await getUmkmData();

  return (
    <main className={styles.main}>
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
