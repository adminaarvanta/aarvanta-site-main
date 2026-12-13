"use client";

type Orb = { x: number; y: number; s: number; o: number };
type Ring = { x: number; y: number; s: number; o: number };
type Look = { orbs: [Orb, Orb, Orb, Orb]; rings: [Ring, Ring] };

/**
 * One "look" per film scene (0 = hero, 1-4 = chapters). Positions are in vw/vh.
 * Moving between looks animates the light around the page instead of cutting.
 */
const LOOKS: Look[] = [
  {
    orbs: [
      { x: 14, y: 22, s: 1, o: 1 },
      { x: 82, y: 30, s: 1.1, o: 1 },
      { x: 62, y: 92, s: 0.9, o: 1 },
      { x: 30, y: 80, s: 0.7, o: 0.8 },
    ],
    rings: [
      { x: 50, y: 52, s: 1.15, o: 0.9 },
      { x: 50, y: 52, s: 0.78, o: 0.9 },
    ],
  },
  {
    orbs: [
      { x: 88, y: 16, s: 1, o: 1 },
      { x: 22, y: 72, s: 1.25, o: 1 },
      { x: 70, y: 78, s: 0.9, o: 1 },
      { x: 42, y: 18, s: 0.8, o: 0.8 },
    ],
    rings: [
      { x: 72, y: 50, s: 1, o: 0.9 },
      { x: 72, y: 50, s: 0.66, o: 0.9 },
    ],
  },
  {
    orbs: [
      { x: 72, y: 60, s: 1.3, o: 1 },
      { x: 10, y: 22, s: 1, o: 1 },
      { x: 30, y: 92, s: 0.9, o: 1 },
      { x: 92, y: 18, s: 0.8, o: 0.8 },
    ],
    rings: [
      { x: 74, y: 44, s: 0.9, o: 0.9 },
      { x: 74, y: 44, s: 0.58, o: 0.9 },
    ],
  },
  {
    orbs: [
      { x: 52, y: 48, s: 1.4, o: 0.9 },
      { x: 74, y: 46, s: 0.95, o: 1 },
      { x: 14, y: 82, s: 1, o: 1 },
      { x: 86, y: 86, s: 0.8, o: 0.8 },
    ],
    rings: [
      { x: 74, y: 48, s: 1.25, o: 1 },
      { x: 74, y: 48, s: 0.82, o: 1 },
    ],
  },
  {
    orbs: [
      { x: 20, y: 30, s: 1, o: 1 },
      { x: 86, y: 72, s: 1.25, o: 1 },
      { x: 60, y: 14, s: 0.9, o: 1 },
      { x: 40, y: 86, s: 0.8, o: 0.8 },
    ],
    rings: [
      { x: 70, y: 56, s: 1.05, o: 0.9 },
      { x: 70, y: 56, s: 0.7, o: 0.9 },
    ],
  },
];

const RING_BASE = 70; // vmin

/** Fixed white backdrop behind the film sections: drifting navy/gold light, orbiting rings, a fine dot grid. */
export function Stage({ active, off }: { active: number; off: boolean }) {
  const look = LOOKS[active] ?? LOOKS[0];
  return (
    <div className={`cx-stage ${off ? "off" : ""}`} aria-hidden="true">
      <i className="st-grid" />
      {look.orbs.map((o, i) => (
        <i
          key={i}
          className={`st-orb o${i}`}
          style={{ transform: `translate(${o.x}vw, ${o.y}vh) scale(${o.s})`, opacity: o.o }}
        >
          <b />
        </i>
      ))}
      {look.rings.map((r, i) => (
        <span
          key={i}
          className={`st-ring r${i + 1}`}
          style={{
            width: `${RING_BASE}vmin`,
            height: `${RING_BASE}vmin`,
            margin: `-${RING_BASE / 2}vmin 0 0 -${RING_BASE / 2}vmin`,
            transform: `translate(${r.x}vw, ${r.y}vh) scale(${r.s})`,
            opacity: r.o,
          }}
        >
          <i />
        </span>
      ))}
      <i className="st-beam" />
    </div>
  );
}
