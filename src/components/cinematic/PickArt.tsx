"use client";

import { motion } from "framer-motion";

const NAVY = "#183078";
const GOLD = "#d4af37";

const draw = (delay = 0) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true, amount: 0.5 },
  transition: { duration: 1.4, delay, ease: [0.65, 0, 0.35, 1] as const },
});

const stroke = { fill: "none", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Line illustrations for the "Pick where to start" cards. Each draws itself in, then keeps a small loop going. */
export default function PickArt({ kind }: { kind: "found" | "leads" | "hands" | "return" | "you" }) {
  switch (kind) {
    case "found":
      return (
        <svg className="cx-art" viewBox="0 0 160 120" aria-hidden="true">
          <motion.rect x="6" y="10" width="120" height="84" rx="10" stroke={NAVY} {...stroke} {...draw()} />
          <motion.path d="M6 28h120" stroke={NAVY} {...stroke} {...draw(0.3)} />
          <motion.path d="M22 48h50M22 62h34" stroke={NAVY} strokeOpacity={0.5} {...stroke} {...draw(0.5)} />
          <motion.circle cx="112" cy="72" r="20" stroke={GOLD} {...stroke} strokeWidth={3} {...draw(0.7)} />
          <motion.path d="M126 86l20 20" stroke={GOLD} {...stroke} strokeWidth={4} {...draw(1)} />
          <motion.circle
            cx="112"
            cy="72"
            r="6"
            fill={GOLD}
            animate={{ scale: [1, 1.5, 1], opacity: [0.9, 0.3, 0.9] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      );
    case "leads":
      return (
        <svg className="cx-art" viewBox="0 0 160 120" aria-hidden="true">
          <motion.path d="M20 14h120l-44 48v34l-32 14V62z" stroke={NAVY} {...stroke} {...draw()} />
          {[0, 1, 2].map((i) => (
            <motion.circle
              key={i}
              cx={56 + i * 24}
              r="5"
              fill={i === 1 ? GOLD : NAVY}
              initial={{ cy: -6, opacity: 0 }}
              animate={{ cy: [-6, 40, 96], opacity: [0, 1, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.7, ease: "easeIn" }}
            />
          ))}
          <motion.path d="M96 104h46" stroke={GOLD} {...stroke} strokeWidth={3} {...draw(0.8)} />
        </svg>
      );
    case "hands":
      return (
        <svg className="cx-art" viewBox="0 0 160 120" aria-hidden="true">
          <motion.rect x="46" y="26" width="68" height="68" rx="16" stroke={NAVY} {...stroke} {...draw()} />
          <motion.path d="M62 10v16M98 10v16M62 94v16M98 94v16M30 44h16M30 76h16M114 44h16M114 76h16" stroke={NAVY} strokeOpacity={0.55} {...stroke} {...draw(0.4)} />
          <motion.circle cx="80" cy="60" r="12" stroke={GOLD} {...stroke} strokeWidth={3} {...draw(0.7)} />
          <motion.g animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }} style={{ originX: "80px", originY: "60px" }}>
            <circle cx="80" cy="22" r="4.5" fill={GOLD} />
          </motion.g>
        </svg>
      );
    case "return":
      return (
        <svg className="cx-art" viewBox="0 0 160 120" aria-hidden="true">
          <motion.g animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} style={{ originX: "80px", originY: "60px" }}>
            <motion.path d="M80 18a42 42 0 0 1 40 30" stroke={GOLD} {...stroke} strokeWidth={3.5} {...draw()} />
            <motion.path d="M112 44l9 5 4-10" stroke={GOLD} {...stroke} strokeWidth={3.5} {...draw(0.4)} />
            <motion.path d="M80 102a42 42 0 0 1-40-30" stroke={NAVY} {...stroke} strokeWidth={3.5} {...draw(0.2)} />
            <motion.path d="M48 76l-9-5-4 10" stroke={NAVY} {...stroke} strokeWidth={3.5} {...draw(0.6)} />
          </motion.g>
          <motion.path d="M70 60l7 7 14-15" stroke={NAVY} {...stroke} strokeWidth={3} {...draw(1)} />
        </svg>
      );
    default:
      return (
        <svg className="cx-art" viewBox="0 0 120 120" aria-hidden="true">
          <motion.circle cx="60" cy="60" r="50" stroke={NAVY} strokeOpacity={0.25} {...stroke} strokeDasharray="4 6" {...draw()} />
          <motion.circle cx="60" cy="60" r="32" stroke={GOLD} {...stroke} {...draw(0.3)} />
          <motion.g animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} style={{ originX: "60px", originY: "60px" }}>
            <circle cx="60" cy="10" r="5" fill={GOLD} />
            <circle cx="60" cy="110" r="4" fill={NAVY} />
          </motion.g>
          <motion.path d="M48 74l12-30 12 30M53 64h14" stroke={NAVY} {...stroke} strokeWidth={3} {...draw(0.6)} />
        </svg>
      );
  }
}
