"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type GalleryImage = { src: string; width: number; height: number; alt: string; caption?: string };

type Labels = { enlarge: string; close: string; previous: string; next: string };

type Props = {
  images: GalleryImage[];
  labels: Labels;
  /** Grid columns on wide screens. */
  columns?: 1 | 2 | 3;
  className?: string;
};

/** Image grid with a keyboard-accessible lightbox built on the native <dialog> element. */
export function Gallery({ images, labels, columns = 2, className }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [step]);

  if (!images.length) return null;
  const current = index !== null ? images[index] : null;

  return (
    <>
      <ul className={cn("grid gap-4", columns === 2 && "sm:grid-cols-2", columns === 3 && "sm:grid-cols-2 lg:grid-cols-3", className)}>
        {images.map((img, i) => (
          <li key={img.src}>
            <figure>
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block w-full overflow-hidden border border-line bg-paper"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes={columns === 1 ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute right-2 top-2 grid size-8 place-items-center bg-ink/80 text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 aria-hidden className="size-4" />
                  <span className="sr-only">{labels.enlarge}</span>
                </span>
              </button>
              {img.caption && <figcaption className="label mt-2 normal-case tracking-normal text-graphite">{img.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current?.caption ?? current?.alt}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="on-ink m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-ink/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div className="flex h-[100dvh] w-[100vw] flex-col items-center justify-center gap-4 p-4 md:p-10">
            <div className="flex w-full max-w-6xl items-center justify-between text-paper">
              <p className="label text-mist">
                {index! + 1} / {images.length}
                {current.caption && <span className="ml-3 normal-case tracking-normal text-paper">{current.caption}</span>}
              </p>
              <button type="button" onClick={close} className="grid size-10 place-items-center border border-ink-line hover:border-paper" autoFocus>
                <X aria-hidden className="size-5" />
                <span className="sr-only">{labels.close}</span>
              </button>
            </div>
            <div className="relative flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="90vw"
                quality={85}
                className="max-h-full w-auto max-w-full object-contain"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 text-paper">
                <button type="button" onClick={() => step(-1)} className="grid size-11 place-items-center border border-ink-line hover:border-paper">
                  <ChevronLeft aria-hidden className="size-5" />
                  <span className="sr-only">{labels.previous}</span>
                </button>
                <button type="button" onClick={() => step(1)} className="grid size-11 place-items-center border border-ink-line hover:border-paper">
                  <ChevronRight aria-hidden className="size-5" />
                  <span className="sr-only">{labels.next}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
