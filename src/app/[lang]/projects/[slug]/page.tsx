import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { Comparison } from "@/components/charts/comparison";
import { PageHeader } from "@/components/layout/page-header";
import { Gallery, type GalleryImage } from "@/components/projects/gallery";
import { ProjectCard } from "@/components/projects/project-card";
import { CtaBand } from "@/components/sections/cta-band";
import { MediaImage } from "@/components/ui/media-image";
import type { Media } from "@/data/media";
import { getProjectBySlug, getProjectsByService, projects, type Fact, type Section } from "@/data/projects";
import { getService } from "@/data/services";
import { hasLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pathsFor } from "@/lib/pages";
import { DrawLine, Reveal } from "@/components/ui/reveal";
import { cardFrom, stagger } from "@/components/ui/motion-presets";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  const lang = hasLocale(params.lang) ? params.lang : locales[0];
  return projects.map((p) => ({ slug: p.slug[lang] }));
}

async function load(params: PageProps<"/[lang]/projects/[slug]">["params"]) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return null;
  const project = getProjectBySlug(slug, lang);
  return project ? { lang, project } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const data = await load(params);
  if (!data) return {};
  const { lang, project } = data;
  const service = getService(project.service);
  const where = project.location ? ` (${project.location[lang]})` : "";
  return pageMetadata({
    locale: lang,
    title: `${project.title[lang]}${where}`,
    description: `${project.tagline[lang]} ${project.summary[lang]}`.slice(0, 300),
    keywords: [...project.tags, service.name[lang], lang === "fr" ? "WOLO Tunisie" : "WOLO Tunisia"],
    paths: pathsFor((l) => routes.project(l, project)),
    image: { src: project.cover.src, alt: project.cover.alt[lang], width: project.cover.width, height: project.cover.height },
  });
}

