"use client";

import { useEffect, useRef, useState, type FormEvent, type PointerEvent as RPointerEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Tilt } from "./bits";

/* ---------------- Chapter 1: device rig you can spin ---------------- */

export function Devices({ chip }: { chip?: string }) {
  const rotY = useMotionValue(-14);
  const rotX = useMotionValue(6);
  const sy = useSpring(rotY, { stiffness: 120, damping: 18 });
  const sx = useSpring(rotX, { stiffness: 120, damping: 18 });
  const [open, setOpen] = useState(false);
  const drag = useRef<{ x: number; y: number; moved: boolean; ry: number; rx: number } | null>(null);

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, y: e.clientY, moved: false, ry: rotY.get(), rx: rotX.get() };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
    rotY.set(Math.max(-55, Math.min(55, d.ry + dx * 0.25)));
    rotX.set(Math.max(-20, Math.min(25, d.rx - dy * 0.15)));
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved) setOpen((o) => !o);
    rotY.set(-14);
    rotX.set(6);
  };

  const z = open ? 2.2 : 1;

  return (
    <div className="cx-visual">
      {chip ? (
        <span className="chip chip-dark dev-chip" style={{ position: "absolute", zIndex: 5 }}>
          ✋ {chip}
        </span>
      ) : null}
      <motion.div
        className="dev-rig"
        style={{ rotateY: sy, rotateX: sx }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        role="img"
        aria-label="A website built with WebsiteOS, on desktop and phone"
      >
        <div className="mk dev-browser" style={{ transform: "translateZ(0px)" }}>
          <div className="dev-bar">
            <i />
            <i />
            <i />
            <span>NORTHWIND DENTAL</span>
            <em>WEBSITEOS</em>
          </div>
          <div className="dev-site">
            <div className="dev-nav">
              <b>Northwind</b>
              <span>Treatments</span>
              <span>Team</span>
              <span>Prices</span>
              <span>Book</span>
            </div>
            <h4>
              Smiles, kept
              <br />
              <em>on schedule.</em>
            </h4>
            <span className="dev-cta">Book a check-up</span>
          </div>
        </div>
        <div className="mk dev-post" style={{ transform: `translateZ(${40 * z}px)` }}>
          <span className="mk-mono" style={{ color: "var(--accent-deep)" }}>
            MarketingOS · scheduled
          </span>
          <div className="ph" />
          <p>
            <b>New:</b> evening appointments, every Thursday. Book in 30 seconds.
          </p>
          <div className="stats">
            <span>♥ 284</span>
            <span>↗ 41 clicks</span>
            <span>9 bookings</span>
          </div>
        </div>
        <div className="mk dev-phone" style={{ transform: `translateZ(${80 * z}px)` }}>
          <div className="dev-site">
            <div className="dev-nav">
              <b>Northwind</b>
            </div>
            <h4>
              Smiles, kept <em>on schedule.</em>
            </h4>
            <span className="dev-cta">Book</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------------- Chapter 2: lead flowing through CRMOS ---------------- */

const STAGES = ["New lead", "Qualified", "Proposal", "Paid"];

function stageCopy(stage: number, biz: string): [string, string] {
  switch (stage) {
    case 0:
      return [`Hi ${biz}, can you send a quote for 3 seats?`, "From your website form · AI score 92"];
    case 1:
      return ["Qualified and assigned to AI Sales", "First reply sent in 40 seconds"];
    case 2:
      return ["Proposal sent: £3,600 a year", "Opened twice · reminder booked"];
    default:
      return ["Invoice paid · welcome email sent", "Every step logged in CRMOS"];
  }
}

export function CrmTry() {
  const [biz, setBiz] = useState("Northwind");
  const [draft, setDraft] = useState("");
  const [stage, setStage] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setStage((s) => (s + 1) % STAGES.length), 2300);
    return () => window.clearInterval(id);
  }, [run]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const name = draft.trim();
    if (name) setBiz(name.slice(0, 32));
    setStage(0);
    setRun((r) => r + 1);
  };

  const [title, sub] = stageCopy(stage, biz);

  return (
    <div className="cx-visual">
      <Tilt max={6}>
      <div className="mk crm-dash" aria-hidden="true">
        <div className="crm-side">
          <b>
            <i /> CRMOS
          </b>
          <span className="on">Dashboard</span>
          <span>Leads</span>
          <span>Pipeline</span>
          <span>Contacts</span>
          <span>Quotes</span>
          <span>Invoices</span>
          <span>Workflows</span>
          <span>Reports</span>
        </div>
        <div className="crm-main">
          <h5>Good morning, {biz}</h5>
          <div className="crm-kpis">
            <div>
              <small>New leads</small>
              <strong>38</strong> <span className="up">+12%</span>
            </div>
            <div>
              <small>Pipeline</small>
              <strong>£86.4k</strong>
            </div>
            <div>
              <small>Won this month</small>
              <strong>£21.9k</strong>
            </div>
            <div>
              <small>Reply time</small>
              <strong>42s</strong>
            </div>
          </div>
          <div className="crm-rows">
            <div>
              <span>Lumen Studio</span>
              <span>Website form</span>
              <span className="tag tag-g">Won</span>
              <span>£4,200</span>
            </div>
            <div>
              <span>Harbour Physio</span>
              <span>WhatsApp</span>
              <span className="tag tag-o">Proposal</span>
              <span>£2,750</span>
            </div>
            <div>
              <span>Oak & Pine</span>
              <span>Call</span>
              <span className="tag tag-b">Qualified</span>
              <span>£6,100</span>
            </div>
          </div>
          <div className="crm-brief">
            <em>Morning briefing</em> · 5 follow-ups sent, 2 calls booked, 1 invoice overdue
          </div>
        </div>
        <div className="crm-ai">
          <b>AI assistant</b>
          <div className="msg">Drafted replies for 4 new enquiries.</div>
          <div className="msg">Harbour Physio opened your proposal twice.</div>
          <div className="msg">Shall I chase the overdue invoice?</div>
        </div>
      </div>

      <div className="mk crm-try">
        <div className="mk-mono head">Try it · type your business, watch it flow</div>
        <form onSubmit={submit}>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Your business name"
            aria-label="Your business name"
            maxLength={32}
          />
          <button type="submit">Send</button>
        </form>
        <div className="crm-steps mk-mono" aria-hidden="true">
          {STAGES.map((s, i) => (
            <span key={s} className={i <= stage ? "on" : ""}>
              {s}
            </span>
          ))}
        </div>
        <motion.div
          key={`${run}-${stage}`}
          className="crm-card"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          aria-live="polite"
        >
          {title}
          <small>{sub}</small>
        </motion.div>
        <div className="mk-mono foot">Every change logged</div>
      </div>
      </Tilt>
    </div>
  );
}

