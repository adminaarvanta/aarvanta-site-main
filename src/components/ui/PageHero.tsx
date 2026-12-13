"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { EASE } from "@/components/cinematic/bits";
import Constellation from "@/components/cinematic/Constellation";
import { Crumbs, HeroTitle } from "@/components/site/blocks";

export type PageHeroMode = "marketing" | "hub" | "editorial";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  mode?: PageHeroMode;
  eyebrow?: string;
  /** Words at the end of the title to set in gold (defaults to an automatic split). */
  accent?: string;
}

const ACRONYMS = new Set(["ai", "api", "crm", "dpa", "faq", "gdpr", "hr", "ielts", "os", "sms", "seo"]);

const pretty = (seg: string) =>
  seg
    .split("-")
    .map((w, i) => (ACRONYMS.has(w) ? w.toUpperCase() : i === 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");

/** Inner-page hero: animated white backdrop, breadcrumbs, serif + gold title, optional actions. */
export default function PageHero({ title, subtitle, children, mode = "marketing", eyebrow, accent }: PageHeroProps) {
  const pathname = usePathname() ?? "/";
  const segs = pathname.replace(/^\/|\/$/g, "").split("/").filter(Boolean);
  const crumbs = segs.map((s, i) => ({
    label: pretty(s),
    href: i === segs.length - 1 ? undefined : `/${segs.slice(0, i + 1).join("/")}`,
  }));

  return (
    <section className={`cx-phero ${mode}`}>
      <div className="ph-bg" aria-hidden="true">
        <i className="ph-orb a" />
        <i className="ph-orb b" />
        <i className="ph-grid" />
        {mode === "hub" ? (
          <Constellation />
        ) : (
          <span className="ph-rings">
            <i />
            <i />
            <i />
          </span>
        )}
      </div>
      <div className={`cx-wrap ${mode === "editorial" ? "narrow" : ""}`}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
          <Crumbs items={crumbs} />
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        </motion.div>
        <HeroTitle title={title} accent={accent} />
        {subtitle ? (
          <motion.p className="sub" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.45, ease: EASE }}>
            {subtitle}
          </motion.p>
        ) : null}
        {children ? (
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.6, ease: EASE }}>
            {children}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
