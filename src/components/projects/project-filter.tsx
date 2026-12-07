"use client";

import { useState, useSyncExternalStore } from "react";
import { cardFrom } from "@/components/ui/motion-presets";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type Item = { id: string; service: string; node: React.ReactNode };
type Filter = { id: string; label: string };

type Props = {
  items: Item[];
  filters: Filter[];
  allLabel: string;
  filterLabel: string;
  /** "{n}" is replaced by the count. */
  countLabel: { one: string; other: string };
};

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** Filter chips over server-rendered project cards. The choice is kept in the URL hash so it can be shared. */
export function ProjectFilter({ items, filters, allLabel, filterLabel, countLabel }: Props) {
  // A shared link like /fr/projects#bim opens with that filter applied.
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash.slice(1), () => "");
  const [chosen, setChosen] = useState<string | null>(null);
  const active = chosen ?? (filters.some((f) => f.id === hash) ? hash : "all");

  const choose = (id: string) => {
    setChosen(id);
    history.replaceState(null, "", id === "all" ? window.location.pathname : `#${id}`);
  };

  const visible = active === "all" ? items : items.filter((i) => i.service === active);
  const options = [{ id: "all", label: allLabel }, ...filters];

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label={filterLabel} className="flex flex-wrap gap-2">
          {options.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => choose(f.id)}
              className={cn(
                "border px-3.5 py-2 text-sm transition-colors",
                active === f.id ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink hover:border-violet hover:text-violet",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="label text-graphite" aria-live="polite">
          {(visible.length === 1 ? countLabel.one : countLabel.other).replace("{n}", String(visible.length))}
        </p>
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, i) => (
          <Reveal as="li" key={item.id} from={cardFrom(i)} delay={(i % 3) * 0.08} className="flex">
            {item.node}
          </Reveal>
        ))}
      </ul>
    </>
  );
}
