import type { AssessmentContent } from "@skillmetry/core/types/authoring";
import type { AssessmentDoc } from "~/types/assessments/assessment";

const AUTOSAVE_DELAY = 600;

export const useAssessmentStore = defineStore("assessment", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/admin/assessments`;
  const fail = useAdminFailure();
  // useRequestFetch sends the admin's cookie during server rendering.
  const request = useRequestFetch();
  const docs = ref<AssessmentDoc[]>([]);
  /** Why the last load or change failed; "" when it did not. */
  const failure = ref("");
  /** Editing is held back while a version is being published. */
  const publishing = ref(false);

  const find = (id: string) => docs.value.find((doc) => doc.id === id);
  const copy = <V>(value: V) => JSON.parse(JSON.stringify(value)) as V;

  const report = async (error: unknown) => {
    const result = await fail(error);
    if (!result.ok) failure.value = result.code;
  };

  const load = async () => {
    // Send what is still unsaved first, so the answer includes it.
    await autosave.flush();
    const mark = autosave.mark();
    try {
      const { assessments } = await request<{ assessments: AssessmentDoc[] }>(base);
      // What is on screen is newer than the answer for anything unsaved or typed meanwhile.
      docs.value = assessments.map((doc) =>
        autosave.has(doc.id) || autosave.changedSince(doc.id, mark) ? (find(doc.id) ?? doc) : doc,
      );
      if (!autosave.any()) failure.value = "";
    } catch (error) {
      await report(error);
    }
  };

  /** Published assessments not yet given to someone, under their published name. */
  const assignable = (givenIds: string[]) =>
    docs.value.flatMap((doc) => {
      const version = doc.versions.findLast((item) => item.publishedOn);
      return version && !givenIds.includes(doc.id) ? [{ id: doc.id, name: version.content.name }] : [];
    });

  const replace = (doc: AssessmentDoc) => {
    const index = docs.value.findIndex((item) => item.id === doc.id);
    if (index === -1) docs.value.push(doc);
    else docs.value[index] = doc;
  };

  const change = async (path: string, method: "POST" | "PUT", body?: object) => {
    try {
      const { assessment } = await $fetch<{ assessment: AssessmentDoc }>(`${base}${path}`, { method, body });
      failure.value = "";
      return assessment;
    } catch (error) {
      await report(error);
    }
  };

  const baselines = new Map<string, AssessmentContent>();
  const autosave = createAutosave<AssessmentContent>(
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

  /** Published versions are immutable; only an unpublished latest version accepts content. */
  const saveContent = (id: string, content: AssessmentContent) => {
    const doc = find(id);
    if (!doc || latest(doc).publishedOn) return false;
    const next = keepTimeLimit(copy(content), latest(doc).content);
    if (JSON.stringify(next) === JSON.stringify(latest(doc).content)) return true;
    if (!baselines.has(id)) baselines.set(id, copy(latest(doc).content));
    latest(doc).content = next;
    autosave.touch(id);
    return true;
  };

  /** Saves what is waiting and logs one entry per editing session. */
  const endEdit = async (id: string) => {
    await autosave.flush();
    if (autosave.has(id)) return;
    const doc = find(id);
    const before = baselines.get(id);
    baselines.delete(id);
    if (!doc || !before) return;
    const after = latest(doc).content;
    useAuditStore().record("updated", "assessment", after.name || id, before, after);
  };

  const create = async () => {
    const doc = await atLeast(change("", "POST"));
    if (!doc) return;
    replace(doc);
    useAuditStore().record("created", "assessment", doc.id);
    return doc.id;
  };

  const log = (action: "created" | "published", doc: AssessmentDoc) =>
    useAuditStore().record(action, "assessment", `${latest(doc).content.name} v${latest(doc).number}`);

  const publish = async (id: string) => {
    const doc = find(id);
    if (!doc || latest(doc).publishedOn || publishing.value) return false;
    publishing.value = true;
    try {
      await endEdit(id);
      if (autosave.has(id)) return false;
      const next = await atLeast(change(`/${id}/publish`, "POST"));
      if (!next) return false;
      replace(next);
      log("published", next);
      return true;
    } finally {
      publishing.value = false;
    }
  };

  const startDraft = async (id: string) => {
    const next = await atLeast(change(`/${id}/drafts`, "POST"));
    if (!next) return;
    replace(next);
    log("created", next);
  };

  const setDefault = async (id: string) => {
    const next = await atLeast(change(`/${id}/default`, "PUT", {}));
    if (next) docs.value = docs.value.map((doc) => ({ ...doc, isDefault: doc.id === id }));
  };

  return { assignable, docs, failure, publishing, hasUnsaved: () => autosave.any(), flush: () => autosave.flush(), find, load, create, saveContent, publish, startDraft, endEdit, setDefault };
});
