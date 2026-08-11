"use client";

import { Box, Typography } from "@mui/material";
import SectionShell from "@/components/ui/sections/SectionShell";
import NavButton from "@/components/ui/NavButton";
import { aarvantaOs, pricingSection, pricingTiers } from "@/lib/content";
import { colors } from "@/lib/theme";

export default function HomePricingSection() {
  const standardTiers = pricingTiers.filter((tier) => tier.id !== "enterprise");
  const enterpriseTier = pricingTiers.find((tier) => tier.id === "enterprise");

  return (
    <SectionShell variant="tileGrid" id="pricing" maxWidth={false} containerSx={{ maxWidth: 1200 }}>
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Typography
          component="a"
          href={pricingSection.productHref}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            color: colors.gold,
            fontWeight: 700,
            fontSize: "0.75rem",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            mb: 2,
            display: "inline-block",
            textDecoration: "none",
            "&:hover": { color: colors.goldDark },
          }}
        >
          {pricingSection.eyebrow}
        </Typography>
        <Typography
          component="h2"
          className="font-serif"
          sx={{
            fontSize: { xs: "2rem", md: "2.75rem" },
            fontWeight: 600,
            color: colors.deepNavy,
            mb: 1,
          }}
        >
          {pricingSection.headline}
        </Typography>
        <Typography sx={{ color: colors.textMuted, maxWidth: 560, mx: "auto" }}>
          {pricingSection.disclaimer}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
          gap: 2,
          alignItems: "stretch",
        }}
      >
        {standardTiers.map((tier) => {
          const featured = Boolean(tier.highlighted);
          return (
            <Box
              key={tier.id ?? tier.name}
              sx={{
                p: { xs: 3, md: featured ? 4 : 3 },
                bgcolor: featured ? colors.deepNavy : colors.cream,
                color: featured ? colors.white : colors.textDark,
                border: featured ? `2px solid ${colors.gold}` : `1px solid ${colors.borderNavy}`,
                display: "flex",
                flexDirection: "column",
                minHeight: featured ? { lg: 420 } : 320,
              }}
            >
              {featured && (
                <Typography
                  sx={{
                    color: colors.gold,
                    fontWeight: 700,
                    fontSize: "0.7rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    mb: 1.5,
                  }}
                >
                  Most popular
                </Typography>
              )}
              <Typography sx={{ fontWeight: 800, fontSize: "1.15rem", mb: 1 }}>{tier.name}</Typography>
              <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.5, mb: 1.5 }}>
                <Typography
                  className="font-serif"
                  sx={{ fontSize: featured ? "2.5rem" : "2rem", fontWeight: 600, letterSpacing: "-0.02em" }}
                >
                  {tier.price}
                </Typography>
                {tier.period ? (
                  <Typography sx={{ fontSize: "0.85rem", opacity: 0.8 }}>{tier.period}</Typography>
                ) : tier.price === "£0" ? (
                  <Typography sx={{ fontSize: "0.85rem", opacity: 0.8 }}>forever</Typography>
                ) : null}
              </Box>
              <Typography
                sx={{
                  fontSize: "0.85rem",
                  mb: 3,
                  color: featured ? "rgba(255,255,255,0.8)" : colors.textMuted,
                }}
              >
                {tier.description}
              </Typography>
              <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 1.25, mb: 3 }}>
                {tier.features.map((feature) => (
                  <Typography
                    key={feature}
                    sx={{
                      fontSize: "0.88rem",
                      color: featured ? "rgba(255,255,255,0.88)" : colors.textMuted,
                      borderLeft: `2px solid ${featured ? colors.gold : colors.borderNavy}`,
                      pl: 1.5,
                    }}
                  >
                    {feature}
                  </Typography>
                ))}
              </Box>
              <NavButton
                href={tier.href}
                variant={featured ? "outlined" : "contained"}
                color={featured ? "secondary" : "primary"}
                fullWidth
              >
                {tier.cta}
              </NavButton>
            </Box>
          );
        })}
      </Box>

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
            bgcolor: colors.cream,
            border: `1px solid ${colors.borderNavy}`,
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontWeight: 800, fontSize: "1.25rem", mb: 0.5 }}>
              {enterpriseTier.name}
            </Typography>
            <Typography sx={{ color: colors.textMuted, mb: 2, maxWidth: 560 }}>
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
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: { xs: "stretch", md: "flex-end" }, gap: 1.5 }}>
            <Typography className="font-serif" sx={{ fontSize: "2rem", fontWeight: 600 }}>
              {enterpriseTier.price}
            </Typography>
            <NavButton href={enterpriseTier.href} variant="contained" color="primary">
              {enterpriseTier.cta}
            </NavButton>
          </Box>
        </Box>
      ) : null}

      <Box sx={{ textAlign: "center", mt: 5 }}>
        <NavButton href={aarvantaOs.pricingUrl} variant="outlined" color="primary" size="large">
          View Aarvanta OS pricing
        </NavButton>
      </Box>
    </SectionShell>
  );
}
