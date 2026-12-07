"use client";

import { motion, useReducedMotion, type TargetAndTransition } from "motion/react";

export type RevealFrom = "up" | "left" | "right" | "scale";

const hidden: Record<RevealFrom, TargetAndTransition> = {
  up: { opacity: 0, y: 36 },
  left: { opacity: 0, x: -72 },
  right: { opacity: 0, x: 72 },
  scale: { opacity: 0, scale: 0.92, y: 18 },
};

const shown: TargetAndTransition = { opacity: 1, x: 0, y: 0, scale: 1 };
const ease = [0.16, 1, 0.3, 1] as const;

const tags = {
  div: motion.div,
  li: motion.li,
  section: motion.section,
};

type Props = {
  children: React.ReactNode;
  /** Where the element travels in from. */
  from?: RevealFrom;
  delay?: number;
  duration?: number;
  className?: string;
  as?: keyof typeof tags;
};

/**
 * Moves content into place once, when it scrolls into view. With reduced motion
 * the content is rendered static.
 */
export function Reveal({ children, from = "up", delay = 0, duration = 0.8, className, as = "div" }: Props) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const M = tags[as];
  return (
    <M
      className={className}
      initial={hidden[from]}
      whileInView={shown}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </M>
  );
}

/**
 * Draws a line from its start as it scrolls into view. Uses clip-path, so it
 * works for horizontal and vertical lines alike.
 */
export function DrawLine({ className, delay = 0, duration = 1.4 }: { className?: string; delay?: number; duration?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div aria-hidden className={className} />;
  return (
    <motion.div
      aria-hidden
      className={className}
      initial={{ clipPath: "inset(0 100% 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0% 0)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration, delay, ease }}
    />
  );
}
