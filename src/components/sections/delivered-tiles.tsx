import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { highlights, type Highlight } from "@/data/about";
import { getService } from "@/data/services";
import type { Locale } from "@/i18n/config";
import { CountUp } from "@/components/ui/count-up";
import { Reveal, type RevealFrom } from "@/components/ui/reveal";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { FigureMotif } from "./figure-motifs";

const layout: Record<Highlight["size"], string> = {
  feature: "md:col-span-2 lg:col-span-7 lg:row-span-2 min-h-[22rem] md:min-h-[26rem]",
  side: "lg:col-span-5 min-h-[13rem]",
  small: "lg:col-span-3 min-h-[15rem]",
};

const numberSize: Record<Highlight["size"], string> = {
  feature: "text-[clamp(3.25rem,7vw,6rem)]",
  side: "text-[clamp(2.5rem,4.4vw,3.5rem)]",
  small: "text-[clamp(2.25rem,3.4vw,2.75rem)]",
};

/** Where each tile slides in from, so the grid assembles toward its center. */
const from: Record<Highlight["size"], RevealFrom> = { feature: "left", side: "right", small: "up" };

/**
 * Headline figures as a tile grid: one dark feature tile for the largest number,
 * the rest on paper, each with a line drawing from its discipline. Numbers count
 * up once. Every tile links to the service that produced the figure.
 */
export function DeliveredTiles({ locale, allLabel }: { locale: Locale; allLabel: string }) {
  let small = 0;
  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {highlights.map((h, i) => {
          const service = getService(h.service);
          const dark = h.size === "feature";
          const delay = h.size === "small" ? 0.1 + small++ * 0.1 : i * 0.08;
          return (
            <Reveal as="li" key={h.id} from={from[h.size]} delay={delay} className={cn("flex", layout[h.size])}>
              <article
                className={cn(
                  "group relative isolate flex w-full flex-col overflow-hidden border p-6 transition-colors md:p-8",
                  dark ? "on-ink border-ink bg-ink text-paper" : "border-line bg-paper text-ink hover:border-violet/40",
                )}
              >
                {dark && (
                  <>
                    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-14 -z-10 h-[58%]">
                      <FigureMotif motif={h.motif} />
                    </div>
                    <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink from-40% via-ink/80 to-transparent" />
                  </>
                )}

                <header className="flex items-center justify-between gap-4">
                  <Link
                    href={routes.service(locale, service)}
                    className={cn("label after:absolute after:inset-0", dark ? "text-mist" : "text-graphite group-hover:text-violet")}
                  >
                    {service.name[locale]}
                  </Link>
                  <ArrowUpRight
                    aria-hidden
                    className={cn(
                      "size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                      dark ? "text-mist group-hover:text-paper" : "text-graphite group-hover:text-violet",
                    )}
                  />
                </header>

                {/* Small tiles: the drawing gets its own band above the number. */}
                {h.size === "small" && (
                  <div aria-hidden className="mt-5 h-24 w-32 text-violet/60">
                    <FigureMotif motif={h.motif} />
                  </div>
                )}

                <div className={cn("flex items-end gap-6", dark ? "mt-auto pt-40" : h.size === "small" ? "mt-6" : "mt-auto pt-6")}>
                  <div className="min-w-0 flex-1">
                    <p className="display flex items-baseline gap-x-2 leading-none">
                      <span className={cn("whitespace-nowrap", numberSize[h.size])}>
                        {h.plus && <span className={dark ? "text-signal" : "text-violet"}>+</span>}
                        <CountUp value={h.value} locale={locale} />
                      </span>
                      {h.unit && <span className={cn("font-mono text-lg font-normal tracking-normal", dark ? "text-mist" : "text-graphite")}>{h.unit[locale]}</span>}
                    </p>
                    <p className={cn("mt-3 text-sm leading-snug md:text-base", dark ? "max-w-md text-paper" : "text-graphite")}>{h.label[locale]}</p>
                    {h.note && <p className={cn("label mt-3", dark ? "text-signal" : "text-violet")}>{h.note[locale]}</p>}
                  </div>
                  {/* Wide tiles: the drawing sits beside the number. */}
                  {h.size === "side" && (
                    <div aria-hidden className="hidden h-28 w-32 shrink-0 text-violet/60 sm:block">
                      <FigureMotif motif={h.motif} />
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>
      <Reveal from="up" delay={0.2} className="mt-8 flex justify-end">
        <Link href={`${routes.about(locale)}#figures`} className="group inline-flex items-center gap-2 text-sm font-medium text-violet">
          {allLabel}
          <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
    </>
  );
}
