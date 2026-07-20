/**
 * app.js — Global Data Helper & URL State Management
 * Portal Ekonomi Map — Desa Polobogo
 */

'use strict';

window.App = {

  /* ── CONFIG ─────────────────────────────────────────── */
  _dataUrl:   'data/umkm.json',
  _routeUrl:  'data/rute.json',
  _landmarkUrl: 'data/landmark.json',
  _lokasiUrl:   'data/lokasi-desa.json',
  _cache:     null,
  _routeCache: null,
  _landmarkCache: null,
  _lokasiCache:   null,

  /* ── DATA LOADING ───────────────────────────────────── */

  async fetchData() {
    if (this._cache) return this._cache;
    try {
      const path     = window.location.pathname;
      const isNested = path.includes('/umkm/') || path.includes('/desa/') || path.includes('/direktori/') || path.includes('/admin/');
      const prefix   = isNested ? '../' : '';
      const res      = await fetch(prefix + this._dataUrl + '?t=' + Date.now());
      if (!res.ok) throw new Error('Gagal memuat data UMKM.');
      this._cache = await res.json();
      return this._cache;
    } catch (err) {
      console.error('[App] fetchData:', err);
      return null;
    }
  },

  async fetchRoutes() {
    if (this._routeCache) return this._routeCache;
    try {
      const path     = window.location.pathname;
      const isNested = path.includes('/umkm/') || path.includes('/desa/') || path.includes('/direktori/') || path.includes('/admin/');
      const prefix   = isNested ? '../' : '';
      const res      = await fetch(prefix + this._routeUrl + '?t=' + Date.now());
      if (!res.ok) throw new Error('Gagal memuat data rute.');
      this._routeCache = await res.json();
      return this._routeCache;
    } catch (err) {
      console.error('[App] fetchRoutes:', err);
      return [];
    }
  },

  async fetchLandmarks() {
    if (this._landmarkCache) return this._landmarkCache;
    try {
      const path     = window.location.pathname;
      const isNested = path.includes('/umkm/') || path.includes('/desa/') || path.includes('/direktori/') || path.includes('/admin/');
      const prefix   = isNested ? '../' : '';
      const res      = await fetch(prefix + this._landmarkUrl + '?t=' + Date.now());
      if (!res.ok) throw new Error('Gagal memuat data landmark.');
      this._landmarkCache = await res.json();
      return this._landmarkCache;
    } catch (err) {
      console.error('[App] fetchLandmarks:', err);
      return null;
    }
  },

  async fetchLokasi() {
    if (this._lokasiCache) return this._lokasiCache;
    try {
      const path     = window.location.pathname;
      const isNested = path.includes('/umkm/') || path.includes('/desa/') || path.includes('/direktori/') || path.includes('/admin/');
      const prefix   = isNested ? '../' : '';
      const res      = await fetch(prefix + this._lokasiUrl + '?t=' + Date.now());
      if (!res.ok) throw new Error('Gagal memuat data lokasi desa.');
      this._lokasiCache = await res.json();
      return this._lokasiCache;
    } catch (err) {
      console.error('[App] fetchLokasi:', err);
      return null;
    }
  },

  /* ── QUERY HELPERS ──────────────────────────────────── */

  async getById(id) {
    const data = await this.fetchData();
    return data ? (data.umkm.find(u => u.id === id) || null) : null;
  },

  async getStats() {
    const data = await this.fetchData();
    if (!data) return { total: 0, dusun: 0, topCategory: '-', catCounts: {} };
    const umkmList = data.umkm.filter(u => u.aktif);
    const total    = umkmList.length;
    const dusun    = new Set(umkmList.map(u => u.dusun)).size;
    const catCounts = {};
    umkmList.forEach(u => { catCounts[u.kategori] = (catCounts[u.kategori] || 0) + 1; });
    let topCatId = '-', max = 0;
    for (const [k, v] of Object.entries(catCounts)) { if (v > max) { max = v; topCatId = k; } }
    const topCatObj = data.kategori.find(c => c.id === topCatId);
    return { total, dusun, topCategory: topCatObj?.label || '-', catCounts };
  },

  getCatInfo(data, id) {
    return data.kategori.find(c => c.id === id) || { id, label: id, warna: '#8C4A2F', ikon: '📍' };
  },

  /* ── BUSINESS HOURS ─────────────────────────────────── */

  isOpenNow(jam) {
    if (!jam?.buka || !jam?.tutup) return true;
    const now    = new Date();
    const days   = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
    const today  = days[now.getDay()];
    if (jam.hari && !jam.hari.includes(today)) return false;
    const cur    = now.getHours() * 60 + now.getMinutes();
    const [bH, bM] = jam.buka.split(':').map(Number);
    const [tH, tM] = jam.tutup.split(':').map(Number);
    const open = bH * 60 + bM, close = tH * 60 + tM;
    return close < open ? (cur >= open || cur <= close) : (cur >= open && cur <= close);
  },

  /* ── URL STATE ──────────────────────────────────────── */

  getParams() {
    const sp     = new URLSearchParams(window.location.search);
    const result = {};
    for (const [k, v] of sp.entries()) {
      result[k] = k === 'kategori' ? v.split(',').filter(Boolean) : v;
    }
    return result;
  },

  setParams(params) {
    const url = new URL(window.location.href);
    for (const [k, v] of Object.entries(params)) {
      if (v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length)) {
        url.searchParams.delete(k);
      } else {
        url.searchParams.set(k, Array.isArray(v) ? v.join(',') : v);
      }
    }
    history.replaceState({}, '', url.toString());
  }
};
