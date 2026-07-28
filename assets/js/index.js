/**
 * index.js — Landing Page: Stats & Highlights
 * Portal Ekonomi Map — Desa Polobogo
 */

'use strict';

(async function initHome() {
  /* ── LOAD DATA ─────────────────────────────────────────── */
  const data = await App.fetchData();

  if (!data) {
    document.getElementById('stat-total')?.textContent  && (document.getElementById('stat-total').textContent = 'Data tidak tersedia');
    return;
  }

  const stats = await App.getStats();

  /* ── UPDATE HERO META ───────────────────────────────────── */
  const elTotal   = document.getElementById('stat-total');
  const elTopcat  = document.getElementById('stat-topcat');
  if (elTotal)  elTotal.textContent  = `${stats.total} UMKM Terdaftar`;
  if (elTopcat) elTopcat.textContent = `Sentra Durian & Tani`;

  /* ── ANIMATED COUNTERS ──────────────────────────────────── */
  function animateCount(el, target, suffix = '', duration = 1200) {
    if (!el) return;
    const start = performance.now();
    const step  = ts => {
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3); // ease out cubic
      el.innerHTML = `<span>${Math.round(ease * target)}${suffix}</span>`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Trigger counters when visible
  const statSection = document.getElementById('stats');
  if (statSection) {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        animateCount(document.getElementById('count-total'),  stats.total, '+');
        animateCount(document.getElementById('count-dusun'),  9, '');
        // Top category text
        const el = document.getElementById('count-topcat');
        if (el) el.innerHTML = `<span>Durian &amp;<br>Hasil Tani</span>`;
        obs.disconnect();
      }
    }, { threshold: 0.3 });
    obs.observe(statSection);
  }

  /* ── HIGHLIGHT CARDS ────────────────────────────────────── */
  const track = document.getElementById('highlights-track');
  if (!track) return;

  // Pilih UMKM highlight (yang punya properti unggulan:true)
  const umkmList = data.umkm.filter(u => u.aktif);
  const featured = umkmList.filter(u => u.unggulan);
  const shown    = featured.length >= 3 ? featured : umkmList.slice(0, 6);

  if (!shown.length) {
    track.innerHTML = '<p style="color:var(--text-subtle);font-family:var(--font-ui);">Belum ada data UMKM.</p>';
    return;
  }

  track.innerHTML = shown.map((u, i) => {
    const cat     = App.getCatInfo(data, u.kategori);
    const isOpen  = App.isOpenNow(u.jam_operasional);
    const delay   = i * 120;
    const imgUrl  = u.foto_utama || u.foto || '';

    const musimBadge = u.is_musiman || u.status_musim
      ? `<div class="badge-musim" title="${u.status_musim || 'Produk Musiman'}">🍂 Sedang Tidak Musim</div>`
      : '';

    return `
    <article class="umkm-card reveal reveal-delay-${(i % 4) + 1}" role="listitem"
      style="cursor:pointer;"
      onclick="location.href='umkm/index.html?id=${u.id}'"
      tabindex="0"
      aria-label="UMKM ${u.nama}, kategori ${cat.label}, Dusun ${u.dusun}">
      <div class="umkm-card__photo">
        ${imgUrl ? `<img src="${imgUrl}" alt="Foto ${u.nama}" loading="lazy" onerror="this.parentElement.style.background='linear-gradient(135deg,var(--bg-parchment),var(--mist))'">` : ''}
        <div class="umkm-card__cat-badge" style="background-color:${cat.warna || 'var(--sienna)'};">
          ${cat.ikon || ''} ${cat.label}
        </div>
      </div>
      <div class="umkm-card__body">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
          <div class="umkm-card__cat-label">${cat.label}</div>
          ${musimBadge}
        </div>
        <h3 class="umkm-card__name">${u.nama}</h3>
        <p class="umkm-card__story">${u.tagline || u.cerita_singkat || u.deskripsi || 'Usaha lokal Desa Polobogo.'}</p>
      </div>
      <div class="umkm-card__footer">
        <span class="umkm-card__loc">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          Dusun ${u.dusun || '-'}
        </span>
        <span class="cta-label">
          Lihat detail
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </span>
      </div>
    </article>`;
  }).join('');

  // Re-observe reveal for newly injected cards
  const cards = document.querySelectorAll('#highlights-track .reveal');
  const cardObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        cardObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });

  cards.forEach(el => {
    // If already in viewport (e.g. section is above the fold), show immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      // Stagger the immediate reveal with a small CSS delay so it still looks animated
      el.classList.add('is-visible');
    } else {
      cardObs.observe(el);
    }
  });
})();
