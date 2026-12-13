import type { ReactNode } from "react";

export type SectionVariant =
  | "mist"
  | "paper"
  | "navy"
  | "goldEdge"
  | "splitRail"
  | "glassPanel"
  | "metricBand"
  | "flowTrack"
  | "tileGrid"
  | "editorial";

type SectionShellProps = {
  variant?: SectionVariant;
  children: ReactNode;
  id?: string;
  /** Content width: a preset or a pixel value. */
  maxWidth?: false | "sm" | "md" | "lg" | "xl" | number;
  className?: string;
};

const WIDTHS = { sm: 680, md: 860, lg: 1240, xl: 1400 } as const;

const TINTED: SectionVariant[] = ["mist", "tileGrid", "metricBand", "glassPanel", "navy", "flowTrack"];

/** White page section with an optional soft tint; "goldEdge" wraps the content in a gold-topped card. */
export default function SectionShell({ variant = "paper", children, id, maxWidth = "lg", className = "" }: SectionShellProps) {
  const width = typeof maxWidth === "number" ? maxWidth : maxWidth === false ? 1240 : WIDTHS[maxWidth];
  const tint = TINTED.includes(variant) ? "tint" : "";
  return (
    <section id={id} className={`cx-sec ${tint} ${className}`}>
      <div className="cx-wrap" style={{ maxWidth: width }}>
        {variant === "goldEdge" ? <div className="cx-box gold">{children}</div> : children}
      </div>
    </section>
  );
}
