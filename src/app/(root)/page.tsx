import { localeLabels, localeTags, locales } from "@/i18n/config";
import { routes } from "@/lib/routes";

/** Shown only for the instant before the redirect, or if scripts are blocked. */
export default function RootPage() {
  return (
    <nav aria-label="Langue / Language / Lingua" style={{ display: "flex", gap: "1.5rem" }}>
      {locales.map((l) => (
        <a key={l} href={routes.home(l)} hrefLang={localeTags[l]} lang={l} style={{ color: "inherit" }}>
          {localeLabels[l].long}
        </a>
      ))}
    </nav>
  );
}
