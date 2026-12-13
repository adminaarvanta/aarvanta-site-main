import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import SectionShell from "@/components/ui/sections/SectionShell";
import LinkTile from "@/components/ui/sections/LinkTile";
import { Reveal } from "@/components/cinematic/bits";
import { CtaBand, PillLink, SectionHead, Stagger, StaggerItem } from "@/components/site/blocks";
import { subPages } from "@/lib/site-navigation";
import { aarvantaOs } from "@/lib/content";

const SECTIONS = ["platform", "solutions", "partners", "resources", "orbit", "fluentra", "nuri", "developers"] as const;
type Section = (typeof SECTIONS)[number];

type Props = { params: Promise<{ section: string; slug: string }> };

function isSection(value: string): value is Section {
  return (SECTIONS as readonly string[]).includes(value);
}

export function generateStaticParams() {
  return SECTIONS.flatMap((section) => Object.keys(subPages[section] ?? {}).map((slug) => ({ section, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, slug } = await params;
  if (!isSection(section)) return { title: "Page" };
  const page = subPages[section]?.[slug];
  if (!page) return { title: "Page" };
  return { title: page.title, description: page.description };
}

const label = (s: string) => s[0].toUpperCase() + s.slice(1);

export default async function SubPage({ params }: Props) {
  const { section, slug } = await params;
  if (!isSection(section)) notFound();
  const page = subPages[section]?.[slug];
  if (!page) notFound();

  const related = Object.entries(subPages[section] ?? {})
    .filter(([key]) => key !== slug)
    .slice(0, 4)
    .map(([key, p]) => ({ label: p.title, href: `/${section}/${key}`, description: p.description }));

  const isPartner = section === "partners";

  return (
    <>
      <PageHero eyebrow={label(section)} title={page.title} subtitle={page.description}>
        <div className="cx-acts">
          <PillLink href={isPartner ? "/contact" : aarvantaOs.startUrl}>{isPartner ? "Apply now" : "Start free"}</PillLink>
          <PillLink href="/contact" variant="ghost" icon={false}>
            Contact us
          </PillLink>
        </div>
      </PageHero>

      <SectionShell maxWidth="md">
        <Reveal>
          <div className="cx-box gold">
            <span className="num">Overview</span>
            <p className="cx-lede" style={{ margin: 0 }}>
              {page.description}
            </p>
          </div>
        </Reveal>
      </SectionShell>

      {related.length > 0 ? (
        <SectionShell variant="mist">
          <SectionHead
            eyebrow="Related"
            title="More in this area."
            accent="this area."
            subtitle="Continue exploring connected pages in this section."
          />
          <Stagger className="cx-grid c2">
            {related.map((r, i) => (
              <StaggerItem key={r.href}>
                <LinkTile label={r.label} href={r.href} description={r.description} index={i} featured={i === 0} />
              </StaggerItem>
            ))}
          </Stagger>
        </SectionShell>
      ) : null}

      <SectionShell>
        <CtaBand
          title="See it running in your business."
          accent="your business."
          body="Book a walkthrough, or start free and explore at your own pace."
          primary={{ label: "Book a demo", href: "/book-demo" }}
          secondary={{ label: "Start free", href: aarvantaOs.startUrl }}
        />
      </SectionShell>
    </>
  );
}
