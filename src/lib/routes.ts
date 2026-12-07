import type { Locale } from "@/i18n/config";
import type { Project } from "@/data/projects";
import type { Service } from "@/data/services";

/**
 * Every internal URL is built here so links, the sitemap, canonical URLs and
 * hreflang alternates always agree.
 */
export const routes = {
  home: (l: Locale) => `/${l}`,
  services: (l: Locale) => `/${l}/services`,
  service: (l: Locale, s: Service) => `/${l}/services/${s.slug[l]}`,
  projects: (l: Locale) => `/${l}/projects`,
  project: (l: Locale, p: Project) => `/${l}/projects/${p.slug[l]}`,
  about: (l: Locale) => `/${l}/about`,
  contact: (l: Locale) => `/${l}/contact`,
};

/** A page described once per language, used for hreflang and the language switcher. */
export type Alternates = Record<Locale, string>;
