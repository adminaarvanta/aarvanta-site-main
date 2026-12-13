"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cine, type CineChapter } from "@/lib/cinematic-content";
import { Arrow, EASE, Magnetic, PrimaryPill, Reveal, SmartLink, Words } from "./bits";
import { CrmTry, Devices, Inbox, Team } from "./visuals";
import Constellation from "./Constellation";

export function Hero({ ready }: { ready: boolean }) {
  const h = cine.hero;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section className="cx-hero" data-scene={0} id="top" ref={ref}>
      <Constellation />
      <motion.div className="cx-hero-in" style={{ y, scale, opacity }}>
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="cx-kicker">
            <b>{h.kicker.tag}</b>
            {h.kicker.text}
          </span>
        </motion.div>
        <h1>
          <Words text={h.serif} className="serif" play={ready} delay={0.1} />
          <Words text={h.bold} className="bold" play={ready} delay={0.35} />
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8, ease: EASE }}
        >
          <p className="lead">{h.body}</p>
          <Magnetic>
            <PrimaryPill href={cine.cta.primary.href} label={cine.cta.primary.label} />
          </Magnetic>
          <p className="note">{h.note}</p>
        </motion.div>
      </motion.div>
      <div className="cx-scroll" aria-hidden="true">
        SCROLL
        <i />
      </div>
    </section>
  );
}

/** One intro line that brightens as it scrolls through the middle of the screen. */
function LoopLine({
  progress,
  index,
  total,
  line,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  line: (typeof cine.loop.lines)[number];
}) {
  const start = index / total;
  const end = (index + 0.8) / total;
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  const x = useTransform(progress, [start, end], [index % 2 ? 40 : -40, 0]);
  return (
    <motion.li style={{ opacity, x }}>
      {line.serif ? <span className="serif">{line.serif}</span> : null}
      {line.accent ? <span className="serif accent"> {line.accent}</span> : null}
      {line.bold ? <span className="bold">{line.bold}</span> : null}
    </motion.li>
  );
}

export function LoopIntro() {
  const l = cine.loop;
  const listRef = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 85%", "end 45%"] });
  return (
    <section className="cx-loop" data-scene={0}>
      <div>
        <Reveal>
          <h2>
            <span className="serif">{l.serif} </span>
            <span className="bold">{l.bold}</span>
          </h2>
        </Reveal>
        <ul ref={listRef}>
          {l.lines.map((line, i) => (
            <LoopLine key={i} progress={scrollYProgress} index={i} total={l.lines.length} line={line} />
          ))}
        </ul>
        <Reveal delay={0.3}>
          <p className="hint">{l.hint}</p>
        </Reveal>
      </div>
    </section>
  );
}

function ChapterVisual({ ch }: { ch: CineChapter }) {
  switch (ch.visual) {
    case "devices":
      return <Devices chip={ch.chip} />;
    case "crm":
      return <CrmTry />;
    case "team":
      return <Team />;
    case "inbox":
      return <Inbox chip={ch.chip} />;
  }
}

export function Chapter({ ch, index }: { ch: CineChapter; index: number }) {
  return (
    <section className="cx-ch" id={ch.id} data-scene={ch.scene} data-chapter={ch.id}>
      <div className="cx-ch-in">
        <motion.div
          className="cx-glass"
          initial={{ opacity: 0, x: -40, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <span className="mono" style={{ color: "var(--accent-deep)" }}>
            0{index + 1} / 0{cine.chapters.length}
          </span>
          <h2 style={{ marginTop: 14 }}>
            <span className="serif">{ch.serif}</span>
            <span className="bold">{ch.bold}</span>
          </h2>
          <p>{ch.body}</p>
          {ch.chip ? <span className="chip">{ch.chip}</span> : null}
          <div>
            <SmartLink href={ch.link.href} className="more">
              {ch.link.label} <Arrow />
            </SmartLink>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
        >
          <ChapterVisual ch={ch} />
        </motion.div>
      </div>
    </section>
  );
}

export function Interlude() {
  const it = cine.interlude;
  return (
    <section className="cx-inter" data-scene={3}>
      <div>
        <Reveal>
          <span className="chip chip-dark">{it.chip}</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2>
            <span className="serif">{it.serif} </span>
            <span className="bold">{it.bold}</span>
          </h2>
        </Reveal>
      </div>
    </section>
  );
}
