import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { absoluteUrl, business, siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tyler’s Detailing | Mobile Auto Detailing, Paint Correction & Ceramic Coatings in DFW",
    template: "%s | Tyler’s Detailing"
  },
  description:
    "Tyler’s Detailing provides mobile auto detailing, interior and exterior detailing, paint correction, ceramic coatings, odor removal, headlight restoration, and more by appointment in the DFW area.",
  openGraph: {
    title: "Tyler’s Detailing | Mobile Auto Detailing, Paint Correction & Ceramic Coatings in DFW",
    description:
      "Mobile interior detailing, exterior detailing, paint correction, ceramic coatings, odor removal, and more by appointment.",
    url: siteUrl,
    siteName: "Tyler’s Detailing",
    images: [
      {
        url: absoluteUrl("/images/blue-lexus-hero.jpg"),
        width: 1960,
        height: 582,
        alt: "Blue Lexus detailed by Tyler’s Detailing"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Tyler’s Detailing | Mobile Auto Detailing in DFW",
    description: "Mobile detailing, paint correction, ceramic coatings, odor removal, and more by appointment.",
    images: [absoluteUrl("/images/blue-lexus-hero.jpg")]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body className="min-h-screen bg-ink font-sans text-slate-50 antialiased">
        <LocalBusinessJsonLd />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyMobileCta />
      </body>
    </html>
  );
}
