import type { RoadmapContent } from "@skillmetry/core/types/authoring";
import type { RoadmapDoc } from "~/types/learning/roadmap";

const AUTOSAVE_DELAY = 600;

export const useRoadmapStore = defineStore("roadmap", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/admin/roadmaps`;
  const fail = useAdminFailure();
  const docs = ref<RoadmapDoc[]>([]);
  /** Why the last load or change failed; "" when it did not. */
  const failure = ref("");
  const find = (id: string) => docs.value.find((doc) => doc.id === id);
  const copy = <V>(value: V) => JSON.parse(JSON.stringify(value)) as V;

  const report = async (error: unknown) => {
    const result = await fail(error);
    if (!result.ok) failure.value = result.code;
  };

  const replace = (doc: RoadmapDoc) => {
    const index = docs.value.findIndex((item) => item.id === doc.id);
    if (index === -1) docs.value.push(doc);
    else docs.value[index] = doc;
  };

  const change = async (path: string, method: "POST" | "PUT", body?: object) => {
    try {
      const { roadmap } = await $fetch<{ roadmap: RoadmapDoc }>(`${base}${path}`, { method, body });
      failure.value = "";
      return roadmap;
    } catch (error) {
      await report(error);
    }
  };

  const autosave = createAutosave<RoadmapContent>(
    (id) => {
      const doc = find(id);
      return doc && latest(doc).content;
    },
    async (id, content) => {
      const saved = await change(`/${id}`, "PUT", { content });
      // Published elsewhere: this text can no longer be saved, so stop trying.
      if (!saved && failure.value === "LOCKED") autosave.discard(id);
      return !!saved;
    },
    AUTOSAVE_DELAY,
  );

  const load = async () => {
    await autosave.flush();
    const mark = autosave.mark();
    try {
      const { roadmaps } = await $fetch<{ roadmaps: RoadmapDoc[] }>(base);
      // What is on screen is newer than the answer for anything unsaved or typed meanwhile.
      docs.value = roadmaps.map((doc) =>
        autosave.has(doc.id) || autosave.changedSince(doc.id, mark) ? (find(doc.id) ?? doc) : doc,
      );
      if (!autosave.any()) failure.value = "";
    } catch (error) {
      await report(error);
    }
  };

  const create = async () => {
    const doc = await atLeast(change("", "POST"));
    if (!doc) return;
    replace(doc);
    return doc.id;
  };

  const saveContent = (id: string, content: RoadmapContent) => {
    const doc = find(id);
    if (!doc || latest(doc).publishedOn) return false;
    const next = keepEffort(copy(content), latest(doc).content);
    if (JSON.stringify(next) === JSON.stringify(latest(doc).content)) return true;
    latest(doc).content = next;
    autosave.touch(id);
    return true;
  };

  const publish = async (id: string) => {
    await autosave.flush();
    if (autosave.has(id)) return false;
    const next = await atLeast(change(`/${id}/publish`, "POST"));
    if (next) replace(next);
    return !!next;
  };

  const startDraft = async (id: string) => {
    const next = await atLeast(change(`/${id}/drafts`, "POST"));
    if (next) replace(next);
  };

  const setDefault = async (id: string) => {
    const next = await atLeast(change(`/${id}/default`, "PUT", {}));
    if (next) docs.value = docs.value.map((doc) => ({ ...doc, isDefault: doc.id === id }));
  };

  return { docs, failure, find, load, create, saveContent, publish, startDraft, setDefault, hasUnsaved: () => autosave.any(), flush: () => autosave.flush() };
});
