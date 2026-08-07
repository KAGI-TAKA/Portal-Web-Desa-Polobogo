import type { Metadata } from "next";
import { getUmkmData } from "@/lib/getUmkmData";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import HighlightSection from "@/components/sections/HighlightSection";
import AboutSnippet from "@/components/sections/AboutSnippet";
import ScrollRevealWrapper from "@/components/ui/ScrollRevealWrapper";

export const metadata: Metadata = {
  title: "Portal UMKM Desa Polobogo — Lereng Gunung Merbabu",
  description:
    "Portal resmi UMKM Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Direktori usaha lokal, peta UMKM, dan informasi desa di lereng Gunung Merbabu.",
};

// ISR: revalidate setiap 5 menit (sinkron dengan getUmkmData)
export const revalidate = 300;

export default async function HomePage() {
  const umkmList = await getUmkmData();

  return (
    <>
      {/* Hero — full viewport, no reveal needed */}
      <HeroSection />

      {/* Stats — dark section, counters animate on scroll */}
      <StatsSection totalUmkm={umkmList.length} />

      {/* UMKM Highlight — bento grid */}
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
