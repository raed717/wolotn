"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { CountryCode } from "@/data/countries";
import { Flag } from "@/components/ui/flag";
import { cn } from "@/lib/utils";

export type ExplorerItem = {
  id: string;
  service: string;
  serviceName: string;
  title: string;
  tagline: string;
  href: string;
  location?: string;
  country?: CountryCode;
  highlight?: { value: string; label: string };
  ongoing: boolean;
  featured: boolean;
  /** Cover image, rendered on the server to fill its parent. */
  image: React.ReactNode;
};

export type ExplorerLabels = {
  all: string;
  filter: string;
  view: string;
  grid: string;
  index: string;
  project: string;
  service: string;
  location: string;
  figure: string;
  ongoing: string;
  /** "{n}" is replaced by the count. */
  count: { one: string; other: string };
};

type Props = { items: ExplorerItem[]; filters: { id: string; label: string }[]; labels: ExplorerLabels };
type View = "grid" | "index";
type Variant = "feature-left" | "feature-right" | "stack" | "card" | "card-md-wide" | "half" | "wide";

const ease = [0.16, 1, 0.3, 1] as const;

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/**
 * The mosaic is built from blocks of three: a large tile beside two stacked
 * cards, then a row of three cards, alternating sides. One or two left over
 * become a wide tile or a pair, so every row ends full.
 */
function layoutFor(n: number): Variant[] {
  if (n === 1) return ["wide"];
  if (n === 2) return ["half", "half"];
  const out: Variant[] = [];
  let left = n;
  for (let block = 0; left >= 3; block++, left -= 3) {
    if (block % 2 === 1) out.push("card", "card", "card-md-wide");
    else out.push(block % 4 === 0 ? "feature-left" : "feature-right", "stack", "stack");
  }
  if (left === 1) out.push("wide");
  if (left === 2) out.push("half", "half");
  return out;
}

/** Puts featured projects in the large tiles, keeping the given order otherwise. */
function arrange(items: ExplorerItem[]) {
  const plan = layoutFor(items.length);
  const queue = [...items];
  return plan.map((variant) => {
    const big = variant.startsWith("feature") ? queue.findIndex((i) => i.featured) : -1;
    const [item] = queue.splice(big >= 0 ? big : 0, 1);
    return { item, variant };
  });
}

const span: Record<Variant, string> = {
  "feature-left": "md:col-span-2 lg:col-span-8 lg:row-span-2",
  "feature-right": "md:col-span-2 lg:col-span-8 lg:row-span-2 lg:col-start-5",
  stack: "lg:col-span-4",
  card: "lg:col-span-4",
  "card-md-wide": "md:col-span-2 lg:col-span-4",
  half: "lg:col-span-6",
  wide: "md:col-span-2 lg:col-span-12",
};

