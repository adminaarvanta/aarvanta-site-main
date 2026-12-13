import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionShell from "@/components/ui/sections/SectionShell";
import { Reveal } from "@/components/cinematic/bits";
import { CtaBand, PillLink } from "@/components/site/blocks";
import { partnerFeatures, products } from "@/lib/content";

export const metadata: Metadata = {
  title: "Partner Program",
  description:
    "Build your own AI business under your brand with AARVANTA's white-label infrastructure for agencies and entrepreneurs.",
};

export default function PartnerProgramPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Build Your Own AI Business Under Your Brand."
        accent="Under Your Brand."
        subtitle="Offer advanced AI systems under your own branding while AARVANTA powers the technology behind them."
      >
        <div className="cx-acts">
          <PillLink href="/partners/apply">Become a partner</PillLink>
          <PillLink href="/contact" variant="ghost" icon={false}>
            Talk to us
          </PillLink>
        </div>
      </PageHero>

      <SectionShell>
        <div className="cx-split even">
          <Reveal>
            <div className="cx-box gold" style={{ height: "100%" }}>
              <span className="num">01 · White label</span>
              <h3>White-label AI infrastructure</h3>
              <p>
                Agencies, consultants and entrepreneurs offer advanced AI systems under their own brand, while we run the
                technology behind them.
              </p>
              <ul className="cx-checks">
                {partnerFeatures.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="cx-box navy" style={{ height: "100%" }}>
              <span className="num">02 · Products</span>
              <h3>Available to white-label</h3>
              <ul className="cx-list-rows">
                {products.map((p) => (
                  <li key={p.id}>
                    <b>{p.shortName}</b>
                    <span>{p.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </SectionShell>

      <SectionShell>
        <CtaBand
          title="Grow your own AI business."
          accent="AI business."
          body="Recurring commissions, training and dedicated support from day one."
          primary={{ label: "Become a partner", href: "/partners/apply" }}
          secondary={{ label: "Contact us", href: "/contact" }}
        />
      </SectionShell>
    </>
  );
}
