import { notFound } from "next/navigation";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHeader } from "@/components/layout/page-header";
import { FacebookIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { company } from "@/data/company";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pathsFor } from "@/lib/pages";
import { Reveal } from "@/components/ui/reveal";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
    paths: pathsFor(routes.contact),
  });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const c = dict.contact;

  return (
    <>
      <PageHeader
        crumbs={[
          { name: dict.nav.home, href: routes.home(lang) },
          { name: dict.nav.contact, href: routes.contact(lang) },
        ]}
        title={c.title}
        lead={c.lead}
      />

      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-12">
        <section aria-labelledby="form-title" className="lg:col-span-7">
          <Reveal from="left">
            <h2 id="form-title" className="display-tight text-2xl">{c.formTitle}</h2>
            <div className="mt-8">
              <ContactForm labels={c} />
            </div>
          </Reveal>
        </section>

        <aside aria-labelledby="details-title" className="lg:col-span-4 lg:col-start-9">
          <Reveal from="right" delay={0.1}>
          <h2 id="details-title" className="display-tight text-2xl">{c.detailsTitle}</h2>
          <address className="mt-8 border-t-2 border-ink not-italic">
            <div className="flex gap-4 border-b border-line py-5">
              <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-violet" />
              <div>
                <p className="label text-graphite">{c.hq}</p>
                <p className="mt-1 leading-relaxed">{company.address.display[lang]}</p>
              </div>
            </div>
            <div className="flex gap-4 border-b border-line py-5">
              <Mail aria-hidden className="mt-0.5 size-5 shrink-0 text-violet" />
              <div>
                <p className="label text-graphite">{c.emailLabel}</p>
                <a href={`mailto:${company.email}`} className="mt-1 block hover:text-violet">{company.email}</a>
              </div>
            </div>
            <div className="flex gap-4 border-b border-line py-5">
              <Phone aria-hidden className="mt-0.5 size-5 shrink-0 text-violet" />
              <div>
                <p className="label text-graphite">{c.phoneLabel}</p>
                <a href={company.phoneHref} className="mt-1 block font-mono hover:text-violet">{company.phone}</a>
              </div>
            </div>
          </address>
          </Reveal>

          {/* Map placeholder: replace with an embedded map or a static map image. */}
          <Reveal from="scale" delay={0.15} className="mt-8 flex aspect-[4/3] flex-col items-center justify-center gap-3 border border-dashed border-line bg-[repeating-linear-gradient(0deg,transparent_0_23px,rgba(101,32,149,0.07)_23px_24px),repeating-linear-gradient(90deg,transparent_0_23px,rgba(101,32,149,0.07)_23px_24px)] p-6 text-center">
            <MapPin aria-hidden className="size-6 text-violet" />
            <p className="font-mono text-sm">36.8475° N · 10.1951° E</p>
            <p className="label text-graphite">{c.mapPlaceholder}</p>
            <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-violet hover:underline">
              {c.openMap}
              <ExternalLink aria-hidden className="size-3.5" />
            </a>
          </Reveal>

          <Reveal from="up" delay={0.2} className="mt-8">
            <p className="label text-graphite">{c.follow}</p>
            <div className="mt-3 flex gap-2">
              <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center border border-line bg-paper hover:border-violet hover:text-violet">
                <LinkedInIcon className="size-4" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href={company.social.facebook} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center border border-line bg-paper hover:border-violet hover:text-violet">
                <FacebookIcon className="size-4" />
                <span className="sr-only">Facebook</span>
              </a>
            </div>
          </Reveal>
        </aside>
      </div>
    </>
  );
}
