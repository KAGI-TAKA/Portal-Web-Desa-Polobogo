"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Umkm } from "@/types/umkm";
import { getKategoriInfo } from "@/types/umkm";
import styles from "./MapClient.module.css";

type Props = {
  umkmList: Umkm[];
};

export default function MapClient({ umkmList }: Props) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Default Center coordinates: Desa Polobogo (-7.3508, 110.4552)
    const map = L.map(mapContainerRef.current, {
      center: [-7.3508, 110.4552],
      zoom: 15,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    // CartoDB Voyager tiles for modern clean mapping
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 19,
      }
    ).addTo(map);

    mapInstanceRef.current = map;

    const markerGroup = L.featureGroup();

    // Add markers for each UMKM
    umkmList.forEach((u) => {
      const rawLat = typeof u.lat === "string" ? parseFloat(String(u.lat).replace(",", ".")) : u.lat;
      const rawLng = typeof u.lng === "string" ? parseFloat(String(u.lng).replace(",", ".")) : u.lng;

      if (isNaN(rawLat) || isNaN(rawLng) || rawLat === 0 || rawLng === 0) return;

      const kategori = getKategoriInfo(u.kategori);

      // Clean vector pin icon
      const customIcon = L.divIcon({
        className: styles.customMarker,
        html: `<div class="${styles.markerPin}" style="background-color: ${kategori.warna};">
                 <div class="${styles.markerDot}"></div>
               </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -28],
      });

      const gmapsUrl = u.gmaps_url || `https://maps.google.com/?q=${rawLat},${rawLng}`;
      const waUrl = u.kontak_wa ? `https://wa.me/${u.kontak_wa}` : null;

      const popupContent = `
        <div class="${styles.popupContainer}">
          <div class="${styles.popupImageWrap}">
            <img src="${u.foto_url || '/images/kopi-djimpit-main.jpg'}" alt="${u.nama}" class="${styles.popupImg}" />
          </div>
          <div class="${styles.popupBody}">
            <span class="${styles.popupBadge}" style="background-color: ${kategori.warna}20; color: ${kategori.warna};">
              ${kategori.label}
            </span>
            <h4 class="${styles.popupTitle}">${u.nama}</h4>
            <p class="${styles.popupTagline}">${u.tagline}</p>
            <p class="${styles.popupMeta}">Dusun ${u.dusun}</p>
            <div class="${styles.popupActions}">
              <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="${styles.popupBtnGmaps}">
                Buka Google Maps →
              </a>
              ${waUrl ? `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="${styles.popupBtnWa}">WhatsApp</a>` : ''}
            </div>
          </div>
        </div>
      `;

      const marker = L.marker([rawLat, rawLng], { icon: customIcon }).bindPopup(popupContent);
      markerGroup.addLayer(marker);
    });

    markerGroup.addTo(map);

    // Otomatis menyesuaikan viewport peta ke seluruh marker jika ada marker
    if (markerGroup.getLayers().length > 0) {
      try {
        map.fitBounds(markerGroup.getBounds().pad(0.15));
      } catch {
        // Fallback jika hanya 1 marker
      }
    }

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [umkmList]);

  return (
    <div className={styles.mapWrapper}>
      <div ref={mapContainerRef} className={styles.mapContainer} />
    </div>
  );
}