/** Project index: a sticky discipline selector over a mosaic or an index list. */
export function ProjectsExplorer({ items, filters, labels }: Props) {
  const reduce = useReducedMotion();
  // A shared link like /en/projects#bim opens with that filter applied.
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash.slice(1), () => "");
  const [chosen, setChosen] = useState<string | null>(null);
  const [view, setView] = useState<View>("grid");
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const active = chosen ?? (filters.some((f) => f.id === hash) ? hash : "all");

  const resultsKey = `${view}-${active}`;
  const [firstKey] = useState(resultsKey);
  const visible = active === "all" ? items : items.filter((i) => i.service === active);
  const options = [{ id: "all", label: labels.all }, ...filters].map((f) => ({
    ...f,
    count: f.id === "all" ? items.length : items.filter((i) => i.service === f.id).length,
  }));

  // When the bar is stuck, bring the start of the results back into view.
  const toTop = () => {
    const el = root.current;
    const stuck = bar.current;
    if (!el || !stuck) return;
    const offset = parseFloat(getComputedStyle(stuck).top) || 0;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    if (window.scrollY > top) window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  const choose = (id: string) => {
    setChosen(id);
    history.replaceState(null, "", id === "all" ? window.location.pathname : `#${id}`);
    toTop();
  };

  const countText = (visible.length === 1 ? labels.count.one : labels.count.other).replace("{n}", String(visible.length));

  return (
    <div ref={root}>
      <div ref={bar} className="sticky top-16 z-30 border-b border-line bg-survey/90 backdrop-blur-md md:top-[4.5rem]">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-3 md:px-8">
          <div
            role="group"
            aria-label={labels.filter}
            className="-mx-5 flex min-w-0 flex-1 gap-1 overflow-x-auto px-5 [mask-image:linear-gradient(to_right,black_82%,transparent)] [scrollbar-width:none] md:mx-0 md:px-0 lg:[mask-image:none] [&::-webkit-scrollbar]:hidden"
          >
            {options.map((f) => {
              const on = active === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(f.id)}
                  className={cn(
                    "relative isolate flex-none px-3.5 pb-2.5 pt-2 text-left transition-colors duration-300 lg:flex-1",
                    on ? "text-paper" : "text-ink hover:bg-paper",
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="project-filter"
                      aria-hidden
                      className="absolute inset-0 -z-10 bg-ink"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }}
                    />
                  )}
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="whitespace-nowrap text-sm font-medium">{f.label}</span>
                    <span className={cn("font-mono text-xs tabular-nums", on ? "text-mist" : "text-graphite")}>{f.count}</span>
                  </span>
                  {/* Share of all projects in this discipline. */}
                  <span aria-hidden className={cn("mt-2 block h-0.5", on ? "bg-ink-line" : "bg-line")}>
                    <span className={cn("block h-full transition-colors", on ? "fiber" : "bg-violet/45")} style={{ width: `${(f.count / items.length) * 100}%` }} />
                  </span>
                </button>
              );
            })}
          </div>

          <p className="label hidden shrink-0 text-graphite xl:block" aria-live="polite">
            {countText}
          </p>

          <div role="group" aria-label={labels.view} className="flex shrink-0 border border-line bg-paper p-0.5">
            {(
              [
                ["grid", LayoutGrid, labels.grid],
                ["index", List, labels.index],
              ] as const
            ).map(([id, Icon, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                onClick={() => {
                  setView(id);
                  toTop();
                }}
                className={cn(
                  "flex items-center gap-2 px-2.5 py-2 transition-colors",
                  view === id ? "bg-ink text-paper" : "text-graphite hover:text-ink",
                )}
              >
                <Icon aria-hidden className="size-4" />
                <span className="label hidden text-[0.6875rem] sm:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
        <p className="label mb-6 text-graphite xl:hidden" aria-live="polite">
          {countText}
        </p>
        {/* A new filter or view remounts the results, which fade in. The first render stays as served. */}
        <motion.div
          key={resultsKey}
          initial={resultsKey === firstKey || reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease }}
        >
          {view === "grid" ? <Mosaic items={visible} labels={labels} reduce={reduce} /> : <Index items={visible} labels={labels} reduce={reduce} />}
        </motion.div>
      </div>
    </div>
  );
}

/* ── Mosaic ───────────────────────────────────────────────────────────── */

function Mosaic({ items, labels, reduce }: { items: ExplorerItem[]; labels: ExplorerLabels; reduce: boolean | null }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-flow-dense lg:grid-cols-12">
      {arrange(items).map(({ item, variant }, i) => (
        <motion.li
          key={item.id}
          className={cn("flex", span[variant])}
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 0.7, ease, delay: (i % 3) * 0.07 }}
        >
          {variant.startsWith("feature") ? (
            <FeatureTile item={item} labels={labels} />
          ) : variant === "wide" ? (
            <WideTile item={item} labels={labels} />
          ) : (
            <CardTile item={item} labels={labels} size={variant === "half" ? "large" : variant === "stack" ? "compact" : "base"} />
          )}
        </motion.li>
      ))}
    </ul>
  );
}

function Meta({ item, dark }: { item: ExplorerItem; dark?: boolean }) {
  return (
    <p className={cn("label flex flex-wrap items-center gap-x-2 gap-y-1", dark ? "text-mist" : "text-graphite")}>
      <span>{item.serviceName}</span>
      {item.location && (
        <>
          <span aria-hidden className={dark ? "text-ink-line" : "text-line"}>
            /
          </span>
          <span className="inline-flex items-center gap-1.5">
            {item.country && <Flag code={item.country} height={10} />}
            {item.location}
          </span>
        </>
      )}
    </p>
  );
}

function Ongoing({ label }: { label: string }) {
  return (
    <span className="label absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 bg-ink px-2 py-1 text-[0.6875rem] text-paper">
      <span aria-hidden className="size-1.5 rounded-full bg-signal" />
      {label}
    </span>
  );
}

