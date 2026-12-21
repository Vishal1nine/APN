import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "APN Events & Promotions | Events, Activations, Promotions",
  description:
    "APN Events & Promotions creates unforgettable events, brand activations and promotions. Explore our work and plan your next event with us.",
  openGraph: {
    title: "APN Events & Promotions",
    description: "Events | Activations | Promotions",
    type: "website",
  },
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
