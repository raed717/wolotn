import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { MediaImage } from "@/components/ui/media-image";
import { getProjectsByService } from "@/data/projects";
import { services } from "@/data/services";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pathsFor } from "@/lib/pages";
import { DrawLine, Reveal } from "@/components/ui/reveal";
import { cardFrom, stagger } from "@/components/ui/motion-presets";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    title: dict.services.metaTitle,
    description: dict.services.metaDescription,
    paths: pathsFor(routes.services),
    keywords: services.flatMap((s) => s.seo.keywords[lang]).slice(0, 12),
  });
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <PageHeader
        crumbs={[
          { name: dict.nav.home, href: routes.home(lang) },
          { name: dict.nav.services, href: routes.services(lang) },
        ]}
        title={dict.services.title}
        lead={dict.services.lead}
      />

      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <ul className="space-y-6">
          {services.map((s, i) => {
            const serviceProjects = getProjectsByService(s.id);
            const cover = serviceProjects[0]?.cover;
            return (
              <Reveal as="li" key={s.id} from={i % 2 ? "right" : "left"}>
                <article className="group grid overflow-hidden border border-line bg-paper md:grid-cols-2">
                  <div className={`relative aspect-[16/10] bg-ink md:aspect-auto md:min-h-[22rem] ${i % 2 ? "md:order-2" : ""}`}>
                    {cover && <MediaImage media={cover} locale={lang} fill sizes="(min-width: 768px) 50vw, 100vw" />}
                  </div>
                  <div className="flex flex-col p-6 md:p-10">
                    <p className="label text-graphite">
                      {serviceProjects.length} {dict.home.projectsLabel}
                    </p>
                    <h2 className="display-tight mt-3 text-2xl md:text-3xl">{s.headline[lang]}</h2>
                    <p className="mt-4 leading-relaxed text-graphite">{s.intro[lang]}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {s.tools.map((tool) => (
                        <li key={tool} className="border border-line px-2.5 py-1 font-mono text-xs text-graphite">
                          {tool}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={routes.service(lang, s)}
                      className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-medium text-violet hover:underline"
                    >
                      {dict.services.discover}: {s.name[lang]}
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>

      <CtaBand locale={lang} dict={dict} />
    </>
  );
}
