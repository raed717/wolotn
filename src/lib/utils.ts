import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats a number with the separators of the given language (fr: 18 000, en: 18,000). */
export function formatNumber(value: number, locale: string, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat({ fr: "fr-FR", en: "en-US", it: "it-IT" }[locale], options).format(value);
}