function Figure({ item, size, dark }: { item: ExplorerItem; size: string; dark?: boolean }) {
  if (!item.highlight) return <span />;
  return (
    <p className="min-w-0">
      <span className={cn("display-tight block leading-none", size, dark ? "text-paper" : "text-violet")}>{item.highlight.value}</span>
      <span className={cn("label mt-2 block", dark ? "text-mist" : "text-graphite")}>{item.highlight.label}</span>
    </p>
  );
}

const Arrow = ({ dark }: { dark?: boolean }) => (
  <ArrowUpRight
    aria-hidden
    className={cn(
      "size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
      dark ? "text-mist group-hover:text-paper" : "text-graphite group-hover:text-violet",
    )}
  />
);

const FiberLine = () => (
  <div aria-hidden className="fiber absolute inset-x-0 bottom-0 z-10 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
);

const focusRing = "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-violet";

function TitleLink({ item, className }: { item: ExplorerItem; className: string }) {
  return (
    <h2 className={className}>
      <Link href={item.href} className="after:absolute after:inset-0 after:z-20 focus-visible:outline-none">
        {item.title}
      </Link>
    </h2>
  );
}

function FeatureTile({ item, labels }: { item: ExplorerItem; labels: ExplorerLabels }) {
  return (
    <article className={cn("on-ink group relative isolate flex min-h-[26rem] w-full flex-col justify-end overflow-hidden bg-ink p-6 text-paper md:min-h-[32rem] md:p-10", focusRing)}>
      <div className="absolute inset-0 -z-20 [&_img]:transition-transform [&_img]:duration-1000 [&_img]:ease-[var(--ease-survey)] group-hover:[&_img]:scale-[1.04]">
        {item.image}
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink from-30% via-ink/80 via-60% to-ink/10" />
      {item.ongoing && <Ongoing label={labels.ongoing} />}
      <Meta item={item} dark />
      <TitleLink item={item} className="display mt-4 max-w-2xl text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.02]" />
      <p className="mt-4 max-w-xl leading-relaxed text-mist">{item.tagline}</p>
      <div className="mt-8 flex items-end justify-between gap-6 border-t border-ink-line pt-6">
        <Figure item={item} size="text-[clamp(1.75rem,3vw,2.75rem)]" dark />
        <Arrow dark />
      </div>
      <FiberLine />
    </article>
  );
}

/** "compact" sits two-high beside a large tile, so it trades the tagline for a shorter image. */
function CardTile({ item, labels, size }: { item: ExplorerItem; labels: ExplorerLabels; size: "base" | "large" | "compact" }) {
  const compact = size === "compact";
  return (
    <article className={cn("group relative flex w-full flex-col border border-line bg-paper transition-colors duration-300 hover:border-violet/40", focusRing)}>
      <div
        className={cn(
          "relative overflow-hidden bg-ink [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-[var(--ease-survey)] group-hover:[&_img]:scale-[1.04]",
          size === "large" ? "aspect-[16/9]" : compact ? "aspect-[16/10] lg:aspect-[16/7]" : "aspect-[16/10]",
        )}
      >
        {item.image}
        {item.ongoing && <Ongoing label={labels.ongoing} />}
      </div>
      <div className={cn("flex flex-1 flex-col", compact ? "p-5" : "p-5 md:p-6")}>
        <Meta item={item} />
        <TitleLink item={item} className={cn("display-tight mt-3", size === "large" ? "text-2xl" : "text-xl", compact && "lg:mt-2 lg:text-lg")} />
        <p className={cn("mt-2 line-clamp-2 text-sm leading-relaxed text-graphite", compact && "lg:hidden")}>{item.tagline}</p>
        <div className={cn("mt-auto flex items-end justify-between gap-4", compact ? "pt-5 lg:pt-4" : "pt-6")}>
          <Figure item={item} size={compact ? "text-2xl lg:text-xl" : "text-2xl"} />
          <Arrow />
        </div>
      </div>
      <FiberLine />
    </article>
  );
}

