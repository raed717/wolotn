import { N, cloudClasses, scenes } from "./chain-scenes";

/**
 * Draws the data-chain stage. One routine moves the N points and fades the
 * overlay layers by writing SVG attributes directly: no per-point React state,
 * no per-point animation objects. It runs in two modes:
 *
 * - scrub(step, t): position set by the scroll (large screens). t goes 0 → 1 while
 *   the points travel from scene `step` to `step + 1`. Same scroll, same frame,
 *   in both directions; scrolling fast cannot pile animations up.
 * - tweenTo(scene): timed morph from wherever the points are now (small screens,
 *   taps). A new target mid-way starts from the current positions, never snaps.
 */

export const LAYERS = ["ground", "map", "mapMarks", "fiber", "bim", "app"] as const;
export type Layer = (typeof LAYERS)[number];

/** Opacity of each overlay layer in each scene (the map stays faint under the fiber network). */
export const LAYER_OPACITY: Record<Layer, readonly number[]> = {
  ground: [1, 0, 0, 0, 0],
  map: [0, 1, 0.45, 0, 0],
  mapMarks: [0, 1, 0, 0, 0],
  fiber: [0, 0, 1, 0, 0],
  bim: [0, 0, 0, 1, 0],
  app: [0, 0, 0, 0, 1],
};

const CLASS_COLOR = { ground: "#8a4fc4", building: "#ece6f4", wall: "#8f82a6", vegetation: "#e0336a" } as const;
const SCENE_COLOR = ["", "#ece6f4", "#ff7a1f", "#ece6f4", "#a35ad8"];
const APP_ROWS_FROM = N - 36;

/** Colour of point `i` in scene `s` (hex), also used for the server-rendered first frame. */
export function pointColor(s: number, i: number): string {
  if (s === 0) return CLASS_COLOR[cloudClasses[i]];
  if (s === 4 && i >= APP_ROWS_FROM) return "#bdb5ca";
  return SCENE_COLOR[s];
}

const rgb = (hex: string) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16));

const POS = scenes.map((scene) => Float32Array.from(scene.flat()));
const COL = scenes.map((_, s) => Float32Array.from(Array.from({ length: N }, (_, i) => rgb(pointColor(s, i))).flat()));
const OPA = scenes.map((_, s) => Float32Array.from(LAYERS.map((l) => LAYER_OPACITY[l][s])));

/**
 * Points do not all move at once: they travel as a sweep from left to right, ordered by
 * where they land in the next scene, like a scan line passing over the drawing.
 * SPREAD is the share of the morph during which points are still setting off.
 */
const SPREAD = 0.5;
const ORDER = POS.map((pos) => {
  const xs = Array.from({ length: N }, (_, i) => pos[2 * i]);
  const min = Math.min(...xs);
  const span = Math.max(...xs) - min || 1;
  return Float32Array.from(xs, (x) => (x - min) / span);
});

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export class ChainEngine {
  private circles: SVGCircleElement[];
  private layers: (SVGGElement | null)[];
  private pos = Float32Array.from(POS[0]);
  private col = Float32Array.from(COL[0]);
  private opa = Float32Array.from(OPA[0]);
  private frame = 0;
  private last = "";

  constructor(svg: SVGSVGElement) {
    this.circles = Array.from(svg.querySelectorAll<SVGCircleElement>("[data-pt]"));
    this.layers = LAYERS.map((l) => svg.querySelector<SVGGElement>(`[data-layer="${l}"]`));
  }

  /** Scroll-driven: scene `step` morphing into `step + 1`, t in [0, 1]. */
  scrub(step: number, t: number) {
    this.stop();
    const to = Math.min(step + 1, scenes.length - 1);
    const key = `${step}:${to}:${t.toFixed(4)}`;
    if (key === this.last) return;
    this.last = key;
    this.draw(POS[step], COL[step], OPA[step], to, to === step ? 1 : t);
  }

  /** Timed morph from the current frame to `scene`. */
  tweenTo(scene: number, ms: number) {
    this.stop();
    this.last = "";
    const fromPos = Float32Array.from(this.pos);
    const fromCol = Float32Array.from(this.col);
    const fromOpa = Float32Array.from(this.opa);
    if (ms <= 0) return this.draw(fromPos, fromCol, fromOpa, scene, 1);
    const start = performance.now();
    const tick = (now: number) => {
      const t = clamp01((now - start) / ms);
      this.draw(fromPos, fromCol, fromOpa, scene, t);
      if (t < 1) this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  stop() {
    cancelAnimationFrame(this.frame);
  }

  private draw(fromPos: Float32Array, fromCol: Float32Array, fromOpa: Float32Array, to: number, t: number) {
    const toPos = POS[to];
    const toCol = COL[to];
    const order = ORDER[to];
    for (let i = 0; i < this.circles.length; i++) {
      const k = ease(clamp01((t - order[i] * SPREAD) / (1 - SPREAD)));
      const x = fromPos[2 * i] + (toPos[2 * i] - fromPos[2 * i]) * k;
      const y = fromPos[2 * i + 1] + (toPos[2 * i + 1] - fromPos[2 * i + 1]) * k;
      const r = fromCol[3 * i] + (toCol[3 * i] - fromCol[3 * i]) * k;
      const g = fromCol[3 * i + 1] + (toCol[3 * i + 1] - fromCol[3 * i + 1]) * k;
      const b = fromCol[3 * i + 2] + (toCol[3 * i + 2] - fromCol[3 * i + 2]) * k;
      this.pos[2 * i] = x;
      this.pos[2 * i + 1] = y;
      this.col[3 * i] = r;
      this.col[3 * i + 1] = g;
      this.col[3 * i + 2] = b;
      const c = this.circles[i];
      c.setAttribute("cx", x.toFixed(1));
      c.setAttribute("cy", y.toFixed(1));
      c.setAttribute("fill", `rgb(${r | 0},${g | 0},${b | 0})`);
    }
    // Layers: the outgoing one fades during the first half, the incoming one during the second,
    // so a layer is never drawn over points that are still travelling.
    const toOpa = OPA[to];
    for (let l = 0; l < LAYERS.length; l++) {
      const a = fromOpa[l];
      const b = toOpa[l];
      const u = b > a ? clamp01((t - 0.55) / 0.45) : clamp01(t / 0.45);
      const v = a + (b - a) * ease(u);
      this.opa[l] = v;
      const el = this.layers[l];
      if (el) el.style.opacity = v.toFixed(3);
    }
  }
}
