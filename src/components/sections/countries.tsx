import { countries } from "@/data/countries";
import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { Flag } from "@/components/ui/flag";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { CountriesMap } from "./countries-map";

/** Countries WOLO has delivered in: a flag list beside a map of routes out of Tunis. */
export function Countries({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home;
  const count = (match?: string) => (match ? projects.filter((p) => p.location?.en.includes(match)).length : 0);

  return (
    <section className="on-ink overflow-hidden bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal from="left">
            <SectionHeading tone="dark" eyebrow={t.countriesEyebrow} title={t.countriesTitle} lead={t.countriesLead} />
          </Reveal>
          <ul className="mt-10 border-t border-ink-line">
            {countries.map((c, i) => {
              const n = count(c.match);
              return (
                <Reveal as="li" key={c.code} from="left" delay={0.1 + i * 0.08} className="flex items-start gap-4 border-b border-ink-line py-4">
                  <span className="mt-0.5 flex w-11 shrink-0 justify-start">
                    <Flag code={c.code} height={22} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="display-tight text-lg">{c.name[locale]}</span>
                      {i === 0 ? (
                        <span className="label text-signal">{t.headOffice}</span>
                      ) : (
                        n > 0 && (
                          <span className="label text-mist">
                            {n} {t.projectsLabel}
                          </span>
                        )
                      )}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-mist">{c.note[locale]}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>

        <Reveal from="right" delay={0.15} className="lg:col-span-7 lg:pl-6">
          <div className="mx-auto max-w-xl border border-ink-line bg-ink-raised/40 p-3 sm:p-4 md:p-6">
            <CountriesMap countries={countries} locale={locale} seaLabel={t.seaLabel} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
