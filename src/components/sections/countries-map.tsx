"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Country } from "@/data/countries";
import type { Locale } from "@/i18n/config";
import { Flag } from "@/components/ui/flag";

/*
 * Equirectangular projection of the central Mediterranean, scaled by cos(39.75°)
 * so distances read true at the map's middle latitude. No coastlines are drawn:
 * the graticule and the real coordinates carry the geography.
 */
const LON0 = 4;
const LAT0 = 49;
const K = 26;
const KX = K * Math.cos((39.75 * Math.PI) / 180);
const PAD_X = 36;
const PAD_Y = 18;
const W = 520;
const H = 530;
/** Rounded so the server and the browser, whose trig differs in the last digits, render identical markup. */
const r2 = (n: number) => Math.round(n * 100) / 100;
const px = (lon: number) => r2(PAD_X + (lon - LON0) * KX);
const py = (lat: number) => r2(PAD_Y + (LAT0 - lat) * K);

/** Which side of its marker each label sits, so none collide or leave the map. */
const labelSide: Record<Country["code"], "left" | "right" | "below"> = { TN: "left", IT: "right", GR: "below", CH: "right", LY: "right" };

const placement = {
  right: "translate(14px, -50%)",
  left: "translate(calc(-100% - 14px), -50%)",
  below: "translate(-70%, 12px)",
};

function fmtCoord(v: number, pos: string, neg: string) {
  return `${Math.abs(v).toFixed(2)}°${v >= 0 ? pos : neg}`;
}

/** A gentle arc from a to b, bowed to the left of the direction of travel. */
function arc(ax: number, ay: number, bx: number, by: number) {
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  const dx = bx - ax;
  const dy = by - ay;
  const bow = 0.22;
  return `M${ax.toFixed(1)} ${ay.toFixed(1)} Q${(mx + dy * bow).toFixed(1)} ${(my - dx * bow).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
}

export function CountriesMap({ countries, locale, seaLabel }: { countries: Country[]; locale: Locale; seaLabel: string }) {
  const reduce = useReducedMotion();
  const [hq, ...rest] = countries;
  const hx = px(hq.place.lon);
  const hy = py(hq.place.lat);

  return (
    <div aria-hidden className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full">
        <defs>
          {rest.map((c) => (
            <linearGradient key={c.code} id={`route-${c.code}`} gradientUnits="userSpaceOnUse" x1={hx} y1={hy} x2={px(c.place.lon)} y2={py(c.place.lat)}>
              <stop offset="0" stopColor="#ff8a3d" />
              <stop offset="0.5" stopColor="#ff3d6e" />
              <stop offset="1" stopColor="#a35ad8" />
            </linearGradient>
          ))}
        </defs>

        {/* Graticule every 5 degrees, labelled like a survey sheet. */}
        <g stroke="#3a2a52" strokeWidth="1">
          {[5, 10, 15, 20, 25].map((lon) => (
            <line key={lon} x1={px(lon)} x2={px(lon)} y1={PAD_Y} y2={py(30.5)} />
          ))}
          {[35, 40, 45].map((lat) => (
            <line key={lat} x1={PAD_X} x2={W - 8} y1={py(lat)} y2={py(lat)} />
          ))}
        </g>
        <g fill="#8a7fa0" fontFamily="var(--font-mono)" fontSize="10">
          {[5, 10, 15, 20, 25].map((lon) => (
            <text key={lon} x={px(lon)} y={H - 8} textAnchor="middle">
              {lon}°E
            </text>
          ))}
          {[35, 40, 45].map((lat) => (
            <text key={lat} x={4} y={py(lat) + 3.5}>
              {lat}°N
            </text>
          ))}
        </g>
        <text x={px(17.6)} y={py(35.2)} fill="#5a4c72" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="3" textAnchor="middle">
          {seaLabel.toUpperCase()}
        </text>

        {/* Routes out of Tunis: drawn once, then a pulse of light keeps travelling. */}
        {rest.map((c, i) => {
          const d = arc(hx, hy, px(c.place.lon), py(c.place.lat));
          return (
            <g key={c.code}>
              <motion.path
                d={d}
                fill="none"
                stroke={`url(#route-${c.code})`}
                strokeWidth="2"
                strokeLinecap="round"
                {...(reduce
                  ? {}
                  : {
                      initial: { pathLength: 0 },
                      whileInView: { pathLength: 1 },
                      viewport: { once: true, margin: "0px 0px -15% 0px" },
                      transition: { duration: 1.4, delay: 0.3 + i * 0.25, ease: [0.16, 1, 0.3, 1] },
                    })}
              />
              <path d={d} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" pathLength={100} className="route-pulse" style={{ animationDelay: `${1.8 + i * 0.6}s` }} />
            </g>
          );
        })}

        {rest.map((c) => (
          <circle key={c.code} cx={px(c.place.lon)} cy={py(c.place.lat)} r="4.5" fill="#fff" stroke="#150a24" strokeWidth="2" />
        ))}
        <circle cx={hx} cy={hy} r="7" fill="none" stroke="#ed630a" strokeWidth="1.5" className="hq-ring" />
        <circle cx={hx} cy={hy} r="7" fill="#ed630a" stroke="#150a24" strokeWidth="2" />
      </svg>

      {/* Labels in HTML so they stay crisp and readable at any map size. */}
      {countries.map((c, i) => {
        const left = r2((px(c.place.lon) / W) * 100);
        const top = r2((py(c.place.lat) / H) * 100);
        const side = labelSide[c.code];
        return (
          <div
            key={c.code}
            className="absolute"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              transform: placement[side],
            }}
          >
          <motion.div
            className="flex items-start gap-2"
            style={{ flexDirection: side === "left" ? "row-reverse" : "row", textAlign: side === "left" ? "right" : "left" }}
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0 },
                  whileInView: { opacity: 1 },
                  viewport: { once: true, margin: "0px 0px -15% 0px" },
                  transition: { duration: 0.6, delay: i === 0 ? 0.1 : 0.9 + (i - 1) * 0.25 },
                })}
          >
            <Flag code={c.code} height={16} className="mt-0.5 shrink-0" />
            {/* On phones the map keeps only the flags; the list above names each country. */}
            <div className="hidden leading-tight sm:block">
              <p className="whitespace-nowrap text-sm font-medium text-paper">{c.name[locale]}</p>
              <p className="whitespace-nowrap font-mono text-[10px] text-mist">
                {fmtCoord(c.place.lat, "N", "S")} {fmtCoord(c.place.lon, "E", "W")}
              </p>
            </div>
          </motion.div>
          </div>
        );
      })}
    </div>
  );
}
