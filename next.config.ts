import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hides the small Next.js "N" badge shown on your own computer while running `npm run dev` (visitors never see it).
  devIndicators: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
