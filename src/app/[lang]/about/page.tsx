import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { FiguresLedger } from "@/components/sections/figures-ledger";
import { Leadership } from "@/components/sections/leadership";
import { Organizations } from "@/components/sections/organizations";
import { MediaImage } from "@/components/ui/media-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { vision } from "@/data/about";
import { company } from "@/data/company";
import { media } from "@/data/media";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pathsFor } from "@/lib/pages";
import { DrawLine, Reveal } from "@/components/ui/reveal";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const teamImage = media("/images/about/team-method.png", {
  fr: "L'équipe WOLO au travail",
  en: "The WOLO team at work",
  it: "Il team WOLO al lavoro",
});
const visionImage = media("/images/about/vision.png", {
  fr: "La vision de WOLO : précision, impact durable, collaboration",
  en: "WOLO's vision: precision, lasting impact, collaboration",
  it: "La visione di WOLO: precisione, impatto duraturo, collaborazione",
});

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({
    locale: lang,
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
    paths: pathsFor(routes.about),
    image: { src: teamImage.src, alt: teamImage.alt[lang], width: teamImage.width, height: teamImage.height },
  });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <PageHeader
        crumbs={[
          { name: dict.nav.home, href: routes.home(lang) },
          { name: dict.nav.about, href: routes.about(lang) },
        ]}
        title={dict.about.title}
        lead={dict.about.lead}
      >
        <p className="font-mono text-sm leading-relaxed text-mist">
          {company.address.display[lang]}
          <br />
          36.8475° N · 10.1951° E
        </p>
      </PageHeader>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2 lg:items-center">
        <Reveal from="left">
          <h2 className="display-tight text-3xl md:text-4xl">{dict.about.storyTitle}</h2>
          <div className="prose-wolo mt-6 max-w-xl text-lg leading-relaxed text-graphite">
            {dict.about.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal from="right" delay={0.12} className="overflow-hidden border border-line bg-paper">
          <MediaImage media={teamImage} locale={lang} sizes="(min-width: 1024px) 50vw, 100vw" />
        </Reveal>
      </section>

      <section className="on-ink bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12">
          <Reveal from="left" className="lg:col-span-5">
            <h2 className="display text-4xl md:text-5xl">{dict.about.visionTitle}</h2>
            <p className="mt-6 max-w-md leading-relaxed text-mist">{vision.intro[lang]}</p>
            <div className="mt-10 overflow-hidden border border-ink-line">
              <MediaImage media={visionImage} locale={lang} sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </Reveal>
          <ul className="space-y-px bg-ink-line lg:col-span-6 lg:col-start-7 lg:self-center">
            {vision.pillars.map((pillar, i) => (
              <Reveal as="li" key={pillar.title.en} from="right" delay={0.1 + i * 0.14} className="bg-ink py-8 first:pt-0 last:pb-0">
                <DrawLine className="fiber mb-5 h-0.5 w-12" delay={0.3 + i * 0.14} duration={0.9} />
                <h3 className="display-tight text-2xl">{pillar.title[lang]}</h3>
                <p className="mt-3 leading-relaxed text-mist">{pillar.body[lang]}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="figures" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <Reveal from="left">
          <SectionHeading title={dict.about.figuresTitle} lead={dict.home.figuresLead} />
        </Reveal>
        <div className="mt-12">
          <FiguresLedger locale={lang} />
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <Reveal from="left">
            <SectionHeading title={dict.about.organizationsTitle} />
          </Reveal>
          <div className="mt-10">
            <Organizations locale={lang} labels={{ municipalities: dict.home.municipalities, partners: dict.home.partners }} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <Reveal from="left">
          <SectionHeading title={dict.about.leadershipTitle} lead={dict.home.leadershipLead} />
        </Reveal>
        <div className="mt-10">
          <Leadership locale={lang} photoPlaceholder={dict.about.photoPlaceholder} />
        </div>
      </section>

      <CtaBand locale={lang} dict={dict} />
    </>
  );
}
