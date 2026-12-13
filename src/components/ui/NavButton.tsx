"use client";

import type { ReactNode } from "react";
import { PillLink } from "@/components/site/blocks";

type NavButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "contained" | "outlined" | "text";
  color?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
};

/** Older call sites' button API, rendered as the site's pill links. */
export default function NavButton({ href, children, variant = "contained", color = "primary", size, fullWidth }: NavButtonProps) {
  const kind = variant === "contained" ? (color === "secondary" ? "gold" : "pri") : "ghost";
  return (
    <PillLink href={href} variant={kind} small={size === "small"} block={fullWidth} icon={kind !== "ghost"}>
      {children}
    </PillLink>
  );
}
