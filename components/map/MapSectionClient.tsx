"use client";

import dynamic from "next/dynamic";
import type { Umkm } from "@/types/umkm";

const MapClient = dynamic(() => import("@/components/map/MapClient"), {
  ssr: false,
  loading: () => (
    <div
      className="skeleton"
      style={{
        width: "100%",
        height: "600px",
        borderRadius: "16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--color-text-subtle)",
        fontSize: "14px",
      }}
    >
      Memuat peta interaktif…
    </div>
  ),
});

export default function MapSectionClient({ umkmList }: { umkmList: Umkm[] }) {
  return <MapClient umkmList={umkmList} />;
}
