/**
 * Procedural plan drawings.
 *
 * Each project gets a deterministic, generated plan in the studio's own
 * visual language: a modulated outer wall, a courtyard, radial partitions
 * and a scale bar. Same seed => same drawing, always.
 */

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Pt = { x: number; y: number };

/** Closed Catmull-Rom spline converted to cubic Béziers. */
function smoothClosedPath(points: Pt[]): string {
  const n = points.length;
  if (n < 3) return '';
  const f = (v: number) => Math.round(v * 100) / 100;
  let d = `M ${f(points[0]!.x)} ${f(points[0]!.y)}`;
  for (let i = 0; i < n; i += 1) {
    const p0 = points[(i - 1 + n) % n]!;
    const p1 = points[i]!;
    const p2 = points[(i + 1) % n]!;
    const p3 = points[(i + 2) % n]!;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${f(c1x)} ${f(c1y)}, ${f(c2x)} ${f(c2y)}, ${f(p2.x)} ${f(p2.y)}`;
  }
  return `${d} Z`;
}

export interface PlanOptions {
  /** Accessible description of the drawing. */
  label: string;
  /** Render the north arrow + scale bar. */
  annotations?: boolean;
}

export function planSvg(seed: number, options: PlanOptions): string {
  const rand = mulberry32(seed);
  const size = 480;
  const cx = size / 2;
  const cy = size / 2;
  const segments = 12 + Math.floor(rand() * 4);
  const baseR = 128 + rand() * 34;
  const points: Pt[] = [];
  for (let i = 0; i < segments; i += 1) {
    const angle = (i / segments) * Math.PI * 2 - Math.PI / 2;
    const wobble = 0.84 + rand() * 0.18;
    points.push({
      x: cx + Math.cos(angle) * baseR * wobble,
      y: cy + Math.sin(angle) * baseR * wobble,
    });
  }
  const wall = smoothClosedPath(points);

  // Courtyard, deliberately off-centre.
  const courtR = 38 + rand() * 22;
  const courtX = cx + (rand() - 0.5) * 34;
  const courtY = cy + (rand() - 0.5) * 34;

  // Radial partitions from the courtyard out to the wall.
  const partitions: string[] = [];
  const partitionCount = 4 + Math.floor(rand() * 3);
  for (let i = 0; i < partitionCount; i += 1) {
    const angle = (i / partitionCount) * Math.PI * 2 + rand() * 0.5;
    const x1 = courtX + Math.cos(angle) * courtR;
    const y1 = courtY + Math.sin(angle) * courtR;
    const x2 = cx + Math.cos(angle) * baseR * 1.06;
    const y2 = cy + Math.sin(angle) * baseR * 1.06;
    const mx = (x1 + x2) / 2 + (rand() - 0.5) * 46;
    const my = (y1 + y2) / 2 + (rand() - 0.5) * 46;
    partitions.push(
      `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    );
  }

  // Furniture: small rounded seats and one long curved bench.
  const seats: string[] = [];
  const seatCount = 5 + Math.floor(rand() * 4);
  for (let i = 0; i < seatCount; i += 1) {
    const angle = rand() * Math.PI * 2;
    const dist = courtR + 24 + rand() * (baseR * 0.55);
    const x = courtX + Math.cos(angle) * dist;
    const y = courtY + Math.sin(angle) * dist;
    const r = 5 + rand() * 7;
    seats.push(
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" class="plan-seat" />`,
    );
  }

  // Entry: a gap marker and arrow at the bottom of the wall.
  const entryAngle = Math.PI / 2 + (rand() - 0.5) * 0.5;
  const ex = cx + Math.cos(entryAngle) * baseR * 1.02;
  const ey = cy + Math.sin(entryAngle) * baseR * 1.02;

  return `<svg class="plan" viewBox="0 0 ${size} ${size}" role="img" aria-label="${escapeAttr(
    options.label,
  )}" xmlns="http://www.w3.org/2000/svg" focusable="false">
  <defs>
    <clipPath id="plan-clip-${seed}">
      <path d="${wall}" />
    </clipPath>
  </defs>
  <path d="${wall}" class="plan-floor" />
  <g clip-path="url(#plan-clip-${seed})">
    <circle cx="${courtX.toFixed(1)}" cy="${courtY.toFixed(1)}" r="${courtR.toFixed(
      1,
    )}" class="plan-water" />
    <circle cx="${courtX.toFixed(1)}" cy="${courtY.toFixed(1)}" r="${(
      courtR * 0.55
    ).toFixed(1)}" class="plan-water-inner" />
    ${seats.join('\n    ')}
  </g>
  <path d="${wall}" class="plan-wall" />
  <g class="plan-partitions">
    ${partitions.map((d) => `<path d="${d}" />`).join('\n    ')}
  </g>
  <circle cx="${courtX.toFixed(1)}" cy="${courtY.toFixed(1)}" r="${courtR.toFixed(
    1,
  )}" class="plan-wall" />
  <g class="plan-entry">
    <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="9" />
    <path d="M ${(ex - 14).toFixed(1)} ${(ey - 22).toFixed(
      1,
    )} L ${ex.toFixed(1)} ${(ey - 6).toFixed(1)} L ${(ex + 14).toFixed(1)} ${(
      ey - 22
    ).toFixed(1)}" />
  </g>
  ${
    options.annotations === false
      ? ''
      : `<g class="plan-north" aria-hidden="true">
    <path d="M 428 46 L 436 74 L 428 68 L 420 74 Z" />
    <text x="428" y="90" text-anchor="middle">N</text>
  </g>
  <g class="plan-scale" aria-hidden="true">
    <line x1="34" y1="436" x2="124" y2="436" />
    <line x1="34" y1="430" x2="34" y2="442" />
    <line x1="124" y1="430" x2="124" y2="442" />
    <text x="79" y="424" text-anchor="middle">10 m</text>
  </g>`
  }
</svg>`;
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
