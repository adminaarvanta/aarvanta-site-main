import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionShell from "@/components/ui/sections/SectionShell";
import LinkTile from "@/components/ui/sections/LinkTile";
import { CtaBand, PillLink, SectionHead, Stagger, StaggerItem } from "@/components/site/blocks";
import { aarvantaOs, ecosystemFlow, featureGrid, solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Complete AI business infrastructure — lead systems, communication, operations, and websites in one connected ecosystem.",
};

const SOLUTION_LINKS: Record<string, string> = {
  Startups: "/solutions/startups",
  SMEs: "/solutions/enterprise",
  Agencies: "/solutions/agencies",
  Consultants: "/contact",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Complete AI Business Infrastructure."
        subtitle="One intelligent ecosystem that replaces fragmented software with connected systems designed to scale."
      >
        <div className="cx-acts">
          <PillLink href={aarvantaOs.startUrl}>Start free</PillLink>
          <PillLink href="/book-demo" variant="ghost" icon={false}>
            Book a demo
          </PillLink>
        </div>
      </PageHero>

      <SectionShell>
        <SectionHead eyebrow="What changes" title="Outcomes you feel in week one." accent="in week one." />
        <Stagger className="cx-grid c2">
          {featureGrid.map((f, i) => (
            <StaggerItem key={f.title}>
              <div className="cx-box" style={{ height: "100%" }}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell variant="mist">
        <SectionHead
          eyebrow="How it all connects"
          title="From first visit to repeat customer."
          accent="repeat customer."
          subtitle="Every step runs on the same data and the same AI layer, so nothing is typed twice and nothing falls through."
          center
        />
        <Stagger className="cx-flow">
          {ecosystemFlow.map((step, i) => (
            <StaggerItem key={step} className={`cx-flow-step ${i === 0 ? "first" : ""}`}>
              <i className="pulse" style={{ animationDelay: `${i * 0.6}s` }} aria-hidden="true" />
              <small>{String(i + 1).padStart(2, "0")}</small>
              {step}
            </StaggerItem>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell>
        <SectionHead eyebrow="Who it's for" title="Built for the way you work." accent="the way you work." />
        <Stagger className="cx-grid c4">
          {solutions.map((s, i) => (
            <StaggerItem key={s.title}>
              <LinkTile label={s.title} description={s.description} href={SOLUTION_LINKS[s.title] ?? "/contact"} tags={s.products} index={i} featured={i === 0} />
            </StaggerItem>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell maxWidth="lg">
        <CtaBand
          title="Replace ten tools with one."
          accent="with one."
          body="Start free on Aarvanta OS. Bring your team over when you're ready."
          primary={{ label: "Start free", href: aarvantaOs.startUrl }}
          secondary={{ label: "Talk to us", href: "/contact" }}
        />
      </SectionShell>
    </>
  );
}
