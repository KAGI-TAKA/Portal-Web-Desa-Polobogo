import styles from "./page.module.css";

export default function DirektoriLoading() {
  return (
    <main className={styles.main}>
      {/* Page Header Skeleton */}
      <section className={styles.headerSection}>
        <div className="container">
          <div className="skeleton" style={{ width: 100, height: 14, borderRadius: 6, marginBottom: 12 }} />
          <div className="skeleton" style={{ width: 280, height: 36, borderRadius: 8, marginBottom: 12 }} />
          <div className="skeleton" style={{ width: 360, height: 16, borderRadius: 6 }} />
        </div>
      </section>

      {/* Filter bar skeleton */}
      <section style={{ paddingTop: "var(--p-sp-4)", paddingBottom: "var(--p-sp-6)" }}>
        <div className="container">
          <div style={{ display: "flex", gap: "var(--p-sp-3)", flexWrap: "wrap", marginBottom: "var(--p-sp-6)" }}>
            {[80, 100, 90, 110, 85, 95].map((w, i) => (
              <div
                key={i}
                className="skeleton"
                style={{ width: w, height: 36, borderRadius: 20 }}
              />
            ))}
          </div>

          {/* Card grid skeleton */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "var(--p-sp-5)",
          }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="skeleton"
                style={{
                  height: 320,
                  borderRadius: 16,
                  animationDelay: `${i * 80}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
