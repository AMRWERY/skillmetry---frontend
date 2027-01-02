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

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Candidates register and sign in with their company address only. */
export function isWorkEmail(value: string): boolean {
  return isEmail(value) && value.toLowerCase().endsWith("@code95.com");
}

export function isPassword(value: string): boolean {
  return value.length >= 8;
}

/** False for a cleared number field, which arrives as "" or NaN. */
export function isPositive(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}