const val = (v: Fact["value"], l: Locale) => (typeof v === "string" ? v : v[l]);
const toGallery = (images: Media[], l: Locale): GalleryImage[] =>
  images.map((m) => ({ src: m.src, width: m.width, height: m.height, alt: m.alt[l], caption: m.caption?.[l] }));

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const data = await load(params);
  if (!data) notFound();
  const { lang, project } = data;
  const dict = await getDictionary(lang);
  const service = getService(project.service);
  const related = getProjectsByService(project.service).filter((p) => p.id !== project.id).slice(0, 3);
  const galleryLabels = { enlarge: dict.projects.enlarge, close: dict.projects.closeImage, previous: dict.projects.previous, next: dict.projects.next };

  const facts: { label: string; value: string; note?: string }[] = [
    { label: dict.projects.service, value: service.name[lang] },
    ...(project.location ? [{ label: dict.projects.location, value: project.location[lang] }] : []),
    ...project.facts.map((f) => ({ label: f.label[lang], value: val(f.value, lang), note: f.note?.[lang] })),
    { label: dict.projects.status, value: project.status === "ongoing" ? dict.projects.ongoing : dict.projects.completed },
  ];

  return (
    <>
      <PageHeader
        crumbs={[
          { name: dict.nav.home, href: routes.home(lang) },
          { name: dict.nav.projects, href: routes.projects(lang) },
          { name: project.title[lang], href: routes.project(lang, project) },
        ]}
        eyebrow={service.name[lang]}
        title={project.title[lang]}
        lead={project.tagline[lang]}
      />

      <article>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-12">
          <Reveal from="left" className="lg:col-span-8">
            <div className="relative overflow-hidden border border-line bg-paper">
              <MediaImage media={project.cover} locale={lang} sizes="(min-width: 1024px) 60vw, 100vw" priority />
            </div>
            <p className="mt-8 text-lg leading-relaxed md:text-xl">{project.summary[lang]}</p>
          </Reveal>

          <aside className="lg:col-span-4">
            <Reveal from="right" delay={0.12} className="lg:sticky lg:top-28">
              <h2 className="label text-graphite">{dict.projects.facts}</h2>
              <dl className="mt-4 border-t-2 border-ink">
                {facts.map((f) => (
                  <div key={f.label} className="border-b border-line py-3.5">
                    <dt className="label text-graphite">{f.label}</dt>
                    <dd className="mt-1 font-medium">{f.value}</dd>
                    {f.note && <dd className="mt-0.5 text-sm text-graphite">{f.note}</dd>}
                  </div>
                ))}
              </dl>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="border border-line bg-paper px-2.5 py-1 font-mono text-xs text-graphite">
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>

        {project.comparison && (
          <div className="mx-auto max-w-7xl px-5 pb-14 md:px-8 md:pb-20">
            <Reveal from="scale">
              <Comparison data={project.comparison} locale={lang} labels={dict.chart} />
            </Reveal>
          </div>
        )}

        {project.gallery.length > 0 && (
          <section className="mx-auto max-w-7xl px-5 pb-14 md:px-8 md:pb-20" aria-labelledby="gallery-title">
            <Reveal from="left">
              <h2 id="gallery-title" className="display-tight text-2xl">{dict.projects.gallery}</h2>
            </Reveal>
            <Reveal from="up" delay={0.1}>
              <Gallery className="mt-6" images={toGallery(project.gallery, lang)} labels={galleryLabels} columns={project.gallery.length > 2 ? 3 : 2} />
            </Reveal>
          </section>
        )}

        {project.sections.map((section, i) => (
          <ProjectSection key={i} section={section} locale={lang} galleryLabels={galleryLabels} />
        ))}
      </article>

      {related.length > 0 && (
        <section className="border-t border-line bg-paper">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
            <Reveal from="left" className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="display-tight text-2xl md:text-3xl">{dict.projects.related}</h2>
              <Link href={routes.projects(lang)} className="inline-flex items-center gap-2 text-sm font-medium text-violet hover:underline">
                <ArrowLeft aria-hidden className="size-4" />
                {dict.projects.back}
              </Link>
            </Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal as="li" key={p.id} from={cardFrom(i)} delay={(i % 3) * 0.1} className="flex">
                  <ProjectCard project={p} locale={lang} className="w-full border border-line" />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand locale={lang} dict={dict} />
    </>
  );
}

function ProjectSection({
  section,
  locale,
  galleryLabels,
}: {
  section: Section;
  locale: Locale;
  galleryLabels: { enlarge: string; close: string; previous: string; next: string };
}) {
  const items = section.items?.[locale];
  const images = section.images ?? [];
  const wide = images.length === 0;

  return (
    <section className="mx-auto max-w-7xl px-5 pb-14 md:px-8 md:pb-20">
      <div className="grid gap-8 border-t border-line pt-10 lg:grid-cols-12">
        <Reveal from="left" className={wide ? "lg:col-span-8" : "lg:col-span-5"}>
          <h2 className="display-tight text-2xl">{section.title[locale]}</h2>
          {section.body && <p className="mt-4 leading-relaxed text-graphite">{section.body[locale]}</p>}
          {items && <SectionItems kind={section.kind ?? "list"} items={items} />}
          {section.tags && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {section.tags[locale].map((t) => (
                <li key={t} className="border border-line bg-paper px-2.5 py-1 font-mono text-xs text-graphite">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
        {!wide && (
          <Reveal from="right" delay={0.12} className="lg:col-span-7">
            <Gallery
              images={toGallery(images, locale)}
              labels={galleryLabels}
              columns={images.length === 1 ? 1 : 2}
            />
          </Reveal>
        )}
      </div>
    </section>
  );
}

function SectionItems({ kind, items }: { kind: NonNullable<Section["kind"]>; items: string[] }) {
  if (kind === "steps") {
    return (
      <ol className="mt-6 space-y-0">
        {items.map((item, i) => (
          <Reveal as="li" key={item} from="up" delay={stagger(i, 0.1)} className="relative flex gap-4 pb-5 last:pb-0">
            {i < items.length - 1 && <span aria-hidden className="fiber absolute left-[13px] top-8 h-[calc(100%-2rem)] w-0.5" />}
            <span className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-violet font-mono text-xs text-violet">{i + 1}</span>
            <span className="pt-0.5 leading-relaxed">{item}</span>
          </Reveal>
        ))}
      </ol>
    );
  }
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item, i) => (
        <Reveal as="li" key={item} from="left" delay={stagger(i)} className="flex gap-3 leading-relaxed">
          {kind === "checks" ? (
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-violet" />
          ) : (
            <svg aria-hidden viewBox="0 0 12 12" className="mt-1.5 size-3 shrink-0 text-violet"><path d="M0 6h12" stroke="currentColor" strokeWidth="2" /></svg>
          )}
          <span>{item}</span>
        </Reveal>
      ))}
    </ul>
  );
}

