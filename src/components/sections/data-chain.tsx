"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { N, STAGE, appFrame, appMini, cloudClasses, overlays, pop, scenes, terminals } from "./chain-scenes";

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

const CLASS_COLOR = { ground: "#8a4fc4", building: "#ece6f4", wall: "#8f82a6", vegetation: "#e0336a" } as const;
/** Point colour per scene after the point cloud. */
const SCENE_COLOR = ["", "#ece6f4", "#ff7a1f", "#ece6f4", "#a35ad8"];
const APP_ROWS_FROM = N - 36;
const STAGGER = Math.ceil(N / 6);

const ease = [0.65, 0, 0.35, 1] as const;

/**
 * "Five disciplines, one data chain". On large screens the section pins while the
 * reader scrolls, and each step reshapes the same points into the next
 * discipline's view. On small screens the steps advance on their own until the
 * reader taps one.
 */
export function DataChain({ steps, labels }: { steps: ChainStep[]; labels: Labels }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const stageInView = useInView(stage, { margin: "-20% 0px -20% 0px" });

  // The pinned, scroll-driven version only runs where there is room for it.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (pinned) setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length))));
  });

  // Small screens: advance on a timer while the stage is visible, until the reader takes over.
  useEffect(() => {
    if (pinned || interacted || reduce || !stageInView) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % steps.length), 3800);
    return () => window.clearInterval(id);
  }, [pinned, interacted, reduce, stageInView, steps.length]);

  const select = (i: number) => {
    setInteracted(true);
    const el = track.current;
    if (pinned && el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const range = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (range * (i + 0.5)) / steps.length, behavior: reduce ? "auto" : "smooth" });
    } else {
      setActive(i);
    }
  };

  const step = steps[active];

  return (
    <div ref={track} className="relative lg:h-[380vh]">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-20 pt-12 md:px-8 md:pb-28 lg:grid-cols-12 lg:gap-12 lg:py-0 lg:pt-[72px]">
          {/* Steps */}
          <ol className="order-2 border-t-2 border-ink lg:order-1 lg:col-span-5 lg:self-center">
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.id} className="relative border-b border-line">
                  <h3>
                    <button
                      type="button"
                      onClick={() => select(i)}
                      aria-current={on ? "step" : undefined}
                      className="group flex w-full items-baseline gap-4 py-4 text-left"
                    >
                      <span className={cn("label w-7 shrink-0 transition-colors", on ? "text-violet" : "text-graphite")}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={cn("display-tight text-xl transition-colors md:text-2xl", on ? "text-ink" : "text-graphite group-hover:text-ink")}>{s.name}</span>
                      <span className="label ml-auto shrink-0 text-graphite">
                        {s.count} {labels.projects}
                      </span>
                    </button>
                  </h3>
                  <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ gridTemplateRows: on ? "1fr" : "0fr" }}>
                    <div className="overflow-hidden" inert={!on}>
                      <div className="pb-5 pl-11">
                        <p className="leading-relaxed text-graphite">{s.summary}</p>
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
                    </div>
                  </div>
                  <div aria-hidden className={cn("fiber absolute inset-x-0 -bottom-px h-0.5 origin-left transition-transform duration-700", on ? "scale-x-100" : "scale-x-0")} />
                </li>
              );
            })}
          </ol>

          {/* Stage */}
          <div ref={stage} className="order-1 lg:order-2 lg:col-span-7">
            <div className="on-ink relative overflow-hidden border border-ink bg-ink text-paper" role="img" aria-label={labels.stage}>
              <div className="flex items-center justify-between border-b border-ink-line px-4 py-3 md:px-5">
                <p className="label text-mist">
                  <span className="text-paper">{String(active + 1).padStart(2, "0")}</span> / {String(steps.length).padStart(2, "0")}
                </p>
                <p className="label text-signal" aria-live="polite">
                  {step.output}
                </p>
              </div>
              <Stage active={active} reduce={reduce} />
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

