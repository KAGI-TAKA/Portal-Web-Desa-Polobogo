/**
 * map.js — Leaflet Map, Filtering, Sidebar, Detail Panel
 * Portal Ekonomi Map — Desa Polobogo
 */

'use strict';

/* ── STATE ─────────────────────────────────────────────── */
let _map, _data;
let _markers   = {};   // id → Leaflet marker
let _activeCat = [];   // [] = semua
let _activeId  = null;
let _searchQ   = '';

/* ── INIT ──────────────────────────────────────────────── */
(async function initMap() {

  /* 1. Load data */
  _data = await App.fetchData();
  if (!_data) {
    document.getElementById('umkm-list').innerHTML =
      '<li class="list-empty"><p>Gagal memuat data. Pastikan server berjalan.</p></li>';
    return;
  }

  /* 2. Read URL params */
  const p = App.getParams();
  _activeCat = p.kategori || [];
  _activeId  = p.id || null;
  _searchQ   = p.q || '';

  /* 3. Init Leaflet */
  const [lat, lng] = _data.meta.koordinat_pusat;
  const zoom       = _data.meta.zoom_default || 15;

  _map = L.map('leaflet-map', {
    center:       [lat, lng],
    zoom:         zoom,
    zoomControl:  false,
    attributionControl: true
  });

  // Custom tile — CartoDB Voyager (bersih, mudah-dibaca, free)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
    maxZoom: 19,
    subdomains: 'abcd'
  }).addTo(_map);

  /* 4. Custom map controls */
  document.getElementById('btn-zoom-in')?.addEventListener('click', () => _map.zoomIn());
  document.getElementById('btn-zoom-out')?.addEventListener('click', () => _map.zoomOut());
  document.getElementById('btn-reset-view')?.addEventListener('click', () => {
    _map.flyTo([lat, lng], zoom, { duration: 0.8 });
  });

  /* 5. Build UI */
  buildCatChips();
  buildLegend();
  buildMarkers();
  buildSidebarList();

  /* 6. Restore state from URL */
  if (_searchQ) {
    const inp = document.getElementById('search-input');
    if (inp) inp.value = _searchQ;
  }

  /* 7. Open active item */
  if (_activeId) {
    setTimeout(() => openDetail(_activeId), 400);
  }

  /* 8. Sidebar toggle (mobile) */
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebar       = document.getElementById('sidebar');
  let   collapsed     = false;
  sidebarToggle?.addEventListener('click', () => {
    collapsed = !collapsed;
    sidebar.classList.toggle('is-collapsed', collapsed);
    const icon = document.getElementById('toggle-icon');
    if (icon) icon.setAttribute('points', collapsed ? '6 9 12 15 18 9' : '18 15 12 9 6 15');
    if (!collapsed) setTimeout(() => _map.invalidateSize(), 400);
  });

  /* 9. Detail close */
  document.getElementById('detail-close')?.addEventListener('click', closeDetail);

  /* 10. Search input */
  const searchInput = document.getElementById('search-input');
  searchInput?.addEventListener('input', () => {
    _searchQ = searchInput.value.trim().toLowerCase();
    App.setParams({ q: _searchQ || null });
    applyFilters();
  });

  /* 11. Invalidate size after nav renders */
  setTimeout(() => _map.invalidateSize(), 100);
})();


/* ── BUILD CATEGORY CHIPS ──────────────────────────────── */
function buildCatChips() {
  const container = document.getElementById('cat-chips');
  if (!container || !_data) return;

  _data.kategori.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'cat-chip' + (_activeCat.includes(cat.id) ? ' is-active' : '');
    btn.dataset.cat = cat.id;
    btn.setAttribute('aria-pressed', _activeCat.includes(cat.id).toString());
    btn.innerHTML = `<span class="chip-dot" style="background-color:${cat.warna}"></span> ${cat.ikon} ${cat.label}`;
    btn.addEventListener('click', () => toggleCat(cat.id, cat.warna, btn));
    container.appendChild(btn);
  });
}

function toggleCat(id, warna, btn) {
  const allBtn = document.querySelector('[data-cat="semua"]');

  if (_activeCat.includes(id)) {
    _activeCat = _activeCat.filter(c => c !== id);
  } else {
    _activeCat.push(id);
  }

  btn.classList.toggle('is-active', _activeCat.includes(id));
  btn.setAttribute('aria-pressed', _activeCat.includes(id).toString());

  if (_activeCat.includes(id)) {
    btn.style.backgroundColor = warna;
    btn.style.color = 'white';
  } else {
    btn.style.backgroundColor = '';
    btn.style.color = '';
  }

  if (allBtn) {
    const allActive = _activeCat.length === 0;
    allBtn.classList.toggle('is-active', allActive);
    allBtn.style.backgroundColor = allActive ? 'var(--ink)' : '';
    allBtn.style.color = allActive ? 'white' : '';
  }

  App.setParams({ kategori: _activeCat.length ? _activeCat : null });
  applyFilters();
}

