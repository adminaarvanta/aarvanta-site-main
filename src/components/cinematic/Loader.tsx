"use client";

import { useEffect, useState } from "react";
import { cine } from "@/lib/cinematic-content";
import { Badge } from "./bits";

const SEEN_KEY = "cx-intro-seen";

/** Full-screen intro: wordmark fills with colour as the counter runs, then the curtain lifts. */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* storage blocked: play the intro */
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = seen || reduce ? 350 : 1900;

    let fontsReady = false;
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) fonts.ready.then(() => (fontsReady = true));
    else fontsReady = true;

    let raf = 0;
    let finished = false;
    const timers: number[] = [];
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out, but hold at 96% until fonts are in
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round((fontsReady ? eased : Math.min(eased, 0.96)) * 100);
      setPct(value);
      if (value >= 100 && !finished) {
        finished = true;
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
          /* ignore */
        }
        timers.push(
          window.setTimeout(() => {
            setGone(true);
            root.style.overflow = prevOverflow;
            onDone();
          }, seen ? 80 : 380),
        );
        timers.push(window.setTimeout(() => setRemoved(true), seen ? 1100 : 1400));
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((t) => window.clearTimeout(t));
      root.style.overflow = prevOverflow;
    };
  }, [onDone]);

  if (removed) return null;

  return (
    <div className={`cx-ldr ${gone ? "gone" : ""}`} role="status" aria-label="Loading">
      <div className="cx-ldr-wm" aria-hidden="true" style={{ ["--r" as string]: `${100 - pct}%` }}>
        <span>
          {cine.brand.name} <em>{cine.brand.suffix}</em>
        </span>
        <span>
          {cine.brand.name} <em>{cine.brand.suffix}</em>
        </span>
      </div>
      <div className="cx-ldr-c">
        <Badge size={76} glow />
        <div className="cx-ldr-p">
          {pct}
          <small>%</small>
        </div>
      </div>
      <div className="cx-ldr-w" aria-hidden="true">
        {[...cine.loader.words, cine.loader.words[0]].map((w, i) => (
          <span key={`${w}-${i}`}>{w}</span>
        ))}
      </div>
      <i className="cx-ldr-bar">
        <b style={{ width: `${pct}%` }} />
      </i>
    </div>
  );
}
