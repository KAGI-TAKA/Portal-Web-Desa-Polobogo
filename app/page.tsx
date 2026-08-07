import type { Metadata } from "next";
import { getUmkmData } from "@/lib/getUmkmData";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import KuncenShowcaseSection from "@/components/sections/KuncenShowcaseSection";
import HighlightSection from "@/components/sections/HighlightSection";
import AboutSnippet from "@/components/sections/AboutSnippet";
import ScrollRevealWrapper from "@/components/ui/ScrollRevealWrapper";

export const metadata: Metadata = {
  title: "Portal UMKM Polobogo — Katalog Usaha Desa Polobogo",
  description:
    "Portal resmi UMKM Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Direktori usaha lokal, peta UMKM, Agrowisata Kuncen, dan informasi desa di lereng Gunung Merbabu.",
};

export const revalidate = 300;

export default async function HomePage() {
  const umkmList = await getUmkmData();

  return (
    <>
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
