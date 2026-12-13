import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import SectionShell from "@/components/ui/sections/SectionShell";
import { Reveal } from "@/components/cinematic/bits";
import { SectionHead } from "@/components/site/blocks";
import { contactPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Let's build smarter business infrastructure together. Contact AARVANTA for AI systems, automation, and partnership inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={contactPage.headline}
        subtitle="Tell us what you run today and what you want to fix. A real person reads every message and replies within one working day."
      />

      <SectionShell maxWidth={1200}>
        <div className="cx-split">
          <div>
            <SectionHead
              eyebrow="Get in touch"
              title="We'd love to hear from you."
              accent="hear from you."
              subtitle="Whether you're exploring Aarvanta OS for your business or interested in our partner programme, start here."
            />
            <div className="cx-info">
              <a href="mailto:admin@aarvanta.co">
                <i aria-hidden="true">✉</i>
                <small>Email</small>
                <b>admin@aarvanta.co</b>
              </a>
              <div>
                <i aria-hidden="true">⌖</i>
                <small>Location</small>
                <b>United Kingdom</b>
              </div>
              <div>
                <i aria-hidden="true">◷</i>
                <small>Response time</small>
                <b>Within one working day</b>
              </div>
              <Link href="/partners">
                <i aria-hidden="true">✦</i>
                <small>Partners</small>
                <b>Explore the partner programme</b>
              </Link>
            </div>
          </div>
          <Reveal>
            <div className="cx-box gold">
              <h3>{contactPage.formCta}</h3>
              <p style={{ marginBottom: 26 }}>Share a few details and we&apos;ll come back with a clear next step.</p>
              <ContactForm submitLabel={contactPage.formCta} />
            </div>
          </Reveal>
        </div>
      </SectionShell>
    </>
  );
}
