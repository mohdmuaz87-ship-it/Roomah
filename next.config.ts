import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  // Hostinger Node sandboxes often break Turbopack worker TCP.
  // Production uses `next build --webpack` (see package.json).
  // Keep workerThreads as a fallback if Turbopack is ever invoked.
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
