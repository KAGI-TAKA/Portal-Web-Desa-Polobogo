import MapLoadingSpinner from "@/components/map/MapLoadingSpinner";
import styles from "./page.module.css";

export default function PetaLoading() {
  return (
    <main className={styles.main}>
      {/* Page Header Skeleton */}
      <section className={styles.headerSection}>
        <div className="container">
          <div className="skeleton" style={{ width: 110, height: 14, borderRadius: 6, marginBottom: 12 }} />
          <div className="skeleton" style={{ width: 320, height: 36, borderRadius: 8, marginBottom: 12 }} />
          <div className="skeleton" style={{ width: 480, height: 16, borderRadius: 6 }} />
        </div>
      </section>

      {/* Map area skeleton */}
      <section style={{ paddingTop: "var(--p-sp-4)", paddingBottom: "var(--p-sp-6)" }}>
        <div className="container">
          <MapLoadingSpinner />
        </div>
      </section>
    </main>
  );
}
