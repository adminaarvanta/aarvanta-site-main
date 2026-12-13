"use client";

import { useEffect, useState } from "react";
import PageHero from "./PageHero";
import type { LegalBlock, LegalSection } from "@/lib/legal-content";

const slug = (s: string, i: number) => `s${i + 1}-${s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

function Block({ block }: { block: LegalBlock }) {
  if (block.kind === "paragraph") return <p>{block.text}</p>;
  if (block.kind === "list") {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <>
      <h3>{block.title}</h3>
      <ul>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

type LegalPageProps = {
  title: string;
  lastUpdated?: string;
  content?: string;
  sections?: LegalSection[];
};

/** Policy page: editorial hero, sticky contents with scroll-spy, readable numbered sections. */
export default function LegalPage({ title, lastUpdated, content, sections }: LegalPageProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!sections?.length) return;
    const els = sections.map((s, i) => document.getElementById(slug(s.title, i))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(els.indexOf(visible[0].target as HTMLElement));
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <>
      <PageHero mode="editorial" title={title} eyebrow="Legal" />
      <section className="cx-sec">
        <div className="cx-wrap">
          {sections?.length ? (
            <div className="cx-legal-grid">
              <aside className="cx-toc" aria-label="On this page">
                <h4>On this page</h4>
                <ol>
                  {sections.map((s, i) => (
                    <li key={s.title}>
                      <a href={`#${slug(s.title, i)}`} className={i === active ? "on" : ""}>
                        <small>{String(i + 1).padStart(2, "0")}</small>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </aside>
              <article className="cx-prose">
                {lastUpdated ? <span className="cx-updated">Last updated {lastUpdated}</span> : null}
                {sections.map((s, i) => (
                  <section key={s.title} id={slug(s.title, i)} className="cx-lsec">
                    <h2>
                      <small>{String(i + 1).padStart(2, "0")}</small>
                      {s.title}
                    </h2>
                    {s.blocks.map((b, bi) => (
                      <Block key={`${s.title}-${bi}`} block={b} />
                    ))}
                  </section>
                ))}
              </article>
            </div>
          ) : (
            <article className="cx-prose" style={{ maxWidth: 760 }}>
              {lastUpdated ? <span className="cx-updated">Last updated {lastUpdated}</span> : null}
              <p>{content}</p>
            </article>
          )}
        </div>
      </section>
    </>
  );
}
