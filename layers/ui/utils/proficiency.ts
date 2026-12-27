import type { ProficiencyBand, Tone } from "../types/proficiency";

/** Bands from docs/01-product-requirements.md §7.5. */
export function proficiencyBand(score: number): ProficiencyBand {
  if (score >= 90) return "advanced";
  if (score >= 75) return "intermediate";
  if (score >= 60) return "juniorReady";
  if (score >= 40) return "basic";
  return "beginner";
}

export function proficiencyTone(score: number): Tone {
  if (score >= 60) return "success";
  if (score >= 40) return "warning";
  return "danger";
}

export const toneTextClass: Record<Tone, string> = {
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  info: "text-info",
  neutral: "text-content-secondary",
};

export function percentOf(part: number, total: number): number {
  return total ? Math.round((part / total) * 100) : 0;
}
