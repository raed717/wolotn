import path from "node:path";
import type { NextConfig } from "next";
import { IMAGE_WIDTHS, IMAGE_THUMB_WIDTHS } from "./src/lib/image-widths";

/**
 * Static export: `npm run build` writes a self-contained site to out/, uploaded
 * as-is to the OVH shared hosting over SFTP (see README.md, "Deployment").
 *
 * What a server used to do now lives next to the files:
 * - language redirect, old-site redirects, headers, caching → public/.htaccess
 * - contact form → public/api/contact.php
 * - image resizing → scripts/optimize-images.mjs (run after next build) + src/lib/image-loader.ts
 */
const nextConfig: NextConfig = {
  output: "export",
  experimental: {
    // src/app/global-not-found.tsx becomes out/404.html (the site has one root layout per language).
    globalNotFound: true,
  },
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
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Every width listed here is pre-generated as WebP by scripts/optimize-images.mjs.
    deviceSizes: [...IMAGE_WIDTHS],
    imageSizes: [...IMAGE_THUMB_WIDTHS],
  },
  allowedDevOrigins: ["192.168.0.189"],
};

export default nextConfig;
