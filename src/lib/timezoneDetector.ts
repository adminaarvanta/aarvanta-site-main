
const timezoneCountryMap: Record<string, string> = {
  "Asia/Calcutta": "IN",
  "Asia/Kolkata": "IN",
  "Europe/London": "GB",
  "Europe/Rome": "IT",
  "Asia/Karachi": "PK",
  "Africa/Lagos": "NG",
  "Africa/Johannesburg": "ZA",
  "Africa/Accra": "GH",
  "Africa/Nairobi": "KE",
};

export function detectCountryFromTimezone(): string {
  if (typeof Intl === "undefined") {
    return "GB";
  }

  const timezone =
    Intl.DateTimeFormat().resolvedOptions().timeZone;

  return timezoneCountryMap[timezone] ?? "GB";
}
