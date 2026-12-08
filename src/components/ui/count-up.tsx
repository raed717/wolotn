"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { formatNumber } from "@/lib/utils";

/**
 * Counts up to `value` the first time it scrolls into view. The server renders
 * the final number, so search engines and no-JS readers see the real figure, and
 * screen readers get it once through the hidden copy instead of every frame.
 */
export function CountUp({ value, locale, duration = 1.8, className }: { value: number; locale: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const started = useRef(false);

  // Before the figure is seen, park it at zero so the count has somewhere to start.
  useEffect(() => {
    if (!reduce && !started.current && !inView) setShown(0);
  }, [reduce, inView]);

  useEffect(() => {
    if (reduce || !inView || started.current) return;
    started.current = true;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value, duration]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden className="tabular-nums">
        {formatNumber(shown, locale)}
      </span>
      <span className="sr-only">{formatNumber(value, locale)}</span>
    </span>
  );
}
