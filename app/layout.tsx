import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";
import JsonLd from "@/components/seo/JsonLd";
import { getSiteUrl } from "@/lib/siteUrl";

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

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  title: {
    default: "Portal UMKM Polobogo — Katalog Usaha Desa Polobogo",
    template: "%s | Portal UMKM Polobogo",
  },
  description:
    "Direktori resmi dan peta sebaran usaha lokal Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang. Temukan produk pertanian, agrowisata, kuliner, kerajinan, dan jasa warga lereng Merbabu.",
  keywords: [
    "Portal UMKM Polobogo",
    "UMKM Polobogo",
    "Desa Polobogo",
    "Polobogo Getasan",
    "Desa Polobogo Semarang",
    "Agrowisata Kuncen",
    "Kopi Djimpit",
    "Getasan",
    "Kabupaten Semarang",
    "KKN UNNES",
    "produk lokal Semarang",
    "ekonomi desa Polobogo",
  ],
  authors: [{ name: "KKN GIAT 16 UNNES 2026" }],
  creator: "KKN GIAT 16 UNNES 2026",
  publisher: "Desa Polobogo",
  verification: {
    google: "google9c3cef47c9b03f05",
  },
  other: {
    "geo.region": "ID-JT",
    "geo.placename": "Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang",
    "geo.position": "-7.3508;110.4552",
    ICBM: "-7.3508, 110.4552",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Portal UMKM Polobogo",
    title: "Portal UMKM Polobogo — Katalog Usaha Desa Polobogo",
    description:
      "Direktori resmi dan peta sebaran usaha lokal Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang.",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Portal UMKM Desa Polobogo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portal UMKM Polobogo — Desa Polobogo",
    description:
      "Direktori resmi dan peta sebaran usaha lokal Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang.",
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Portal UMKM Polobogo",
  alternateName: "Portal Website Desa Polobogo",
  url: siteUrl,
  description:
    "Portal resmi UMKM dan pemetaan potensi lokal Desa Polobogo, Kecamatan Getasan, Kabupaten Semarang.",
  inLanguage: "id-ID",
};

const placeSchema = {
  "@context": "https://schema.org",
  "@type": "AdministrativeArea",
  name: "Desa Polobogo",
  description:
    "Desa di Kecamatan Getasan, Kabupaten Semarang, Jawa Tengah di lereng Gunung Merbabu.",
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Getasan",
    addressRegion: "Kabupaten Semarang, Jawa Tengah",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -7.3508,
    longitude: 110.4552,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <JsonLd data={[websiteSchema, placeSchema]} />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
