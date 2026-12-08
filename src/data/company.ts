import type { Localized } from "@/i18n/config";

/**
 * Company identity. Single source of truth for contact details, used by the
 * header, footer, contact page and the JSON-LD structured data.
 */
export const company = {
  name: "WOLO",
  legalName: "WOLO Engineering",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://wolo.tn",
  email: "administration@wolo.tn",
  phone: "+216 26 918 668",
  phoneHref: "tel:+21626918668",
  address: {
    street: "Immeuble Lloyd, 1er étage, Centre Urbain Nord",
    locality: "Tunis",
    postalCode: "1082",
    country: "TN",
    countryName: { fr: "Tunisie", en: "Tunisia", it: "Tunisia" } satisfies Localized,
    display: {
      fr: "Immeuble Lloyd, 1er étage, Centre Urbain Nord, 1082 Tunis, Tunisie",
      en: "Lloyd Building, 1st floor, Centre Urbain Nord, 1082 Tunis, Tunisia",
      it: "Immeuble Lloyd, 1° piano, Centre Urbain Nord, 1082 Tunisi, Tunisia",
    } satisfies Localized,
  },
  /** Centre Urbain Nord, Tunis. Used for the map link and LocalBusiness geo. */
  geo: { latitude: 36.8475, longitude: 10.1951 },
  mapsUrl: "https://www.openstreetmap.org/?mlat=36.8475&mlon=10.1951#map=16/36.8475/10.1951",
  social: {
    linkedin: "https://www.linkedin.com/company/wolo-engineering/",
    facebook: "https://www.facebook.com/profile.php?id=100095144259053",
  },
  areaServed: ["Tunisia", "Italy", "Greece", "Switzerland", "Libya"],
} as const;
