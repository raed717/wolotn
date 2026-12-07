import type { RevealFrom } from "./reveal";

/**
 * Cards in a three-column grid enter from their own side: left column from the
 * left, middle from below, right column from the right. A plain module, so server
 * components get real values rather than a client reference.
 */
export const cardFrom = (i: number): RevealFrom => (["left", "up", "right"] as const)[i % 3];

/** Small stagger for rows of a list, capped so long lists do not lag. */
export const stagger = (i: number, step = 0.07, max = 0.5) => Math.min(i * step, max);
