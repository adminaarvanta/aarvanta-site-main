import { detectCountryFromTimezone } from "./timezoneDetector";

const testCases = [
  ["Asia/Calcutta", "IN"],
  ["Asia/Kolkata", "IN"],
  ["Europe/London", "GB"],
  ["Europe/Rome", "IT"],
  ["Asia/Karachi", "PK"],
  ["Africa/Lagos", "NG"],
  ["Africa/Johannesburg", "ZA"],
  ["Africa/Accra", "GH"],
  ["Africa/Nairobi", "KE"],
];

console.log("Timezone detector test cases:");
console.log("Current system timezone:", Intl.DateTimeFormat().resolvedOptions().timeZone);
console.log("Current detected country:", detectCountryFromTimezone());