"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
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
  const [isScrolled, setIsScrolled]   = useState(false);
  const [isHidden, setIsHidden]       = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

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
    setIsDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isDrawerOpen]);

  const navClass = [
    styles.nav,
    isScrolled  ? styles.scrolled  : "",
    isHidden    ? styles.hidden    : "",
  ].filter(Boolean).join(" ");

  return (
    <>
      <header className={navClass} role="banner">
        <div className={styles.inner}>
          {/* Logo Brand tanpa ikon cangkir kopi */}
          <Link href="/" className={styles.logo} aria-label="Portal UMKM Polobogo — Beranda">
            <svg className={styles.logoIconSvg} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/>
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
              <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/>
              <path d="M2 7h20"/>
            </svg>
            <span className={styles.logoText}>
              Portal UMKM Polobogo
            </span>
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

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={[styles.drawerOverlay, isDrawerOpen ? styles.drawerOverlayOpen : ""].join(" ")}
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden={!isDrawerOpen}
      />
      <nav
        className={[styles.drawer, isDrawerOpen ? styles.drawerOpen : ""].join(" ")}
        aria-label="Menu mobile"
        aria-hidden={!isDrawerOpen}
      >
        <div className={styles.drawerHeader}>
          <span className={styles.drawerLogo}>
            Portal UMKM Polobogo
          </span>
          <button
            className={styles.drawerClose}
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Tutup menu"
          >
            ✕
          </button>
        </div>
        <ul className={styles.drawerLinks}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={[
                  styles.drawerLink,
                  pathname === link.href ? styles.drawerLinkActive : "",
                ].filter(Boolean).join(" ")}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.drawerFooter}>
          <p>Portal UMKM Desa Polobogo</p>
          <p>KKN GIAT 16 UNNES 2026</p>
        </div>
      </nav>
    </>
  );
}
