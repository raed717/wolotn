"use client";

import { memo, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { ChainEngine, LAYER_OPACITY, pointColor } from "./chain-engine";
import { STAGE, appFrame, appMini, overlays, pop, scenes, terminals } from "./chain-scenes";

export type ChainStep = {
  id: string;
  name: string;
  href: string;
  summary: string;
  input: string;
  output: string;
  count: number;
};

type Labels = { in: string; out: string; cta: string; projects: string; stage: string };

/** Same condition as the `pin:` variant in globals.css. */
const PIN_QUERY = "(min-height: 600px) and (prefers-reduced-motion: no-preference)";
/** Share of each step's scroll during which its scene holds still; the rest is the morph to the next. */
const HOLD = 0.45;
const TWEEN_MS = 1200;
const AUTO_MS = 4200;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Five disciplines, one data chain".
 *
 * Phones, tablets and desktops at least 600px tall: the section pins below the header
 * for one screen of scrolling (or swiping) per discipline. Each scene holds, then the
 * points morph into the next as the reader keeps scrolling, in both directions.
 * Shorter screens and reduced motion: no pinning; the steps advance on their own
 * while the stage is visible, until the reader picks one.
 */
export function DataChain({ steps, labels }: { steps: ChainStep[]; labels: Labels }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const chips = useRef<HTMLOListElement>(null);
  const engine = useRef<ChainEngine | null>(null);
  const stageInView = useInView(stage, { margin: "-15% 0px -15% 0px" });
  const n = steps.length;

  useEffect(() => {
    if (!svg.current) return;
    const e = new ChainEngine(svg.current);
    engine.current = e;
    return () => e.stop();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Pinned: the scroll position is the animation.
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const onScroll = (p: number) => {
    if (!pinned) return;
    const s = Math.min(Math.max(p, 0) * n, n - 1e-4);
    const step = Math.floor(s);
    const t = step >= n - 1 ? 0 : Math.min(1, Math.max(0, (s - step - HOLD) / (1 - HOLD)));
    engine.current?.scrub(step, t);
    const next = Math.min(n - 1, step + (t >= 0.5 ? 1 : 0));
    setActive((a) => (a === next ? a : next));
  };
  useMotionValueEvent(scrollYProgress, "change", onScroll);
  // Entering pinned mode (or loading mid-section): draw the frame for the current scroll.
  useEffect(() => {
    if (!pinned) return;
    const id = requestAnimationFrame(() => onScroll(scrollYProgress.get()));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinned]);

  // Not pinned: morph to the active scene with a timed tween.
  useEffect(() => {
    if (!pinned) engine.current?.tweenTo(active, reduce ? 0 : TWEEN_MS);
  }, [active, pinned, reduce]);

  // Phones: keep the active chip visible in the horizontal list, without scrolling the page.
  useEffect(() => {
    const list = chips.current;
    const chip = list?.children[active] as HTMLElement | undefined;
    if (list && chip && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: chip.offsetLeft - list.offsetLeft - 20, behavior: reduce ? "auto" : "smooth" });
    }
  }, [active, reduce]);

  // Not pinned: advance on a timer while the stage is on screen, until the reader takes over.
  useEffect(() => {
    if (pinned || interacted || reduce || !stageInView) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % n), AUTO_MS);
    return () => window.clearInterval(id);
  }, [pinned, interacted, reduce, stageInView, n]);

  const select = (i: number) => {
    setInteracted(true);
    const el = track.current;
    if (pinned && el) {
      // Land in the hold part of that step, where its scene is complete.
      const top = el.getBoundingClientRect().top + window.scrollY;
      const range = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (range * (i + HOLD * 0.4)) / n, behavior: "smooth" });
    } else {
      setActive(i);
    }
  };

  const step = steps[active];

  return (
    <div ref={track} className="relative pin:h-[calc((var(--steps)+0.5)*100svh)]" style={{ "--steps": n } as CSSProperties}>
      <div className="pin:sticky pin:top-16 pin:flex pin:h-[calc(100svh-4rem)] pin:items-center md:pin:top-[4.5rem] md:pin:h-[calc(100svh-4.5rem)]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 pb-20 pt-10 md:grid-cols-12 md:items-center md:px-8 md:pb-28 lg:gap-12 pin:gap-4 pin:pb-4 pin:pt-4 md:pin:gap-8 md:pin:pb-6 md:pin:pt-6 lg:pin:gap-12">
          {/* Steps and the active step's details */}
          <div className="order-2 min-w-0 md:order-1 md:col-span-5">
            <ol
              ref={chips}
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:block md:overflow-visible md:border-t-2 md:border-ink md:px-0 md:pb-0"
            >
              {steps.map((s, i) => {
                const on = i === active;
                return (
                  <li key={s.id} className="relative shrink-0 md:border-b md:border-line">
                    <h3>
                      <button
                        type="button"
                        onClick={() => select(i)}
                        aria-current={on ? "step" : undefined}
                        className={cn(
                          "group flex items-baseline gap-2.5 whitespace-nowrap border px-3.5 py-2 text-left transition-colors duration-300",
                          "md:w-full md:gap-3 md:whitespace-normal md:border-0 md:bg-transparent md:px-0 md:py-3 lg:gap-4 short:md:py-2.5",
                          on ? "border-ink bg-ink text-paper md:text-ink" : "border-line text-graphite hover:border-graphite hover:text-ink",
                        )}
                      >
                        <span className={cn("label transition-colors md:w-7 md:shrink-0", on ? "text-signal md:text-violet" : "text-graphite")}>{pad(i + 1)}</span>
                        <span className="display-tight text-base md:text-xl lg:text-2xl short:lg:text-xl">{s.name}</span>
                        <span className="label ml-auto hidden shrink-0 text-graphite lg:inline">
                          {s.count} {labels.projects}
                        </span>
                      </button>
                    </h3>
                    <div aria-hidden className={cn("fiber absolute inset-x-0 -bottom-px hidden h-0.5 origin-left transition-transform duration-500 md:block", on ? "scale-x-100" : "scale-x-0")} />
                  </li>
                );
              })}
            </ol>

            {/* Every step's details share one cell: the height never changes when the step does. */}
            <div className="mt-6 grid pin:mt-4 md:mt-7 md:pin:mt-7">
              {steps.map((s, i) => {
                const on = i === active;
                return (
                  <div
                    key={s.id}
                    inert={!on}
                    aria-hidden={!on}
                    className={cn("[grid-area:1/1] transition-[opacity,translate] duration-500", on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1.5 opacity-0")}
                  >
                    <p className="label text-graphite lg:hidden">
                      {s.count} {labels.projects}
                    </p>
                    <p className="mt-2 max-w-md leading-relaxed text-graphite lg:mt-0">{s.summary}</p>
                    <p className="label mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-graphite">
                      <span>{labels.in}</span>
                      <span className="normal-case tracking-normal text-ink">{s.input}</span>
                      <ArrowRight aria-hidden className="size-3.5 text-violet" />
                      <span>{labels.out}</span>
                      <span className="normal-case tracking-normal text-ink">{s.output}</span>
                    </p>
                    <Link href={s.href} className="group/link mt-4 inline-flex items-center gap-2 text-sm font-medium text-violet">
                      {labels.cta}
                      <span className="sr-only"> {s.name}</span>
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover/link:translate-x-0.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stage */}
          <div ref={stage} className="order-1 min-w-0 md:order-2 md:col-span-7">
            <div className="on-ink relative overflow-hidden border border-ink bg-ink text-paper" role="img" aria-label={labels.stage}>
              <div className="flex items-center justify-between gap-4 border-b border-ink-line px-4 py-3 md:px-5">
                <p className="label shrink-0 text-mist">
                  <span className="text-paper">{pad(active + 1)}</span> / {pad(n)}
                </p>
                <p className="label truncate text-signal" aria-live="polite">
                  {step.output}
                </p>
              </div>
              <Stage svgRef={svg} />
              <div className="flex gap-1 px-4 pb-4 md:px-5" aria-hidden>
                {steps.map((s, i) => (
                  <span key={s.id} className={cn("h-0.5 flex-1 transition-colors duration-500", i <= active ? "bg-signal" : "bg-ink-line")} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const layer = (name: keyof typeof LAYER_OPACITY) => ({ "data-layer": name, style: { opacity: LAYER_OPACITY[name][0] } });

/**
 * The drawing. Rendered once in its first scene and never re-rendered by React:
 * ChainEngine moves the points and fades the layers from there.
 */
const Stage = memo(function Stage({ svgRef }: { svgRef: RefObject<SVGSVGElement | null> }) {
  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${STAGE.w} ${STAGE.h}`}
      className="mx-auto block aspect-[5/4] h-auto w-full pin:max-h-[calc(100svh-25rem)] md:pin:max-h-[calc(100svh-12.5rem)]"
      aria-hidden
    >
      <defs>
        <linearGradient id="chain-fiber" x1="0" x2="1">
          <stop offset="0" stopColor="#a35ad8" />
          <stop offset="0.5" stopColor="#ff3d6e" />
          <stop offset="1" stopColor="#ff8a3d" />
        </linearGradient>
      </defs>

      {/* 1 · Point cloud: the ground plane under the scan */}
      <g {...layer("ground")}>
        <polygon points={overlays.ground} fill="#20123a" fillOpacity="0.6" stroke="#3a2a52" strokeDasharray="3 4" />
      </g>

      {/* 2 · GIS map: roads and footprints, still faint under the fiber network */}
      <g {...layer("map")}>
        <rect x={overlays.roads.h[0][0]} y={overlays.roads.h[0][1]} width={overlays.roads.h[1][0] - overlays.roads.h[0][0]} height={overlays.roads.h[1][1] - overlays.roads.h[0][1]} fill="#20123a" />
        <rect x={overlays.roads.v[0][0]} y={overlays.roads.v[0][1]} width={overlays.roads.v[1][0] - overlays.roads.v[0][0]} height={overlays.roads.v[1][1] - overlays.roads.v[0][1]} fill="#20123a" />
        {overlays.footprints.map((f, i) => (
          <rect key={i} x={f.x} y={f.y} width={f.w} height={f.h} fill="#8442bc" fillOpacity="0.22" />
        ))}
      </g>

      {/* 2 · GIS map: north arrow and scale bar */}
      <g {...layer("mapMarks")}>
        <g transform="translate(372 40)" fill="#bdb5ca" fontFamily="var(--font-mono)" fontSize="9" textAnchor="middle">
          <path d="M0 -14 L5 4 L0 0 L-5 4 Z" fill="#ece6f4" />
          <text y="16">N</text>
        </g>
        <g transform="translate(35 306)" stroke="#bdb5ca" strokeWidth="1" fill="#bdb5ca" fontFamily="var(--font-mono)" fontSize="8">
          <path d="M0 0 H55 M0 -3 V3 M27.5 -2 V2 M55 -3 V3" fill="none" />
          <text x="62" y="3" stroke="none">
            50 m
          </text>
        </g>
      </g>

      {/* 3 · Fiber: cables from the POP to each building */}
      <g {...layer("fiber")}>
        {overlays.cables.map((pts, i) => (
          <polyline key={i} points={pts} fill="none" stroke="url(#chain-fiber)" strokeWidth={i < 2 ? 3 : 1.6} strokeLinecap="round" opacity="0.75" />
        ))}
        {terminals.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill="#150a24" stroke="#ece6f4" strokeWidth="1.5" />
        ))}
        <rect x={pop[0] - 7} y={pop[1] - 7} width="14" height="14" fill="#ed630a" />
        <text x={pop[0]} y={pop[1] - 12} fill="#ece6f4" fontFamily="var(--font-mono)" fontSize="9" textAnchor="middle">
          POP
        </text>
      </g>

      {/* 4 · BIM: faces and wireframe of one building */}
      <g {...layer("bim")}>
        <polygon points={overlays.bimFaces.front} fill="#ece6f4" fillOpacity="0.06" />
        <polygon points={overlays.bimFaces.side} fill="#ece6f4" fillOpacity="0.11" />
        <polygon points={overlays.bimFaces.roof} fill="#8442bc" fillOpacity="0.25" />
        {overlays.bimEdges.map((pts, i) => (
          <polyline key={i} points={pts} fill="none" stroke="#bdb5ca" strokeOpacity="0.45" strokeWidth="1" />
        ))}
      </g>

      {/* 5 · Web app: window, sidebar rows, mini map */}
      <g {...layer("app")}>
        <rect x={appFrame.x} y={appFrame.y} width={appFrame.w} height={appFrame.h} rx="4" fill="#20123a" stroke="#3a2a52" />
        <path d={`M${appFrame.x} ${appFrame.y + appFrame.bar} H${appFrame.x + appFrame.w}`} stroke="#3a2a52" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={appFrame.x + 12 + i * 10} cy={appFrame.y + appFrame.bar / 2} r="3" fill="#3a2a52" />
        ))}
        <path d={`M${appFrame.x + appFrame.side} ${appFrame.y + appFrame.bar} V${appFrame.y + appFrame.h}`} stroke="#3a2a52" />
        {appMini.footprints.map((f, i) => (
          <rect key={i} x={f.x} y={f.y} width={f.w} height={f.h} fill="#8442bc" fillOpacity="0.25" />
        ))}
      </g>

      {/* The same points in every scene, first drawn as the point cloud */}
      {scenes[0].map(([x, y], i) => (
        <circle key={i} data-pt="" cx={x} cy={y} r="1.7" fill={pointColor(0, i)} />
      ))}
    </svg>
  );
});
