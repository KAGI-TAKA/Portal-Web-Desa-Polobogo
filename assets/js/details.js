/**
 * details.js — Dynamic UMKM Detail Page
 * Portal Ekonomi Map — Desa Polobogo
 */

"use strict";

(async function initDetail() {
  const params = App.getParams();
  const id = params.id;

  /* ── No ID → redirect ────────────────────────────────── */
  if (!id) {
    document.getElementById("detail-root").innerHTML = `
      <div class="detail-error">
        <div class="detail-error__icon">🗺️</div>
        <p class="detail-error__msg">UMKM tidak ditemukan. ID tidak tersedia di URL.</p>
        <a href="../peta.html" class="btn btn-accent" style="margin-top:1rem">Kembali ke Peta</a>
      </div>`;
    return;
  }

  /* ── Load data ────────────────────────────────────────── */
  const data = await App.fetchData();
  const u = data ? data.umkm.find((x) => x.id === id) : null;

  if (!u) {
    document.getElementById("detail-root").innerHTML = `
      <div class="detail-error">
        <div class="detail-error__icon">😕</div>
        <p class="detail-error__msg">UMKM dengan ID <strong>${id}</strong> tidak ditemukan dalam database.</p>
        <a href="../peta.html" class="btn btn-accent" style="margin-top:1rem">Kembali ke Peta</a>
      </div>`;
    return;
  }

  /* ── Update page title ────────────────────────────────── */
  document.title = `${u.nama} — Portal Ekonomi Map`;

  const cat = App.getCatInfo(data, u.kategori);
  const isOpen = App.isOpenNow(u.jam_operasional);

  /* ── Render page ────────────────────────────────────────── */
  document.getElementById("detail-root").innerHTML = buildPage(
    u,
    cat,
    isOpen,
    data,
  );

  /* ── Init mini map ────────────────────────────────────── */
  if (u.koordinat && window.L) {
    setTimeout(() => initMiniMap(u, cat), 100);
  }

  /* ── Hours table highlight today ─────────────────────── */
  highlightToday();

  /* ── Related UMKM ────────────────────────────────────── */
  buildRelated(u, cat, data);

  /* ── Scroll reveal ────────────────────────────────────── */
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(".reveal, .reveal-left, .reveal-scale")
    .forEach((el) => obs.observe(el));

  /* ── Update meta description for SEO (dynamic) ──────────── */
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.name = 'description';
    document.head.appendChild(metaDesc);
  }
  const descContent = u.tagline || u.cerita_singkat || `${u.nama} — UMKM di Dusun ${u.dusun}, Desa Polobogo, Getasan. ${u.produk_unggulan || ''}`;
  metaDesc.content = descContent;

  // Update Open Graph tags dynamically
  const setMeta = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute('content', val); };
  setMeta('meta[property="og:title"]',           `${u.nama} — Portal Ekonomi Map Desa Polobogo`);
  setMeta('meta[property="og:description"]',     descContent);
  setMeta('meta[property="og:image"]',           u.foto_utama || '../assets/images/og-cover.jpg');
  setMeta('meta[property="og:image:alt"]',       `Foto ${u.nama}`);
  setMeta('meta[name="twitter:title"]',          `${u.nama} — Desa Polobogo`);
  setMeta('meta[name="twitter:description"]',    descContent);
  setMeta('meta[name="twitter:image"]',          u.foto_utama || '../assets/images/og-cover.jpg');

  /* ── Web Share API ───────────────────────────────────────── */
  const btnShare = document.getElementById('btn-share');
  if (btnShare) {
    btnShare.addEventListener('click', async () => {
      const shareData = {
        title: `${u.nama} — Portal Ekonomi Map Desa Polobogo`,
        text: `${u.tagline || u.nama} — temukan di Portal Ekonomi Map Desa Polobogo, Getasan.`,
        url: window.location.href
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
        } catch (err) {
          if (err.name !== 'AbortError') console.warn('[Share]', err);
        }
      } else {
        // Fallback: copy URL to clipboard
        try {
          await navigator.clipboard.writeText(window.location.href);
          btnShare.textContent = '✓ Link disalin!';
          setTimeout(() => { btnShare.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg> Bagikan'; }, 2000);
        } catch (err) {
          console.warn('[Clipboard]', err);
        }
      }
    });
  }
})();

