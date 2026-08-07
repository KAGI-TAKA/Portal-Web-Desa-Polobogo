"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Umkm } from "@/types/umkm";
import { KATEGORI_CONFIG } from "@/types/umkm";
import styles from "./MapClient.module.css";

type Props = {
  umkmList: Umkm[];
};

export default function MapClient({ umkmList }: Props) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Center coordinates: Desa Polobogo (-7.3508, 110.4552)
    const map = L.map(mapContainerRef.current, {
      center: [-7.3508, 110.4552],
      zoom: 15,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    // CartoDB Positron / Voyage tiles for a modern minimalist look
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 19,
      }
    ).addTo(map);

    mapInstanceRef.current = map;

    // Add markers for each UMKM
    umkmList.forEach((u) => {
      if (!u.lat || !u.lng) return;

      const kategori = KATEGORI_CONFIG[u.kategori] || KATEGORI_CONFIG.jasa;

      // Custom HTML Marker Icon
      const customIcon = L.divIcon({
        className: styles.customMarker,
        html: `<div class="${styles.markerPin}" style="background-color: ${kategori.warna};">
                 <span>${kategori.ikon}</span>
               </div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -32],
      });

      const gmapsUrl = u.gmaps_url || `https://maps.google.com/?q=${u.lat},${u.lng}`;
      const waUrl = u.kontak_wa ? `https://wa.me/${u.kontak_wa}` : null;

      const popupContent = `
        <div class="${styles.popupContainer}">
          <div class="${styles.popupImageWrap}">
            <img src="${u.foto_url || '/images/kopi-djimpit-main.jpg'}" alt="${u.nama}" class="${styles.popupImg}" />
          </div>
          <div class="${styles.popupBody}">
            <span class="${styles.popupBadge}" style="background-color: ${kategori.warna}22; color: ${kategori.warna};">
              ${kategori.ikon} ${kategori.label}
            </span>
            <h4 class="${styles.popupTitle}">${u.nama}</h4>
            <p class="${styles.popupTagline}">${u.tagline}</p>
            <p class="${styles.popupMeta}">📍 Dusun ${u.dusun}</p>
            <div class="${styles.popupActions}">
              <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="${styles.popupBtnGmaps}">
                📍 Buka Google Maps
              </a>
              ${waUrl ? `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="${styles.popupBtnWa}">WhatsApp</a>` : ''}
            </div>
          </div>
        </div>
      `;

      L.marker([u.lat, u.lng], { icon: customIcon })
        .addTo(map)
        .bindPopup(popupContent);
    });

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
