"use client";

import { Arrow, SmartLink } from "@/components/cinematic/bits";

export type PricingTier = {
  id?: string;
  name: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  price?: string;
  period?: string;
  cta?: string;
  href?: string;
};

/** Plan card, same look as the homepage pricing row. */
export default function PricingTierCard({ tier }: { tier: PricingTier }) {
  const hot = Boolean(tier.highlighted);
  return (
    <article className={`cx-tier ${hot ? "hot" : ""}`}>
      <div className="tn">
        {tier.name}
        {hot ? <em>Popular</em> : null}
      </div>
      <div className="tp">
        {tier.price ?? "Custom"}
        {tier.period ? <small>{tier.period}</small> : tier.price === "£0" ? <small> forever</small> : null}
      </div>
      <p className="td">{tier.description}</p>
      <ul>
        {tier.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      {tier.href && tier.cta ? (
        <SmartLink href={tier.href} className={`pill ${hot ? "pill-gold" : "pill-line"}`}>
          {tier.cta} <Arrow size={12} />
        </SmartLink>
      ) : null}
    </article>
  );
}