/* ── BUILD PAGE HTML ─────────────────────────────────────── */
function buildPage(u, cat, isOpen, data) {
  const foto = u.foto_utama || u.foto || "";
  const galeri = (u.galeri || []).filter(Boolean);
  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  const jam = u.jam_operasional;
  const hariStr = jam?.hari ? jam.hari.join(", ") : "Setiap hari";
  const jamStr = jam?.buka ? `${jam.buka} – ${jam.tutup}` : "Tidak tersedia";

  return `
  <!-- HERO -->
  <section class="detail-hero">
    <div class="detail-hero__bg">
      ${foto ? `<img src="${foto}" alt="Foto ${u.nama}" loading="eager" onerror="this.style.display='none'">` : ""}
      ${!foto ? `<div style="width:100%;height:100%;background:linear-gradient(160deg,var(--espresso),var(--ink))"></div>` : ""}
    </div>
    <div class="detail-hero__overlay"></div>
    <div class="detail-hero__grain" aria-hidden="true"></div>
    <a href="javascript:history.back()" class="detail-hero__back">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
      Kembali
    </a>
    <div class="detail-hero__content">
      <div class="detail-hero__cat" style="background-color:${cat.warna};">${cat.ikon} ${cat.label}</div>
      <h1 class="detail-hero__name">${u.nama}</h1>
      <p class="detail-hero__tagline">${u.tagline || ""}</p>
    </div>
  </section>

  <!-- BODY -->
  <div class="detail-body">
    <div class="container">
      <div class="detail-layout">

        <!-- MAIN -->
        <main class="detail-main">

          ${
            u.status_musim || u.is_musiman
              ? `
          <!-- Seasonal Alert -->
          <div style="background:rgba(200,132,26,0.12);border:1px solid rgba(200,132,26,0.3);border-radius:var(--r-lg);padding:var(--sp-4) var(--sp-6);margin-bottom:var(--sp-6);display:flex;align-items:flex-start;gap:var(--sp-3);font-family:var(--font-ui)" class="reveal">
            <span style="font-size:1.4rem">🍂</span>
            <div>
              <strong style="color:var(--amber);font-size:var(--text-sm);display:block;margin-bottom:2px">Informasi Ketersediaan Musiman:</strong>
              <span style="font-size:var(--text-xs);color:var(--text-secondary)">${u.status_musim || 'Buah durian segar bersifat musiman.'}</span>
            </div>
          </div>`
              : ''
          }

          <!-- Cerita / Deskripsi -->
          <div class="detail-section reveal">
            <h2 class="detail-section__heading">Cerita di Balik Usaha</h2>
            <div class="detail-story">
              ${(
                u.cerita ||
                u.deskripsi ||
                "Belum ada cerita yang tersedia untuk UMKM ini."
              )
                .split("\n")
                .filter(Boolean)
                .map((p) => `<p>${p}</p>`)
                .join("")}
            </div>
          </div>

          ${
            (u.view && u.view.length) ? `
          <!-- Panorama View -->
          <div class="detail-section reveal">
            <h2 class="detail-section__heading">🏔️ Panorama yang Bisa Dinikmati</h2>
            <div style="display:flex;flex-wrap:wrap;gap:var(--sp-2);margin-top:var(--sp-3);">
              ${u.view.map(v => `<span style="display:inline-flex;align-items:center;gap:6px;background:rgba(74,124,89,0.10);border:1px solid rgba(74,124,89,0.25);border-radius:var(--r-full);padding:var(--sp-2) var(--sp-4);font-family:var(--font-ui);font-size:var(--text-xs);font-weight:600;color:var(--forest);">🌄 ${v}</span>`).join('')}
            </div>
          </div>` : ''
          }

          ${
            (u.fasilitas && u.fasilitas.length) || (u.aktivitas && u.aktivitas.length) ? `
          <!-- Fasilitas & Aktivitas -->
          <div class="detail-section reveal">
            <h2 class="detail-section__heading">Fasilitas &amp; Aktivitas</h2>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-6);">
              ${u.fasilitas && u.fasilitas.length ? `
              <div>
                <p style="font-family:var(--font-ui);font-size:11px;font-weight:700;letter-spacing:var(--tracking-wider);text-transform:uppercase;color:var(--text-subtle);margin-bottom:var(--sp-3);">Fasilitas</p>
                <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:var(--sp-2);">
                  ${u.fasilitas.map(f => `<li style="display:flex;align-items:center;gap:var(--sp-2);font-family:var(--font-ui);font-size:var(--text-sm);color:var(--text-secondary);"><span style="color:var(--forest);font-size:1rem;">✓</span>${f}</li>`).join('')}
                </ul>
              </div>` : ''}
              ${u.aktivitas && u.aktivitas.length ? `
              <div>
                <p style="font-family:var(--font-ui);font-size:11px;font-weight:700;letter-spacing:var(--tracking-wider);text-transform:uppercase;color:var(--text-subtle);margin-bottom:var(--sp-3);">Aktivitas</p>
                <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:var(--sp-2);">
                  ${u.aktivitas.map(a => `<li style="display:flex;align-items:center;gap:var(--sp-2);font-family:var(--font-ui);font-size:var(--text-sm);color:var(--text-secondary);"><span style="color:var(--sienna);font-size:1rem;">→</span>${a}</li>`).join('')}
                </ul>
              </div>` : ''}
            </div>
          </div>` : ''
          }

          ${
            galeri.length
              ? `
          <!-- Galeri -->
          <div class="detail-section reveal">
            <h2 class="detail-section__heading">Galeri Foto</h2>
            <div class="detail-gallery">
              ${galeri
                .map(
                  (src, i) => `
              <div class="detail-gallery__item">
                <img src="${src}" alt="Galeri ${u.nama} ${i + 1}" loading="lazy"
                     onerror="this.parentElement.style.display='none'">
              </div>`,
                )
                .join("")}
            </div>
          </div>`
              : ""
          }

          ${
            jam?.buka
              ? `
          <!-- Jam Operasional -->
          <div class="detail-section reveal">
            <h2 class="detail-section__heading">Jam Operasional</h2>
            <table class="hours-table" aria-label="Jadwal jam buka">
              <tbody>
                ${days
                  .map((day) => {
                    const active = !jam.hari || jam.hari.includes(day);
                    const today = new Date().toLocaleDateString("id-ID", {
                      weekday: "long",
                    });
                    return `<tr class="${day === today ? "is-today" : ""}">
                    <td>${day}${day === today ? ' <span style="color:var(--sienna);font-size:10px;">(Hari ini)</span>' : ""}</td>
                    <td>${active ? `${jam.buka} – ${jam.tutup}` : '<span style="color:var(--text-subtle)">Tutup</span>'}</td>
                  </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>`
              : ""
          }

          <!-- Mini Map -->
          ${
            u.koordinat
              ? `
          <div class="detail-section reveal">
            <h2 class="detail-section__heading">Lokasi di Peta</h2>
            <div class="detail-map-embed">
              <div id="umkm-mini-map"></div>
            </div>
            <p style="margin-top:var(--sp-3);font-family:var(--font-ui);font-size:var(--text-xs);color:var(--text-subtle);">
              Koordinat: ${u.koordinat[0].toFixed(5)}, ${u.koordinat[1].toFixed(5)} · Dusun ${u.dusun}, Desa Polobogo
            </p>
          </div>`
              : ""
          }

        </main>

        <!-- SIDEBAR -->
        <aside class="detail-sidebar" aria-label="Informasi UMKM">

          <!-- Status -->
          <div class="info-card reveal-scale">
            <div class="info-card__head">Status Usaha</div>
            <div class="info-card__body">
              <div class="info-row">
                <svg class="info-row__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span class="info-row__label">Sekarang</span>
                <span class="info-row__val">
                  <span class="status-badge ${isOpen ? "open" : "closed"}">${isOpen ? "Buka" : "Tutup"}</span>
                </span>
              </div>
              ${
                jam?.buka
                  ? `<div class="info-row">
                <svg class="info-row__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span class="info-row__label">Jam</span>
                <span class="info-row__val">${jam.buka} – ${jam.tutup}</span>
              </div>
              <div class="info-row">
                <svg class="info-row__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                <span class="info-row__label">Hari</span>
                <span class="info-row__val">${hariStr}</span>
              </div>`
                  : ""
              }
            </div>
          </div>

          <!-- Info -->
          <div class="info-card reveal-scale reveal-delay-1">
            <div class="info-card__head">Informasi</div>
            <div class="info-card__body">
              ${
                u.pemilik
                  ? `<div class="info-row">
                <svg class="info-row__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <span class="info-row__label">Pemilik</span>
                <span class="info-row__val">${u.pemilik}</span>
              </div>`
                  : ""
              }
              <div class="info-row">
                <svg class="info-row__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span class="info-row__label">Lokasi</span>
                <span class="info-row__val">Dusun ${u.dusun || "-"}, Desa Polobogo</span>
              </div>
              ${
                u.tahun_berdiri
                  ? `<div class="info-row">
                <svg class="info-row__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                <span class="info-row__label">Berdiri</span>
                <span class="info-row__val">${u.tahun_berdiri}</span>
              </div>`
                  : ""
              }
              ${
                u.produk_unggulan
                  ? `<div class="info-row">
                <svg class="info-row__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
                <span class="info-row__label">Produk</span>
                <span class="info-row__val">${u.produk_unggulan}</span>
              </div>`
                  : ""
              }
              ${
                u.harga_kisaran
                  ? `<div class="info-row">
                <svg class="info-row__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                <span class="info-row__label">Harga</span>
                <span class="info-row__val">${u.harga_kisaran}</span>
              </div>`
                  : ""
              }
            </div>
          </div>

          <!-- Actions -->
          <div class="detail-actions reveal-scale reveal-delay-2">
            <a href="../peta.html?id=${u.id}" class="btn btn-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
              Lihat di Peta
            </a>
            ${
              u.kontak?.whatsapp
                ? `
            <a href="https://wa.me/${u.kontak.whatsapp}?text=Halo%20${encodeURIComponent(u.nama)}%2C%20saya%20menemukan%20usaha%20Anda%20di%20Portal%20Ekonomi%20Map%20Desa%20Polobogo." target="_blank" rel="noopener" class="btn btn-accent">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
              Hubungi via WhatsApp
            </a>`
                : ""
            }
            ${
              u.koordinat
                ? `
            <a href="https://maps.google.com/?q=${u.koordinat[0]},${u.koordinat[1]}" target="_blank" rel="noopener" class="btn btn-outline" aria-label="Buka lokasi ${u.nama} di Google Maps">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Buka di Google Maps
            </a>`
                : ""
            }
            <button class="btn btn-ghost" id="btn-share" aria-label="Bagikan informasi UMKM ini">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              Bagikan
            </button>
          </div>

        </aside>
      </div>
    </div>
  </div>

  <!-- RELATED -->
  <section class="related-section" id="related-section" aria-label="UMKM lain yang mungkin menarik"></section>
  `;
}

/* ── MINI MAP ────────────────────────────────────────────── */
function initMiniMap(u, cat) {
  if (!window.L) return;
  const miniMap = L.map("umkm-mini-map", {
    center: u.koordinat,
    zoom: 16,
    zoomControl: false,
    dragging: false,
    scrollWheelZoom: false,
    attributionControl: false,
  });
  L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}{r}.png",
    {
      attribution:
        '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
      maxZoom: 19,
      subdomains: "abcd",
    },
  ).addTo(miniMap);

  const icon = L.divIcon({
    className: "",
    html: `<div class="map-pin" style="background-color:${cat.warna};"><span class="map-pin__inner">${cat.ikon}</span></div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
  });
  L.marker(u.koordinat, { icon }).addTo(miniMap);
}

