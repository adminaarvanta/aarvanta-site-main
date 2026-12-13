"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { cine } from "@/lib/cinematic-content";

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

function TickerSet() {
  return (
    <div className="cx-marq-set" aria-hidden="true">
      {cine.marquee.map((word, i) => (
        <span key={word} style={{ display: "contents" }}>
          <span className={i % 2 ? "bold" : "serif"}>{word}</span>
          <span className="star">✦</span>
        </span>
      ))}
    </div>
  );
}

/** Endless product ticker. Scrolling speeds it up, and scrolling up reverses it. */
export default function Marquee({ baseSpeed = 3 }: { baseSpeed?: number }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * baseSpeed * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += move * Math.abs(f);
    baseX.set(baseX.get() - move);
  });

  return (
    <section className="cx-marq" aria-label={`Products: ${cine.marquee.join(", ")}`}>
      <motion.div className="cx-marq-track" style={{ x }}>
        <TickerSet />
        <TickerSet />
      </motion.div>
    </section>
  );
}
