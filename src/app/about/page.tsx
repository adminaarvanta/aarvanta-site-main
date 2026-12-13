import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionShell from "@/components/ui/sections/SectionShell";
import { Reveal } from "@/components/cinematic/bits";
import { CtaBand, SectionHead, Stagger, StaggerItem } from "@/components/site/blocks";
import { aarvantaOs, aboutPage, aboutValues } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Building infrastructure for the AI-driven business era. AARVANTA simplifies growth, automates operations, and creates scalable business infrastructure.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero mode="editorial" eyebrow="About" title={aboutPage.headline} subtitle={aboutPage.mission} />

      <SectionShell maxWidth="md">
        <Reveal>
          <p className="cx-lede">{aboutPage.intro}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <blockquote className="cx-quote">{aboutPage.problem}</blockquote>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="cx-lede">{aboutPage.mission}</p>
        </Reveal>
      </SectionShell>

      <SectionShell variant="mist">
        <SectionHead eyebrow="What we believe" title="Our values." accent="values." center />
        <Stagger className="cx-grid">
          {aboutValues.map((v, i) => (
            <StaggerItem key={v.title}>
              <div className={`cx-box ${i === 1 ? "navy" : ""}`} style={{ height: "100%" }}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell>
        <CtaBand
          title="Build your business on one system."
          accent="one system."
          body="Start free on Aarvanta OS, or talk to our team about what you'd like to replace."
          primary={{ label: "Start free", href: aarvantaOs.startUrl }}
          secondary={{ label: "Contact us", href: "/contact" }}
        />
      </SectionShell>
    </>
  );
}
