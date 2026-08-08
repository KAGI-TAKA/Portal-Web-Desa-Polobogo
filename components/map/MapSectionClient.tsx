"use client";

import dynamic from "next/dynamic";
import type { Umkm } from "@/types/umkm";
import MapLoadingSpinner from "@/components/map/MapLoadingSpinner";

const MapClient = dynamic(() => import("@/components/map/MapClient"), {
  ssr: false,
  loading: () => <MapLoadingSpinner />,
});

export default function MapSectionClient({ umkmList }: { umkmList: Umkm[] }) {
  return <MapClient umkmList={umkmList} />;
}
