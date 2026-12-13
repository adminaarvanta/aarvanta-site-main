"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { cine } from "@/lib/cinematic-content";
import { Stage } from "./Scene";
import Loader from "./Loader";
import { Chapter, Hero, Interlude, LoopIntro } from "./Film";
import PickStart from "./PickStart";
import Showcase from "./Showcase";
import Pricing from "./Pricing";
import LeadForm from "./LeadForm";
import Faq from "./Faq";
import Marquee from "./Marquee";
import Stats from "./Stats";

/** Homepage body. The site header, footer and chat button come from the root layout. */
export default function CinematicHome() {
  const [ready, setReady] = useState(false);
  const [scene, setScene] = useState(0);
  const [stageOff, setStageOff] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  const filmRef = useRef<HTMLDivElement>(null);

  const onLoaded = useCallback(() => setReady(true), []);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      let nextScene = -1;
      document.querySelectorAll<HTMLElement>("[data-scene]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) nextScene = Number(el.dataset.scene);
      });
      if (nextScene >= 0) setScene(nextScene);

      const film = filmRef.current?.getBoundingClientRect();
      setStageOff(film ? film.bottom < 0 : false);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const focusTitles = cine.pick.cards.filter((c) => selected.includes(c.id)).map((c) => c.title);

  const buildPlan = () => {
    if (focusTitles.length) {
      setNotes(`What isn't working for us:\n${focusTitles.map((t) => `• ${t}`).join("\n")}`);
    }
    document.getElementById("start")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="cx-home">
        <Loader onDone={onLoaded} />
        <Stage active={scene} off={stageOff} />

        <div className="cx-film" ref={filmRef}>
          <Hero ready={ready} />
          <Marquee />
          <LoopIntro />
          <Stats />
          {cine.chapters.map((ch, i) => (
            <Fragment key={ch.id}>
              <Chapter ch={ch} index={i} />
              {ch.id === "ch-leads" ? <Interlude /> : null}
            </Fragment>
          ))}
        </div>

        <PickStart
          selected={selected}
          onToggle={toggle}
          onAll={() => setSelected(cine.pick.cards.map((c) => c.id))}
          onReset={() => setSelected([])}
          onPlan={buildPlan}
        />
        <Showcase />
        <Pricing />
        <LeadForm notes={notes} setNotes={setNotes} focus={focusTitles} />
        <Faq />
      </div>
    </MotionConfig>
  );
}
