import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { BarList } from "@/components/charts/bar-list";
import { DataTable } from "@/components/charts/data-table";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectCard } from "@/components/projects/project-card";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProjectsByService } from "@/data/projects";
import { getServiceBySlug, services } from "@/data/services";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pathsFor } from "@/lib/pages";
import { Reveal } from "@/components/ui/reveal";
import { cardFrom, stagger } from "@/components/ui/motion-presets";
import { routes } from "@/lib/routes";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { formatNumber } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  const lang = hasLocale(params.lang) ? params.lang : locales[0];
  return services.map((s) => ({ slug: s.slug[lang] }));
}

async function load(params: PageProps<"/[lang]/services/[slug]">["params"]) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return null;
  const service = getServiceBySlug(slug, lang);
  if (!service) return null;
  return { lang, service };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">) {
  const data = await load(params);
  if (!data) return {};
  const { lang, service } = data;
  const cover = getProjectsByService(service.id)[0]?.cover;
  return pageMetadata({
    locale: lang,
    title: service.seo.title[lang],
    description: service.seo.description[lang],
    keywords: service.seo.keywords[lang],
    paths: pathsFor((l) => routes.service(l, service)),
    image: cover ? { src: cover.src, alt: cover.alt[lang], width: cover.width, height: cover.height } : undefined,
  });
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const data = await load(params);
  if (!data) notFound();
  const { lang, service } = data;
  const dict = await getDictionary(lang);
  const serviceProjects = getProjectsByService(service.id);
  const others = services.filter((s) => s.id !== service.id);

  // BIM: modeled floor area per project, the one comparison these projects share.
  const areaRows = serviceProjects
    .filter((p) => p.areaM2)
    .sort((a, b) => b.areaM2! - a.areaM2!)
    .map((p) => ({ label: p.title[lang], value: p.areaM2! }));
  const areaTitle = { fr: "Surface modélisée par projet", en: "Floor area modeled per project", it: "Superficie modellata per progetto" }[lang];

  return (
    <>
      <PageHeader
        crumbs={[
          { name: dict.nav.home, href: routes.home(lang) },
          { name: dict.nav.services, href: routes.services(lang) },
          { name: service.name[lang], href: routes.service(lang, service) },
        ]}
        eyebrow={service.name[lang]}
        title={service.headline[lang]}
        lead={service.intro[lang]}
      >
        <dl className="grid grid-cols-2 gap-px border border-ink-line bg-ink-line">
          <div className="bg-ink p-4">
            <dt className="label text-mist">{dict.services.projects}</dt>
            <dd className="display-tight mt-2 text-3xl">{serviceProjects.length}</dd>
          </div>
          <div className="bg-ink p-4">
            <dt className="label text-mist">{dict.services.tools}</dt>
            <dd className="mt-2 font-mono text-xs leading-relaxed text-paper">{service.tools.join(" · ")}</dd>
          </div>
        </dl>
      </PageHeader>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal from="left">
            <h2 className="display-tight text-2xl md:text-3xl">{dict.services.capabilities}</h2>
          </Reveal>
          <ul className="mt-8 border-t-2 border-ink">
            {service.capabilities[lang].map((c, i) => (
              <Reveal as="li" key={c} from="left" delay={stagger(i)} className="flex gap-4 border-b border-line py-4">
                <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-violet" />
                <span className="leading-relaxed">{c}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <Reveal from="right">
            <h2 className="label text-graphite">{dict.services.deliverables}</h2>
          </Reveal>
          <ul className="mt-4 space-y-2">
            {service.deliverables[lang].map((d, i) => (
              <Reveal as="li" key={d} from="right" delay={0.1 + stagger(i)} className="border-l-2 border-violet bg-paper px-4 py-3 text-sm">
                {d}
              </Reveal>
            ))}
          </ul>
        </aside>
      </section>

      {areaRows.length > 1 && (
        <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-24">
          <Reveal from="scale">
          <figure className="border border-line bg-paper p-5 md:p-8">
            <figcaption className="display-tight text-xl">{areaTitle}</figcaption>
            <div className="mt-6">
              <BarList
                rows={areaRows}
                unit="m²"
                locale={lang}
                labelWidth={240}
                ariaLabel={`${areaTitle}: ${areaRows.map((r) => `${r.label} ${formatNumber(r.value, lang)} m²`).join(", ")}`}
              />
            </div>
            <DataTable
              summary={dict.chart.showTable}
              columns={[dict.projects.title, "m²"]}
              rows={areaRows.map((r) => [r.label, formatNumber(r.value, lang)])}
            />
          </figure>
          </Reveal>
        </section>
      )}

      <section className="border-t border-line bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <Reveal from="left">
            <SectionHeading title={dict.services.projects} />
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceProjects.map((p, i) => (
              <Reveal as="li" key={p.id} from={cardFrom(i)} delay={(i % 3) * 0.1} className="flex">
                <ProjectCard project={p} locale={lang} className="w-full border border-line" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <nav aria-label={dict.services.otherServices} className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <h2 className="label text-graphite">{dict.services.otherServices}</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {others.map((s, i) => (
            <Reveal as="li" key={s.id} from="up" delay={stagger(i)}>
              <Link href={routes.service(lang, s)} className="inline-block border border-line bg-paper px-4 py-2.5 text-sm transition-colors hover:border-violet hover:text-violet">
                {s.name[lang]}
              </Link>
            </Reveal>
          ))}
        </ul>
      </nav>

      <CtaBand locale={lang} dict={dict} />
      <JsonLd data={serviceJsonLd({ name: service.headline[lang], description: service.seo.description[lang], path: routes.service(lang, service), locale: lang })} />
    </>
  );
}
