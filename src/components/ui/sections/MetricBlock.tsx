"use client";

import { CountUp } from "@/components/site/blocks";

type MetricBlockProps = {
  value: string;
  label: string;
  detail?: string;
  tag?: string;
  /** Kept for older call sites. */
  light?: boolean;
};

/** Big counting figure with a label, a supporting line and an optional tag. */
export default function MetricBlock({ value, label, detail, tag }: MetricBlockProps) {
  return (
    <div className="cx-metric">
      <CountUp value={value} />
      <h3>{label}</h3>
      {detail ? <p>{detail}</p> : null}
      {tag ? <span className="ind">{tag}</span> : null}
    </div>
  );
}
