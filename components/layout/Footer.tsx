import Link from "next/link";
import styles from "./Footer.module.css";

const FOOTER_LINKS = [
  { href: "/",          label: "Beranda" },
  { href: "/peta",      label: "Peta UMKM" },
  { href: "/direktori", label: "Direktori Usaha" },
  { href: "/desa",      label: "Profil Desa" },
  { href: "/tentang",   label: "Tentang Portal" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>

          {/* Kolom 1: Identitas Portal */}
          <div className={styles.brand}>
            <div className={styles.brandLogo}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--p-sage-soft)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/>
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
                <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/>
                <path d="M2 7h20"/>
              </svg>
              <span className={styles.brandName}>
                Portal UMKM Polobogo
              </span>
            </div>
            <p className={styles.brandTagline}>
              Direktori resmi pelaku usaha Desa Polobogo, Kecamatan Getasan,
              Kabupaten Semarang — memajukan produk lokal di lereng Gunung Merbabu.
            </p>
          </div>

          {/* Kolom 2: Navigasi */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Navigasi Situs</h3>
            <ul className={styles.colLinks}>
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.colLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: KKN UNNES 16 */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Inisiatif Proyek</h3>
            <div className={styles.kknInfo}>
              <div className={styles.kknBadge}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--p-sage-soft)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
                <div>
                  <p className={styles.kknTitle}>KKN GIAT 16 UNNES 2026</p>
                  <p className={styles.kknSub}>Universitas Negeri Semarang</p>
                </div>
              </div>
              <p className={styles.kknDesc}>
                Portal ini dikembangkan sebagai bagian dari program pengabdian masyarakat
                dan digitalisasi UMKM Desa Polobogo.
              </p>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © 2026 Portal UMKM Desa Polobogo · KKN GIAT 16 UNNES
          </p>
          <p className={styles.disclaimer}>
            Data bersumber dari pemetaan lapangan · Juli 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
