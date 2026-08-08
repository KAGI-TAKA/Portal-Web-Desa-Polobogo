import styles from "./MapLoadingSpinner.module.css";

export default function MapLoadingSpinner() {
  return (
    <div className={styles.wrapper} role="status" aria-label="Memuat peta interaktif…">
      {/* Pulsing map placeholder */}
      <div className={styles.mapPlaceholder}>
        {/* Animated concentric rings */}
        <div className={styles.rings}>
          <span className={styles.ring} style={{ animationDelay: "0ms" }} />
          <span className={styles.ring} style={{ animationDelay: "300ms" }} />
          <span className={styles.ring} style={{ animationDelay: "600ms" }} />
        </div>
        {/* Pin icon */}
        <div className={styles.pin}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
      </div>

      {/* Loading dots */}
      <p className={styles.label}>
        Memuat Peta Interaktif
        <span className={styles.dots}>
          <span style={{ animationDelay: "0ms" }}>.</span>
          <span style={{ animationDelay: "200ms" }}>.</span>
          <span style={{ animationDelay: "400ms" }}>.</span>
        </span>
      </p>

      {/* Skeleton marker list */}
      <div className={styles.skeletonList}>
        {[0, 1, 2].map((i) => (
          <div key={i} className={styles.skeletonItem} style={{ animationDelay: `${i * 120}ms` }}>
            <div className={styles.skeletonDot} />
            <div className={styles.skeletonText}>
              <div className={styles.skeletonLine} style={{ width: `${60 + i * 20}px` }} />
              <div className={styles.skeletonLineShort} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
