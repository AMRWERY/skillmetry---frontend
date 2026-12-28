/** "18m ago", "1h ago", "yesterday" in the given locale, with Latin digits. */
export function formatAge(minutes: number, locale: string): string {
  const format = new Intl.RelativeTimeFormat(`${locale}-u-nu-latn`, {
    style: "narrow",
    numeric: "auto",
  });
  if (minutes < 60) return format.format(-minutes, "minute");
  if (minutes < 1440) return format.format(-Math.round(minutes / 60), "hour");
  return format.format(-Math.round(minutes / 1440), "day");
}
