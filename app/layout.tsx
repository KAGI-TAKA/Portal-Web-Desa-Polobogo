import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://umkm-polobogo.vercel.app"),
  title: {
    default: "Portal UMKM Polobogo — Katalog Usaha Desa Polobogo",
    template: "%s | Portal UMKM Polobogo",
  },
  description:
    "Direktori resmi dan peta sebaran usaha lokal Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Temukan produk pertanian, agrowisata, kuliner, kerajinan, dan jasa warga lereng Merbabu.",
  keywords: [
    "Portal UMKM Polobogo", "UMKM Polobogo", "Desa Polobogo",
    "Agrowisata Kuncen", "Kopi Djimpit", "Getasan", "Kabupaten Semarang",
    "KKN UNNES", "produk lokal Semarang", "ekonomi desa",
  ],
  authors: [{ name: "KKN GIAT 16 UNNES 2026" }],
  creator: "KKN GIAT 16 UNNES 2026",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Portal UMKM Polobogo",
    title: "Portal UMKM Polobogo — Katalog Usaha Desa Polobogo",
    description:
      "Direktori resmi dan peta sebaran usaha lokal Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang.",
    images: [{
      url: "/images/og-cover.jpg",
      width: 1200, height: 630,
      alt: "Portal UMKM Polobogo",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portal UMKM Polobogo",
    description: "Direktori resmi dan peta sebaran usaha lokal Desa Polobogo, lereng Gunung Merbabu.",
    images: ["/images/og-cover.jpg"],
  },
  robots: { index: true, follow: true },
};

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
