import type { Comparison as ComparisonData } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { formatNumber } from "@/lib/utils";
import { BarList } from "./bar-list";
import { CHART_COLORS } from "./palette";
import { DataTable } from "./data-table";

/**
 * Renders a project comparison. Metrics use different units, so each metric gets
 * its own small chart (never a shared or dual axis). With one entity, the metrics
 * become the rows of a single chart.
 */
export function Comparison({ data, locale, labels }: { data: ComparisonData; locale: Locale; labels: Dictionary["chart"] }) {
  const fmt = (v: number) => formatNumber(v, locale, { maximumFractionDigits: 2 });
  const single = data.entities.length === 1;

  return (
    <figure className="border border-line bg-paper p-5 md:p-8">
      <figcaption>
        <p className="display-tight text-xl">{data.title[locale]}</p>
        {data.description && <p className="mt-2 text-sm text-graphite">{data.description[locale]}</p>}
      </figcaption>

      {!single && (
        <ul className="mt-5 flex flex-wrap gap-5" aria-label={{ fr: "Légende", en: "Legend", it: "Legenda" }[locale]}>
          {data.entities.map((e, i) => (
            <li key={e.id} className="flex items-center gap-2 text-sm">
              <span aria-hidden className="size-3 rounded-xs" style={{ background: CHART_COLORS[i] }} />
              {e.name}
            </li>
          ))}
        </ul>
      )}

      {single ? (
        <div className="mt-6">
          <BarList
            locale={locale}
            unit={data.metrics[0].unit[locale]}
            labelWidth={64}
            ariaLabel={`${data.title[locale]}: ${data.metrics.map((m) => `${m.label[locale]} ${fmt(m.values[0])} ${m.unit[locale]}`).join(", ")}`}
            rows={data.metrics.map((m) => ({ label: m.label[locale], value: m.values[0] }))}
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {data.metrics.map((m) => (
            <div key={m.label.en}>
              <p className="label text-graphite">
                {m.label[locale]} <span className="normal-case">({m.unit[locale]})</span>
              </p>
              <div className="mt-2">
                <BarList
                  locale={locale}
                  unit={m.unit[locale]}
                  ariaLabel={`${m.label[locale]}: ${data.entities.map((e, i) => `${e.name} ${fmt(m.values[i])} ${m.unit[locale]}`).join(", ")}`}
                  rows={data.entities.map((e, i) => ({ label: e.name, value: m.values[i], color: CHART_COLORS[i] }))}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <DataTable
        summary={labels.showTable}
        columns={single ? [labels.metric, labels.value] : [labels.metric, ...data.entities.map((e) => e.name)]}
        rows={data.metrics.map((m) => [
          `${m.label[locale]} (${m.unit[locale]})`,
          ...m.values.map((v) => fmt(v)),
        ])}
      />
    </figure>
  );
}
