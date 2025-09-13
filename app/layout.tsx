
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import CTAFloat from "@/components/CTAFloat";
import Analytics from "@/components/Analytics";
import Header from "@/components/Header";
import MobileRibbon from "@/components/MobileRibbon";
const inter = Inter({ subsets: ["latin"] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Event Theme Decoration | Book Now",
  description: "Kids, Adults, Anniversary, Baby Shower, Romantic, Office & Flower theme decorations. Fast setup, stunning designs, great prices.",
  alternates: { canonical: siteUrl },
  openGraph: { title: "Event Theme Decoration | Book Now", description: "Transform your event with stunning themes. Book now on WhatsApp.", url: siteUrl, siteName: "Event Theme Decoration", images: [{ url: "/logo.png", width: 1200, height: 630 }], type: "website" },
  twitter: { card: "summary_large_image", title: "Event Theme Decoration", description: "Stunning themes for every occasion.", images: ["/logo.png"] }
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = { "@context": "https://schema.org", "@type": "LocalBusiness", "name": "Event Theme Decoration", "url": siteUrl, "telephone": process.env.NEXT_PUBLIC_PHONE || "", "areaServed": "City-wide", "image": siteUrl + "/logo.png", "priceRange": "₹₹", "sameAs": [] };
  return (
    <html lang="en">
      <body className={inter.className}>
        <Analytics/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        {children}
        <MobileRibbon />
        <CTAFloat />
      </body>
    </html>
  );
}
