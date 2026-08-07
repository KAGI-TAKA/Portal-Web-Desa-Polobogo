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

  // Tutup drawer saat navigasi
  useEffect(() => {
    setIsDrawerOpen(false);
  }, [pathname]);

  // Lock body scroll saat drawer terbuka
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
          {/* Logo */}
          <Link href="/" className={styles.logo} aria-label="Portal UMKM Desa Polobogo — Beranda">
            <span className={styles.logoIcon}>☕</span>
            <span>
              Polobogo<span className={styles.logoDot}>.</span>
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
            ☕ Polobogo<span className={styles.logoDot}>.</span>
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
