"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { cine } from "@/lib/cinematic-content";
import { EASE } from "./bits";

function Counter({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: reduce ? 0 : 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(v),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <strong ref={ref}>
      {shown.toFixed(decimals)}
      {suffix ? <small>{suffix}</small> : null}
    </strong>
  );
}

/** Four count-up figures that land as the row scrolls into view. */
export default function Stats() {
  return (
    <section className="cx-stats" aria-label="Aarvanta in numbers">
      {cine.stats.map((s, i) => (
        <motion.div
          key={s.label}
          className="cx-stat"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
        >
          <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
          <span>{s.label}</span>
        </motion.div>
      ))}
    </section>
  );
}
