import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionShell from "@/components/ui/sections/SectionShell";
import LinkTile from "@/components/ui/sections/LinkTile";
import { CtaBand, SectionHead, Stagger, StaggerItem } from "@/components/site/blocks";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "AI infrastructure built for high-growth businesses across healthcare, real estate, education, hospitality, agencies, and legal.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Built for High-Growth Businesses."
        accent="High-Growth Businesses."
        subtitle="Industry-specific AI infrastructure designed for operational scale."
      />

      <SectionShell variant="mist">
        <SectionHead eyebrow="Who we serve" title="Pick your kind of business." accent="kind of business." />
        <Stagger className="cx-grid c4">
          {industries.map((ind, i) => (
            <StaggerItem key={ind.title}>
              <LinkTile label={ind.title} description={ind.description} href="/contact" index={i} featured={i === 0} />
            </StaggerItem>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell>
        <CtaBand
          title="Not sure which fits?"
          accent="which fits?"
          body="Our team will help you design the right setup for your industry and size."
          primary={{ label: "Talk to our team", href: "/contact" }}
          secondary={{ label: "Book a demo", href: "/book-demo" }}
        />
      </SectionShell>
    </>
  );
}
