
export interface ExchangeRatesResponse {
  amount: number;
  base: string;
  date: string;
  rates: Record<string, number>;
}

export async function getExchangeRates(): Promise<ExchangeRatesResponse> {
  const response = await fetch("/api/exchange-rates");

  if (!response.ok) {
    throw new Error("Failed to fetch exchange rates");
  }

  return response.json();
}

export function convertFromGBP(
  amount: number,
  targetCurrency: string,
  rates: Record<string, number>
): number | null {
  if (targetCurrency === "GBP") {
    return amount;
  }

  const exchangeRate = rates[targetCurrency];

  if (typeof exchangeRate !== "number") {
    return null;
  }

  return amount * exchangeRate;
}

export function formatCurrency(
  amount: number,
  currency: string
): string {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}
