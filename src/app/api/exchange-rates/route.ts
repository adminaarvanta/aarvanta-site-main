
const FRANKFURTER_URL =
  "https://api.frankfurter.dev/v1/latest?base=GBP";

export const revalidate = 21600; // 6 hours

export async function GET() {
  try {
    const response = await fetch(FRANKFURTER_URL, {
      next: {
        revalidate: 21600,
      },
    });

    if (!response.ok) {
      throw new Error(
        `Frankfurter API error: ${response.status}`
      );
    }

    const data = await response.json();

    return Response.json(data, {
      headers: {
        "Cache-Control":
          "public, s-maxage=21600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Exchange rate fetch failed:", error);

    return Response.json(
      {
        error: "Unable to retrieve exchange rates",
      },
      {
        status: 502,
      }
    );
  }
}

// if bugs are related to the Frankfurter API, consider switching to another API like exchangerate.host or openexchangerates.org. this is open-source and has no API key. so this is best for now. but if it fails, we can switch to another API.