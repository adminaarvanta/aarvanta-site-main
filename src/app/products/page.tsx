import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionShell from "@/components/ui/sections/SectionShell";
import ProductTile from "@/components/ui/sections/ProductTile";
import { CtaBand, PillLink, SectionHead, Stagger, StaggerItem } from "@/components/site/blocks";
import { aarvantaOs, coreProducts, products } from "@/lib/content";

export const metadata: Metadata = {
  title: "Products",
  description:
    "AARVANTA product ecosystem — LeadOS, WhatsAppOS, VoiceOS, SiteOS, ContentOS, and CRMOS designed to work together.",
};

const hrefFor = (shortName: string) => coreProducts.find((p) => p.name === shortName)?.href ?? "/platform";

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title="Products Designed to Work Together."
        accent="Work Together."
        subtitle="Interconnected AI systems forming one complete business infrastructure."
      >
        <div className="cx-acts">
          <PillLink href={aarvantaOs.startUrl}>Start free</PillLink>
          <PillLink href="/pricing" variant="ghost" icon={false}>
            See pricing
          </PillLink>
        </div>
      </PageHero>

      <SectionShell variant="mist">
        <SectionHead eyebrow="The suite" title="One login. Every product." accent="Every product." />
        <Stagger className="cx-grid">
          {products.map((p, i) => (
            <StaggerItem key={p.id}>
              <div id={p.id} style={{ height: "100%", scrollMarginTop: 110 }}>
                <ProductTile
                  name={p.shortName}
                  description={p.description.replace(/\s*Coming Soon\.?$/i, "")}
                  href={hrefFor(p.shortName)}
                  features={p.features}
                  comingSoon={p.id === "financeos"}
                  featured={i === 2}
                  index={i}
                />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell>
        <CtaBand
          title="See every product in one demo."
          accent="in one demo."
          body="We'll walk you through the suite using your kind of business."
          primary={{ label: "Book a demo", href: "/book-demo" }}
          secondary={{ label: "Start free", href: aarvantaOs.startUrl }}
        />
      </SectionShell>
    </>
  );
}
