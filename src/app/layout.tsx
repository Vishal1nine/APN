import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";
import { company, socials } from "@/lib/data";

// Full web address of the site, used to build the link-preview image URL.
// Set NEXT_PUBLIC_SITE_URL once the domain exists (see .env.example). On Vercel it falls back to the project address.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "APN Events & Promotions | Event Management Company in Kolkata",
  description:
    "APN Events & Promotions is a Kolkata event management company: corporate and medical events, brand activations and promotions, branding and exhibition stalls. See our work and plan your next event with us.",
  keywords: [
    "event management company Kolkata",
    "corporate events Kolkata",
    "brand activation Kolkata",
    "exhibition stall design Kolkata",
    "branding and signage Kolkata",
    "APN Events & Promotions",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "APN Events & Promotions",
    description: "Event management in Kolkata: Events | Activations | Promotions | Branding | Exhibitions",
    type: "website",
    locale: "en_IN",
    siteName: "APN Events & Promotions",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

// Business details for Google (shown as structured data, invisible to visitors).
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.name,
  description: "Event management company in Kolkata: events, brand activations and promotions, branding and exhibition stalls.",
  url: siteUrl,
  image: `${siteUrl}/opengraph-image.png`,
  email: company.email,
  telephone: company.people.map((p) => p.tel.replace("tel:", "")),
  address: {
    "@type": "PostalAddress",
    streetAddress: "F/H-16, Swamiji Pally, Somenath Apartment, Jyangra, Baguiati",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    postalCode: "700159",
    addressCountry: "IN",
  },
  hasMap: company.mapsUrl,
  sameAs: socials.filter((s) => s.id !== "maps" && s.href).map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
