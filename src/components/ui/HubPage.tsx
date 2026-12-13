"use client";

import PageHero from "@/components/ui/PageHero";
import LinkTile from "@/components/ui/sections/LinkTile";
import { CtaBand, PillLink, SectionHead, Stagger, StaggerItem } from "@/components/site/blocks";
import { aarvantaOs } from "@/lib/content";
import { featurePages, hubPages, primaryNav, subPages } from "@/lib/site-navigation";

const EXTRA: Record<string, string> = {
  "/blog": "Insights and practical guides for business operators.",
  "/case-studies": "Measurable outcomes from real deployments.",
  "/about": "Our story, our mission and what we believe.",
  "/careers": "Join the team building the AI operating system.",
  "/contact": "Talk to a real person about your business.",
  "/security": "How we protect your data and your customers.",
  "/products": "LeadOS, CRMOS, WebsiteOS and the rest of the suite.",
};

const HUB_BY_PATH: Record<string, string> = {
  "/platform": hubPages.platform.subtitle,
  "/business-os": hubPages.businessOs.subtitle,
  "/orbit": hubPages.orbit.subtitle,
  "/fluentra": hubPages.fluentra.subtitle,
  "/nuri": hubPages.nuri.subtitle,
  "/features": hubPages.features.subtitle,
  "/resources": hubPages.resources.subtitle,
  "/partners": hubPages.partners.subtitle,
  "/company": hubPages.company.subtitle,
  "/developers": hubPages.developers.subtitle,
};

/** Best available one-liner for a destination, from the site's own navigation data. */
function describe(href: string): string | undefined {
  const navChild = primaryNav.flatMap((g) => g.children ?? []).find((c) => c.href === href && c.description);
  if (navChild?.description) return navChild.description;
  const feature = href.match(/^\/features\/(.+)$/);
  if (feature && featurePages[feature[1]]) return featurePages[feature[1]].description;
  const sub = href.match(/^\/([^/]+)\/([^/]+)$/);
  if (sub && subPages[sub[1]]?.[sub[2]]) return subPages[sub[1]][sub[2]].description;
  return HUB_BY_PATH[href] ?? EXTRA[href];
}

/** Column spans for a 3-column bento: first tile wide, last tile stretches to close the final row. */
function spans(count: number): number[] {
  const out: number[] = Array.from({ length: count }, (_, i) => (i === 0 ? 2 : 1));
  const rem = out.reduce((a, b) => a + b, 0) % 3;
  if (rem && count > 1) out[count - 1] = Math.min(3, out[count - 1] + (3 - rem));
  return out;
}

type HubLink = { label: string; href: string; description?: string };

type HubPageProps = {
  title: string;
  subtitle: string;
  links: HubLink[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

/** Section landing page: animated hero, bento grid of destinations, closing CTA. */
export default function HubPage({
  title,
  subtitle,
  links,
  primaryCta = { label: "Start free", href: aarvantaOs.startUrl },
  secondaryCta = { label: "Book a demo", href: "/book-demo" },
}: HubPageProps) {
  return (
    <>
      <PageHero mode="hub" title={title} subtitle={subtitle} eyebrow="Explore">
        <div className="cx-acts">
          <PillLink href={primaryCta.href}>{primaryCta.label}</PillLink>
          <PillLink href={secondaryCta.href} variant="ghost" icon={false}>
            {secondaryCta.label}
          </PillLink>
        </div>
      </PageHero>

      <section className="cx-sec">
        <div className="cx-wrap">
          <SectionHead eyebrow="In this section" title="Choose where to start." accent="where to start." subtitle="Every page below connects to the same platform, the same data and the same AI layer." />
          <Stagger className="cx-bento">
            {links.map((link, i) => {
              const span = spans(links.length)[i];
              return (
                <StaggerItem key={link.href + link.label} className={span > 1 ? "wide" : undefined} style={span === 3 ? { gridColumn: "1 / -1" } : undefined}>
                  <LinkTile label={link.label} href={link.href} description={link.description ?? describe(link.href)} featured={i === 0} index={i} />
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="cx-sec" style={{ paddingTop: 0 }}>
        <div className="cx-wrap">
          <CtaBand
            title="Run it all on one system."
            accent="one system."
            body="Start free in minutes, no card needed, or book a walkthrough with our team."
            primary={primaryCta}
            secondary={secondaryCta}
          />
        </div>
      </section>
    </>
  );
}
