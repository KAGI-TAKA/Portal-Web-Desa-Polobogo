import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Portal UMKM Desa Polobogo",
    short_name: "UMKM Polobogo",
    description:
      "Direktori resmi dan peta sebaran UMKM Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang.",
    start_url: "/",
    display: "standalone",
    background_color: "#F1F3F0",
    theme_color: "#1B4332",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
