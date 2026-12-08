import type { CountryCode } from "@/data/countries";

/** Five-pointed star as a polygon, one point aimed at `angle` degrees (0 = right). */
function star(cx: number, cy: number, r: number, angle: number) {
  const inner = r * 0.382;
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = ((angle + i * 36) * Math.PI) / 180;
    const rad = i % 2 === 0 ? r : inner;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

/** Flag artwork, each drawn in its own proportions. */
const art: Record<CountryCode, { w: number; h: number; body: React.ReactNode }> = {
  // 2:3. White disc half the flag height; red crescent opening right, star pointing left.
  TN: {
    w: 30,
    h: 20,
    body: (
      <>
        <rect width="30" height="20" fill="#E70013" />
        <circle cx="15" cy="10" r="5" fill="#fff" />
        <circle cx="15" cy="10" r="3.75" fill="#E70013" />
        <circle cx="15.95" cy="10" r="3" fill="#fff" />
        <polygon points={star(16.7, 10, 2.6, 180)} fill="#E70013" />
      </>
    ),
  },
  // 2:3 vertical tricolour.
  IT: {
    w: 30,
    h: 20,
    body: (
      <>
        <rect width="10" height="20" fill="#009246" />
        <rect x="10" width="10" height="20" fill="#fff" />
        <rect x="20" width="10" height="20" fill="#CE2B37" />
      </>
    ),
  },
  // 2:3, nine stripes, canton five stripes tall with a white cross.
  GR: {
    w: 27,
    h: 18,
    body: (
      <>
        <rect width="27" height="18" fill="#0D5EAF" />
        {[1, 3, 5, 7].map((i) => (
          <rect key={i} y={i * 2} width="27" height="2" fill="#fff" />
        ))}
        <rect width="10" height="10" fill="#0D5EAF" />
        <rect x="4" width="2" height="10" fill="#fff" />
        <rect y="4" width="10" height="2" fill="#fff" />
      </>
    ),
  },
  // Square, white cross with arms 1/6 longer than wide.
  CH: {
    w: 32,
    h: 32,
    body: (
      <>
        <rect width="32" height="32" fill="#DA291C" />
        <rect x="13" y="6" width="6" height="20" fill="#fff" />
        <rect x="6" y="13" width="20" height="6" fill="#fff" />
      </>
    ),
  },
  // 1:2, red / black / green 1:2:1, white crescent and star on the black band.
  LY: {
    w: 48,
    h: 24,
    body: (
      <>
        <rect width="48" height="24" fill="#E70013" />
        <rect y="6" width="48" height="12" fill="#000" />
        <rect y="18" width="48" height="6" fill="#239E46" />
        <circle cx="22.2" cy="12" r="3" fill="#fff" />
        <circle cx="23" cy="12" r="2.5" fill="#000" />
        <polygon points={star(25.5, 12, 1.5, 180)} fill="#fff" />
      </>
    ),
  },
};

type Props = {
  code: CountryCode;
  /** Rendered height in px; width follows the flag's own ratio. */
  height?: number;
  className?: string;
  /** Position when nested inside another SVG. */
  x?: number;
  y?: number;
};

/** A national flag drawn in SVG, so it renders the same on every system. Decorative: name the country in text next to it. */
export function Flag({ code, height = 20, className, x, y }: Props) {
  const { w, h, body } = art[code];
  const width = (height * w) / h;
  return (
    <svg aria-hidden viewBox={`0 0 ${w} ${h}`} width={width} height={height} x={x} y={y} className={className} preserveAspectRatio="xMidYMid meet">
      {body}
      <rect width={w} height={h} fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth={w / 60} />
    </svg>
  );
}
