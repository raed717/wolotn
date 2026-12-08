/**
 * Geometry for the "data chain" stage: one city block seen five ways. Every scene
 * places the same N points, so moving from one to the next reads as the same data
 * being reshaped by the next discipline. All values are rounded so the server and
 * the browser produce identical markup.
 */

export const N = 240;
export const STAGE = { w: 400, h: 320 };

type Pt = [number, number];
type Line = Pt[];

const r1 = (n: number) => Math.round(n * 10) / 10;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/* ── The block, in plan units (300 × 240) ─────────────────────────────── */

type Box = { x: number; y: number; w: number; d: number; h: number };
const buildings: Box[] = [
  { x: 30, y: 30, w: 80, d: 70, h: 60 },
  { x: 150, y: 20, w: 110, d: 75, h: 90 },
  { x: 165, y: 140, w: 105, d: 75, h: 45 },
  { x: 25, y: 145, w: 85, d: 65, h: 30 },
];
const trees: Pt[] = [
  [118, 16],
  [288, 112],
  [140, 228],
  [12, 120],
];
const inBuilding = (x: number, y: number) => buildings.some((b) => x > b.x - 4 && x < b.x + b.w + 4 && y > b.y - 4 && y < b.y + b.d + 4);

/** Isometric view of the block. */
const iso = (x: number, y: number, z: number): Pt => [200 + (x - y) * 0.62, 78 + (x + y) * 0.36 - z * 0.9];
/** Top-down plan view of the block. */
const plan = (x: number, y: number): Pt => [35 + x * 1.1, 28 + y * 1.1];

/** Evenly spaced points along a set of polylines, `n` in total. */
function sample(lines: Line[], n: number): Pt[] {
  const segs: { a: Pt; b: Pt; len: number }[] = [];
  for (const line of lines) {
    for (let i = 0; i < line.length - 1; i++) {
      const a = line[i];
      const b = line[i + 1];
      segs.push({ a, b, len: Math.hypot(b[0] - a[0], b[1] - a[1]) });
    }
  }
  const total = segs.reduce((s, g) => s + g.len, 0);
  const out: Pt[] = [];
  for (let k = 0; k < n; k++) {
    let t = ((k + 0.5) / n) * total;
    let seg = segs[0];
    for (const g of segs) {
      seg = g;
      if (t <= g.len) break;
      t -= g.len;
    }
    const f = seg.len ? t / seg.len : 0;
    out.push([r1(seg.a[0] + (seg.b[0] - seg.a[0]) * f), r1(seg.a[1] + (seg.b[1] - seg.a[1]) * f)]);
  }
  return out;
}

const rect = (x: number, y: number, w: number, h: number): Line => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
  [x, y],
];

/* ── Scene 1: point cloud (photogrammetry) ─────────────────────────────── */

export type PointClass = "ground" | "building" | "wall" | "vegetation";

function cloudScene() {
  const r = rng(11);
  const pts: { p: Pt; c: PointClass }[] = [];
  // Ground: scattered over open plan area.
  while (pts.length < 70) {
    const x = r() * 300;
    const y = r() * 240;
    if (!inBuilding(x, y)) pts.push({ p: iso(x, y, 0), c: "ground" });
  }
  // Buildings: roof outlines and visible corners carry the shape; the rest fills roofs and walls.
  const per = [30, 44, 34, 24];
  buildings.forEach((b, i) => {
    const roof: Line = [
      [b.x, b.y],
      [b.x + b.w, b.y],
      [b.x + b.w, b.y + b.d],
      [b.x, b.y + b.d],
      [b.x, b.y],
    ];
    const edge = Math.round(per[i] * 0.45);
    for (const [x, y] of sample([roof], edge)) pts.push({ p: iso(x, y, b.h), c: "building" });
    for (let k = edge; k < per[i]; k++) {
      const face = r();
      if (face < 0.4) pts.push({ p: iso(b.x + r() * b.w, b.y + r() * b.d, b.h), c: "building" });
      else if (face < 0.7) pts.push({ p: iso(b.x + b.w, b.y + r() * b.d, r() * b.h), c: "wall" });
      else pts.push({ p: iso(b.x + r() * b.w, b.y + b.d, r() * b.h), c: "wall" });
    }
  });
  // Vegetation: round crowns above the trees.
  while (pts.length < N) {
    const t = trees[pts.length % trees.length];
    const a = r() * Math.PI * 2;
    const d = r() * 11;
    pts.push({ p: iso(t[0] + Math.cos(a) * d, t[1] + Math.sin(a) * d, 12 + r() * 16), c: "vegetation" });
  }
  return pts.map(({ p, c }) => ({ p: [r1(p[0]), r1(p[1])] as Pt, c }));
}

/* ── Scene 2: GIS map (cartography) ────────────────────────────────────── */