/* ── HIGHLIGHT TODAY IN HOURS TABLE ──────────────────────── */
function highlightToday() {
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const today = days[new Date().getDay()];
  document.querySelectorAll(".hours-table tr").forEach((row) => {
    if (row.cells[0]?.textContent.includes(today))
      row.classList.add("is-today");
  });
}

/* ── RELATED UMKM ────────────────────────────────────────── */
async function buildRelated(u, cat, data) {
  const section = document.getElementById("related-section");
  if (!section || !data) return;

  const related = data.umkm
    .filter((x) => x.aktif && x.id !== u.id && x.kategori === u.kategori)
    .slice(0, 3);

  if (!related.length) return;

  section.innerHTML = `
    <div class="container">
      <p class="eyebrow">UMKM Terkait</p>
      <h2 style="font-family:var(--font-display);font-size:clamp(var(--text-2xl),4vw,var(--text-4xl));font-weight:700;color:var(--ink);margin-bottom:var(--sp-2);">
        ${cat.label} Lainnya di Desa
      </h2>
      <div class="related-grid">
        ${related
          .map((r, i) => {
            const rc = App.getCatInfo(data, r.kategori);
            return `
          <a href="../umkm/index.html?id=${r.id}" class="umkm-card reveal reveal-delay-${i + 1}" aria-label="${r.nama}">
            <div class="umkm-card__photo">
              ${r.foto_utama ? `<img src="${r.foto_utama}" alt="${r.nama}" loading="lazy" onerror="this.style.display='none'">` : ""}
              <div class="umkm-card__cat-badge" style="background-color:${rc.warna};">${rc.ikon} ${rc.label}</div>
            </div>
            <div class="umkm-card__body">
              <div class="umkm-card__cat-label">${rc.label}</div>
              <h3 class="umkm-card__name">${r.nama}</h3>
              <p class="umkm-card__story">${r.cerita_singkat || r.deskripsi || ""}</p>
            </div>
            <div class="umkm-card__footer">
              <span class="umkm-card__loc">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Dsn. ${r.dusun || "-"}
              </span>
              <span class="cta-label">Lihat →</span>
            </div>
          </a>`;
          })
          .join("")}
      </div>
    </div>`;

  // Re-observe newly added cards
  const obs = new IntersectionObserver(
    (e) => {
      e.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  section.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}
