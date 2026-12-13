"use client";

import Link from "next/link";
import { Arrow } from "@/components/cinematic/bits";
import { formatDate } from "@/lib/format";

interface BlogPostCardProps {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
}

export default function BlogPostCard({ slug, title, excerpt, category, date }: BlogPostCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="cx-post">
      <span className="art" aria-hidden="true">
        <i />
        <i />
        <span>{category}</span>
      </span>
      <span className="body">
        <span className="meta">
          <b>{category}</b>
          {formatDate(date)}
        </span>
        <h3>{title}</h3>
        <p>{excerpt}</p>
        <span className="more">
          Read the article <Arrow />
        </span>
      </span>
    </Link>
  );
}
