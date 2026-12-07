"use client";

import { useEffect, useRef } from "react";
import { formatNumber } from "@/lib/utils";

/**
 * The hero's signature: a procedurally generated LiDAR-style point cloud
 * (terrain, buildings, trees and a pole line with cables) that a scan front
 * sweeps across, classifying each point as it passes. Class colors come from
 * the logo gradient; buildings stay near-white so the four classes stay apart.
 */

type ClassId = 0 | 1 | 2 | 3; // ground, vegetation, building, network
type Pt = { x: number; y: number; z: number; c: ClassId };

const CLASS_COLORS = ["#8a4fc4", "#e0336a", "#ece6f4", "#ff7a1f"] as const;
const UNCLASSIFIED = "rgba(206,198,220,0.5)";
const SCAN = "#ffb27a";

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildScene(): Pt[] {
  const rnd = mulberry32(1082); // Tunis postcode, for a stable scene
  const pts: Pt[] = [];
  const terrain = (x: number, z: number) => 0.035 * Math.sin(x * 2.1 + 0.4) * Math.cos(z * 1.7) + 0.015 * Math.sin(x * 6 + z * 4);

  // Ground: jittered grid.
  for (let gx = -1.15; gx <= 1.15; gx += 0.034) {
    for (let gz = -0.95; gz <= 0.95; gz += 0.05) {
      const x = gx + (rnd() - 0.5) * 0.02;
      const z = gz + (rnd() - 0.5) * 0.03;
      pts.push({ x, y: terrain(x, z), z, c: 0 });
    }
  }

  // Buildings: wall and roof surfaces of boxes.
  const buildings = [
    [-0.78, -0.35, 0.22, 0.3, 0.42],
    [-0.45, -0.42, 0.18, 0.22, 0.62],
    [-0.12, -0.38, 0.24, 0.26, 0.36],
    [0.25, -0.45, 0.2, 0.2, 0.78],
    [0.6, -0.3, 0.26, 0.3, 0.46],
    [0.88, -0.5, 0.16, 0.2, 0.3],
    [-0.2, 0.18, 0.2, 0.18, 0.26],
  ];
  for (const [cx, cz, w, d, h] of buildings) {
    const base = terrain(cx, cz);
    const step = 0.028;
    for (let y = 0; y <= h; y += step) {
      for (let s = -w / 2; s <= w / 2; s += step) {
        pts.push({ x: cx + s, y: base + y, z: cz - d / 2, c: 2 });
        pts.push({ x: cx + s, y: base + y, z: cz + d / 2, c: 2 });
      }
      for (let s = -d / 2; s <= d / 2; s += step) {
        pts.push({ x: cx - w / 2, y: base + y, z: cz + s, c: 2 });
        pts.push({ x: cx + w / 2, y: base + y, z: cz + s, c: 2 });
      }
    }
    for (let a = -w / 2; a <= w / 2; a += step) {
      for (let b = -d / 2; b <= d / 2; b += step) pts.push({ x: cx + a, y: base + h, z: cz + b, c: 2 });
    }
  }

  // Trees: trunk plus a jittered crown.
  for (let i = 0; i < 16; i++) {
    const cx = -1 + rnd() * 2;
    const cz = 0.05 + rnd() * 0.75;
    if (Math.abs(cz - 0.62) < 0.08) continue; // keep the pole line clear
    const base = terrain(cx, cz);
    const r = 0.07 + rnd() * 0.06;
    const top = 0.16 + rnd() * 0.12;
    for (let k = 0; k < 6; k++) pts.push({ x: cx, y: base + (k / 6) * top, z: cz, c: 1 });
    for (let k = 0; k < 110; k++) {
      const u = rnd() * Math.PI * 2;
      const v = Math.acos(2 * rnd() - 1);
      const rr = r * Math.cbrt(rnd());
      pts.push({ x: cx + rr * Math.sin(v) * Math.cos(u), y: base + top + rr * Math.cos(v) * 0.9, z: cz + rr * Math.sin(v) * Math.sin(u), c: 1 });
    }
  }

  // Network: poles and sagging cables along a line, the fiber route.
  const poleZ = 0.62;
  const poles = [-1.05, -0.55, -0.05, 0.45, 0.95];
  const poleH = 0.34;
  for (const px of poles) {
    const base = terrain(px, poleZ);
    for (let y = 0; y <= poleH; y += 0.014) pts.push({ x: px, y: base + y, z: poleZ, c: 3 });
    for (let s = -0.05; s <= 0.05; s += 0.012) pts.push({ x: px, y: base + poleH, z: poleZ + s, c: 3 });
  }
  for (let i = 0; i < poles.length - 1; i++) {
    const a = poles[i];
    const b = poles[i + 1];
    for (const offset of [-0.04, 0.04]) {
      for (let s = 0; s <= 1; s += 0.012) {
        const x = a + (b - a) * s;
        const sag = 0.06 * 4 * s * (1 - s);
        const ya = terrain(a, poleZ) + poleH;
        const yb = terrain(b, poleZ) + poleH;
        pts.push({ x, y: ya + (yb - ya) * s - sag, z: poleZ + offset, c: 3 });
      }
    }
  }
  return pts;
}

