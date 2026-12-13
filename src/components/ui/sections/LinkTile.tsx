"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "@/components/cinematic/bits";
import { spotlight } from "@/components/site/blocks";

type LinkTileProps = {
  label: string;
  href: string;
  description?: string;
  featured?: boolean;
  index?: number;
  tags?: string[];
  badge?: string;
};

/** Link card: lifts on hover, gold spotlight follows the cursor, arrow turns navy/gold. */
export default function LinkTile({ label, href, description, featured, index, tags, badge }: LinkTileProps) {
  const cls = `cx-tile ${featured ? "feat" : ""}`;
  const body: ReactNode = (
    <>
      {featured ? (
        <span className="orbit" aria-hidden="true">
          <i />
          <i />
        </span>
      ) : null}
      <span className="top">
        {typeof index === "number" ? (
          <span className="num">{String(index + 1).padStart(2, "0")}</span>
        ) : badge ? (
          <span className="badge">{badge}</span>
        ) : (
          <span />
        )}
        <span className="arr" aria-hidden="true">
          <Arrow />
        </span>
      </span>
      <h3>{label}</h3>
      {description ? <p>{description}</p> : null}
      {tags?.length ? (
        <span className="tags">
          {tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </span>
      ) : null}
    </>
  );

  if (/^https?:\/\//i.test(href)) {
    return (
      <a href={href} className={cls} onPointerMove={spotlight} target="_blank" rel="noopener noreferrer">
        {body}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} onPointerMove={spotlight}>
      {body}
    </Link>
  );
}
