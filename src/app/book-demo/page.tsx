import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import SectionShell from "@/components/ui/sections/SectionShell";
import { Reveal } from "@/components/cinematic/bits";
import { SectionHead } from "@/components/site/blocks";

export const metadata: Metadata = {
  title: "Book a Demo",
  description: "Book a demo with AARVANTA to explore AI infrastructure built for real businesses.",
};

const steps = [
  { title: "A personalised walkthrough", sub: "We show you the Aarvanta platform using your kind of business, not a generic script." },
  { title: "Your use cases, discussed", sub: "Bring the workflows that eat your week. We map them onto CRM, automation and AI employees." },
  { title: "Clear recommendations", sub: "You leave with what to set up first, what it replaces and which plan fits." },
  { title: "No obligation", sub: "It's a strategy conversation. Start free any time, or not at all." },
];

export default function BookDemoPage() {
  return (
    <>
      <PageHero
        eyebrow="Demo"
        title="See AARVANTA in Action."
        subtitle="Book a personalised demo and see how one AI operating system can run your sales, operations and communication."
      />

      <SectionShell maxWidth={1200}>
        <div className="cx-split">
          <div>
            <SectionHead eyebrow="What to expect" title="Thirty minutes, well spent." accent="well spent." />
            <ol className="cx-steps">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.08}>
                  <b>{s.title}</b>
                  <span>{s.sub}</span>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal>
            <div className="cx-box gold">
              <h3>Schedule your demo</h3>
              <p style={{ marginBottom: 26 }}>Pick what you&apos;re interested in and we&apos;ll tailor the session.</p>
              <ContactForm submitLabel="Book my demo" showTeamSize formSubject="New demo request — aarvanta.co" />
            </div>
          </Reveal>
        </div>
      </SectionShell>
    </>
  );
}
