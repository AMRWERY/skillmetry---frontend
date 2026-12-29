import type { Page } from "../types/admin.ts";

export function paginate<T>(list: T[], page: number, size: number): Page<T> {
  const pages = Math.max(1, Math.ceil(list.length / size));
  const current = Math.min(Math.max(1, page), pages);
  return { rows: list.slice((current - 1) * size, current * size), page: current, pages };
}
