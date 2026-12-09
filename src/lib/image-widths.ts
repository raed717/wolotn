/**
 * Widths of the WebP variants generated for every image in public/images and public/brand.
 * Read by next.config.ts (srcset widths), src/lib/image-loader.ts (URLs) and
 * scripts/optimize-images.mjs (files). Change them here only, then rebuild.
 */
export const IMAGE_WIDTHS = [640, 828, 1080, 1280, 1600, 1920] as const;
export const IMAGE_THUMB_WIDTHS = [64, 128, 256, 384] as const;
