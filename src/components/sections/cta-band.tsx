import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { company } from "@/data/company";
import { Reveal } from "@/components/ui/reveal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { routes } from "@/lib/routes";

export function CtaBand({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="on-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[1.4fr_1fr] md:items-end md:px-8 md:py-28">
        <Reveal from="left">
          <h2 className="display text-[clamp(2rem,5vw,3.75rem)]">{dict.home.ctaTitle}</h2>
          <p className="mt-6 max-w-xl leading-relaxed text-mist">{dict.home.ctaBody}</p>
        </Reveal>
        <Reveal from="right" delay={0.15} className="flex flex-col gap-4 md:items-end">
          <Link
            href={routes.contact(locale)}
            className="group inline-flex items-center gap-2 bg-paper px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-signal"
          >
            {dict.home.ctaButton}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <p className="font-mono text-sm text-mist">
            <a href={`mailto:${company.email}`} className="hover:text-paper">{company.email}</a>
            <span className="mx-2 text-ink-line">·</span>
            <a href={company.phoneHref} className="hover:text-paper">{company.phone}</a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
