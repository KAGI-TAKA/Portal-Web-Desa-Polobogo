/**
 * map.js — Leaflet Map, Filtering, Sidebar, Detail Panel
 * Portal Ekonomi Map — Desa Polobogo
 */

"use strict";

/* ── STATE ─────────────────────────────────────────────── */
let _map, _data;
let _markers = {}; // id → Leaflet marker
let _activeCat = []; // [] = semua
let _activeId = null;
let _searchQ = "";
let _landmarkGroup;
let _userMarker = null;
let _accuracyCircle = null;

/* ── INIT ──────────────────────────────────────────────── */
(async function initMap() {
  /* 1. Load data */
  _data = await App.fetchData();
  if (!_data) {
    document.getElementById("umkm-list").innerHTML =
      '<li class="list-empty"><p>Gagal memuat data. Pastikan server berjalan.</p></li>';
    return;
  }
  const lokasiConfig = await App.fetchLokasi();

  /* 2. Read URL params */
  const p = App.getParams();
  _activeCat = p.kategori || [];
  _activeId = p.id || null;
  _searchQ = p.q || "";

  /* 3. Init Leaflet */
  let lat = _data.meta.koordinat_pusat[0];
  let lng = _data.meta.koordinat_pusat[1];
  let zoom = _data.meta.zoom_default || 15;
  let minZoom = 13;
  let maxZoom = 18;
  let utara = -7.335, selatan = -7.365, timur = 110.470, barat = 110.440;

  if (lokasiConfig) {
    if (lokasiConfig.center) {
      lat = lokasiConfig.center.lat;
      lng = lokasiConfig.center.lng;
    }
    if (lokasiConfig.defaultZoom) zoom = lokasiConfig.defaultZoom;
    if (lokasiConfig.minZoom) minZoom = lokasiConfig.minZoom;
    if (lokasiConfig.maxZoom) maxZoom = lokasiConfig.maxZoom;
    if (lokasiConfig.maxBounds) {
      utara = lokasiConfig.maxBounds.utara;
      selatan = lokasiConfig.maxBounds.selatan;
      timur = lokasiConfig.maxBounds.timur;
      barat = lokasiConfig.maxBounds.barat;
    }
  }

  // Define Bounding Box & Zoom Limits for Desa Polobogo
  const bounds = L.latLngBounds([selatan, barat], [utara, timur]);

  _map = L.map("leaflet-map", {
    center: [lat, lng],
    zoom: zoom,
    minZoom: minZoom,
    maxZoom: maxZoom,
    maxBounds: bounds,
    zoomControl: false,
    attributionControl: true,
  });

  console.log("[Map Config] Loaded from lokasi-desa.json:", {
    center: [lat, lng],
    zoom: zoom,
    minZoom: minZoom,
    maxZoom: maxZoom,
    bounds: {
      sw: bounds.getSouthWest().toString(),
      ne: bounds.getNorthEast().toString()
    }
  });

  // Base Layers
  const ilustrasiLayer = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}{r}.png",
    {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
      maxZoom: maxZoom
    }
  );

  const satelitLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
      maxZoom: maxZoom
    }
  );

  // Read layer from URL or default to 'ilustrasi'
  let activeLayerName = p.layer === "satelit" ? "satelit" : "ilustrasi";
  let activeLayer = activeLayerName === "satelit" ? satelitLayer : ilustrasiLayer;
  activeLayer.addTo(_map);

  const mapEl = document.getElementById("leaflet-map");
  if (activeLayerName === "satelit") {
    mapEl?.classList.add("map-satelit-active");
  }

  // Handle Loading Indicator for Tiles (especially satellite)
  const layerControl = document.getElementById("map-layer-control");
  
  function handleLayerLoading(layer) {
    layer.on("loading", () => {
      layerControl?.classList.add("is-loading");
    });
    layer.on("load", () => {
      layerControl?.classList.remove("is-loading");
    });
    layer.on("tileerror", () => {
      layerControl?.classList.remove("is-loading");
    });
  }
  handleLayerLoading(ilustrasiLayer);
  handleLayerLoading(satelitLayer);

  // Toggle buttons functionality
  const btnIlustrasi = document.getElementById("layer-btn-ilustrasi");
  const btnSatelit   = document.getElementById("layer-btn-satelit");

  if (activeLayerName === "satelit") {
    btnIlustrasi?.classList.remove("is-active");
    btnIlustrasi?.setAttribute("aria-pressed", "false");
    btnSatelit?.classList.add("is-active");
    btnSatelit?.setAttribute("aria-pressed", "true");
  } else {
    btnSatelit?.classList.remove("is-active");
    btnSatelit?.setAttribute("aria-pressed", "false");
    btnIlustrasi?.classList.add("is-active");
    btnIlustrasi?.setAttribute("aria-pressed", "true");
  }

  function switchLayer(layerName) {
    if (activeLayerName === layerName) return;

    if (layerName === "satelit") {
      _map.removeLayer(ilustrasiLayer);
      satelitLayer.addTo(_map);
      mapEl?.classList.add("map-satelit-active");
      
      btnIlustrasi?.classList.remove("is-active");
      btnIlustrasi?.setAttribute("aria-pressed", "false");
      btnSatelit?.classList.add("is-active");
      btnSatelit?.setAttribute("aria-pressed", "true");
      
      activeLayerName = "satelit";
    } else {
      _map.removeLayer(satelitLayer);
      ilustrasiLayer.addTo(_map);
      mapEl?.classList.remove("map-satelit-active");
      
      btnSatelit?.classList.remove("is-active");
      btnSatelit?.setAttribute("aria-pressed", "false");
      btnIlustrasi?.classList.add("is-active");
      btnIlustrasi?.setAttribute("aria-pressed", "true");
      
      activeLayerName = "ilustrasi";
    }

    App.setParams({ layer: activeLayerName });
  }

  btnIlustrasi?.addEventListener("click", () => switchLayer("ilustrasi"));
  btnSatelit?.addEventListener("click", () => switchLayer("satelit"));

  /* 4. Custom map controls */
  document
    .getElementById("btn-zoom-in")
    ?.addEventListener("click", () => _map.zoomIn());
  document
    .getElementById("btn-zoom-out")
    ?.addEventListener("click", () => _map.zoomOut());
  document.getElementById("btn-reset-view")?.addEventListener("click", () => {
    _map.flyTo([lat, lng], zoom, { duration: 0.8 });
  });

  /* 5. Build UI */
  buildCatChips();
  buildLegend();
  buildMarkers();
  buildSidebarList();

  // Initialize Landmark Group
  _landmarkGroup = L.layerGroup().addTo(_map);
  buildLandmarks();

  // Landmark Checkbox Toggle
  const toggleLandmarks = document.getElementById("toggle-landmarks");
  toggleLandmarks?.addEventListener("change", (e) => {
    if (e.target.checked) {
      _map.addLayer(_landmarkGroup);
    } else {
      _map.removeLayer(_landmarkGroup);
    }
  });

  // Geolocation control
  const btnLocate = document.getElementById("btn-locate-me");
  btnLocate?.addEventListener("click", locateUser);

  /* 6. Restore state from URL */
  if (_searchQ) {
    const inp = document.getElementById("search-input");
    if (inp) inp.value = _searchQ;
  }

  /* 7. Open active item */
  if (_activeId) {
    setTimeout(() => openDetail(_activeId), 400);
  }

  /* 8. Sidebar toggle (mobile) */
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const sidebar = document.getElementById("sidebar");
  let collapsed = false;
  sidebarToggle?.addEventListener("click", () => {
    collapsed = !collapsed;
    sidebar.classList.toggle("is-collapsed", collapsed);
    const icon = document.getElementById("toggle-icon");
    if (icon)
      icon.setAttribute(
        "points",
        collapsed ? "6 9 12 15 18 9" : "18 15 12 9 6 15",
      );
    if (!collapsed) setTimeout(() => _map.invalidateSize(), 400);
  });

  /* 9. Detail close */
  document
    .getElementById("detail-close")
    ?.addEventListener("click", closeDetail);

  /* 10. Search input */
  const searchInput = document.getElementById("search-input");
  searchInput?.addEventListener("input", () => {
    _searchQ = searchInput.value.trim().toLowerCase();
    App.setParams({ q: _searchQ || null });
    applyFilters();
  });

  /* 11. Invalidate size after nav renders */
  setTimeout(() => _map.invalidateSize(), 100);
})();

