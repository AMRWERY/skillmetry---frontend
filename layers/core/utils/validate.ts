/** http or https with a dotted host; rejects javascript: and other schemes. */
export function isWebUrl(value: string): boolean {
  return /^https?:\/\/[^\s/]+\.[^\s]+$/.test(value);
}

/** YYYY-MM-DD */
export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function isTodayOrLater(date: string, today: string): boolean {
  return date !== "" && date >= today;
}
