"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Umkm } from "@/types/umkm";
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

  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQuery) params.set("q", debouncedQuery);
    if (kategori)       params.set("kategori", kategori);
    if (dusun)          params.set("dusun", dusun);
    const qs = params.toString();
    router.replace(qs ? `?${qs}` : "/direktori", { scroll: false });
  }, [debouncedQuery, kategori, dusun, router]);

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
      {/* Filter Panel */}
      <div className={styles.filterPanel}>
        {/* Search Input */}
        <div className={styles.searchWrap}>
          <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            id="umkm-search"
            type="search"
            placeholder="Cari nama usaha, produk, atau dusun…"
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
          <option value="">Semua Kategori Usaha</option>
          {Object.entries(KATEGORI_CONFIG).map(([key, val]) => (
            <option key={key} value={key}>{val.label}</option>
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
            <option key={d} value={d}>Dusun {d}</option>
          ))}
        </select>

        {/* Reset */}
        {hasFilter && (
          <button onClick={resetFilters} className={`btn btn--ghost btn--sm ${styles.reset}`}>
            Reset filter
          </button>
        )}
      </div>

      {/* Result count */}
      <p className={styles.resultCount}>
        {filtered.length === 0
          ? "Tidak ada hasil ditemukan"
          : `Menampilkan ${filtered.length} UMKM`}
        {hasFilter && ` untuk pencarian kriteria aktif`}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className={styles.grid}>
          {filtered.map((u) => (
            <UmkmCard key={u.id} umkm={u} />
          ))}
        </div>
      ) : (
        /* Empty state */
        <div className={styles.empty}>
          <div className={styles.emptyIconSvg}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              <line x1="8" y1="11" x2="14" y2="11"/>
            </svg>
          </div>
          <h3 className={styles.emptyTitle}>Usaha Tidak Ditemukan</h3>
          <p className={styles.emptyDesc}>
            Coba gunakan kata kunci lain atau setel ulang filter pencarian Anda.
          </p>
          <button onClick={resetFilters} className="btn btn--primary">
            Tampilkan Semua Usaha
          </button>
        </div>
      )}

      {/* CTA Banner */}
      <div className={styles.ctaBanner}>
        <div className={styles.ctaText}>
          <p className={styles.ctaTitle}>Punya usaha di Desa Polobogo?</p>
          <p className={styles.ctaDesc}>Daftarkan UMKM Anda dan dapatkan visibilitas lebih luas secara gratis.</p>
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
