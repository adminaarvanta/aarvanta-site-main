"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import Link from "next/link";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { Arrow, EASE, Reveal, SmartLink, Words } from "@/components/cinematic/bits";

/**
 * Splits a heading into a serif lead and a gold, bold ending, matching the homepage style.
 * An explicit `accent` wins; otherwise the last ~45% of the words become the accent.
 */
export function splitTitle(title: string, accent?: string): [string, string] {
  if (accent && title.includes(accent)) {
    const lead = title.slice(0, title.lastIndexOf(accent)).trim();
    return [lead, accent.trim()];
  }
  const words = title.trim().split(/\s+/);
  if (words.length < 3) return ["", title];
  const cut = Math.max(1, Math.round(words.length * 0.55));
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

/** h1 whose words slide up on load; serif lead on one line, gold accent on the next. */
export function HeroTitle({ title, accent }: { title: string; accent?: string }) {
  const [lead, bold] = splitTitle(title, accent);
  return (
    <h1 aria-label={title}>
      {lead ? <Words text={lead} className="serif" delay={0.05} /> : null}
      <Words text={bold} className="bold" delay={0.25} />
    </h1>
  );
}

/** h2 that fades up and unblurs when it scrolls in. */
export function SplitHeading({ title, accent, as = "h2" }: { title: string; accent?: string; as?: "h2" | "h3" }) {
  const [lead, bold] = splitTitle(title, accent);
  const Tag = as === "h2" ? motion.h2 : motion.h3;
  return (
    <Tag
      initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      {lead ? <span className="serif">{lead} </span> : null}
      <span className="bold">{bold}</span>
    </Tag>
  );
}

export function SectionHead({
  eyebrow,
  title,
  accent,
  subtitle,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={`cx-shead ${center ? "center" : ""}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <SplitHeading title={title} accent={accent} />
      {subtitle ? (
        <Reveal delay={0.1}>
          <p>{subtitle}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

type PillVariant = "pri" | "ghost" | "gold";

/** Link styled as one of the site's pill buttons. */
export function PillLink({
  href,
  children,
  variant = "pri",
  small,
  block,
  icon = true,
}: {
  href: string;
  children: ReactNode;
  variant?: PillVariant;
  small?: boolean;
  block?: boolean;
  icon?: boolean;
}) {
  const cls = `pill pill-${variant} ${small ? "pill-sm" : ""} ${block ? "pill-block" : ""}`;
  return (
    <SmartLink href={href} className={cls}>
      {children}
      {icon ? (
        <span className="pill-ico">
          <Arrow size={small ? 11 : 14} />
        </span>
      ) : null}
    </SmartLink>
  );
}

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="cx-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map((it) => (
        <span key={it.label} style={{ display: "contents" }}>
          <i>/</i>
          {it.href ? <Link href={it.href}>{it.label}</Link> : <span>{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

/** Sets --mx/--my on the element so CSS can draw a cursor spotlight. */
export const spotlight = (e: RPointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/** Children rise in one after another as the group scrolls into view. */
export function Stagger({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem = {
  hidden: { opacity: 0, y: 34, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

export function StaggerItem({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} variants={staggerItem}>
      {children}
    </motion.div>
  );
}

/** Animates the numeric part of a value like "72%", "3.2×" or "£48k" when it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const m = value.match(/^([^\d]*)([\d.]+)(.*)$/);
  const decimals = m && m[2].includes(".") ? m[2].split(".")[1].length : 0;
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const parts = value.match(/^([^\d]*)([\d.]+)(.*)$/);
    if (!inView || !parts) return;
    const c = animate(0, parseFloat(parts[2]), { duration: reduce ? 0 : 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: setShown });
    return () => c.stop();
  }, [inView, value, reduce]);

  if (!m) return <strong ref={ref}>{value}</strong>;
  return (
    <strong ref={ref}>
      {m[1]}
      {shown.toFixed(decimals)}
      {m[3] ? <small>{m[3]}</small> : null}
    </strong>
  );
}

/** Navy closing band used near the bottom of inner pages. */
export function CtaBand({
  title,
  accent,
  body,
  primary,
  secondary,
}: {
  title: string;
  accent?: string;
  body?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <motion.div
      className="cx-ctaband"
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <span className="rings" aria-hidden="true">
        <i />
        <i />
      </span>
      <div>
        <SplitHeading title={title} accent={accent} />
        {body ? <p>{body}</p> : null}
      </div>
      <div className="cx-acts">
        <PillLink href={primary.href} variant="gold">
          {primary.label}
        </PillLink>
        {secondary ? (
          <PillLink href={secondary.href} variant="ghost" icon={false}>
            {secondary.label}
          </PillLink>
        ) : null}
      </div>
    </motion.div>
  );
}
