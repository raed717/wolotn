import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The whole site is prerendered at build time (generateStaticParams on every
  // dynamic segment), so Cache Components / Partial Prefetching are not needed.
  turbopack: {
    // The repository sits inside a folder with its own lockfile; pin the root to this app.
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
