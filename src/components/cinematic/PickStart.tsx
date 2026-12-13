"use client";

import { motion } from "framer-motion";
import type { PointerEvent as RPointerEvent } from "react";
import { cine } from "@/lib/cinematic-content";
import { Arrow, EASE, Reveal } from "./bits";
import PickArt from "./PickArt";

const spotlight = (e: RPointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export default function PickStart({
  selected,
  onToggle,
  onAll,
  onReset,
  onPlan,
}: {
  selected: string[];
  onToggle: (id: string) => void;
  onAll: () => void;
  onReset: () => void;
  onPlan: () => void;
}) {
  const p = cine.pick;
  const allOn = selected.length === p.cards.length;
  const fill = (selected.length / p.cards.length) * 100;

  return (
    <section className="cx-pick" aria-labelledby="pick-h">
      <div className="cx-pick-top">
        <div>
          <span className="eyebrow">{p.eyebrow}</span>
          <h2 id="pick-h">
            <span className="serif">{p.serif} </span>
            <span className="bold">{p.bold}</span>
          </h2>
        </div>
        <div>
          <p>{p.body}</p>
          <button type="button" className="lnk" onClick={allOn ? onReset : onAll}>
            {allOn ? p.reset : p.all}
          </button>
        </div>
      </div>

      <div className="cx-cards">
        {p.cards.map((c, i) => {
          const on = selected.includes(c.id);
          return (
            <motion.button
              type="button"
              key={c.id}
              className={`cx-card ${on ? "sel" : ""}`}
              aria-pressed={on}
              onClick={() => onToggle(c.id)}
              onPointerMove={spotlight}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
            >
              <span className="spot" aria-hidden="true" />
              <div className="img">
                <PickArt kind={c.id as "found" | "leads" | "hands" | "return"} />
              </div>
              <h3>{c.title}</h3>
              <span className="tick" aria-hidden="true">
                {on ? "✓" : "+"}
              </span>
              <div className="body">
                <p>{c.fix}</p>
                <small>{c.products}</small>
              </div>
            </motion.button>
          );
        })}

        <Reveal className="cx-sum" delay={0.3}>
          <div className="img">
            <PickArt kind="you" />
          </div>
          <div className="in">
            <h3>{p.summary.title}</h3>
            <span className="sub">{p.summary.sub}</span>
            <ol>
              {p.cards.map((c, i) => (
                <li key={c.id} className={selected.includes(c.id) ? "on" : ""}>
                  <small>0{i + 1}</small>
                  {c.short}
                </li>
              ))}
            </ol>
            <ul>
              {p.summary.modules.map((m, i) => (
                <li key={m}>
                  <b>0{i + 1}</b>
                  {m}
                </li>
              ))}
            </ul>
            <p className="note">{p.summary.note}</p>
            <button type="button" className="pill pill-pri go" onClick={onPlan}>
              {p.summary.cta}
              <span className="pill-ico">
                <Arrow />
              </span>
            </button>
          </div>
        </Reveal>
      </div>

      <div className="cx-track" aria-hidden="true">
        <span className="fill" style={{ width: `${fill}%` }} />
        <i className={`end ${selected.length ? "on" : ""}`} />
        {p.cards.map((c) => (
          <i key={c.id} className={selected.includes(c.id) ? "on" : ""} />
        ))}
        <i className={`end ${allOn ? "on" : ""}`} />
      </div>

      <div className="cx-keep">
        {p.keepScrolling}
        <svg width="28" height="16" viewBox="0 0 28 16" fill="none" aria-hidden="true">
          <path d="M2 2l12 12L26 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}
