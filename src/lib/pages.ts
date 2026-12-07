import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { locales, type Locale } from "@/i18n/config";
import { routes, type Alternates } from "./routes";

const both = (build: (l: Locale) => string): Alternates =>
  Object.fromEntries(locales.map((l) => [l, build(l)])) as Alternates;

/** Every public page, once per language. Feeds the sitemap and the language switcher. */
export function allPages(): { paths: Alternates; priority: number }[] {
  return [
    { paths: both(routes.home), priority: 1 },
    { paths: both(routes.services), priority: 0.9 },
    ...services.map((s) => ({ paths: both((l) => routes.service(l, s)), priority: 0.9 })),
    { paths: both(routes.projects), priority: 0.8 },
    ...projects.map((p) => ({ paths: both((l) => routes.project(l, p)), priority: 0.7 })),
    { paths: both(routes.about), priority: 0.6 },
    { paths: both(routes.contact), priority: 0.7 },
  ];
}

/** Map from any page path to its counterpart in the other language(s). */
export function languageSwitchMap(): Record<string, Alternates> {
  const map: Record<string, Alternates> = {};
  for (const { paths } of allPages()) for (const l of locales) map[paths[l]] = paths;
  return map;
}

export { both as pathsFor };
