import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Static HTML export for Hostinger shared hosting (upload `out/`).
  output: "export",
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // cacheComponents + partialPrefetching are unsupported with static export.
  images: {
    // Required for `output: 'export'` — no Next image optimizer on static hosts.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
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
