import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import PricingTierCard from "@/components/ui/PricingTierCard";
import SectionShell from "@/components/ui/sections/SectionShell";
import { Reveal } from "@/components/cinematic/bits";
import { CtaBand, PillLink, Stagger, StaggerItem } from "@/components/site/blocks";
import { aarvantaOs, pricingSection, pricingTiers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Aarvanta OS Pricing",
  description:
    "Aarvanta OS plans: Free, Launch £49, Growth £129, Scale £299, and Enterprise custom. Start free — no credit card required.",
};

export default function PricingPage() {
  const standard = pricingTiers.filter((t) => t.id !== "enterprise");
  const enterprise = pricingTiers.find((t) => t.id === "enterprise");

  return (
    <>
      <PageHero eyebrow={pricingSection.eyebrow} title={pricingSection.headline} accent="grows with you" subtitle={pricingSection.disclaimer}>
        <div className="cx-acts">
          <PillLink href={aarvantaOs.startUrl}>Start free on Aarvanta OS</PillLink>
          <PillLink href={aarvantaOs.pricingUrl} variant="ghost" icon={false}>
            Open OS pricing
          </PillLink>
        </div>
      </PageHero>

      <SectionShell variant="mist">
        <Stagger className="cx-price-grid">
          {standard.map((t) => (
            <StaggerItem key={t.id}>
              <PricingTierCard tier={t} />
            </StaggerItem>
          ))}
        </Stagger>

        {enterprise ? (
          <Reveal>
            <div className="cx-box navy cx-enterprise">
              <div>
                <span className="num">For larger teams</span>
                <h3>{enterprise.name}</h3>
                <p>{enterprise.description}</p>
                <div className="feats">
                  {enterprise.features.map((f) => (
                    <span key={f}>{f}</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="price">{enterprise.price}</div>
                <PillLink href={enterprise.href} variant="gold">
                  {enterprise.cta}
                </PillLink>
              </div>
            </div>
          </Reveal>
        ) : null}
      </SectionShell>

      <SectionShell>
        <CtaBand
          title="Not sure which plan?"
          accent="which plan?"
          body="Pricing is for Aarvanta OS only. Book a walkthrough and we'll help you choose."
          primary={{ label: "Book a demo", href: "/book-demo" }}
          secondary={{ label: "Go to Aarvanta OS", href: aarvantaOs.url }}
        />
      </SectionShell>
    </>
  );
}
