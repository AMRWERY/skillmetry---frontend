/** "Dec 23, 2026" in the given locale, with Latin digits. Dates are calendar days, so UTC. */
export function formatDate(isoDate: string, locale: string): string {
  return new Intl.DateTimeFormat(`${locale}-u-nu-latn`, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}