/* ── BUILD CATEGORY CHIPS ──────────────────────────────── */
function buildCatChips() {
  const container = document.getElementById("cat-chips");
  if (!container || !_data) return;

  _data.kategori.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className =
      "cat-chip" + (_activeCat.includes(cat.id) ? " is-active" : "");
    btn.dataset.cat = cat.id;
    btn.setAttribute("aria-pressed", _activeCat.includes(cat.id).toString());
    btn.innerHTML = `<span class="chip-dot" style="background-color:${cat.warna}"></span> ${cat.ikon} ${cat.label}`;
    btn.addEventListener("click", () => toggleCat(cat.id, cat.warna, btn));
    container.appendChild(btn);
  });
}

function toggleCat(id, warna, btn) {
  const allBtn = document.querySelector('[data-cat="semua"]');

  if (_activeCat.includes(id)) {
    _activeCat = _activeCat.filter((c) => c !== id);
  } else {
    _activeCat.push(id);
  }

  btn.classList.toggle("is-active", _activeCat.includes(id));
  btn.setAttribute("aria-pressed", _activeCat.includes(id).toString());

  if (_activeCat.includes(id)) {
    btn.style.backgroundColor = warna;
    btn.style.color = "white";
  } else {
    btn.style.backgroundColor = "";
    btn.style.color = "";
  }

  if (allBtn) {
    const allActive = _activeCat.length === 0;
    allBtn.classList.toggle("is-active", allActive);
    allBtn.style.backgroundColor = allActive ? "var(--ink)" : "";
    allBtn.style.color = allActive ? "white" : "";
  }

  App.setParams({ kategori: _activeCat.length ? _activeCat : null });
  applyFilters();
}

