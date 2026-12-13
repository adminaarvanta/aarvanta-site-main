"use client";

import { useState } from "react";
import { cine } from "@/lib/cinematic-content";

export default function Faq() {
  const q = cine.faq;
  const [open, setOpen] = useState<number | null>(0);
  const [all, setAll] = useState(false);
  const items = all ? q.items : q.items.slice(0, 4);

  return (
    <section className="light cx-faq" data-hdr="light" id="faq" aria-labelledby="faq-h">
      <div className="cx-faq-in">
        <span className="eyebrow">{q.eyebrow}</span>
        <h2 id="faq-h">
          <span className="serif">{q.serif} </span>
          <span className="bold">{q.bold}</span>
        </h2>
        <div>
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className={`cx-qa ${isOpen ? "open" : ""}`}>
                <button type="button" aria-expanded={isOpen} aria-controls={`qa-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  <span>{it.q}</span>
                  <i aria-hidden="true">+</i>
                </button>
                <div className="ans" id={`qa-${i}`} role="region">
                  <div>
                    <p>{it.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {!all ? (
          <div className="moreq">
            <button type="button" onClick={() => setAll(true)}>
              {q.more} <b aria-hidden="true">+</b>
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
