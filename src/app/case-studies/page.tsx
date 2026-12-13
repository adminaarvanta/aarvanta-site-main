import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionShell from "@/components/ui/sections/SectionShell";
import MetricBlock from "@/components/ui/sections/MetricBlock";
import { CtaBand, SectionHead, Stagger, StaggerItem } from "@/components/site/blocks";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real business outcomes from AARVANTA AI infrastructure — reduced missed enquiries, improved conversions, and automated operations.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Outcomes"
        title="Focused on Outcomes, Not Buzzwords."
        accent="Not Buzzwords."
        subtitle="Operational improvements and measurable business results from real deployments."
      />

      <SectionShell>
        <SectionHead eyebrow="Results" title="What changed for them." accent="for them." />
        <Stagger className="cx-grid">
          {caseStudies.map((s) => (
            <StaggerItem key={s.industry}>
              <MetricBlock value={s.metric} label={s.metricLabel} detail={s.outcome} tag={s.industry} />
            </StaggerItem>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell>
        <CtaBand
          title="Ready for results like these?"
          accent="like these?"
          body="Book a strategy call to see how Aarvanta could change the way your business runs."
          primary={{ label: "Book a demo", href: "/book-demo" }}
          secondary={{ label: "Contact us", href: "/contact" }}
        />
      </SectionShell>
    </>
  );
}
