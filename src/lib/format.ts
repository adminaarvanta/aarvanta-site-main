/** "15 May 2026" style dates, fixed to UTC so server and client agree. */
export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
