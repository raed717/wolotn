import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { MediaImage } from "@/components/ui/media-image";
import { CtaBand } from "@/components/sections/cta-band";
import { countries } from "@/data/countries";
import { projects } from "@/data/projects";
import { getService, services } from "@/data/services";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pathsFor } from "@/lib/pages";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  const cover = projects.find((p) => p.id === "telecom-bim-lod500")!.cover;
  return pageMetadata({
    locale: lang,
    title: dict.projects.metaTitle,
    description: dict.projects.metaDescription,
    paths: pathsFor(routes.projects),
    image: { src: cover.src, alt: cover.alt[lang], width: cover.width, height: cover.height },
  });
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  // Featured first, then by service order.
  const order = services.map((s) => s.id);
  const sorted = [...projects].sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured) || order.indexOf(a.service) - order.indexOf(b.service),
  );

  return (
    <>
      <PageHeader
        crumbs={[
          { name: dict.nav.home, href: routes.home(lang) },
          { name: dict.nav.projects, href: routes.projects(lang) },
        ]}
        title={dict.projects.title}
        lead={dict.projects.lead}
      />
      <ProjectsExplorer
        filters={services.map((s) => ({ id: s.id, label: s.name[lang] }))}
        labels={{
          all: dict.projects.all,
          filter: dict.projects.filterLabel,
          view: dict.projects.viewLabel,
          grid: dict.projects.viewGrid,
          index: dict.projects.viewIndex,
          project: dict.projects.colProject,
          service: dict.projects.service,
          location: dict.projects.location,
          figure: dict.projects.colFigure,
          ongoing: dict.projects.ongoing,
          count: { one: dict.projects.count(1).replace("1", "{n}"), other: dict.projects.count(2).replace("2", "{n}") },
        }}
        items={sorted.map((p) => ({
          id: p.id,
          service: p.service,
          serviceName: getService(p.service).name[lang],
          title: p.title[lang],
          tagline: p.tagline[lang],
          href: routes.project(lang, p),
          location: p.location?.[lang],
          country: countries.find((c) => c.match && p.location?.en.includes(c.match))?.code,
          highlight: p.highlight && {
            value: typeof p.highlight.value === "string" ? p.highlight.value : p.highlight.value[lang],
            label: p.highlight.label[lang],
          },
          ongoing: p.status === "ongoing",
          featured: !!p.featured,
          image: <MediaImage media={p.cover} locale={lang} fill sizes="(min-width: 1024px) 66vw, (min-width: 768px) 50vw, 100vw" />,
        }))}
      />
      <CtaBand locale={lang} dict={dict} />
    </>
  );
}