// Handle "Semua" chip separately
document.addEventListener('click', e => {
  if (e.target.closest('[data-cat="semua"]')) {
    _activeCat = [];
    App.setParams({ kategori: null });
    document.querySelectorAll('.cat-chip').forEach(c => {
      const active = c.dataset.cat === 'semua';
      c.classList.toggle('is-active', active);
      c.style.backgroundColor = active ? 'var(--ink)' : '';
      c.style.color = active ? 'white' : '';
    });
    applyFilters();
  }
});


/* ── BUILD LEGEND ──────────────────────────────────────── */
function buildLegend() {
  const container = document.getElementById('legend-items');
  if (!container || !_data) return;

  _data.kategori.forEach(cat => {
    const row = document.createElement('div');
    row.className = 'map-legend__item';
    row.innerHTML = `
      <div class="legend-pin" style="background-color:${cat.warna}"></div>
      <span>${cat.ikon} ${cat.label}</span>`;
    container.appendChild(row);
  });
}


/* ── BUILD MARKERS ─────────────────────────────────────── */
function buildMarkers() {
  if (!_data || !_map) return;

  _data.umkm.forEach(u => {
    if (!u.aktif || !u.koordinat) return;

    const cat   = App.getCatInfo(_data, u.kategori);
    const icon  = L.divIcon({
      className: '',
      html: `<div class="map-pin" data-id="${u.id}" style="background-color:${cat.warna};" title="${u.nama}"><span class="map-pin__inner">${cat.ikon}</span></div>`,
      iconSize:   [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -38]
    });

    const marker = L.marker(u.koordinat, { icon })
      .addTo(_map)
      .on('click', () => openDetail(u.id));

    _markers[u.id] = marker;
  });
}


/* ── BUILD SIDEBAR LIST ─────────────────────────────────── */
function buildSidebarList() {
  renderList(getFiltered());
}

function getFiltered() {
  if (!_data) return [];
  return _data.umkm.filter(u => {
    if (!u.aktif) return false;
    if (_activeCat.length && !_activeCat.includes(u.kategori)) return false;
    if (_searchQ) {
      const q = _searchQ;
      const inName  = u.nama.toLowerCase().includes(q);
      const inDusun = (u.dusun || '').toLowerCase().includes(q);
      const inDesc  = (u.cerita_singkat || u.deskripsi || '').toLowerCase().includes(q);
      const inProd  = (u.produk_unggulan || '').toLowerCase().includes(q);
      if (!inName && !inDusun && !inDesc && !inProd) return false;
    }
    return true;
  });
}

function renderList(filtered) {
  const list    = document.getElementById('umkm-list');
  const count   = document.getElementById('list-count');
  if (!list) return;

  // Count
  if (count) count.textContent = `${filtered.length} UMKM ditemukan`;

  if (!filtered.length) {
    list.innerHTML = '<li class="list-empty"><p>Tidak ada UMKM yang cocok dengan filter ini.</p></li>';
    return;
  }

  list.innerHTML = filtered.map(u => {
    const cat    = App.getCatInfo(_data, u.kategori);
    const isOpen = App.isOpenNow(u.jam_operasional);

    return `
    <li class="list-item${_activeId === u.id ? ' is-active' : ''}"
        data-id="${u.id}"
        tabindex="0"
        role="button"
        aria-label="${u.nama}, ${cat.label}, Dusun ${u.dusun}"
        onclick="openDetailFromList('${u.id}')"
        onkeydown="if(event.key==='Enter'||event.key===' ') openDetailFromList('${u.id}')">
      <div class="list-item__icon" style="background-color:${cat.warna};">${cat.ikon}</div>
      <div class="list-item__body">
        <div class="list-item__name">${u.nama}</div>
        <div class="list-item__sub">${cat.label} · Dsn. ${u.dusun || '-'}</div>
      </div>
      <div class="list-item__status ${isOpen ? 'open' : 'closed'}" title="${isOpen ? 'Buka' : 'Tutup'}"></div>
    </li>`;
  }).join('');
}

window.openDetailFromList = function(id) {
  openDetail(id);
};

