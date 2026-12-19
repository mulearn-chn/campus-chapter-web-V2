import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import path from "path";

const nextConfig = (phase: string): NextConfig => ({
  // A production build cleans its output. Keep the running dev server’s assets separate.
  distDir: process.env.NEXT_DIST_DIR || (phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next"),
  outputFileTracingRoot: path.join(__dirname),
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  webpack: (config, { dev }) => {
    if (dev || __dirname.split(path.sep).includes("OneDrive")) {
      // Avoid OneDrive file-lock corruption of .next/cache/webpack/*.pack.gz
      config.cache = { type: "memory" };
    }
    return config;
  },
  images: {
    formats: ["image/webp"],
    deviceSizes: [320, 384, 480, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [32, 48, 64, 96, 128, 160, 224, 256],
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "cdn.jsdelivr.net" },
      { protocol: "https", hostname: "mulearn.org" },
    ],
  },
});

export default nextConfig;
