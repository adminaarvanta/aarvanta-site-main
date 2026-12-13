"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { footerNav } from "@/lib/site-navigation";
import { aarvantaOs, siteConfig } from "@/lib/content";
import { Badge, Magnetic, PrimaryPill, SmartLink } from "@/components/cinematic/bits";

const KEYS: { ch: string; tone: "o" | "c" | "d" | "logo" }[] = [
  { ch: "A", tone: "o" },
  { ch: "A", tone: "c" },
  { ch: "R", tone: "d" },
  { ch: "V", tone: "o" },
  { ch: "", tone: "logo" },
  { ch: "A", tone: "c" },
  { ch: "N", tone: "d" },
  { ch: "T", tone: "o" },
  { ch: "A", tone: "c" },
];

// Fixed tilt per key so server and client render the same markup.
const TILT = [-8, 5, -3, 7, 0, -6, 4, -5, 8];

const COLUMNS = [
  { title: "Platform", links: footerNav.platform },
  { title: "Solutions", links: footerNav.solutions },
  { title: "Partners", links: [...footerNav.partners, ...footerNav.developers] },
  { title: "Resources", links: footerNav.resources },
  { title: "Company", links: footerNav.company },
];

const LEGAL = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "GDPR", href: "/gdpr" },
  { label: "Data processing", href: "/dpa" },
  { label: "Security", href: "/security" },
  { label: "Acceptable use", href: "/acceptable-use" },
  { label: "AI policy", href: "/ai-policy" },
  { label: "Refunds", href: "/refunds" },
  { label: "Subscription agreement", href: "/subscription-agreement" },
  { label: "Partner terms", href: "/partner-terms" },
  { label: "Affiliate terms", href: "/affiliate-terms" },
];

export default function SiteFooter() {
  const pathname = usePathname() ?? "/";
  const [round, setRound] = useState(0);

  return (
    <footer className="cx-end" key={pathname}>
      <h2>
        Your business is <span className="accent">next.</span>
      </h2>
      <div>
        <Magnetic strength={0.2}>
          <PrimaryPill href={aarvantaOs.startUrl} label="Start free" className="big" />
        </Magnetic>
      </div>

      <div className="cx-keys">
        <span className="hint">Throw the letters · tap the logo</span>
        <div className="row" key={round}>
          {KEYS.map((k, i) =>
            k.tone === "logo" ? (
              <motion.button
                type="button"
                key={i}
                className="cx-key k-logo"
                aria-label="Drop the letters again"
                onClick={() => setRound((r) => r + 1)}
                initial={{ y: -420, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: "spring", stiffness: 160, damping: 11, delay: 0.1 + i * 0.07 }}
                whileHover={{ scale: 1.08, rotate: -6 }}
              >
                <Badge size={72} glow />
              </motion.button>
            ) : (
              <motion.span
                key={i}
                className={`cx-key k-${k.tone}`}
                aria-hidden="true"
                drag
                dragSnapToOrigin
                dragElastic={0.7}
                whileDrag={{ scale: 1.08, rotate: TILT[i] * 2, zIndex: 5 }}
                initial={{ y: -420, rotate: TILT[i] * 3, opacity: 0 }}
                whileInView={{ y: 0, rotate: TILT[i] * 0.25, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: "spring", stiffness: 160, damping: 11, delay: 0.1 + i * 0.07 }}
              >
                {k.ch}
              </motion.span>
            ),
          )}
        </div>
      </div>

      <nav className="cx-foot" aria-label="Footer">
        <div className="cx-foot-brand">
          <Link href="/" className="cx-brand">
            <Badge size={32} />
            <span>
              <b>AARVANTA</b>
              <small>OS</small>
            </span>
          </Link>
          <p>{siteConfig.tagline}. Built in the United Kingdom.</p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l.href + l.label}>
                  <SmartLink href={l.href}>{l.label}</SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="cx-legal-links">
        {LEGAL.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </div>

      <div className="cx-legal">
        <a href="mailto:admin@aarvanta.co">Email us · admin@aarvanta.co</a>
        <Link href="/contact">Contact</Link>
        <span>
          © {new Date().getFullYear()} Aarvanta Ltd
        </span>
      </div>
    </footer>
  );
}