function Stage({ active, reduce }: { active: number; reduce: boolean | null }) {
  const scene = scenes[active];
  const show = (i: number) => ({
    initial: false as const,
    animate: { opacity: active === i ? 1 : 0 },
    transition: { duration: reduce ? 0 : 0.6, delay: active === i && !reduce ? 0.45 : 0 },
  });

  return (
    <svg viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} className="mx-auto block h-auto max-h-[calc(100svh-15rem)] w-full" aria-hidden>
      <defs>
        <linearGradient id="chain-fiber" x1="0" x2="1">
          <stop offset="0" stopColor="#a35ad8" />
          <stop offset="0.5" stopColor="#ff3d6e" />
          <stop offset="1" stopColor="#ff8a3d" />
        </linearGradient>
      </defs>

      {/* 1 · Point cloud: the ground plane under the scan */}
      <motion.g {...show(0)}>
        <polygon points={overlays.ground} fill="#20123a" fillOpacity="0.6" stroke="#3a2a52" strokeDasharray="3 4" />
      </motion.g>

      {/* 2 · GIS map: roads and footprints stay faintly under the fiber network */}
      <motion.g
        initial={false}
        animate={{ opacity: active === 1 ? 1 : active === 2 ? 0.45 : 0 }}
        transition={{ duration: reduce ? 0 : 0.6, delay: active === 1 && !reduce ? 0.45 : 0 }}
      >
        <rect x={overlays.roads.h[0][0]} y={overlays.roads.h[0][1]} width={overlays.roads.h[1][0] - overlays.roads.h[0][0]} height={overlays.roads.h[1][1] - overlays.roads.h[0][1]} fill="#20123a" />
        <rect x={overlays.roads.v[0][0]} y={overlays.roads.v[0][1]} width={overlays.roads.v[1][0] - overlays.roads.v[0][0]} height={overlays.roads.v[1][1] - overlays.roads.v[0][1]} fill="#20123a" />
        {overlays.footprints.map((f, i) => (
          <rect key={i} x={f.x} y={f.y} width={f.w} height={f.h} fill="#8442bc" fillOpacity="0.22" />
        ))}
      </motion.g>

      {/* 2 · GIS map: north arrow and scale bar */}
      <motion.g {...show(1)}>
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
      </motion.g>

      {/* 3 · Fiber: cables from the POP to each building */}
      <motion.g {...show(2)}>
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
      </motion.g>

      {/* 4 · BIM: faces and wireframe of one building */}
      <motion.g {...show(3)}>
        <polygon points={overlays.bimFaces.front} fill="#ece6f4" fillOpacity="0.06" />
        <polygon points={overlays.bimFaces.side} fill="#ece6f4" fillOpacity="0.11" />
        <polygon points={overlays.bimFaces.roof} fill="#8442bc" fillOpacity="0.25" />
        {overlays.bimEdges.map((pts, i) => (
          <polyline key={i} points={pts} fill="none" stroke="#bdb5ca" strokeOpacity="0.45" strokeWidth="1" />
        ))}
      </motion.g>

      {/* 5 · Web app: window, sidebar rows, mini map */}
      <motion.g {...show(4)}>
        <rect x={appFrame.x} y={appFrame.y} width={appFrame.w} height={appFrame.h} rx="4" fill="#20123a" stroke="#3a2a52" />
        <path d={`M${appFrame.x} ${appFrame.y + appFrame.bar} H${appFrame.x + appFrame.w}`} stroke="#3a2a52" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={appFrame.x + 12 + i * 10} cy={appFrame.y + appFrame.bar / 2} r="3" fill="#3a2a52" />
        ))}
        <path d={`M${appFrame.x + appFrame.side} ${appFrame.y + appFrame.bar} V${appFrame.y + appFrame.h}`} stroke="#3a2a52" />
        {appMini.footprints.map((f, i) => (
          <rect key={i} x={f.x} y={f.y} width={f.w} height={f.h} fill="#8442bc" fillOpacity="0.25" />
        ))}
      </motion.g>

      {/* The same points in every scene */}
      {scene.map(([x, y], i) => {
        const fill = active === 0 ? CLASS_COLOR[cloudClasses[i]] : active === 4 && i >= APP_ROWS_FROM ? "#bdb5ca" : SCENE_COLOR[active];
        return (
          <motion.circle
            key={i}
            r={active === 0 ? 1.8 : 1.6}
            initial={false}
            animate={{ cx: x, cy: y, fill }}
            transition={{ duration: reduce ? 0 : 1.1, ease, delay: reduce ? 0 : (i % STAGGER) * 0.008 }}
          />
        );
      })}
    </svg>
  );
}
