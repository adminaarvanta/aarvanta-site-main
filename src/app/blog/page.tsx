import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import BlogPostCard from "@/components/ui/BlogPostCard";
import SectionShell from "@/components/ui/sections/SectionShell";
import { SectionHead, Stagger, StaggerItem } from "@/components/site/blocks";
import { blogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Operational insights, automation strategies, lead generation systems, and AI implementation guides from AARVANTA.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        mode="hub"
        eyebrow="Insights"
        title="Insights for Business Operators."
        accent="Business Operators."
        subtitle="Operational insights, automation strategies and AI implementation guides. Not generic AI news."
      />

      <SectionShell>
        <SectionHead eyebrow="Latest" title="Fresh from the team." accent="the team." />
        <Stagger className="cx-grid c2">
          {blogPosts.map((post) => (
            <StaggerItem key={post.slug}>
              <BlogPostCard slug={post.slug} title={post.title} excerpt={post.excerpt} category={post.category} date={post.date} />
            </StaggerItem>
          ))}
        </Stagger>
      </SectionShell>
    </>
  );
}
