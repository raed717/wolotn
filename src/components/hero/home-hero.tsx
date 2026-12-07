import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { routes } from "@/lib/routes";
import { PointCloud } from "./point-cloud";

const COUNTERS = ["pc-ground", "pc-vegetation", "pc-building", "pc-network"] as [string, string, string, string];
const SWATCHES = ["#8a4fc4", "#e0336a", "#ece6f4", "#ff7a1f"];

export function HomeHero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.hero;
  const classes = [h.classes.ground, h.classes.vegetation, h.classes.building, h.classes.network];

  return (
    <section className="on-ink relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      <div className="hero-fade absolute inset-0 -z-10">
        <PointCloud locale={locale} label={h.canvasLabel} counterIds={COUNTERS} totalId="pc-total" />
        {/* Keeps the headline legible where it overlaps the cloud on small screens. */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink from-35% via-ink/70 via-55% to-transparent to-75% md:bg-gradient-to-r md:from-ink md:from-25% md:via-ink/50 md:via-45% md:to-transparent md:to-65%" />
      </div>

      {/* Top padding clears the fixed 72px header; both gaps shrink with the viewport height. */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-5 pb-[clamp(1rem,5svh,4.5rem)] pt-[calc(4.5rem+clamp(1rem,5svh,4.5rem))] md:justify-center md:px-8">
        <p className="hero-rise label text-mist [--d:100ms]">{h.eyebrow}</p>
        <h1 className="display mt-6 text-[clamp(2.4rem,min(6.8vw,12.5svh),6.25rem)] short:mt-4">
          <span className="hero-wipe block [--d:200ms]">{h.titleA}</span>
          <span className="hero-wipe fiber-text block pb-2 [--d:360ms]">{h.titleB}</span>
        </h1>
        <p className="hero-rise mt-8 max-w-xl [--d:560ms] text-base leading-relaxed text-mist short:mt-5 md:text-lg">{h.lead}</p>
        <div className="hero-rise mt-10 flex flex-wrap gap-3 [--d:700ms] short:mt-6">
          <Link
            href={routes.projects(locale)}
            className="group inline-flex items-center gap-2 bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-signal hover:text-ink"
          >
            {h.ctaProjects}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href={routes.contact(locale)}
            className="inline-flex items-center gap-2 border border-ink-line bg-ink/70 px-5 py-3 text-sm font-medium backdrop-blur-sm transition-colors hover:border-paper"
          >
            {h.ctaContact}
          </Link>
        </div>
      </div>

      {/* Legend for the point cloud: live counts per class as the scan passes. In the flow, so the hero sizes around it. */}
      <div className="hero-bar border-t [--d:850ms] border-ink-line bg-ink/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="label text-mist">
            {h.legendTitle} · <span id="pc-total" className="text-paper">0</span> {h.points}
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4" aria-live="off">
            {classes.map((name, i) => (
              <li key={name} className="flex items-center gap-2 font-mono text-xs">
                <span aria-hidden className="size-2.5 rounded-[2px]" style={{ background: SWATCHES[i] }} />
                <span className="text-mist">{name}</span>
                <span id={COUNTERS[i]} className="ml-auto tabular-nums text-paper md:ml-1">0</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
