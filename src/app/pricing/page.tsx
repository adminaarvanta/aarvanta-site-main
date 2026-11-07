
import type { Metadata } from "next";
import { Box, Typography } from "@mui/material";
import PageHero from "@/components/ui/PageHero";
import NavButton from "@/components/ui/NavButton";
import RegionalPricing from "@/components/ui/RegionalPricing";
import SectionShell from "@/components/ui/sections/SectionShell";
//below line is also changed by heesan getpricingTiers is imported from content.ts
import {
  aarvantaOs,
  pricingSection,
  getPricingTiers,
} from "@/lib/content";
import { colors } from "@/lib/theme";

export const metadata: Metadata = {
  title: "Aarvanta OS Pricing",
  description:
    "Aarvanta OS plans: Free, Launch, Growth, Scale, and Enterprise. Start free — no credit card required.",
};
//this below file is changed too by heesan
export default function PricingPage() {
  const enterpriseTier = getPricingTiers("GB").find(
  (tier) => tier.id === "enterprise"
  );

  return (
    <>
      <PageHero
        mode="marketing"
        eyebrow={pricingSection.eyebrow}
        title={pricingSection.headline}
        subtitle={pricingSection.disclaimer}
      >
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mt: 1 }}>
          <NavButton
            href={aarvantaOs.startUrl}
            variant="contained"
            color="primary"
            size="large"
          >
            Start free on Aarvanta OS
          </NavButton>

          <NavButton
            href={aarvantaOs.pricingUrl}
            variant="outlined"
            color="secondary"
            size="large"
          >
            Open OS pricing
          </NavButton>
        </Box>
      </PageHero>

      <SectionShell
        variant="tileGrid"
        maxWidth={false}
        containerSx={{ maxWidth: 1200 }}
      >
        {/* Country selector and regional standard pricing cards */}
        <RegionalPricing />

        {/* Enterprise section remains separate */}
        {enterpriseTier ? (
          <Box
            sx={{
              mt: 3,
              p: { xs: 3, md: 4 },
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { md: "center" },
              justifyContent: "space-between",
              gap: 3,
              bgcolor: colors.offWhite,
              border: `1px solid ${colors.borderNavy}`,
              borderRadius: 3,
            }}
          >
            <Box sx={{ flex: 1 }}>
              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: "1.35rem",
                  mb: 0.5,
                  color: colors.textDark,
                }}
              >
                {enterpriseTier.name}
              </Typography>

              <Typography
                sx={{ color: colors.textMuted, mb: 2, maxWidth: 560 }}
              >
                {enterpriseTier.description}
              </Typography>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                {enterpriseTier.features.map((feature) => (
                  <Typography
                    key={feature}
                    sx={{
                      fontSize: "0.85rem",
                      color: colors.textMuted,
                      borderLeft: `2px solid ${colors.gold}`,
                      pl: 1.5,
                    }}
                  >
                    {feature}
                  </Typography>
                ))}
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: { xs: "stretch", md: "flex-end" },
                gap: 1.5,
              }}
            >
              <Typography
                sx={{
                  fontSize: "1.75rem",
                  fontWeight: 800,
                  color: colors.textDark,
                }}
              >
                {enterpriseTier.price}
              </Typography>

              <NavButton
                href={enterpriseTier.href}
                variant="contained"
                color="primary"
                size="large"
              >
                {enterpriseTier.cta}
              </NavButton>
            </Box>
          </Box>
        ) : null}

        {/* Existing page footer actions */}
        <Box sx={{ textAlign: "center", mt: 8 }}>
          <Typography sx={{ color: colors.textMuted, mb: 3 }}>
            Pricing is for Aarvanta OS only. Need a walkthrough before you choose a plan?
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <NavButton
              href={aarvantaOs.url}
              variant="contained"
              color="primary"
              size="large"
            >
              Go to Aarvanta OS
            </NavButton>

            <NavButton
              href="/book-demo"
              variant="outlined"
              color="primary"
              size="large"
            >
              Book a demo
            </NavButton>
          </Box>
        </Box>
      </SectionShell>
    </>
  );
}
