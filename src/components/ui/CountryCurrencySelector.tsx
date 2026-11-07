
"use client";

import { FormControl, MenuItem, Select } from "@mui/material";
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import countryToCurrency from "country-to-currency";

countries.registerLocale(enLocale);

export type countryCode = string;

type CountryOption = {
  code: string;
  label: string;
  currency: string;
  flag: string;
};

const currencyByCountry = countryToCurrency as Record<string, string>;

const countryNames = countries.getNames("en", {
  select: "official",
});

export function getCurrencyForCountry(
  code: string
): string | undefined {
  return currencyByCountry[code];
}

function getFlag(code: string): string {
  return String.fromCodePoint(
    ...[...code].map(
      (character) => 127397 + character.charCodeAt(0)
    )
  );
}

function getCurrencySymbol(currency: string): string {
  try {
    return (
      new Intl.NumberFormat("en", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
      })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value ?? currency
    );
  } catch {
    return currency;
  }
}

const countryOptions: CountryOption[] = Object.entries(countryNames)
  .map(([code, label]) => {
    const currency = getCurrencyForCountry(code);

    if (!currency) {
      return null;
    }

    return {
      code,
      label,
      currency,
      flag: getFlag(code),
    };
  })
  .filter((country): country is CountryOption => country !== null)
  .sort((a, b) => a.label.localeCompare(b.label));

type Props = {
  value: countryCode;
  onChange: (country: countryCode) => void;
};

export default function CountryCurrencySelector({
  value,
  onChange,
}: Props) {
  return (
    <FormControl size="small" sx={{ minWidth: 280 }}>
      <Select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Select country and currency"
      >
        {countryOptions.map((country) => (
          <MenuItem key={country.code} value={country.code}>
            {country.flag} {country.label} — {country.currency} (
            {getCurrencySymbol(country.currency)})
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
