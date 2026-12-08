"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Highlight } from "@/data/about";

/* Deterministic geometry: the same paths on the server and the client. */

/** Small linear congruential generator, so "random" scatters never change between renders. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** Closed, wobbly ring: one contour line of a hill. */
function contour(cx: number, cy: number, r: number, phase: number) {
  const pts: string[] = [];
  for (let i = 0; i <= 64; i++) {
    const t = (i / 64) * Math.PI * 2;
    const k = 1 + 0.14 * Math.sin(3 * t + phase) + 0.07 * Math.sin(5 * t - phase * 1.7);
    pts.push(`${(cx + r * k * Math.cos(t)).toFixed(1)},${(cy + r * 0.78 * k * Math.sin(t)).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
}

const draw = (i: number, reduce: boolean | null) =>
  reduce
    ? {}
    : {
        initial: { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, margin: "0px 0px -10% 0px" },
        transition: { duration: 1.6, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] as const },
      };

const appear = (i: number, reduce: boolean | null) =>
  reduce
    ? {}
    : {
        initial: { opacity: 0, scale: 0.4 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true, margin: "0px 0px -10% 0px" },
        transition: { duration: 0.5, delay: 0.2 + i * 0.025 },
      };

/** Fiber strands: bundled curves with a light pulse travelling along them. */
function Fiber({ reduce }: { reduce: boolean | null }) {
  const strands = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const y = 40 + i * 22;
    return `M-20 ${y + 60} C 120 ${y - 40}, 260 ${y + 120}, 420 ${y + 10} S 640 ${y - 70}, 720 ${y - 20}`;
  });
  return (
    <svg viewBox="0 0 700 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="fiber-grad" x1="0" x2="1">
          <stop offset="0" stopColor="#a35ad8" />
          <stop offset="0.5" stopColor="#ff3d6e" />
          <stop offset="1" stopColor="#ff8a3d" />
        </linearGradient>
      </defs>
      {strands.map((d, i) => (
        <motion.path key={`b${i}`} d={d} fill="none" stroke="#3a2a52" strokeWidth="1.5" {...draw(i, reduce)} />
      ))}
      {strands.map((d, i) => (
        <path
          key={`p${i}`}
          d={d}
          fill="none"
          stroke="url(#fiber-grad)"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength={100}
          className="fiber-pulse"
          style={{ animationDelay: `${i * 0.45}s` }}
        />
      ))}
    </svg>
  );
}

function Contours({ reduce }: { reduce: boolean | null }) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      {[64, 52, 41, 31, 22, 14, 7].map((r, i) => (
        <motion.path key={r} d={contour(120, 86, r, i * 0.5)} fill="none" stroke="currentColor" strokeWidth={i === 3 ? 1.6 : 0.9} {...draw(i, reduce)} />
      ))}
    </svg>
  );
}

/** Two overlapping image footprints, the stereo pair, with shared tie points. */
function Stereo({ reduce }: { reduce: boolean | null }) {
  const r = rng(7);
  const ties = Array.from({ length: 9 }, () => [Math.round(96 + r() * 46), Math.round(42 + r() * 64)]);
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      <motion.path d="M40 30 H142 V118 H40 Z" fill="none" stroke="currentColor" strokeWidth="1.2" {...draw(0, reduce)} />
      <motion.path d="M92 40 H194 V128 H92 Z" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" {...draw(1, reduce)} />
      {ties.map(([x, y], i) => (
        <motion.g key={i} {...appear(i, reduce)}>
          <path d={`M${x - 3} ${y}H${x + 3}M${x} ${y - 3}V${y + 3}`} stroke="currentColor" strokeWidth="1" />
        </motion.g>
      ))}
    </svg>
  );
}

/** A lattice telecom mast in elevation. */
function Wireframe({ reduce }: { reduce: boolean | null }) {
  const levels = [140, 112, 86, 62, 40];
  const half = (y: number) => 8 + (y - 20) * 0.16;
  const d = [`M${100 - half(150)} 150 L${100 - half(24)} 24 L${100 + half(24)} 24 L${100 + half(150)} 150`];
  levels.forEach((y, i) => {
    const next = levels[i + 1] ?? 24;
    d.push(`M${100 - half(y)} ${y} H${100 + half(y)} L${100 - half(next)} ${next} M${100 + half(y)} ${y} L${100 + half(next)} ${next}`);
  });
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      {d.map((p, i) => (
        <motion.path key={i} d={p} fill="none" stroke="currentColor" strokeWidth={i === 0 ? 1.6 : 0.9} {...draw(i, reduce)} />
      ))}
      <motion.path d="M78 34 h-8 v14 h8 M122 34 h8 v14 h-8 M84 52 h-6 v10 h6" fill="none" stroke="currentColor" strokeWidth="1.2" {...draw(6, reduce)} />
    </svg>
  );
}

/** Building footprints on a street grid. */
function Footprints({ reduce }: { reduce: boolean | null }) {
  const r = rng(21);
  const cells: { x: number; y: number; w: number; h: number }[] = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 7; col++) {
      if (r() < 0.22) continue;
      const w = 12 + r() * 10;
      const h = 10 + r() * 10;
      const r1 = (n: number) => Math.round(n * 10) / 10;
      cells.push({ x: r1(30 + col * 24 + (22 - w) / 2), y: r1(22 + row * 25 + (22 - h) / 2), w: r1(w), h: r1(h) });
    }
  }
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      {cells.map((c, i) => (
        <motion.rect key={i} x={c.x} y={c.y} width={c.w} height={c.h} fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="0.8" {...appear(i, reduce)} />
      ))}
    </svg>
  );
}

function Floorplan({ reduce }: { reduce: boolean | null }) {
  const walls = [
    "M30 24 H180 V140 H30 Z",
    "M30 76 H96 M96 24 V112 M96 112 H180",
    "M136 24 V76 H180",
    "M60 76 V140",
  ];
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      {walls.map((w, i) => (
        <motion.path key={i} d={w} fill="none" stroke="currentColor" strokeWidth={i === 0 ? 2 : 1.1} {...draw(i, reduce)} />
      ))}
      <motion.path d="M96 112 a16 16 0 0 1 16 -16" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" {...draw(4, reduce)} />
    </svg>
  );
}

/** A point cloud settling on terrain. */
function Points({ reduce }: { reduce: boolean | null }) {
  const r = rng(3);
  const pts = Array.from({ length: 90 }, () => {
    const x = 20 + r() * 170;
    const ground = 112 - 26 * Math.sin((x / 190) * Math.PI) - 10 * Math.sin(x / 17);
    return [Math.round(x * 10) / 10, Math.round((ground - r() * 34 * (0.3 + r())) * 10) / 10];
  });
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      {pts.map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r={1.6} fill="currentColor" {...appear(i, reduce)} />
      ))}
    </svg>
  );
}

const motifs: Record<Highlight["motif"], React.ComponentType<{ reduce: boolean | null }>> = {
  fiber: Fiber,
  contours: Contours,
  stereo: Stereo,
  wireframe: Wireframe,
  footprints: Footprints,
  floorplan: Floorplan,
  points: Points,
};

export function FigureMotif({ motif }: { motif: Highlight["motif"] }) {
  const reduce = useReducedMotion();
  const M = motifs[motif];
  return <M reduce={reduce} />;
}
