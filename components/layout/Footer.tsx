import Link from "next/link";
import styles from "./Footer.module.css";

const FOOTER_LINKS = [
  { href: "/",          label: "Beranda" },
  { href: "/peta",      label: "Peta UMKM" },
  { href: "/direktori", label: "Direktori" },
  { href: "/desa",      label: "Profil Desa" },
  { href: "/tentang",   label: "Tentang" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>

          {/* Kolom 1: Identitas Portal */}
          <div className={styles.brand}>
            <div className={styles.brandLogo}>
              <span className={styles.brandIcon}>☕</span>
              <span className={styles.brandName}>
                Polobogo<span className={styles.brandDot}>.</span>
              </span>
            </div>
            <p className={styles.brandTagline}>
              Portal UMKM resmi Desa Polobogo, Kecamatan Getasan,
              Kabupaten Semarang — memajukan ekonomi lokal lereng Gunung Merbabu.
            </p>
          </div>

          {/* Kolom 2: Navigasi */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Halaman</h3>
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
            <h3 className={styles.colTitle}>Tentang Proyek</h3>
            <div className={styles.kknInfo}>
              <div className={styles.kknBadge}>
                <span className={styles.kknIcon}>🎓</span>
                <div>
                  <p className={styles.kknTitle}>KKN GIAT 16 UNNES 2026</p>
                  <p className={styles.kknSub}>Universitas Negeri Semarang</p>
                </div>
              </div>
              <p className={styles.kknDesc}>
                Portal ini dikembangkan sebagai bagian dari program
                Kuliah Kerja Nyata pengabdian masyarakat di Desa Polobogo.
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
            Data bersumber dari survei lapangan · Juli 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
