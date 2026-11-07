
"use client";

import { useEffect, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";

import CountryCurrencySelector, {
  type countryCode,
  getCurrencyForCountry,
} from "@/components/ui/CountryCurrencySelector";

import PricingTierCard from "@/components/ui/PricingTierCard";
import { getPricingTiers } from "@/lib/content";
import { detectCountryFromTimezone } from "@/lib/timezoneDetector";

const STORAGE_KEY = "aarvanta-country";

const regionalPriceCountries = [
  "IN",
  "PK",
  "NG",
  "ZA",
  "GH",
  "KE",
  "IT",
];

type ExchangeRatesResponse = {
  base: string;
  date: string;
  rates: Record<string, number>;
};

function convertGBPPrice(
  price: string,
  currency: string,
  rates: Record<string, number>
): string {
  const amount = Number(price.replace(/[£,\s]/g, ""));

  if (!Number.isFinite(amount)) {
    return price;
  }

  if (currency === "GBP") {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
      maximumFractionDigits: 2,
    }).format(amount);
  }

  const rate = rates[currency];

  if (typeof rate !== "number") {
    return price;
  }

  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount * rate);
}

export default function RegionalPricing() {
  const [country, setCountry] = useState<countryCode>("GB");
  const [rates, setRates] = useState<Record<string, number>>({});
  const [rateDate, setRateDate] = useState("");
  const [ratesLoaded, setRatesLoaded] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedCountry = localStorage.getItem(STORAGE_KEY);

    if (savedCountry && getCurrencyForCountry(savedCountry)) {
      setCountry(savedCountry);
    } else {
      const detectedCountry = detectCountryFromTimezone();

      const initialCountry = getCurrencyForCountry(detectedCountry)
        ? detectedCountry
        : "GB";

      setCountry(initialCountry);
      localStorage.setItem(STORAGE_KEY, initialCountry);
    }

    setReady(true);
  }, []);

  useEffect(() => {
    async function fetchRates() {
      try {
        const response = await fetch("/api/exchange-rates");

        if (!response.ok) {
          throw new Error("Exchange rate request failed");
        }

        const data: ExchangeRatesResponse = await response.json();

        setRates(data.rates ?? {});
        setRateDate(data.date ?? "");
      } catch (error) {
        console.error("Unable to load exchange rates:", error);
      } finally {
        setRatesLoaded(true);
      }
    }

    fetchRates();
  }, []);

  function handleCountryChange(newCountry: countryCode) {
    setCountry(newCountry);
    localStorage.setItem(STORAGE_KEY, newCountry);
  }

  const currency = getCurrencyForCountry(country) ?? "GBP";

  const hasRegionalPricing = regionalPriceCountries.includes(country);

  const hasExchangeRate =
    currency === "GBP" || typeof rates[currency] === "number";

  // Use existing country-specific prices wherever configured.
  const baseTiers = getPricingTiers(
    country as Parameters<typeof getPricingTiers>[0]
  ).filter((tier) => tier.id !== "enterprise");

  // Only convert GBP prices for countries without configured regional prices.
  const tiers = baseTiers.map((tier) => ({
    ...tier,
    price: hasRegionalPricing
      ? tier.price
      : convertGBPPrice(
          tier.price,
          hasExchangeRate ? currency : "GBP",
          rates
        ),
  }));

  if (!ready) {
    return null;
  }

  return (
    <Stack spacing={3}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Typography variant="body1">
          Choose your country and currency:
        </Typography>

        <CountryCurrencySelector
          value={country}
          onChange={handleCountryChange}
        />
      </Box>

      {!ratesLoaded && (
        <Typography variant="body2" sx={{ textAlign: "center" }}>
          Loading exchange rates...
        </Typography>
      )}

      {ratesLoaded && hasRegionalPricing && (
        <Typography variant="body2" sx={{ textAlign: "center" }}>
          Regional pricing is displayed in {currency}.
        </Typography>
      )}

      {ratesLoaded &&
        !hasRegionalPricing &&
        !hasExchangeRate && (
          <Typography variant="body2" sx={{ textAlign: "center" }}>
            Exchange rate for {currency} is unavailable.
            Prices are currently shown in GBP.
          </Typography>
        )}

      {ratesLoaded &&
        !hasRegionalPricing &&
        hasExchangeRate &&
        currency !== "GBP" && (
          <Typography variant="body2" sx={{ textAlign: "center" }}>
            Prices converted from GBP using exchange rates
            {rateDate ? ` dated ${rateDate}` : ""}.
          </Typography>
        )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 3,
        }}
      >
        {tiers.map((tier) => (
          <PricingTierCard key={tier.id} tier={tier} />
        ))}
      </Box>
    </Stack>
  );
}
