import type { Metadata } from "next";
import { getUmkmData } from "@/lib/getUmkmData";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import KuncenShowcaseSection from "@/components/sections/KuncenShowcaseSection";
import HighlightSection from "@/components/sections/HighlightSection";
import AboutSnippet from "@/components/sections/AboutSnippet";
import ScrollRevealWrapper from "@/components/ui/ScrollRevealWrapper";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Portal UMKM Polobogo — Katalog Usaha Desa Polobogo",
  description:
    "Portal resmi UMKM Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Direktori usaha lokal, peta UMKM, Agrowisata Kuncen, dan informasi desa di lereng Gunung Merbabu.",
  alternates: {
    canonical: "https://umkm-polobogo.vercel.app",
  },
  openGraph: {
    title: "Portal UMKM Polobogo — Katalog Usaha Desa Polobogo",
    description:
      "Direktori resmi dan peta sebaran usaha lokal Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang.",
    url: "https://umkm-polobogo.vercel.app",
  },
};

export const revalidate = 300;

export default async function HomePage() {
  const umkmList = await getUmkmData();

  const touristAttractionSchema = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: "Agrowisata Lemon & Tani Kuncen",
    description:
      "Kebun Edukasi Lemon California Organik 20 Hektar di Kaki Gunung Merbabu, Dusun Polobogo, Desa Polobogo, Getasan.",
    touristType: ["Agrowisata", "Ekowisata", "Wisata Edukasi Pertanian"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Dusun Polobogo",
      addressLocality: "Desa Polobogo",
      addressRegion: "Kecamatan Getasan, Kabupaten Semarang",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -7.339293902022755,
      longitude: 110.45690062790754,
    },
  };

  const umkmItemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Daftar UMKM Unggulan Desa Polobogo",
    itemListElement: umkmList.slice(0, 6).map((umkm, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "LocalBusiness",
        name: umkm.nama,
        description: umkm.tagline || umkm.cerita,
        address: {
          "@type": "PostalAddress",
          streetAddress: `Dusun ${umkm.dusun}`,
          addressLocality: "Desa Polobogo",
          addressRegion: "Kecamatan Getasan, Kabupaten Semarang",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: umkm.lat,
          longitude: umkm.lng,
        },
      },
    })),
  };

  return (
    <>
      <JsonLd data={[touristAttractionSchema, umkmItemListSchema]} />

      {/* Hero — full viewport */}
      <HeroSection />

      {/* Stats — dark emerald section */}
      <StatsSection totalUmkm={umkmList.length} />

      {/* Sorotan Khusus Destinasi Utama — Agrowisata Lemon & Tani Kuncen */}
      <ScrollRevealWrapper>
        <KuncenShowcaseSection />
      </ScrollRevealWrapper>

      {/* UMKM Pilihan Warga — scalable grid untuk seluruh UMKM */}
      <ScrollRevealWrapper>
        <HighlightSection umkmList={umkmList} />
      </ScrollRevealWrapper>

      {/* About Desa Polobogo */}
      <ScrollRevealWrapper>
        <AboutSnippet />
      </ScrollRevealWrapper>
    </>
  );
}