const roadEdges: Line[] = [
  [plan(0, 112), plan(122, 112)],
  [plan(138, 112), plan(300, 112)],
  [plan(0, 128), plan(122, 128)],
  [plan(138, 128), plan(300, 128)],
  [plan(122, 0), plan(122, 112)],
  [plan(138, 0), plan(138, 112)],
  [plan(122, 128), plan(122, 240)],
  [plan(138, 128), plan(138, 240)],
];
const footprints: Line[] = buildings.map((b) => rect(...plan(b.x, b.y), b.w * 1.1, b.d * 1.1));

/* ── Scene 3: fiber network ────────────────────────────────────────────── */

export const pop = plan(8, 120);
const drops: [Pt, Pt][] = [
  [plan(70, 120), plan(70, 100)],
  [plan(205, 120), plan(205, 95)],
  [plan(215, 120), plan(215, 140)],
  [plan(65, 120), plan(65, 145)],
  [plan(130, 60), plan(150, 60)],
  [plan(130, 180), plan(165, 180)],
];
const cables: Line[] = [[pop, plan(292, 120)], [plan(130, 8), plan(130, 232)], ...drops.map(([a, b]) => [a, b])];
export const terminals = drops.map(([, b]) => b);

/* ── Scene 4: BIM wireframe of one building ────────────────────────────── */

const bim = (x: number, y: number, z: number): Pt => [175 + (x - y) * 0.95, 152 + (x + y) * 0.5 - z];
const BW = 140;
const BD = 90;
const BH = 120;
function boxEdges(): Line[] {
  const ring = (z: number): Line => [bim(0, 0, z), bim(BW, 0, z), bim(BW, BD, z), bim(0, BD, z), bim(0, 0, z)];
  const posts: Line[] = [
    [0, 0],
    [BW, 0],
    [BW, BD],
    [0, BD],
    [BW / 2, BD],
    [BW, BD / 2],
  ].map(([x, y]) => [bim(x, y, 0), bim(x, y, BH)]);
  return [ring(0), ring(40), ring(80), ring(BH), ...posts];
}
export const bimEdges = boxEdges();

/* ── Scene 5: web app ──────────────────────────────────────────────────── */

const mini = (x: number, y: number): Pt => [158 + x * 0.6, 84 + y * 0.6];
export const appFrame = { x: 36, y: 40, w: 328, h: 244, bar: 22, side: 112 };
const appRows: Line[] = [0, 1, 2, 3, 4, 5].map((i) => {
  const y = appFrame.y + appFrame.bar + 22 + i * 28;
  return [
    [appFrame.x + 14, y],
    [appFrame.x + 14 + (i % 2 ? 58 : 76), y],
  ];
});
const appMap: Line[] = [
  ...buildings.map((b) => rect(...mini(b.x, b.y), b.w * 0.6, b.d * 0.6)),
  [mini(0, 120), mini(300, 120)],
  [mini(130, 0), mini(130, 240)],
];
export const appMini = { footprints: buildings.map((b) => ({ x: mini(b.x, b.y)[0], y: mini(b.x, b.y)[1], w: b.w * 0.6, h: b.d * 0.6 })), road: [mini(0, 120), mini(300, 120), mini(130, 0), mini(130, 240)] };

/* ── Exported scenes ───────────────────────────────────────────────────── */

const cloud = cloudScene();
export const cloudClasses = cloud.map((c) => c.c);

export const scenes: Pt[][] = [
  cloud.map((c) => c.p),
  sample([...footprints, ...roadEdges], N),
  sample(cables, N),
  sample(bimEdges, N),
  [...sample(appMap, N - 36), ...sample(appRows, 36)],
];

export const overlays = {
  footprints: buildings.map((b) => {
    const [x, y] = plan(b.x, b.y);
    return { x, y, w: r1(b.w * 1.1), h: r1(b.d * 1.1) };
  }),
  /** The ground plane of the point cloud, drawn under the scan. */
  ground: [iso(0, 0, 0), iso(300, 0, 0), iso(300, 240, 0), iso(0, 240, 0)].map(([x, y]) => `${r1(x)},${r1(y)}`).join(" "),
  roads: { h: [plan(0, 112), plan(300, 128)], v: [plan(122, 0), plan(138, 240)] },
  cables: cables.map((l) => l.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ")),
  bimEdges: bimEdges.map((l) => l.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ")),
  bimFaces: {
    front: [bim(0, BD, 0), bim(BW, BD, 0), bim(BW, BD, BH), bim(0, BD, BH)].map(([x, y]) => `${r1(x)},${r1(y)}`).join(" "),
    side: [bim(BW, 0, 0), bim(BW, BD, 0), bim(BW, BD, BH), bim(BW, 0, BH)].map(([x, y]) => `${r1(x)},${r1(y)}`).join(" "),
    roof: [bim(0, 0, BH), bim(BW, 0, BH), bim(BW, BD, BH), bim(0, BD, BH)].map(([x, y]) => `${r1(x)},${r1(y)}`).join(" "),
  },
};
