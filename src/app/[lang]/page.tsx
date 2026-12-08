import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { HomeHero } from "@/components/hero/home-hero";
import { ProjectCard } from "@/components/projects/project-card";
import { CtaBand } from "@/components/sections/cta-band";
import { Countries } from "@/components/sections/countries";
import { DataChain } from "@/components/sections/data-chain";
import { DeliveredTiles } from "@/components/sections/delivered-tiles";
import { Leadership } from "@/components/sections/leadership";
import { Organizations } from "@/components/sections/organizations";
import { DrawLine, Reveal } from "@/components/ui/reveal";
import { cardFrom } from "@/components/ui/motion-presets";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredProjects, getProjectsByService } from "@/data/projects";
import { dataChain } from "@/data/chain";
import { getService } from "@/data/services";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pathsFor } from "@/lib/pages";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    title: dict.meta.defaultTitle,
    absoluteTitle: true,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    paths: pathsFor(routes.home),
    image: { src: "/images/projects/lidar-classification/cover.png", alt: dict.hero.canvasLabel, width: 902, height: 608 },
  });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const featured = featuredProjects().slice(0, 6);

  return (
    <>
      <HomeHero locale={lang} dict={dict} />

      {/* Services as a data chain: the same block of points reshaped by each discipline in turn. */}
      <section aria-labelledby="chain-title">
        <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
          <Reveal from="left">
            <SectionHeading id="chain-title" eyebrow={dict.nav.services} title={dict.home.servicesTitle} lead={dict.home.servicesLead} />
          </Reveal>
        </div>
        <DataChain
          steps={dataChain.map((c) => {
            const s = getService(c.service);
            return {
              id: s.id,
              name: s.name[lang],
              href: routes.service(lang, s),
              summary: s.summary[lang],
              input: c.input[lang],
              output: c.output[lang],
              count: getProjectsByService(s.id).length,
            };
          })}
          labels={{ in: dict.home.chainIn, out: dict.home.chainOut, cta: dict.home.chainCta, projects: dict.home.projectsLabel, stage: dict.home.chainStage }}
        />
      </section>

      {/* Headline figures as tiles; the full ledger lives on the About page. */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal from="left">
            <SectionHeading title={dict.home.figuresTitle} lead={dict.home.figuresLead} />
          </Reveal>
          <div className="mt-14">
            <DeliveredTiles locale={lang} allLabel={dict.home.allFigures} />
          </div>
        </div>
      </section>

      <Countries locale={lang} dict={dict} />

      {/* Featured projects */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal from="left">
        <SectionHeading
          title={dict.home.featuredTitle}
          lead={dict.home.featuredLead}
          action={
            <Link href={routes.projects(lang)} className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-violet">
              {dict.home.viewAll}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />
        </Reveal>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal as="li" key={p.id} from={cardFrom(i)} delay={(i % 3) * 0.1} className="flex">
              <ProjectCard project={p} locale={lang} className="w-full" />
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Process: a real sequence, so it is numbered and joined by the fiber line. */}
      <section className="on-ink bg-ink text-paper">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal from="left">
            <SectionHeading tone="dark" title={dict.home.processTitle} lead={dict.home.processLead} />
          </Reveal>
          <div className="relative mt-16">
          <DrawLine className="fiber absolute left-[7px] top-2 h-[calc(100%-1rem)] w-0.5 md:left-0 md:top-[7px] md:h-0.5 md:w-full" />
          <ol className="relative grid gap-10 md:grid-cols-5 md:gap-6">
            {dict.home.process.map((step, i) => (
              <Reveal as="li" key={step.title} from="up" delay={0.2 + i * 0.14} className="relative pl-10 md:pl-0 md:pt-10">
                <span aria-hidden className="absolute left-0 top-1 size-4 rounded-full border-2 border-paper bg-ink md:top-0" />
                <p className="label text-mist">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="display-tight mt-2 text-lg">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{step.body}</p>
              </Reveal>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* Municipalities and partners */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <Reveal from="left">
          <SectionHeading title={dict.home.trustTitle} />
        </Reveal>
        <div className="mt-10">
          <Organizations locale={lang} labels={{ municipalities: dict.home.municipalities, partners: dict.home.partners }} />
        </div>
      </section>

      {/* Leadership */}
      <section className="border-t border-line bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <Reveal from="left">
            <SectionHeading title={dict.home.leadershipTitle} lead={dict.home.leadershipLead} />
          </Reveal>
          <div className="mt-10">
            <Leadership locale={lang} photoPlaceholder={dict.about.photoPlaceholder} />
          </div>
        </div>
      </section>

      <CtaBand locale={lang} dict={dict} />
    </>
  );
}
