import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import SectionShell from "@/components/ui/sections/SectionShell";
import BlogPostCard from "@/components/ui/BlogPostCard";
import { formatDate } from "@/lib/format";
import { Reveal } from "@/components/cinematic/bits";
import { CtaBand, SectionHead, Stagger, StaggerItem } from "@/components/site/blocks";
import { blogPosts } from "@/lib/content";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const more = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <PageHero mode="editorial" eyebrow={post.category} title={post.title}>
        <p className="sub" style={{ marginTop: 18, fontSize: 15 }}>
          {formatDate(post.date)}
        </p>
      </PageHero>

      <SectionShell maxWidth="md">
        <Link href="/blog" className="cx-back">
          ← Back to all articles
        </Link>
        <article className="cx-prose">
          <Reveal>
            <p className="lede">{post.excerpt}</p>
          </Reveal>
          <p>
            At Aarvanta, we focus on practical implementation, not theoretical AI concepts. This article explores
            operational strategies businesses can deploy today to improve efficiency, automate workflows and scale
            communication.
          </p>
          <p>
            Whether you&apos;re evaluating AI infrastructure for the first time or consolidating fragmented tools into one
            connected system, the principles here are designed to deliver measurable business outcomes.
          </p>
          <p>
            Ready to put these strategies to work? Our team can help you design and deploy the right setup for your business
            size and industry.
          </p>
        </article>
      </SectionShell>

      {more.length ? (
        <SectionShell variant="mist">
          <SectionHead eyebrow="Keep reading" title="More from the blog." accent="the blog." />
          <Stagger className="cx-grid c2">
            {more.map((p) => (
              <StaggerItem key={p.slug}>
                <BlogPostCard slug={p.slug} title={p.title} excerpt={p.excerpt} category={p.category} date={p.date} />
              </StaggerItem>
            ))}
          </Stagger>
        </SectionShell>
      ) : null}

      <SectionShell>
        <CtaBand
          title="Put this into practice."
          accent="into practice."
          body="Book a strategy call and we'll map these ideas onto your business."
          primary={{ label: "Book a strategy call", href: "/book-demo" }}
          secondary={{ label: "Contact us", href: "/contact" }}
        />
      </SectionShell>
    </>
  );
}