function WideTile({ item, labels }: { item: ExplorerItem; labels: ExplorerLabels }) {
  return (
    <article className={cn("group relative grid w-full border border-line bg-paper transition-colors duration-300 hover:border-violet/40 md:grid-cols-12", focusRing)}>
      <div className="relative aspect-[16/10] overflow-hidden bg-ink md:col-span-7 md:aspect-auto md:min-h-[22rem] [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-[var(--ease-survey)] group-hover:[&_img]:scale-[1.04]">
        {item.image}
        {item.ongoing && <Ongoing label={labels.ongoing} />}
      </div>
      <div className="flex flex-col p-6 md:col-span-5 md:p-10">
        <Meta item={item} />
        <TitleLink item={item} className="display-tight mt-4 text-2xl md:text-3xl" />
        <p className="mt-4 leading-relaxed text-graphite">{item.tagline}</p>
        <div className="mt-auto flex items-end justify-between gap-6 pt-8">
          <Figure item={item} size="text-3xl md:text-4xl" />
          <Arrow />
        </div>
      </div>
      <FiberLine />
    </article>
  );
}

/* ── Index ────────────────────────────────────────────────────────────── */

const cols = "lg:grid-cols-[minmax(0,1fr)_11rem_11rem_13rem_1.25rem]";

function Index({ items, labels, reduce }: { items: ExplorerItem[]; labels: ExplorerLabels; reduce: boolean | null }) {
  const [hover, setHover] = useState<ExplorerItem | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = reduce ? { duration: 0 } : { stiffness: 320, damping: 32, mass: 0.6 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  return (
    <div>
      <div aria-hidden className={cn("label hidden gap-6 border-b-2 border-ink pb-3 text-graphite lg:grid", cols)}>
        <span>{labels.project}</span>
        <span>{labels.service}</span>
        <span>{labels.location}</span>
        <span>{labels.figure}</span>
        <span />
      </div>
      <ul
        className="border-t-2 border-ink lg:border-t-0"
        onPointerMove={(e) => {
          x.set(e.clientX + 28);
          y.set(e.clientY - 96);
        }}
        onPointerLeave={() => setHover(null)}
      >
        {items.map((item, i) => (
          <motion.li
            key={item.id}
            initial={reduce ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease, delay: reduce ? 0 : Math.min(i, 12) * 0.03 }}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHover(item)}
            className={cn(
              "group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 border-b border-line py-5 transition-colors duration-300 hover:bg-paper lg:py-6",
              cols,
              focusRing,
            )}
          >
            <div className="min-w-0 transition-transform duration-500 ease-[var(--ease-survey)] group-hover:translate-x-2">
              <TitleLink item={item} className="display-tight text-lg transition-colors group-hover:text-violet md:text-xl" />
              {item.ongoing && (
                <p className="label mt-1 inline-flex items-center gap-1.5 text-[0.6875rem] text-signal">
                  <span aria-hidden className="size-1.5 rounded-full bg-signal" />
                  {labels.ongoing}
                </p>
              )}
              <p className="mt-1 hidden truncate text-sm text-graphite md:block">{item.tagline}</p>
              {/* Small screens: discipline and place under the title. */}
              <div className="mt-2 lg:hidden">
                <Meta item={item} />
              </div>
            </div>
            <span className="label hidden text-graphite lg:block">{item.serviceName}</span>
            <span className="label hidden items-center gap-2 text-graphite lg:flex">
              {item.country && <Flag code={item.country} height={11} />}
              {item.location ?? <span aria-hidden>—</span>}
            </span>
            <span className="hidden lg:block">
              {item.highlight && (
                <>
                  <span className="display-tight block text-base text-ink">{item.highlight.value}</span>
                  <span className="label block truncate text-[0.6875rem] text-graphite">{item.highlight.label}</span>
                </>
              )}
            </span>
            <Arrow />
            <div aria-hidden className="fiber absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
          </motion.li>
        ))}
      </ul>

      {/* Cover preview that follows the pointer over the list. */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[16/10] w-80 overflow-hidden border border-ink bg-ink shadow-[0_24px_60px_-20px_rgba(21,10,36,0.55)] [@media(hover:hover)_and_(min-width:1024px)]:block"
        style={{ x: sx, y: sy }}
        initial={false}
        animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.92 }}
        transition={{ duration: reduce ? 0 : 0.25, ease }}
      >
        <AnimatePresence initial={false}>
          {hover && (
            <motion.div
              key={hover.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2 }}
            >
              {hover.image}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
