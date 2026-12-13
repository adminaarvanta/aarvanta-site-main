"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { primaryNav, type NavGroup } from "@/lib/site-navigation";
import { aarvantaOs } from "@/lib/content";
import { Badge, EASE, Magnetic, PrimaryPill } from "@/components/cinematic/bits";

const FEATURE: Record<string, { k: string; h: string; p: string; cta: string; href: string }> = {
  Platform: {
    k: "Aarvanta OS",
    h: "One login. Every tool.",
    p: "CRM, sales, marketing, websites and AI employees in one platform.",
    cta: "Start free",
    href: aarvantaOs.startUrl,
  },
  Solutions: {
    k: "Case studies",
    h: "Outcomes, not buzzwords.",
    p: "See how teams cut missed enquiries by 72% with automated follow-up.",
    cta: "Read the stories",
    href: "/case-studies",
  },
  Partners: {
    k: "Partner programme",
    h: "Grow with Aarvanta.",
    p: "Recurring commissions, training and full white-label options.",
    cta: "Apply now",
    href: "/partners/apply",
  },
  Resources: {
    k: "Insights",
    h: "Guides for operators.",
    p: "Practical playbooks on automation, lead systems and AI teams.",
    cta: "Read the blog",
    href: "/blog",
  },
};

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  const clean = pathname.replace(/\/$/, "");
  return clean === href || clean.startsWith(`${href}/`);
}

function isGroupActive(pathname: string, group: NavGroup) {
  return isActive(pathname, group.href) || (group.children?.some((c) => isActive(pathname, c.href)) ?? false);
}

const Chevron = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Plus = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export default function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressRef.current?.style.setProperty("--p", String(Math.min(1, window.scrollY / max)));
      setScrolled(window.scrollY > 16);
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobile]);

  const openNow = (label: string | null) => {
    window.clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setOpenMenu(null);
      setHovered(null);
    }, 160);
  };
  const closeAll = () => {
    setOpenMenu(null);
    setHovered(null);
    setMobile(false);
  };

  const demoHref = pathname === "/" ? "#start" : "/book-demo";
  const openGroup = primaryNav.find((g) => g.label === openMenu);
  const feature = openGroup ? FEATURE[openGroup.label] ?? FEATURE.Platform : null;

  return (
    <>
      <div className="cx-prog" ref={progressRef} aria-hidden="true">
        <b />
      </div>
      <header className={`cx-nav ${scrolled ? "scrolled" : ""} ${mobile ? "menu-open" : ""}`}>
        <Link href="/" className="cx-brand" aria-label="Aarvanta home" onClick={closeAll}>
          <Badge size={32} />
          <span>
            <b>AARVANTA</b>
            <small>OS</small>
          </span>
        </Link>

        <nav className="cx-nav-links" aria-label="Main" onMouseLeave={closeSoon} onMouseEnter={() => window.clearTimeout(closeTimer.current)}>
          {primaryNav.map((g) => {
            const active = isGroupActive(pathname, g);
            const inner = (
              <>
                {hovered === g.label ? (
                  <motion.span layoutId="cx-nav-hover" className="cx-nav-hover" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                ) : null}
                <span>{g.label}</span>
                {g.children?.length ? <Chevron /> : null}
              </>
            );
            return g.children?.length ? (
              <button
                key={g.label}
                type="button"
                className={`cx-nav-link ${active ? "on" : ""}`}
                aria-expanded={openMenu === g.label}
                aria-haspopup="true"
                onMouseEnter={() => {
                  setHovered(g.label);
                  openNow(g.label);
                }}
                onFocus={() => setHovered(g.label)}
                onClick={() => openNow(openMenu === g.label ? null : g.label)}
              >
                {inner}
              </button>
            ) : (
              <Link
                key={g.label}
                href={g.href}
                className={`cx-nav-link ${active ? "on" : ""}`}
                onMouseEnter={() => {
                  setHovered(g.label);
                  openNow(null);
                }}
                onClick={closeAll}
              >
                {inner}
              </Link>
            );
          })}

          <AnimatePresence>
            {openGroup && feature ? (
              <motion.div
                key={openGroup.label}
                className="cx-mega"
                initial={{ opacity: 0, y: -8, scale: 0.97, x: "-50%" }}
                animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
                exit={{ opacity: 0, y: -6, scale: 0.98, x: "-50%" }}
                transition={{ duration: 0.28, ease: EASE }}
              >
                <div className="cx-mega-list">
                  {openGroup.children?.map((c, i) => (
                    <motion.div key={c.href + c.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i, duration: 0.3 }}>
                      <Link href={c.href} onClick={closeAll}>
                        <b>{c.label}</b>
                        {c.description ? <small>{c.description}</small> : null}
                        <i aria-hidden="true">↗</i>
                      </Link>
                    </motion.div>
                  ))}
                  <Link href={openGroup.href} className="all" onClick={closeAll}>
                    <b>All {openGroup.label.toLowerCase()}</b>
                    <i aria-hidden="true">↗</i>
                  </Link>
                </div>
                <div className="cx-mega-feature">
                  <span className="rings" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                  <span className="k">{feature.k}</span>
                  <h4>{feature.h}</h4>
                  <p>{feature.p}</p>
                  <Link href={feature.href} className="go" onClick={closeAll}>
                    {feature.cta}
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </nav>

        <div className="cx-nav-cta">
          <Link href={demoHref} className="pill pill-ghost pill-sm" onClick={closeAll}>
            Book a demo
          </Link>
          <Magnetic strength={0.25}>
            <PrimaryPill href={aarvantaOs.startUrl} label="Start free" small />
          </Magnetic>
          <button
            type="button"
            className="cx-burger"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((m) => !m)}
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobile ? (
          <motion.div
            className="cx-mmenu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {primaryNav.map((g, i) => (
              <motion.div
                key={g.label}
                className="cx-mmenu-group"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i + 0.1, duration: 0.4, ease: EASE }}
              >
                {g.children?.length ? (
                  <>
                    <button type="button" aria-expanded={mobileGroup === g.label} onClick={() => setMobileGroup(mobileGroup === g.label ? null : g.label)}>
                      {g.label}
                      <Plus />
                    </button>
                    <AnimatePresence initial={false}>
                      {mobileGroup === g.label ? (
                        <motion.div
                          className="cx-mmenu-sub"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                        >
                          <Link href={g.href} onClick={closeAll}>
                            All {g.label.toLowerCase()}
                          </Link>
                          {g.children.map((c) => (
                            <Link key={c.href + c.label} href={c.href} onClick={closeAll}>
                              {c.label}
                            </Link>
                          ))}
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link href={g.href} onClick={closeAll}>
                    {g.label}
                  </Link>
                )}
              </motion.div>
            ))}
            <div className="cx-mmenu-cta">
              <Link href={demoHref} className="pill pill-ghost" onClick={closeAll}>
                Book a demo
              </Link>
              <PrimaryPill href={aarvantaOs.startUrl} label="Start free" />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
