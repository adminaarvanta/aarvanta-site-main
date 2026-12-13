"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cine } from "@/lib/cinematic-content";
import { Reveal, Tilt } from "./bits";

function BigCrm() {
  return (
    <div className="mk big-crm" style={{ position: "relative" }} aria-hidden="true">
      <div className="crm-side">
        <b>
          <i /> CRMOS
        </b>
        <span className="on">Dashboard</span>
        <span>Leads</span>
        <span>Pipeline</span>
        <span>Contacts</span>
        <span>Appointments</span>
        <span>Quotes</span>
        <span>Invoices</span>
        <span>Payments</span>
        <span>Workflows</span>
        <span>AI Employees</span>
        <span>Reports</span>
      </div>
      <div className="crm-main">
        <h5>Dashboard · Lumen &amp; Co · this month</h5>
        <div className="crm-kpis">
          <div>
            <small>Collected</small>
            <strong>£48,250</strong>
          </div>
          <div>
            <small>To collect</small>
            <strong>£7,800</strong>
          </div>
          <div>
            <small>New leads</small>
            <strong>126</strong>
          </div>
          <div>
            <small>Win rate</small>
            <strong>34%</strong>
          </div>
        </div>
        <div className="pipe">
          <div>
            <small>New · 18</small>
            <span>
              Oak &amp; Pine<em>£6,100</em>
            </span>
            <span>
              Bright Lab<em>£2,300</em>
            </span>
          </div>
          <div>
            <small>Qualified · 9</small>
            <span>
              Harbour Physio<em>£2,750</em>
            </span>
            <span>
              Kite Legal<em>£9,400</em>
            </span>
          </div>
          <div>
            <small>Proposal · 6</small>
            <span>
              North Yard<em>£12,000</em>
            </span>
          </div>
          <div>
            <small>Won · 11</small>
            <span>
              Lumen Studio<em>£4,200</em>
            </span>
            <span>
              Cedar Clinic<em>£3,150</em>
            </span>
          </div>
        </div>
        <div className="crm-rows">
          <div>
            <span>INV-2026-118</span>
            <span>Lumen Studio</span>
            <span className="tag tag-g">Paid</span>
            <span>£4,200</span>
          </div>
          <div>
            <span>INV-2026-117</span>
            <span>Cedar Clinic</span>
            <span className="tag tag-o">Due Fri</span>
            <span>£3,150</span>
          </div>
        </div>
        <div className="crm-brief">
          <em>Morning briefing</em> · 12 follow-ups sent overnight · 3 calls booked · 1 invoice to chase
        </div>
      </div>
      <div className="crm-ai">
        <b>AI assistant</b>
        <div className="msg">Kite Legal asked for a revised quote. Draft ready.</div>
        <div className="msg">Booked Harbour Physio for Tue 10:00.</div>
        <div className="msg">Birthday offer sent to 9 clients.</div>
      </div>
    </div>
  );
}

function AiChat() {
  const a = cine.showcase.ai;
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"typing" | "done">("typing");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    timer.current = window.setTimeout(() => setPhase("done"), 1300);
    return () => window.clearTimeout(timer.current);
  }, [idx]);

  const ask = (i: number) => {
    setPhase("typing");
    setIdx(i);
  };

  const cur = a.prompts[idx];

  return (
    <div className="ai-wrap">
      <div className="ai-win">
        <div className="ai-top">
          <span className="av" aria-hidden="true">
            ✦
          </span>
          <span>
            <b>Aarvanta AI</b>
            <small>online</small>
          </span>
        </div>
        <div className="ai-wave" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => (
            <i key={i} style={{ animationDelay: `${(i % 7) * -0.15}s`, opacity: phase === "typing" ? 1 : 0.35 }} />
          ))}
        </div>
        <div className="ai-log" aria-live="polite">
          <AnimatePresence mode="popLayout">
            <motion.div key={`q-${idx}`} className="q" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {cur.q}
            </motion.div>
            {phase === "typing" ? (
              <motion.div key={`t-${idx}`} className="a" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <span className="ai-typing" aria-label="Typing">
                  <i />
                  <i />
                  <i />
                </span>
              </motion.div>
            ) : (
              <motion.div key={`a-${idx}`} className="a" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                {cur.a}
              </motion.div>
            )}
            {phase === "done" ? (
              <motion.div key={`ok-${idx}`} className="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
                ✓ {cur.done}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
      <div className="ai-chips" style={{ justifyContent: "center" }}>
        {a.prompts.map((p, i) => (
          <button key={p.q} type="button" className={i === idx ? "on" : ""} onClick={() => ask(i)}>
            {p.q}
          </button>
        ))}
      </div>
    </div>
  );
}