/* ── APPLY FILTERS ─────────────────────────────────────── */
function applyFilters() {
  const filtered = getFiltered();
  const filteredIds = new Set(filtered.map(u => u.id));

  // Update markers
  Object.entries(_markers).forEach(([id, marker]) => {
    const el = marker.getElement()?.querySelector('.map-pin');
    if (!el) return;
    el.classList.toggle('is-faded', !filteredIds.has(id));
  });

  renderList(filtered);

  // If active item is now filtered out, close panel
  if (_activeId && !filteredIds.has(_activeId)) {
    closeDetail();
  }
}


/* ── OPEN DETAIL ────────────────────────────────────────── */
function openDetail(id) {
  const u = _data?.umkm.find(x => x.id === id);
  if (!u) return;

  _activeId = id;
  App.setParams({ id });

  // Pan map to marker (offset for panel)
  const coord = u.koordinat;
  if (coord && _map) {
    _map.setView(coord, Math.max(_map.getZoom(), 16), { animate: true, duration: 0.6 });
  }

  // Activate marker
  Object.entries(_markers).forEach(([mid, m]) => {
    m.getElement()?.querySelector('.map-pin')?.classList.toggle('is-active', mid === id);
  });

  // Activate list item
  document.querySelectorAll('.list-item').forEach(li => {
    li.classList.toggle('is-active', li.dataset.id === id);
  });

  // Build panel content
  const cat    = App.getCatInfo(_data, u.kategori);
  const isOpen = App.isOpenNow(u.jam_operasional);
  const panel  = document.getElementById('detail-panel');
  const content= document.getElementById('detail-panel-content');

  if (!panel || !content) return;

  const foto = u.foto_utama || u.foto || '';

  content.innerHTML = `
    ${foto ? `<img class="detail-panel__photo" src="${foto}" alt="Foto ${u.nama}" loading="lazy" onerror="this.style.display='none'">` : `<div style="height:var(--sp-8)"></div>`}
    <div class="detail-panel__body">
      <div class="detail-panel__cat" style="color:${cat.warna};">${cat.ikon} ${cat.label}</div>
      <h2 class="detail-panel__name">${u.nama}</h2>
      <p class="detail-panel__tagline">${u.tagline || u.cerita_singkat || u.deskripsi || ''}</p>
      <div class="detail-panel__meta">
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>Dusun ${u.dusun || '-'}, Desa Polobogo</span>
        </div>
        ${u.jam_operasional?.buka ? `
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span style="color:${isOpen ? '#4A7C59' : 'var(--text-subtle)'}">
            ${isOpen ? '✓ Buka sekarang' : 'Tutup'} · ${u.jam_operasional.buka} – ${u.jam_operasional.tutup}
          </span>
        </div>` : ''}
        ${u.harga_kisaran ? `
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          <span>${u.harga_kisaran}</span>
        </div>` : ''}
        ${u.produk_unggulan ? `
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
          <span>${u.produk_unggulan}</span>
        </div>` : ''}
        ${u.pemilik ? `
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span>Pemilik: ${u.pemilik}</span>
        </div>` : ''}
      </div>
      <div class="detail-panel__actions">
        <a href="umkm/index.html?id=${u.id}" class="btn btn-accent">
          Lihat Detail Lengkap
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
        ${u.kontak?.whatsapp ? `
        <a href="https://wa.me/${u.kontak.whatsapp}?text=Halo%20${encodeURIComponent(u.nama)}%2C%20saya%20menemukan%20usaha%20Anda%20di%20Portal%20Ekonomi%20Map%20Desa%20Polobogo.%20Boleh%20saya%20bertanya?" target="_blank" rel="noopener" class="btn btn-outline">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
          WhatsApp
        </a>` : ''}
      </div>
    </div>`;

  panel.classList.add('is-open');
  panel.setAttribute('aria-hidden', 'false');
}


/* ── CLOSE DETAIL ───────────────────────────────────────── */
function closeDetail() {
  _activeId = null;
  App.setParams({ id: null });

  const panel = document.getElementById('detail-panel');
  panel?.classList.remove('is-open');
  panel?.setAttribute('aria-hidden', 'true');

  Object.values(_markers).forEach(m => {
    m.getElement()?.querySelector('.map-pin')?.classList.remove('is-active');
  });
  document.querySelectorAll('.list-item').forEach(li => li.classList.remove('is-active'));
}

// Close panel saat klik map di luar marker
document.getElementById('leaflet-map')?.addEventListener('click', e => {
  if (!e.target.closest('.map-pin') && !e.target.closest('.detail-panel')) {
    closeDetail();
  }
});