type Props = {
  locale: string;
  label: string;
  /** Elements whose text shows the live per-class counts, indexed by class. */
  counterIds: [string, string, string, string];
  totalId: string;
};

export function PointCloud({ locale, label, counterIds, totalId }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pts = buildScene();
    const totals = [0, 0, 0, 0];
    for (const p of pts) totals[p.c]++;
    const counters = counterIds.map((id) => document.getElementById(id));
    const total = document.getElementById(totalId);
    if (total) total.textContent = formatNumber(pts.length, locale);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let start = performance.now();
    let lastCounter = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw(reduce ? Infinity : 0);
    };

    // Timeline (seconds): sweep 0–7, hold 7–10, fade 10–11, restart.
    const CYCLE = 11;

    function draw(t: number) {
      ctx!.clearRect(0, 0, width, height);
      const mobile = width < 768;
      const cycleT = t === Infinity ? 8 : t % CYCLE;
      const scanX = cycleT < 7 ? -1.3 + (cycleT / 7) * 2.6 : 9;
      const fade = cycleT > 10 ? 1 - (cycleT - 10) : 1;

      const yaw = -0.62 + (t === Infinity ? 0 : Math.sin(t * 0.09) * 0.22);
      const pitch = 0.5;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const scale = mobile ? Math.min(width * 0.46, height * 0.4) : Math.min(width * 0.26, height * 0.44);
      const ox = mobile ? width * 0.5 : width * 0.72;
      const oy = mobile ? height * 0.76 : height * 0.62;
      const f = 3.2;
      const counts = [0, 0, 0, 0];

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        // Rotate around the vertical axis, then tilt toward the viewer.
        const rx = p.x * cy - p.z * sy;
        const rz = p.x * sy + p.z * cy;
        const ry = p.y * cp - rz * sp;
        const rzz = p.y * sp + rz * cp;
        const k = f / (f + rzz);
        const sx = ox + rx * scale * k;
        const syy = oy - ry * scale * k;
        if (sx < -4 || sx > width + 4 || syy < -4 || syy > height + 4) continue;

        const classified = p.x < scanX;
        const atFront = !classified && p.x - scanX < 0.045 && scanX < 2;
        const size = (p.c === 0 ? 1.5 : 2) * k;
        if (atFront) {
          ctx!.fillStyle = SCAN;
          ctx!.globalAlpha = 0.95;
        } else if (classified) {
          counts[p.c]++;
          ctx!.fillStyle = CLASS_COLORS[p.c];
          ctx!.globalAlpha = (p.c === 0 ? 0.55 : 0.92) * fade + (1 - fade) * 0.3;
        } else {
          ctx!.fillStyle = UNCLASSIFIED;
          ctx!.globalAlpha = 1;
        }
        ctx!.fillRect(sx, syy, size, size);
      }
      ctx!.globalAlpha = 1;

      const now = performance.now();
      if (now - lastCounter > 120 || t === Infinity || t === 0) {
        lastCounter = now;
        counters.forEach((el, i) => {
          if (el) el.textContent = formatNumber(fade < 1 ? totals[i] : counts[i], locale);
        });
      }
    }

    const loop = (now: number) => {
      draw((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (running || reduce) return;
      running = true;
      start = performance.now() - 0;
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : pause()), { threshold: 0.05 });
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVisibility);

    if (reduce) draw(Infinity);

    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [locale, counterIds, totalId]);

  return <canvas ref={canvasRef} role="img" aria-label={label} className="absolute inset-0 h-full w-full" />;
}
