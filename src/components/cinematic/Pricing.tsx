"use client";

import { motion } from "framer-motion";
import { cine } from "@/lib/cinematic-content";
import { Arrow, EASE, SmartLink } from "./bits";

export default function Pricing() {
  const p = cine.pricing;
  return (
    <section className="light cx-price" data-hdr="light" id="pricing" aria-labelledby="price-h">
      <div className="cx-price-top">
        <div>
          <span className="eyebrow">{p.eyebrow}</span>
          <h2 id="price-h">
            <span className="serif">{p.serif}</span>
            <span className="bold">{p.bold}</span>
          </h2>
        </div>
        <p>{p.body}</p>
      </div>
      <div className="cx-tiers">
        {p.tiers.map((t, i) => {
          const hot = "highlighted" in t && t.highlighted;
          return (
            <motion.article
              key={t.id}
              className={`cx-tier ${hot ? "hot" : ""}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }}
            >
              <div className="tn">
                {t.name}
                {hot ? <em>Popular</em> : null}
              </div>
              <div className="tp">
                {t.price}
                {t.period ? <small>{t.period}</small> : null}
              </div>
              <p className="td">{t.description}</p>
              <ul>
                {t.features.slice(0, 4).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <SmartLink href={t.href} className={`pill ${hot ? "pill-pri" : "pill-line"}`}>
                {t.cta} <Arrow size={12} />
              </SmartLink>
            </motion.article>
          );
        })}
      </div>
      <div className="all">
        <SmartLink href={p.allPlans.href}>{p.allPlans.label}</SmartLink>
      </div>
    </section>
  );
}
