"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./BottomNav.module.css";

const BOTTOM_NAV_ITEMS = [
  { href: "/",          label: "Beranda",   icon: "🏠" },
  { href: "/peta",      label: "Peta",      icon: "🗺️" },
  { href: "/direktori", label: "Direktori", icon: "📋" },
  { href: "/desa",      label: "Desa",      icon: "🏡" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Navigasi bawah">
      {BOTTOM_NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={[styles.item, isActive ? styles.active : ""].join(" ")}
            aria-current={isActive ? "page" : undefined}
          >
            <span className={styles.icon} aria-hidden="true">
              {item.icon}
            </span>
            <span className={styles.label}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