// Handle "Semua" chip separately
document.addEventListener("click", (e) => {
  if (e.target.closest('[data-cat="semua"]')) {
    _activeCat = [];
    App.setParams({ kategori: null });
    document.querySelectorAll(".cat-chip").forEach((c) => {
      const active = c.dataset.cat === "semua";
      c.classList.toggle("is-active", active);
      c.style.backgroundColor = active ? "var(--ink)" : "";
      c.style.color = active ? "white" : "";
    });
    applyFilters();
  }
});

/* ── BUILD LEGEND ──────────────────────────────────────── */
function buildLegend() {
  const container = document.getElementById("legend-items");
  if (!container || !_data) return;

  _data.kategori.forEach((cat) => {
    const row = document.createElement("div");
    row.className = "map-legend__item";
    row.innerHTML = `
      <div class="legend-pin" style="background-color:${cat.warna}"></div>
      <span>${cat.ikon} ${cat.label}</span>`;
    container.appendChild(row);
  });
}

/* ── BUILD MARKERS ─────────────────────────────────────── */
function buildMarkers() {
  if (!_data || !_map) return;

  _data.umkm.forEach((u) => {
    if (!u.aktif || !u.koordinat) return;

    const cat = App.getCatInfo(_data, u.kategori);
    const icon = L.divIcon({
      className: "",
      html: `<div class="map-pin" data-id="${u.id}" style="background-color:${cat.warna};color:${cat.warna};" title="${u.nama}"><span class="map-pin__inner">${cat.ikon}</span></div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 36],
      popupAnchor: [0, -38],
    });

    const marker = L.marker(u.koordinat, { icon })
      .addTo(_map)
      .on("click", () => openDetail(u.id));

    _markers[u.id] = marker;
  });
}

/* ── BUILD SIDEBAR LIST ─────────────────────────────────── */
function buildSidebarList() {
  renderList(getFiltered());
}

function getFiltered() {
  if (!_data) return [];
  return _data.umkm.filter((u) => u.aktif);
}

function matchesFilter(u) {
  if (_activeCat.length && !_activeCat.includes(u.kategori)) return false;
  if (_searchQ) {
    const q = _searchQ;
    const inName = u.nama.toLowerCase().includes(q);
    const inDusun = (u.dusun || "").toLowerCase().includes(q);
    const inDesc = (u.cerita_singkat || u.deskripsi || "")
      .toLowerCase()
      .includes(q);
    const inProd = (u.produk_unggulan || "").toLowerCase().includes(q);
    if (!inName && !inDusun && !inDesc && !inProd) return false;
  }
  return true;
}

function renderList(all) {
  const list = document.getElementById("umkm-list");
  const count = document.getElementById("list-count");
  if (!list) return;

  const matched = all.filter(matchesFilter);
  if (count) count.textContent = `${matched.length} UMKM ditemukan`;

  if (!all.length) {
    list.innerHTML = '<li class="list-empty"><p>Belum ada data UMKM.</p></li>';
    return;
  }

  list.innerHTML = all
    .map((u) => {
      const cat = App.getCatInfo(_data, u.kategori);
      const isOpen = App.isOpenNow(u.jam_operasional);
      const faded = matchesFilter(u) ? "" : " is-faded";
      return `
    <li class="list-item${faded}${_activeId === u.id ? " is-active" : ""}"
        data-id="${u.id}" tabindex="0" role="button"
        aria-label="${u.nama}, ${cat.label}, Dusun ${u.dusun}"
        onclick="openDetailFromList('${u.id}')"
        onkeydown="if(event.key==='Enter'||event.key===' ') openDetailFromList('${u.id}')">
      <div class="list-item__icon" style="background-color:${cat.warna};">${cat.ikon}</div>
      <div class="list-item__body">
        <div class="list-item__name">${u.nama}</div>
        <div class="list-item__sub">${cat.label} · Dsn. ${u.dusun || "-"}</div>
      </div>
      <div class="list-item__status ${isOpen ? "open" : "closed"}" title="${isOpen ? "Buka" : "Tutup"}"></div>
    </li>`;
    })
    .join("");
}

window.openDetailFromList = function (id) {
  openDetail(id);
};

/* ── APPLY FILTERS ─────────────────────────────────────── */
function applyFilters() {
  // cara lebih rapi: loop dari _data langsung
  _data.umkm.forEach((u) => {
    const marker = _markers[u.id];
    const el = marker?.getElement()?.querySelector(".map-pin");
    if (el) el.classList.toggle("is-faded", !matchesFilter(u));
  });

  renderList(getFiltered());

  if (_activeId && !matchesFilter(_data.umkm.find((x) => x.id === _activeId))) {
    closeDetail();
  }
}

/* ── OPEN DETAIL ────────────────────────────────────────── */
function openDetail(id) {
  const u = _data?.umkm.find((x) => x.id === id);
  if (!u) return;

  _activeId = id;
  App.setParams({ id });

  // Pan map to marker (offset for panel)
  const coord = u.koordinat;
  if (coord && _map) {
    _map.flyTo(coord, Math.max(_map.getZoom(), 16), {
      duration: 0.9,
      easeLinearity: 0.2,
    });
  }

  // Activate marker
  Object.entries(_markers).forEach(([mid, m]) => {
    m.getElement()
      ?.querySelector(".map-pin")
      ?.classList.toggle("is-active", mid === id);
  });

  // Activate list item
  document.querySelectorAll(".list-item").forEach((li) => {
    li.classList.toggle("is-active", li.dataset.id === id);
  });

  // Build panel content
  const cat = App.getCatInfo(_data, u.kategori);
  const isOpen = App.isOpenNow(u.jam_operasional);
  const panel = document.getElementById("detail-panel");
  const content = document.getElementById("detail-panel-content");

  if (!panel || !content) return;

  const foto = u.foto_utama || u.foto || "";

  content.innerHTML = `
    ${foto ? `<img class="detail-panel__photo" src="${foto}" alt="Foto ${u.nama}" loading="lazy" onerror="this.style.display='none'">` : `<div style="height:var(--sp-8)"></div>`}
    <div class="detail-panel__body">
      <div class="detail-panel__cat" style="color:${cat.warna};">${cat.ikon} ${cat.label}</div>
      <h2 class="detail-panel__name">${u.nama}</h2>
      <p class="detail-panel__tagline">${u.tagline || u.cerita_singkat || u.deskripsi || ""}</p>
      <div class="detail-panel__meta">
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>Dusun ${u.dusun || "-"}, Desa Polobogo</span>
        </div>
        ${
          u.jam_operasional?.buka
            ? `
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span style="color:${isOpen ? "#4A7C59" : "var(--text-subtle)"}">
            ${isOpen ? "✓ Buka sekarang" : "Tutup"} · ${u.jam_operasional.buka} – ${u.jam_operasional.tutup}
          </span>
        </div>`
            : ""
        }
        ${
          u.harga_kisaran
            ? `
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          <span>${u.harga_kisaran}</span>
        </div>`
            : ""
        }
        ${
          u.produk_unggulan
            ? `
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
          <span>${u.produk_unggulan}</span>
        </div>`
            : ""
        }
        ${
          u.pemilik
            ? `
        <div class="detail-meta-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span>Pemilik: ${u.pemilik}</span>
        </div>`
            : ""
        }
      </div>
      <div class="detail-panel__actions">
        <a href="umkm/index.html?id=${u.id}" class="btn btn-accent">
          Lihat Detail Lengkap
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
        ${
          u.kontak?.whatsapp
            ? `
        <a href="https://wa.me/${u.kontak.whatsapp}?text=Halo%20${encodeURIComponent(u.nama)}%2C%20saya%20menemukan%20usaha%20Anda%20di%20Portal%20Ekonomi%20Map%20Desa%20Polobogo.%20Boleh%20saya%20bertanya?" target="_blank" rel="noopener" class="btn btn-outline">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
          WhatsApp
        </a>`
            : ""
        }
      </div>
    </div>`;

  panel.classList.add("is-open");
  panel.setAttribute("aria-hidden", "false");
}

/* ── CLOSE DETAIL ───────────────────────────────────────── */
function closeDetail() {
  _activeId = null;
  App.setParams({ id: null });

  const panel = document.getElementById("detail-panel");
  panel?.classList.remove("is-open");
  panel?.setAttribute("aria-hidden", "true");

  Object.values(_markers).forEach((m) => {
    m.getElement()?.querySelector(".map-pin")?.classList.remove("is-active");
  });
  document
    .querySelectorAll(".list-item")
    .forEach((li) => li.classList.remove("is-active"));
}

// Close panel saat klik map di luar marker
document.getElementById("leaflet-map")?.addEventListener("click", (e) => {
  if (!e.target.closest(".map-pin") && !e.target.closest(".detail-panel")) {
    closeDetail();
  }
});

/* ── BUILD LANDMARKS ────────────────────────────────────── */
async function buildLandmarks() {
  if (!_landmarkGroup) return;

  const data = await App.fetchLandmarks();
  if (!data || !data.landmarks) return;

  _landmarkGroup.clearLayers();

  data.landmarks.forEach((l) => {
    // Skip placeholder or invalid coordinates
    if (l.lat === 0.0 || l.lng === 0.0 || !l.lat || !l.lng) return;

    // Define icons for landmark types
    let iconEmoji = "🚩";
    if (l.tipe === "kantor") iconEmoji = "🏛️";
    else if (l.tipe === "ibadah") iconEmoji = "🕌";
    else if (l.tipe === "sekolah") iconEmoji = "🏫";
    else if (l.tipe === "wisata") iconEmoji = "🏔️";

    const icon = L.divIcon({
      className: "",
      html: `<div class="map-pin-landmark" title="${l.nama}"><span class="map-pin-landmark__inner">${iconEmoji}</span></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
      popupAnchor: [0, -32]
    });

    const marker = L.marker([l.lat, l.lng], { icon })
      .bindPopup(`<strong style="font-family:var(--font-ui);font-size:13px;color:var(--ink);">${l.nama}</strong><br><span style="font-family:var(--font-ui);font-size:11px;color:var(--text-secondary);">${l.keterangan || ''}</span>`)
      .addTo(_landmarkGroup);
  });
}

