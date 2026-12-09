"use client";

import { IMAGE_THUMB_WIDTHS, IMAGE_WIDTHS } from "./image-widths";

const WIDTHS = [...IMAGE_THUMB_WIDTHS, ...IMAGE_WIDTHS].sort((a, b) => a - b);
const RASTER = /\.(png|jpe?g|webp)$/i;

/**
 * next/image loader for the static export. There is no image server on the
 * hosting, so every variant is generated at build time by
 * scripts/optimize-images.mjs into out/_img, named <path>.<width>.webp.
 *
 * In development the original file is served (the variants only exist in out/).
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/") || !RASTER.test(src)) return src;
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `/_img${src.replace(RASTER, "")}.${w}.webp`;
}
