import type { AuditEntity } from "@skillmetry/core/types/admin";
import type { VersionedDoc } from "@skillmetry/core/types/authoring";

/** Draft and publish behaviour shared by the assessment and roadmap stores. */
export function useVersionedDocs<T extends { name: string }>(
  seed: VersionedDoc<T>[],
  entity: AuditEntity,
  isReady: (content: T) => boolean,
  keepValid: (next: T, previous: T) => T,
) {
  const docs = ref(structuredClone(seed)) as Ref<VersionedDoc<T>[]>;
  const find = (id: string) => docs.value.find((doc) => doc.id === id);
  const copy = <V>(value: V) => JSON.parse(JSON.stringify(value)) as V;

  const replace = (doc: VersionedDoc<T>) => {
    const index = docs.value.findIndex((item) => item.id === doc.id);
    docs.value[index] = doc;
  };

  const add = (content: T) => {
    const id = `${entity}-${Date.now()}`;
    docs.value.push({ id, versions: [{ number: 1, content }] });
    useAuditStore().record("created", entity, content.name || id);
    return id;
  };

  // Autosave runs on every keystroke, so the log gets one entry per editing session.
  const baselines = new Map<string, T>();

  const endEdit = (id: string) => {
    const doc = find(id);
    const before = baselines.get(id);
    baselines.delete(id);
    if (!doc || !before) return;
    const after = latest(doc).content;
    if (JSON.stringify(before) === JSON.stringify(after)) return;
    useAuditStore().record("updated", entity, after.name || id, before, after);
  };

  /** Published versions are immutable; only an unpublished latest version accepts content. */
  const saveContent = (id: string, content: T) => {
    const doc = find(id);
    if (!doc || latest(doc).publishedOn) return false;
    if (!baselines.has(id)) baselines.set(id, copy(latest(doc).content));
    latest(doc).content = keepValid(copy(content), latest(doc).content);
    return true;
  };

  const publish = (id: string) => {
    const doc = find(id);
    if (!doc || latest(doc).publishedOn || !isReady(latest(doc).content)) return false;
    endEdit(id);
    const next = publishLatest(doc, todayIso());
    replace(next);
    useAuditStore().record("published", entity, `${latest(next).content.name} v${latest(next).number}`);
    return true;
  };

  const startDraft = (id: string) => {
    const doc = find(id);
    if (!doc || !latest(doc).publishedOn) return;
    const next = newDraft(doc);
    replace(next);
    useAuditStore().record("created", entity, `${latest(next).content.name} v${latest(next).number}`);
  };

  return { docs, find, add, saveContent, publish, startDraft, endEdit };
}