/* ── GEOLOCATION (LOCATE USER) ───────────────────────────── */
function locateUser() {
  if (!navigator.geolocation) {
    showToast("Browser Anda tidak mendukung deteksi lokasi.");
    return;
  }

  const btnLocate = document.getElementById("btn-locate-me");
  if (btnLocate) {
    btnLocate.classList.add("is-loading");
    btnLocate.disabled = true;
  }

  showToast("Mencari lokasi Anda...");

  const options = {
    enableHighAccuracy: true,
    timeout: 20000, // 20 seconds timeout for better reliability
    maximumAge: 0
  };

  navigator.geolocation.getCurrentPosition(
    (position) => {
      // Clean up loading state
      if (btnLocate) {
        btnLocate.classList.remove("is-loading");
        btnLocate.disabled = false;
      }

      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      const accuracy = position.coords.accuracy;

      // Check if location is outside the bounds of Desa Polobogo
      if (_map.options.maxBounds && !_map.options.maxBounds.contains([lat, lng])) {
        showToast("Lokasi Anda berada di luar cakupan peta Desa Polobogo.");
        return;
      }

      // Success: Render/Update accuracy circle and user pin
      if (_accuracyCircle) _map.removeLayer(_accuracyCircle);
      if (_userMarker) _map.removeLayer(_userMarker);

      _accuracyCircle = L.circle([lat, lng], {
        radius: Math.min(accuracy, 150),
        color: "#1e90ff",
        fillColor: "#1e90ff",
        fillOpacity: 0.12,
        weight: 1,
        pointerEvents: "none"
      }).addTo(_map);

      const userIcon = L.divIcon({
        className: "",
        html: '<div class="map-user-pin"></div>',
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      });

      _userMarker = L.marker([lat, lng], { icon: userIcon })
        .bindPopup('<strong style="font-family:var(--font-ui);font-size:12px;color:#1e90ff;">Posisi Anda Sekarang</strong>')
        .addTo(_map);

      // Smooth pan and zoom
      _map.flyTo([lat, lng], 17, {
        duration: 1.2,
        easeLinearity: 0.2
      });

      showToast("Lokasi ditemukan!");
    },
    (error) => {
      // Clean up loading state
      if (btnLocate) {
        btnLocate.classList.remove("is-loading");
        btnLocate.disabled = false;
      }

      console.warn("[Geolocation] Error:", error);
      switch (error.code) {
        case error.PERMISSION_DENIED:
          showToast("Akses geolokasi ditolak oleh pengguna/browser.");
          break;
        case error.POSITION_UNAVAILABLE:
          showToast("Lokasi sulit dideteksi di perangkat ini. Coba gunakan HP dengan GPS aktif untuk hasil lebih akurat.");
          break;
        case error.TIMEOUT:
          showToast("Waktu pencarian habis. Lokasi sulit dideteksi di perangkat ini, coba gunakan HP dengan GPS aktif.");
          break;
        default:
          showToast("Gagal mendeteksi lokasi.");
          break;
      }
    },
    options
  );
}

/* ── TOAST NOTIFICATION HELPERS ──────────────────────────── */
function showToast(message) {
  const toast = document.getElementById("map-toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");
  toast.setAttribute("aria-hidden", "false");

  if (window.toastTimeout) clearTimeout(window.toastTimeout);

  window.toastTimeout = setTimeout(() => {
    toast.classList.remove("is-visible");
    toast.setAttribute("aria-hidden", "true");
  }, 3500);
}
