import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionShell from "@/components/ui/sections/SectionShell";
import { Reveal } from "@/components/cinematic/bits";
import { PillLink, SectionHead, Stagger, StaggerItem } from "@/components/site/blocks";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Aarvanta Ltd and help build AI-powered products that simplify business operations and drive innovation.",
};

const roles = [
  { title: "Engineers", body: "Build the platform, the AI layer and the integrations that businesses rely on every day." },
  { title: "Designers", body: "Shape products that make complex operations feel simple and calm." },
  { title: "Product thinkers", body: "Find the work that eats a business owner's week, and design it away." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        mode="editorial"
        eyebrow="Careers"
        title="Build the Future With Us"
        subtitle="We're growing a team of builders who care about AI, SaaS and meaningful product work."
      />

      <SectionShell maxWidth="md">
        <Reveal>
          <p className="cx-lede">
            Aarvanta Ltd is always interested in hearing from talented engineers, designers and product thinkers who want to
            work on AI-powered SaaS. Open roles will be posted here as we scale. In the meantime, send us your CV and a short
            note about what you&apos;d like to work on.
          </p>
        </Reveal>
      </SectionShell>

      <SectionShell variant="mist">
        <SectionHead eyebrow="Who we're looking for" title="People who build things that matter." accent="that matter." />
        <Stagger className="cx-grid">
          {roles.map((r, i) => (
            <StaggerItem key={r.title}>
              <div className="cx-box" style={{ height: "100%" }}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell maxWidth="md">
        <Reveal>
          <div className="cx-box gold">
            <h3>Get in touch</h3>
            <p style={{ marginBottom: 24 }}>
              Email <a href="mailto:hr@aarvanta.co" style={{ fontWeight: 600, borderBottom: "1px solid var(--accent)" }}>hr@aarvanta.co</a> with your
              portfolio or LinkedIn profile.
            </p>
            <div className="cx-acts" style={{ marginTop: 0 }}>
              <PillLink href="mailto:hr@aarvanta.co">Email our team</PillLink>
              <PillLink href="/contact" variant="ghost" icon={false}>
                Contact us
              </PillLink>
            </div>
          </div>
        </Reveal>
      </SectionShell>
    </>
  );
}
