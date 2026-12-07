import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { hasImage, type Media } from "@/data/media";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

type Props = {
  media: Media;
  locale: Locale;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Fill the parent box (parent must be positioned) instead of using intrinsic size. */
  fill?: boolean;
};

/** next/image with a labelled placeholder when the file does not exist yet. */
export function MediaImage({ media, locale, sizes, className, imgClassName, priority, fill }: Props) {
  if (!hasImage(media.src)) {
    return <ImagePlaceholder label={media.alt[locale]} className={cn(fill && "absolute inset-0", className)} />;
  }
  return fill ? (
    <Image src={media.src} alt={media.alt[locale]} fill sizes={sizes} priority={priority} className={cn("object-cover", imgClassName)} />
  ) : (
    <Image
      src={media.src}
      alt={media.alt[locale]}
      width={media.width}
      height={media.height}
      sizes={sizes}
      priority={priority}
      className={cn("h-auto w-full", imgClassName, className)}
    />
  );
}

/** Neutral placeholder for images the team will supply later. */
export function ImagePlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex aspect-[4/3] flex-col items-center justify-center gap-3 border border-dashed border-line bg-[repeating-linear-gradient(135deg,transparent_0_10px,rgba(101,32,149,0.05)_10px_11px)] p-6 text-center text-graphite",
        className,
      )}
    >
      <ImageIcon aria-hidden className="size-6 opacity-60" />
      <span className="label max-w-[16rem] normal-case tracking-normal">{label}</span>
    </div>
  );
}
