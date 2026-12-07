import type { Localized } from "@/i18n/config";
import { imageManifest } from "./image-manifest";

export type Media = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  caption?: Localized;
};

/**
 * Builds an image record from a path under /public. Width and height come from
 * the generated manifest so next/image can reserve space and avoid layout shift.
 * Unknown paths fall back to a 4:3 box, which the UI renders as a placeholder.
 */
export function media(src: string, alt: Localized, caption?: Localized): Media {
  const size = imageManifest[src];
  return { src, width: size?.[0] ?? 1200, height: size?.[1] ?? 900, alt, caption };
}

export const hasImage = (src: string) => src in imageManifest;
