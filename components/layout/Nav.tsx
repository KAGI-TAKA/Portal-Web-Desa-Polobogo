"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import styles from "./Nav.module.css";

const NAV_LINKS = [
  { href: "/",          label: "Beranda" },
  { href: "/peta",      label: "Peta UMKM" },
  { href: "/direktori", label: "Direktori" },
  { href: "/desa",      label: "Profil Desa" },
  { href: "/tentang",   label: "Tentang" },
];

export default function Nav() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled]     = useState(false);
  const [isHidden, setIsHidden]         = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastScrollY, setLastScrollY]   = useState(0);

  const handleScroll = useCallback(() => {
    const currentY = window.scrollY;
    setIsScrolled(currentY > 20);
    setIsHidden(currentY > lastScrollY && currentY > 80);
    setLastScrollY(currentY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isDrawerOpen]);

  const navClass = [
    styles.nav,
    isScrolled ? styles.scrolled : "",
    isHidden   ? styles.hidden   : "",
  ].filter(Boolean).join(" ");

  return (
    <>
      <header className={navClass} role="banner">
        <div className={styles.inner}>
          {/* Logo Brand */}
          <Link href="/" className={styles.logo} aria-label="Portal UMKM Polobogo — Beranda">
            <svg className={styles.logoIconSvg} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/>
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
              <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/>
              <path d="M2 7h20"/>
            </svg>
            <span className={styles.logoText}>Portal UMKM Polobogo</span>
          </Link>

          {/* Desktop Links */}
          <nav className={styles.desktopLinks} aria-label="Navigasi utama">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={[
                      styles.link,
                      pathname === link.href ? styles.linkActive : "",
                    ].filter(Boolean).join(" ")}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Hamburger (mobile) */}
          <button
            className={styles.hamburger}
            onClick={() => setIsDrawerOpen((v) => !v)}
            aria-label={isDrawerOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-drawer"
          >
            <span className={[styles.bar, isDrawerOpen ? styles.barOpen1 : ""].join(" ")} />
            <span className={[styles.bar, isDrawerOpen ? styles.barOpen2 : ""].join(" ")} />
            <span className={[styles.bar, isDrawerOpen ? styles.barOpen3 : ""].join(" ")} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer — AnimatePresence for smooth enter/exit */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Overlay */}
            <motion.div
              id="mobile-drawer-overlay"
              className={styles.drawerOverlay}
              style={{ pointerEvents: "auto" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setIsDrawerOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.nav
              id="mobile-drawer"
              className={styles.drawer}
              aria-label="Menu mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.30, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className={styles.drawerHeader}>
                <span className={styles.drawerLogo}>Portal UMKM Polobogo</span>
                <button
                  className={styles.drawerClose}
                  onClick={() => setIsDrawerOpen(false)}
                  aria-label="Tutup menu"
                >
                  ✕
                </button>
              </div>
              <ul className={styles.drawerLinks}>
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsDrawerOpen(false)}
                      className={[
                        styles.drawerLink,
                        pathname === link.href ? styles.drawerLinkActive : "",
                      ].filter(Boolean).join(" ")}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className={styles.drawerFooter}>
                <p>Portal UMKM Desa Polobogo</p>
                <p>KKN GIAT 16 UNNES 2026</p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
