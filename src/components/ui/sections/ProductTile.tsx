"use client";

import LinkTile from "./LinkTile";

type ProductTileProps = {
  name: string;
  description: string;
  href: string;
  comingSoon?: boolean;
  featured?: boolean;
  features?: string[];
  index?: number;
};

export default function ProductTile({ name, description, href, comingSoon, featured, features, index }: ProductTileProps) {
  return (
    <LinkTile
      label={name}
      href={href}
      description={description}
      featured={featured}
      tags={features}
      index={comingSoon ? undefined : index}
      badge={comingSoon ? "Coming soon" : undefined}
    />
  );
}
