"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Umkm, KategoriUmkm } from "@/types/umkm";
import { KATEGORI_CONFIG, DUSUN_LIST } from "@/types/umkm";
import UmkmCard from "@/components/umkm/UmkmCard";
import styles from "./DirekstoriClient.module.css";

type Props = { umkmList: Umkm[] };

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function DirekstoriClient({ umkmList }: Props) {
  const router       = useRouter();
  const searchParams = useSearchParams();

  const [query,    setQuery]    = useState(searchParams.get("q")        || "");
  const [kategori, setKategori] = useState(searchParams.get("kategori") || "");
  const [dusun,    setDusun]    = useState(searchParams.get("dusun")    || "");

  const debouncedQuery = useDebounce(query, 300);

  // Sync filter state ke URL (shareable links)
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQuery) params.set("q", debouncedQuery);
    if (kategori)       params.set("kategori", kategori);
    if (dusun)          params.set("dusun", dusun);
    const qs = params.toString();
    router.replace(qs ? `?${qs}` : "/direktori", { scroll: false });
  }, [debouncedQuery, kategori, dusun, router]);

  // Filter logic
  const filtered = umkmList.filter((u) => {
    const q = debouncedQuery.toLowerCase();
    const matchQ =
      !q ||
      u.nama.toLowerCase().includes(q) ||
      u.tagline.toLowerCase().includes(q) ||
      u.dusun.toLowerCase().includes(q) ||
      u.pemilik.toLowerCase().includes(q);
    const matchK = !kategori || u.kategori === kategori;
    const matchD = !dusun    || u.dusun === dusun;
    return matchQ && matchK && matchD;
  });

  const resetFilters = useCallback(() => {
    setQuery("");
    setKategori("");
    setDusun("");
  }, []);

  const hasFilter = !!query || !!kategori || !!dusun;

  return (
    <>
      {/* ── Filter Panel ─────────────────────────────────── */}
      <div className={styles.filterPanel}>
        {/* Search */}
        <div className={styles.searchWrap}>
          <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            id="umkm-search"
            type="search"
            placeholder="Cari nama, dusun, atau produk…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.searchInput}
            aria-label="Cari UMKM"
            autoComplete="off"
          />
          {query && (
            <button className={styles.searchClear} onClick={() => setQuery("")} aria-label="Hapus pencarian">✕</button>
          )}
        </div>

        {/* Kategori dropdown */}
        <select
          id="filter-kategori"
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
          className={styles.select}
          aria-label="Filter kategori"
        >
          <option value="">Semua Kategori</option>
          {Object.entries(KATEGORI_CONFIG).map(([key, val]) => (
            <option key={key} value={key}>{val.ikon} {val.label}</option>
          ))}
        </select>

        {/* Dusun dropdown */}
        <select
          id="filter-dusun"
          value={dusun}
          onChange={(e) => setDusun(e.target.value)}
          className={styles.select}
          aria-label="Filter dusun"
        >
          <option value="">Semua Dusun</option>
          {DUSUN_LIST.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        {/* Reset */}
        {hasFilter && (
          <button onClick={resetFilters} className={`btn btn--ghost btn--sm ${styles.reset}`}>
            Reset filter
          </button>
        )}
      </div>

      {/* ── Result count ─────────────────────────────────── */}
      <p className={styles.resultCount}>
        {filtered.length === 0
          ? "Tidak ada hasil"
          : `${filtered.length} UMKM ditemukan`}
        {hasFilter && ` untuk pencarian "${query || kategori || dusun}"`}
      </p>

      {/* ── Grid ─────────────────────────────────────────── */}
      {filtered.length > 0 ? (
        <div className={styles.grid}>
          {filtered.map((u) => (
            <UmkmCard key={u.id} umkm={u} />
          ))}
        </div>
      ) : (
        /* Empty state */
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🔍</div>
          <h3 className={styles.emptyTitle}>Tidak ditemukan</h3>
          <p className={styles.emptyDesc}>
            Coba ubah kata kunci atau pilih filter yang berbeda.
          </p>
          <button onClick={resetFilters} className="btn btn--primary">
            Tampilkan Semua UMKM
          </button>
        </div>
      )}

      {/* ── CTA Daftarkan ────────────────────────────────── */}
      <div className={styles.ctaBanner}>
        <div className={styles.ctaText}>
          <p className={styles.ctaTitle}>Punya usaha di Desa Polobogo?</p>
          <p className={styles.ctaDesc}>Daftarkan UMKM Anda dan dapatkan visibilitas lebih luas.</p>
        </div>
        <a
          href="https://wa.me/6283842082976?text=Halo%2C%20saya%20ingin%20mendaftarkan%20UMKM%20saya%20ke%20Portal%20Polobogo."
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary"
        >
          Daftarkan Sekarang
        </a>
      </div>
    </>
  );
}