/* ---------------- Chapter 3: AI employees at work ---------------- */

const TEAM = [
  {
    role: "AI Sales Executive",
    init: "S",
    pos: { left: "4%", top: "6%" },
    log: ["Followed up 14 new leads", "Booked a call with Oak & Pine", "Sent proposal to Lumen Studio", "Re-engaged 3 cold leads"],
  },
  {
    role: "AI Customer Success",
    init: "C",
    pos: { right: "2%", top: "0%" },
    log: ["Answered 22 WhatsApp chats", "Onboarded Harbour Physio", "Resolved a billing question", "Asked 6 clients for reviews"],
  },
  {
    role: "AI Accountant",
    init: "A",
    pos: { left: "14%", bottom: "4%" },
    log: ["Issued 8 invoices", "Chased 2 overdue payments", "Reconciled 41 transactions", "Prepared the VAT summary"],
  },
  {
    role: "AI Marketing Manager",
    init: "M",
    pos: { right: "6%", bottom: "12%" },
    log: ["Scheduled 5 posts for the week", "Wrote the May newsletter", "Launched a win-back email", "Reported 31% more site visits"],
  },
];

export function Team() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="cx-visual vis-stack">
      <Tilt max={6}>
      <div className="team">
        {TEAM.map((m, idx) => {
          const a = m.log[(tick + idx) % m.log.length];
          const b = m.log[(tick + idx + 1) % m.log.length];
          return (
            <div key={m.role} className="mk team-card" style={m.pos}>
              <div className="team-who">
                <span className="team-av">{m.init}</span>
                <span>
                  <b>{m.role}</b>
                  <small>Working · 24/7</small>
                </span>
              </div>
              <div className="team-log">
                <motion.div key={`${a}-${tick}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
                  {a}
                </motion.div>
                <div style={{ opacity: 0.6 }}>{b}</div>
              </div>
              <div className="team-meter">
                <b style={{ animationDelay: `${idx * -1.2}s` }} />
              </div>
            </div>
          );
        })}
      </div>
      </Tilt>
    </div>
  );
}

/* ---------------- Chapter 4: draggable follow-up cards ---------------- */

export function Inbox({ chip }: { chip?: string }) {
  const area = useRef<HTMLDivElement>(null);
  const card = {
    drag: true as const,
    dragConstraints: area,
    dragElastic: 0.15,
    dragMomentum: true,
    whileDrag: { scale: 1.04, rotate: -2, zIndex: 10 },
  };

  return (
    <div className="cx-visual vis-stack" ref={area}>
      {chip ? (
        <span className="chip chip-dark ib-chip" style={{ position: "absolute", left: "40%", top: "-2%", zIndex: 5 }}>
          ✋ {chip}
        </span>
      ) : null}
      <span className="live" style={{ left: "6%", top: "12%" }}>
        LIVE
      </span>

      <motion.div {...card} className="mk ib ib-dark" style={{ left: "34%", top: "6%" }}>
        <div className="k mk-mono">Loyalty · FinanceOS</div>
        <p style={{ fontWeight: 600, fontSize: 16 }}>Harbour Physio · 7 of 10 visits</p>
        <div className="dots" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} className={i < 7 ? "f" : ""} />
          ))}
        </div>
        <p style={{ marginTop: 8, opacity: 0.75, fontSize: 13 }}>Next visit: free sports massage</p>
      </motion.div>

      <motion.div {...card} className="mk ib" style={{ left: "4%", top: "34%" }}>
        <div className="k mk-mono">Follow-up email</div>
        <p>
          <b>Hi Emma,</b> it&rsquo;s been 6 weeks since your last session. Want us to hold Thursday 18:00 for you?
        </p>
        <span className="btn">Book again</span>
      </motion.div>

      <motion.div {...card} className="mk ib" style={{ right: "0%", top: "26%" }}>
        <div className="k mk-mono">Review request</div>
        <p>Thanks for coming in, Sarah! How did we do?</p>
        <div className="stars" aria-hidden="true">
          ★★★★★
        </div>
        <span className="btn">Leave a review</span>
      </motion.div>

      <motion.div {...card} className="mk ib ib-green" style={{ left: "26%", bottom: "0%" }}>
        <div className="k mk-mono">WhatsApp reminder</div>
        <div className="bub">Reminder: your appointment is tomorrow at 10:30. Reply 1 to confirm.</div>
        <div className="bub me">1</div>
        <div className="bub">Confirmed, see you tomorrow!</div>
      </motion.div>

      <motion.div {...card} className="mk ib" style={{ right: "2%", bottom: "6%" }}>
        <div className="k mk-mono">Win-back</div>
        <p>We miss you, James. It&rsquo;s been 90 days, so your next visit is 15% off.</p>
        <span className="btn">Claim my 15%</span>
      </motion.div>
    </div>
  );
}
