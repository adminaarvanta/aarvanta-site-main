import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import SectionShell from "@/components/ui/sections/SectionShell";
import LinkTile from "@/components/ui/sections/LinkTile";
import { Reveal } from "@/components/cinematic/bits";
import { CtaBand, PillLink, SectionHead, Stagger, StaggerItem } from "@/components/site/blocks";
import { featurePages } from "@/lib/site-navigation";
import { aarvantaOs } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(featurePages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const feature = featurePages[slug];
  if (!feature) return { title: "Feature" };
  return { title: feature.title, description: feature.description };
}

const CONNECTS = ["CRM", "Finance", "HR", "Inventory", "Automation", "Analytics"];

export default async function FeaturePage({ params }: Props) {
  const { slug } = await params;
  const feature = featurePages[slug];
  if (!feature) notFound();

  const related = Object.entries(featurePages)
    .filter(([key]) => key !== slug)
    .slice(0, 4)
    .map(([key, f]) => ({ label: f.title, href: `/features/${key}`, description: f.description }));

  return (
    <>
      <PageHero eyebrow={feature.product} title={feature.title} subtitle={feature.description}>
        <div className="cx-acts">
          <PillLink href={aarvantaOs.startUrl}>Start free</PillLink>
          <PillLink href="/business-os" variant="ghost" icon={false}>
            Explore Business OS
          </PillLink>
        </div>
      </PageHero>

      <SectionShell maxWidth={1100}>
        <div className="cx-split">
          <Reveal>
            <div className="cx-box gold" style={{ height: "100%" }}>
              <span className="num">Summary</span>
              <h3>{feature.title}, connected to everything else.</h3>
              <p>
                {feature.description} It&apos;s part of the Aarvanta {feature.product}, so it shares one data layer and one AI
                layer with every other module.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="cx-box navy" style={{ height: "100%" }}>
              <span className="num">Works with</span>
              <h3>One system, no copy-paste.</h3>
              <ul className="cx-checks">
                {CONNECTS.filter((c) => !feature.title.includes(c)).map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </SectionShell>

      <SectionShell variant="mist">
        <SectionHead
          eyebrow="Related"
          title="Explore more capabilities."
          accent="more capabilities."
          subtitle="Each module shares the same data layer and AI layer."
        />
        <Stagger className="cx-grid c2">
          {related.map((r, i) => (
            <StaggerItem key={r.href}>
              <LinkTile label={r.label} href={r.href} description={r.description} index={i} featured={i === 0} />
            </StaggerItem>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell>
        <CtaBand
          title={`Try ${feature.title} free.`}
          accent="free."
          body="Start on Aarvanta OS in minutes. No credit card required."
          primary={{ label: "Start free", href: aarvantaOs.startUrl }}
          secondary={{ label: "Book a demo", href: "/book-demo" }}
        />
      </SectionShell>
    </>
  );
}
