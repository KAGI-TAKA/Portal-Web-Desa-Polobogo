"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import type { Umkm } from "@/types/umkm";
import { getKategoriInfo } from "@/types/umkm";
import styles from "./UmkmCard.module.css";

type Props = {
  umkm: Umkm;
  variant?: "default" | "featured";
};

function CategoryIcon({ name }: { name: string }) {
  switch (name) {
    case "coffee":
      return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
          <line x1="6" y1="2" x2="6" y2="4"/>
          <line x1="10" y1="2" x2="10" y2="4"/>
          <line x1="14" y1="2" x2="14" y2="4"/>
        </svg>
      );
    case "utensils":
      return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2v20"/>
          <path d="M4 2v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2"/>
          <path d="M8 2v18"/>
        </svg>
      );
    case "sprout":
      return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 20h10"/>
          <path d="M10 20c0-4.3 1.4-7 4-10 1.2 2.5 1.5 5 1 10"/>
          <path d="M14 20a10.5 10.5 0 0 0-4-8 10 10 0 0 0-6 3 10.5 10.5 0 0 0 10 5Z"/>
        </svg>
      );
    case "sparkles":
      return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
        </svg>
      );
    default:
      return (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      );
  }
}

export default function UmkmCard({ umkm, variant = "default" }: Props) {
  const kategori = getKategoriInfo(umkm.kategori);
  const waLink = `https://wa.me/${umkm.kontak_wa}?text=Halo%20${encodeURIComponent(umkm.nama)}%2C%20saya%20menemukan%20usaha%20Anda%20di%20Portal%20UMKM%20Polobogo.`;

  // Fallback jika URL gambar eksternal gagal dimuat (CDN down, expired, dll)
  const FALLBACK_IMG = "/images/kopi-djimpit-main.jpg";
  const [imgSrc, setImgSrc] = useState(
    umkm.foto_url && umkm.foto_url.length > 0 ? umkm.foto_url : FALLBACK_IMG
  );

  return (
    <motion.article
      className={[
        styles.card,
        variant === "featured" ? styles.featured : "",
      ].filter(Boolean).join(" ")}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Foto */}
      <div className={styles.imageWrap}>
        <Image
          src={imgSrc}
          alt={`Foto ${umkm.nama}`}
          fill
          sizes={variant === "featured"
            ? "(max-width: 768px) 100vw, 60vw"
            : "(max-width: 768px) 100vw, 33vw"
          }
          className={styles.image}
          onError={() => setImgSrc(FALLBACK_IMG)}
        />
        {/* Badge kategori dengan ikon SVG */}
        <span className={`${styles.badge} badge badge--${umkm.kategori}`}>
          <CategoryIcon name={kategori.ikonName} />
          {kategori.label}
        </span>
      </div>

      {/* Konten */}
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.dusun}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            Dusun {umkm.dusun}
          </span>
          {umkm.jam_buka && (
            <span className={styles.jam}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              {umkm.jam_buka}–{umkm.jam_tutup}
            </span>
          )}
        </div>

        <h3 className={styles.nama}>{umkm.nama}</h3>
        <p className={styles.tagline}>{umkm.tagline}</p>

        {umkm.pemilik && (
          <p className={styles.pemilik}>oleh {umkm.pemilik}</p>
        )}

        {/* Actions */}
        <div className={styles.actions}>
          {umkm.kontak_wa && (
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--wa btn--sm"
              aria-label={`Hubungi ${umkm.nama} via WhatsApp`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              WhatsApp
            </a>
          )}
          {(umkm.gmaps_url || (umkm.lat && umkm.lng)) && (
            <a
              href={umkm.gmaps_url || `https://maps.google.com/?q=${umkm.lat},${umkm.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline btn--sm"
              aria-label={`Lihat lokasi ${umkm.nama} di Google Maps`}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11"/>
              </svg>
              Lokasi
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
