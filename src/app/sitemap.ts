import type { MetadataRoute } from "next";

// Written once at build time (static export).
export const dynamic = "force-static";
import { company } from "@/data/company";
import { localeTags, locales } from "@/i18n/config";
import { allPages } from "@/lib/pages";

/** One entry per page and language, each listing its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (p: string) => new URL(p, company.siteUrl).toString();
  return allPages().flatMap(({ paths, priority }) =>
    locales.map((l) => ({
      url: abs(paths[l]),
      changeFrequency: "monthly" as const,
      priority: l === "fr" ? priority : Math.max(priority - 0.1, 0.1),
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((x) => [localeTags[x], abs(paths[x])]),
          ["x-default", abs(paths.fr)],
        ]),
      },
    })),
  );
}
