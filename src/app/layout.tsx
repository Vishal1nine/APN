import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";

// Full web address of the site, used to build the link-preview image URL.
// Set NEXT_PUBLIC_SITE_URL once the domain exists (see .env.example). On Vercel it falls back to the project address.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "APN Events & Promotions | Events, Activations, Promotions",
  description:
    "APN Events & Promotions creates unforgettable events, brand activations and promotions. Explore our work and plan your next event with us.",
  openGraph: {
    title: "APN Events & Promotions",
    description: "Events | Activations | Promotions",
    type: "website",
    siteName: "APN Events & Promotions",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white">{children}</body>
    </html>
  );
}
