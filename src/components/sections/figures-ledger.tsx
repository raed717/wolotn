import Link from "next/link";
import { figureGroups } from "@/data/about";
import { getService } from "@/data/services";
import type { Locale } from "@/i18n/config";
import { Reveal } from "@/components/ui/reveal";
import { routes } from "@/lib/routes";
import { formatNumber } from "@/lib/utils";

/**
 * Key figures set as a survey ledger: grouped by discipline, numbers in mono and
 * right-aligned so magnitudes line up. These units differ, so they are listed,
 * never charted against each other.
 */
export function FiguresLedger({ locale }: { locale: Locale }) {
  return (
    <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
      {figureGroups.map((group, gi) => {
        const service = group.service ? getService(group.service) : null;
        return (
          <Reveal as="section" key={group.id} from={gi % 2 === 0 ? "left" : "right"} delay={Math.floor(gi / 2) * 0.1}>
          <div aria-labelledby={`fig-${group.id}`} role="group">
            <div className="flex items-baseline justify-between border-b-2 border-ink pb-3">
              <h3 id={`fig-${group.id}`} className="display-tight text-lg">
                {group.title[locale]}
              </h3>
              {service && (
                <Link href={routes.service(locale, service)} className="label text-violet hover:underline">
                  {service.name[locale]} →
                </Link>
              )}
            </div>
            <dl>
              {group.figures.map((f, i) => (
                <div key={i} className="grid grid-cols-[minmax(7.5rem,auto)_1fr] items-baseline gap-x-5 border-b border-line py-3">
                  <dt className="order-2 text-sm leading-snug text-graphite">{f.label[locale]}</dt>
                  <dd className="order-1 text-right font-mono text-lg tabular-nums text-ink md:text-xl">
                    {f.plus && <span className="text-violet">+</span>}
                    {formatNumber(f.value, locale)}
                    {f.unit && <span className="ml-1 text-sm text-graphite">{f.unit[locale]}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          </Reveal>
        );
      })}
    </div>
  );
}
