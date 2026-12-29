import type { Version, VersionedDoc } from "../types/authoring.ts";

export function latest<T>(doc: VersionedDoc<T>): Version<T> {
  return doc.versions[doc.versions.length - 1]!;
}

export function newDraft<T>(doc: VersionedDoc<T>): VersionedDoc<T> {
  const current = latest(doc);
  if (!current.publishedOn) return doc;
  // JSON, not structuredClone: the content may be a Vue reactive proxy.
  const content = JSON.parse(JSON.stringify(current.content)) as T;
  return { ...doc, versions: [...doc.versions, { number: current.number + 1, content }] };
}

export function publishLatest<T>(doc: VersionedDoc<T>, today: string): VersionedDoc<T> {
  const current = latest(doc);
  if (current.publishedOn) return doc;
  return { ...doc, versions: [...doc.versions.slice(0, -1), { ...current, publishedOn: today }] };
}

export function moveItem<T>(list: T[], index: number, delta: -1 | 1): T[] {
  const next = [...list];
  const target = index + delta;
  if (index < 0 || index >= list.length || target < 0 || target >= list.length) return next;
  [next[index], next[target]] = [next[target]!, next[index]!];
  return next;
}
