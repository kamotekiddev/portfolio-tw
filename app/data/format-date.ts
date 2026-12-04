/** "Dec 2, 2026" from an ISO date ("2026-12-02"), read in UTC so the day never shifts. */
export function formatShortDate(isoDate: string): string {
   return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
   }).format(new Date(`${isoDate}T00:00:00.000Z`));
}
