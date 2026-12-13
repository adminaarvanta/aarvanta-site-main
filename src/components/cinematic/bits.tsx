"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { withBasePath } from "@/lib/basePath";

export const EASE = [0.2, 0.8, 0.2, 1] as const;

const isExternal = (href: string) => /^https?:\/\//i.test(href);

/** Link that picks <a> for external/hash targets and next/link for internal routes. */
export function SmartLink({
  href,
  className,
  children,
  onClick,
  ariaLabel,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
}) {
  if (isExternal(href) || href.startsWith("#")) {
    return (
      <a href={href} className={className} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

export function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3.5 10.5l7-7M5 3.5h5.5V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Primary gold pill with the navy arrow disc. */
export function PrimaryPill({
  href,
  label,
  small,
  className = "",
  onClick,
}: {
  href: string;
  label: string;
  small?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <SmartLink href={href} onClick={onClick} className={`pill pill-pri ${small ? "pill-sm" : ""} ${className}`}>
      {label}
      <span className="pill-ico">
        <Arrow size={small ? 11 : 14} />
      </span>
    </SmartLink>
  );
}

/** Aarvanta mark on a light tile so the navy/gold logo stays legible on dark scenes. */
export function Badge({ size = 30, glow = false }: { size?: number; glow?: boolean }) {
  return (
    <span className={`cx-badge ${glow ? "glow" : ""}`} style={{ width: size, height: size }}>
      <Image src={withBasePath("/aarvanta-logo-header-mark.png")} alt="" width={size} height={size} />
    </span>
  );
}

/** Fade-and-rise on first view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "span";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/** Splits a line into words that slide up from a mask, one after another. */
export function Words({
  text,
  className,
  delay = 0,
  play = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  play?: boolean;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden="true" style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.12em", marginBottom: "-0.12em" }}>
          <motion.span
            className="w"
            style={{ display: "inline-block", animationDelay: `${i * -0.35}s` }}
            initial={{ y: "110%" }}
            animate={play ? { y: "0%" } : { y: "110%" }}
            transition={{ duration: 1, delay: delay + i * 0.07, ease: EASE }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Pulls its child gently toward the cursor, springs back on leave. */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });

  const move = (e: RPointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span ref={ref} className="cx-magnet" style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </motion.span>
  );
}

/** Tilts its content in 3D toward the cursor. */
export function Tilt({ children, max = 8, inline = false }: { children: ReactNode; max?: number; inline?: boolean }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 18 });
  const sry = useSpring(ry, { stiffness: 150, damping: 18 });

  const move = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      className="cx-tilt"
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1400, ...(inline ? { position: "relative", inset: "auto" } : null) }}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
    </motion.div>
  );
}
