"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import { cine } from "@/lib/cinematic-content";
import { submitLeadForm } from "@/lib/submitForm";
import { Arrow, Reveal, Words } from "./bits";

export default function LeadForm({
  notes,
  setNotes,
  focus,
}: {
  notes: string;
  setNotes: (v: string) => void;
  focus: string[];
}) {
  const l = cine.lead;
  const f = l.form;
  const [website, setWebsite] = useState("");
  const [toolDraft, setToolDraft] = useState("");
  const [tools, setTools] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const addTool = (raw: string) => {
    const v = raw.trim().slice(0, 80);
    if (!v) return;
    setTools((t) => (t.includes(v) ? t : [...t, v]));
    setToolDraft("");
  };

  const toggleQuick = (q: string) => {
    setTools((t) => (t.includes(q) ? t.filter((x) => x !== q) : [...t, q]));
  };

  const onToolKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTool(toolDraft);
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setStatus("error");
      setError("Please add your name and an email or WhatsApp number so we can send the plan.");
      return;
    }
    setStatus("sending");
    setError("");
    const isEmail = contact.includes("@");
    const allTools = toolDraft.trim() ? [...tools, toolDraft.trim()] : tools;
    const result = await submitLeadForm(
      {
        name,
        email: isEmail ? contact : "",
        phone: isEmail ? "" : contact,
        website,
        tools: allTools.join(", "),
        focus: focus.join(", "),
        message: notes,
        source: "Homepage · Share your setup",
        _honey: honey,
      },
      { subject: "New setup review request — aarvanta.co" },
    );
    if (result.ok) {
      setStatus("done");
    } else {
      setStatus("error");
      setError(result.error);
    }
  };

  return (
    <section className="cx-lead" id="start" aria-labelledby="lead-h">
      <div>
        <span className="eyebrow">{l.eyebrow}</span>
        <h2 id="lead-h">
          <span className="serif">
            <Words text={l.serif} />
          </span>
          <span className="bold">{l.bold}</span>
        </h2>
        <Reveal>
          <p className="intro">{l.body}</p>
          <p className="mail">
            {l.emailLead} <a href={`mailto:${l.email}`}>{l.email}</a>
          </p>
        </Reveal>
        <ol>
          {l.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08}>
              <small>0{i + 1}</small>
              <div>
                <b>{s.title}</b>
                <span>{s.sub}</span>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="cx-form">
        {status === "done" ? (
          <div className="done" role="status">
            <b>✓</b>
            <p>{f.success}</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h3>{f.title}</h3>
            <p className="sub">{f.sub}</p>

            <input
              className="cx-hp"
              tabIndex={-1}
              autoComplete="off"
              name="_honey"
              aria-hidden="true"
              value={honey}
              onChange={(e) => setHoney(e.target.value)}
            />

            <div className="step">
              <small>1/3</small>
              <h4>{f.q1}</h4>
              <label htmlFor="cx-web">{f.website}</label>
              <input
                id="cx-web"
                inputMode="url"
                autoComplete="url"
                placeholder={f.websitePh}
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
              <label htmlFor="cx-tool">
                {f.tools}
                <small>{f.toolsSub}</small>
              </label>
              <div className="row">
                <input
                  id="cx-tool"
                  placeholder={f.toolsPh}
                  value={toolDraft}
                  onChange={(e) => setToolDraft(e.target.value)}
                  onKeyDown={onToolKey}
                />
                <button type="button" onClick={() => addTool(toolDraft)}>
                  Add
                </button>
              </div>
              <div className="qk">
                {f.quick.map((q) => (
                  <button key={q} type="button" className={tools.includes(q) ? "on" : ""} aria-pressed={tools.includes(q)} onClick={() => toggleQuick(q)}>
                    <i aria-hidden="true">{q[0]}</i>
                    {q}
                  </button>
                ))}
              </div>
              {tools.filter((t) => !f.quick.includes(t)).length ? (
                <div className="tags">
                  {tools
                    .filter((t) => !f.quick.includes(t))
                    .map((t) => (
                      <span key={t}>
                        {t}
                        <button type="button" aria-label={`Remove ${t}`} onClick={() => setTools((all) => all.filter((x) => x !== t))}>
                          ×
                        </button>
                      </span>
                    ))}
                </div>
              ) : null}
            </div>

            <div className="step">
              <small>2/3</small>
              <h4>{f.q2}</h4>
              <textarea aria-label={f.q2} placeholder={f.notesPh} value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} />
            </div>

            <div className="step">
              <small>3/3</small>
              <h4>{f.q3}</h4>
              <div className="two">
                <div>
                  <label htmlFor="cx-name">{f.name}</label>
                  <input id="cx-name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="cx-contact">{f.contact}</label>
                  <input id="cx-contact" autoComplete="email" required value={contact} onChange={(e) => setContact(e.target.value)} />
                </div>
              </div>
            </div>

            {status === "error" && error ? (
              <div className="err" role="alert">
                {error}
              </div>
            ) : null}

            <button type="submit" className="pill pill-pri send" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : f.submit}
              <span className="pill-ico">
                <Arrow />
              </span>
            </button>
            <p className="fine">{f.fine}</p>
          </form>
        )}
      </div>
    </section>
  );
}
