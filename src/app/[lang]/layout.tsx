import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { hasLocale, localeTags, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { languageSwitchMap } from "@/lib/pages";
import { routes } from "@/lib/routes";
import { organizationJsonLd } from "@/lib/seo";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#150a24",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(company.siteUrl),
    title: { default: dict.meta.defaultTitle, template: dict.meta.titleTemplate },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    applicationName: "WOLO",
    authors: [{ name: "WOLO", url: company.siteUrl }],
    creator: "WOLO",
    publisher: "WOLO",
    formatDetection: { telephone: false },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    openGraph: { siteName: dict.meta.siteName, type: "website" },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  const navServices = services.map((s) => ({
    id: s.id,
    name: s.name[lang],
    summary: s.summary[lang],
    href: routes.service(lang, s),
  }));

  return (
    <html lang={localeTags[lang]} className={`${archivo.variable} ${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh">
        <SiteHeader
          locale={lang}
          nav={dict.nav}
          services={navServices}
          switchMap={languageSwitchMap()}
          links={{
            home: routes.home(lang),
            services: routes.services(lang),
            projects: routes.projects(lang),
            about: routes.about(lang),
            contact: routes.contact(lang),
          }}
        />
        <main id="main" className="overflow-x-clip">{children}</main>
        <SiteFooter locale={lang} dict={dict} />
        <JsonLd data={organizationJsonLd(lang)} />
      </body>
    </html>
  );
}
