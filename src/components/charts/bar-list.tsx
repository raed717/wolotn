"use client";

import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatNumber } from "@/lib/utils";

import { CHART_COLORS } from "./palette";

const TEXT = "#150A24";
const MUTED = "#5B5566";

export type BarRow = { label: string; value: number; color?: string };

type Props = {
  rows: BarRow[];
  unit: string;
  locale: string;
  ariaLabel: string;
  /** Width reserved for the row labels, in px. */
  labelWidth?: number;
};

export function BarList({ rows, unit, locale, ariaLabel, labelWidth = 110 }: Props) {
  const fmt = (v: number) => formatNumber(v, locale, { maximumFractionDigits: 1 });
  const height = rows.length * 44 + 8;
  const max = Math.max(...rows.map((r) => r.value));
  // Room for the longest value label (12px mono is about 7.3px per character).
  const labelChars = Math.max(...rows.map((r) => `${fmt(r.value)} ${unit}`.length));
  const right = Math.ceil(labelChars * 7.3) + 16;

  return (
    <div role="img" aria-label={ariaLabel} style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} layout="vertical" margin={{ top: 4, right, bottom: 4, left: 0 }} barCategoryGap={10}>
          <XAxis type="number" hide domain={[0, max]} />
          <YAxis
            type="category"
            dataKey="label"
            width={labelWidth}
            axisLine={false}
            tickLine={false}
            tick={{ fill: TEXT, fontSize: 13, fontFamily: "var(--font-sans)" }}
          />
          <Tooltip
            cursor={{ fill: "rgba(101,32,149,0.06)" }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const row = payload[0].payload as BarRow;
              return (
                <div className="border border-line bg-paper px-3 py-2 text-sm shadow-lg">
                  <p className="font-medium text-ink">{row.label}</p>
                  <p className="font-mono text-graphite">
                    {fmt(row.value)} {unit}
                  </p>
                </div>
              );
            }}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]} isAnimationActive={false}>
            {rows.map((r, i) => (
              <Cell key={i} fill={r.color ?? CHART_COLORS[0]} />
            ))}
            {/* Plain SVG text: Recharts' own label wraps when given a width. */}
            <LabelList
              dataKey="value"
              content={({ x, y, width, height, value }) => (
                <text
                  x={Number(x) + Number(width) + 8}
                  y={Number(y) + Number(height) / 2}
                  dominantBaseline="central"
                  fill={MUTED}
                  fontSize={12}
                  fontFamily="var(--font-mono)"
                  style={{ whiteSpace: "pre" }}
                >
                  {`${fmt(Number(value))} ${unit}`}
                </text>
              )}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
