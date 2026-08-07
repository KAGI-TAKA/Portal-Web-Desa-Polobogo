import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";

/* ── FONTS (zero layout shift) ─────────────────────────────── */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

/* ── SEO METADATA ───────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL("https://umkm-polobogo.vercel.app"),
  title: {
    default: "Portal UMKM Desa Polobogo — Lereng Gunung Merbabu",
    template: "%s | Portal UMKM Desa Polobogo",
  },
  description:
    "Direktori dan peta UMKM Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Temukan produk lokal kopi arabika, kuliner, dan kerajinan dari lereng Gunung Merbabu.",
  keywords: [
    "UMKM Polobogo", "Kopi Djimpit", "Desa Polobogo",
    "Getasan", "Kabupaten Semarang", "Kopi Merbabu",
    "KKN UNNES", "UMKM Getasan", "produk lokal Semarang",
  ],
  authors: [{ name: "KKN GIAT 16 UNNES 2026" }],
  creator: "KKN GIAT 16 UNNES 2026",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Portal UMKM Desa Polobogo",
    title: "Portal UMKM Desa Polobogo",
    description:
      "Direktori UMKM dan peta usaha lokal Desa Polobogo, lereng Gunung Merbabu.",
    images: [{
      url: "/images/og-cover.jpg",
      width: 1200, height: 630,
      alt: "Portal UMKM Desa Polobogo",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portal UMKM Desa Polobogo",
    description: "Direktori UMKM dan peta usaha lokal Desa Polobogo, lereng Gunung Merbabu.",
    images: ["/images/og-cover.jpg"],
  },
  robots: { index: true, follow: true },
};

/* ── ROOT LAYOUT ────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
