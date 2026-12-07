import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilter } from "@/components/projects/project-filter";
import { CtaBand } from "@/components/sections/cta-band";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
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
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <ProjectFilter
          allLabel={dict.projects.all}
          filterLabel={dict.projects.filterLabel}
          countLabel={{ one: dict.projects.count(1).replace("1", "{n}"), other: dict.projects.count(2).replace("2", "{n}") }}
          filters={services.map((s) => ({ id: s.id, label: s.name[lang] }))}
          items={sorted.map((p) => ({
            id: p.id,
            service: p.service,
            node: <ProjectCard project={p} locale={lang} headingLevel="h2" className="w-full border border-line" />,
          }))}
        />
      </section>
      <CtaBand locale={lang} dict={dict} />
    </>
  );
}
