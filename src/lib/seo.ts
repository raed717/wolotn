import type { Metadata } from "next";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { localeTags, locales, ogLocales, type Locale } from "@/i18n/config";
import type { Alternates } from "./routes";

type PageMeta = {
  locale: Locale;
  title: string;
  description: string;
  /** Path of this page in every language, e.g. { fr: "/fr/projects/x", en: "/en/projects/y" }. */
  paths: Alternates;
  keywords?: string[];
  image?: { src: string; alt: string; width?: number; height?: number };
  /** Set when the title already contains the brand and must not get the template suffix. */
  absoluteTitle?: boolean;
};

/**
 * Social sharing card (Open Graph / Twitter): the home hero, one per language,
 * 1200 × 630. Used by every page that has no image of its own.
 * To refresh: screenshot /fr, /en and /it at a 1200 × 630 viewport, save as public/og/wolo-<lang>.jpg.
 */
const ogCardAlt: Record<Locale, string> = {
  fr: "WOLO, bureau d'études à Tunis : du réel au numérique. Nuage de points classifié en sol, végétation, bâti et réseau.",
  en: "WOLO, engineering firm in Tunis: from real to digital. Point cloud classified into ground, vegetation, buildings and network.",
  it: "WOLO, studio di ingegneria a Tunisi: dal reale al digitale. Nuvola di punti classificata in terreno, vegetazione, edifici e rete.",
};

export const defaultOgImage = (locale: Locale) => ({
  src: `/og/wolo-${locale}.jpg`,
  alt: ogCardAlt[locale],
  width: 1200,
  height: 630,
});

/**
 * Per-page metadata: canonical URL, hreflang alternates for both languages plus
 * x-default, and Open Graph / Twitter cards.
 */
export function pageMetadata({ locale, title, description, paths, keywords, image, absoluteTitle }: PageMeta): Metadata {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeTags[l]] = paths[l];
  languages["x-default"] = paths.fr;

  const card = image ?? defaultOgImage(locale);
  const images = [{ url: card.src, alt: card.alt, width: card.width, height: card.height }];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: paths[locale], languages },
    openGraph: {
      type: "website",
      siteName: locale === "fr" ? "WOLO Tunisie" : "WOLO Tunisia",
      title,
      description,
      url: paths[locale],
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: card.src, alt: card.alt }] },
  };
}

const abs = (path: string) => new URL(path, company.siteUrl).toString();

/** Organization + LocalBusiness graph, rendered once in the root layout. */
export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": abs("/#organization"),
        name: company.name,
        alternateName: [company.legalName, "WOLO Tunisie", "WOLO Tunisia", "WOLO Tunis"],
        url: company.siteUrl,
        logo: abs("/brand/wolo-mark.png"),
        email: company.email,
        telephone: company.phone,
        sameAs: [company.social.linkedin, company.social.facebook],
      },
      {
        "@type": "ProfessionalService",
        "@id": abs("/#business"),
        name: locale === "fr" ? "WOLO Tunisie" : "WOLO Tunisia",
        parentOrganization: { "@id": abs("/#organization") },
        image: abs("/brand/wolo-mark.png"),
        url: abs(`/${locale}`),
        email: company.email,
        telephone: company.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: company.address.street,
          addressLocality: company.address.locality,
          postalCode: company.address.postalCode,
          addressCountry: company.address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: company.geo.latitude, longitude: company.geo.longitude },
        areaServed: company.areaServed.map((name) => ({ "@type": "Country", name })),
        knowsAbout: services.map((s) => s.name[locale]),
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function serviceJsonLd(opts: { name: string; description: string; path: string; locale: Locale }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    inLanguage: localeTags[opts.locale],
    provider: { "@id": abs("/#organization") },
    areaServed: company.areaServed.map((name) => ({ "@type": "Country", name })),
  };
}