const INBOX = [
  { ch: "WA", color: "#25a35a", who: "Emma Clarke", msg: "Can I move Thursday to 6pm?", ai: "AI replied", t: "09:12" },
  { ch: "@", color: "#183078", who: "Kite Legal", msg: "Revised quote attached, thanks!", ai: "", t: "09:04" },
  { ch: "☎", color: "#b8942e", who: "+44 7700 900123", msg: "Missed call → booked a callback", ai: "AI handled", t: "08:51" },
  { ch: "SMS", color: "#2a3f73", who: "James Reid", msg: "Yes please, book me in", ai: "Booked", t: "08:30" },
  { ch: "WA", color: "#25a35a", who: "Cedar Clinic", msg: "Invoice received, paying today", ai: "", t: "08:02" },
];

function HubPhone() {
  return (
    <div className="hub-phone" aria-hidden="true">
      <div className="hub-screen">
        <h6>Inbox</h6>
        <div className="hub-tabs">
          <span>All</span>
          <span>WhatsApp</span>
          <span>Email</span>
          <span>Calls</span>
        </div>
        {INBOX.map((r, i) => (
          <div key={r.who} className="hub-row" style={{ animationDelay: `${0.15 * i}s` }}>
            <span className="ch" style={{ background: r.color }}>
              {r.ch}
            </span>
            <span style={{ minWidth: 0 }}>
              <b>{r.who}</b>
              <small>{r.msg}</small>
            </span>
            <span style={{ textAlign: "right" }}>
              <time>{r.t}</time>
              {r.ai ? <div className="ai">{r.ai}</div> : null}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Showcase() {
  const s = cine.showcase;
  return (
    <section className="light cx-show" data-hdr="light" aria-label="Products">
      <article className="cx-panel cx-p-crm">
        <div>
          <h2 className="nm">{s.crm.name}</h2>
          <p className="kk">{s.crm.kicker}</p>
          <h3>
            <span className="serif">{s.crm.serif}</span>
            <span className="bold">{s.crm.bold}</span>
          </h3>
          <p className="d">{s.crm.body}</p>
          <ul className="bl">
            {s.crm.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        <Reveal>
          <Tilt max={5} inline>
            <BigCrm />
          </Tilt>
        </Reveal>
      </article>

      <article className="cx-panel cx-p-ai">
        <div>
          <h2 className="nm">{s.ai.name}</h2>
          <p className="kk">{s.ai.kicker}</p>
          <h3>
            <span className="serif">{s.ai.serif}</span>
            <span className="bold">{s.ai.bold}</span>
          </h3>
          <p className="d">{s.ai.body}</p>
        </div>
        <AiChat />
      </article>

      <article className="cx-panel cx-p-hub">
        <div>
          <h2 className="nm">{s.hub.name}</h2>
          <p className="kk">{s.hub.kicker}</p>
          <h3>
            <span className="serif">{s.hub.serif}</span>
            <span className="bold">{s.hub.bold}</span>
          </h3>
          <p className="d">{s.hub.body}</p>
        </div>
        <div className="hub-grid">
          <HubPhone />
          <ol className="hub-steps">
            {s.hub.steps.map((st) => (
              <li key={st.title}>
                <b>{st.title}</b>
                <small>{st.sub}</small>
              </li>
            ))}
          </ol>
        </div>
      </article>
    </section>
  );
}
