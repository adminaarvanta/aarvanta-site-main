"use client";

import { SectionHead } from "@/components/site/blocks";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  accent?: string;
  /** Kept for older call sites; every section is white now. */
  light?: boolean;
  serif?: boolean;
};

export default function SectionHeader({ eyebrow, title, subtitle, align = "center", accent }: SectionHeaderProps) {
  return <SectionHead eyebrow={eyebrow} title={title} subtitle={subtitle} accent={accent} center={align === "center"} />;
}
