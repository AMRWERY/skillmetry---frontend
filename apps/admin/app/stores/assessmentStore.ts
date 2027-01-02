import type { AssessmentContent } from "@skillmetry/core/types/authoring";
import type { AssessmentDoc } from "~/types/assessment";

const AUTOSAVE_DELAY = 600;

export const useAssessmentStore = defineStore("assessment", () => {
  const base = `${useRuntimeConfig().public.apiBaseUrl}/admin/assessments`;
  const fail = useAdminFailure();
  // useRequestFetch sends the admin's cookie during server rendering.
  const request = useRequestFetch();
  const docs = ref<AssessmentDoc[]>([]);
  /** Why the last load or change failed; "" when it did not. */
  const failure = ref("");

  const find = (id: string) => docs.value.find((doc) => doc.id === id);
  const copy = <V>(value: V) => JSON.parse(JSON.stringify(value)) as V;

  const report = async (error: unknown) => {
    const result = await fail(error);
    if (!result.ok) failure.value = result.code;
  };

  const load = async () => {
    // Anything still waiting to be saved would otherwise be overwritten.
    await flush();
    try {
      docs.value = (await request<{ assessments: AssessmentDoc[] }>(base)).assessments;
      failure.value = "";
    } catch (error) {
      await report(error);
    }
  };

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

  // Autosave runs on every keystroke: wait for a pause, and send one change at a time.
  const pending = new Map<string, ReturnType<typeof setTimeout>>();
  const baselines = new Map<string, AssessmentContent>();
  let queue: Promise<unknown> = Promise.resolve();

  const push = (id: string) => {
    clearTimeout(pending.get(id));
    pending.delete(id);
    const doc = find(id);
    if (doc) {
      const content = copy(latest(doc).content);
      queue = queue.then(() => change(`/${id}`, "PUT", { content }));
    }
    return queue;
  };
  const flush = () => {
    for (const id of [...pending.keys()]) void push(id);
    return queue;
  };

  /** Published versions are immutable; only an unpublished latest version accepts content. */
  const saveContent = (id: string, content: AssessmentContent) => {
    const doc = find(id);
    if (!doc || latest(doc).publishedOn) return false;
    const next = keepTimeLimit(copy(content), latest(doc).content);
    if (JSON.stringify(next) === JSON.stringify(latest(doc).content)) return true;
    if (!baselines.has(id)) baselines.set(id, copy(latest(doc).content));
    latest(doc).content = next;
    clearTimeout(pending.get(id));
    pending.set(id, setTimeout(() => push(id), AUTOSAVE_DELAY));
    return true;
  };

  /** Saves what is waiting and logs one entry per editing session. */
  const endEdit = async (id: string) => {
    if (pending.has(id)) await push(id);
    const doc = find(id);
    const before = baselines.get(id);
    baselines.delete(id);
    if (!doc || !before) return;
    const after = latest(doc).content;
    useAuditStore().record("updated", "assessment", after.name || id, before, after);
  };

  const create = async () => {
    const doc = await change("", "POST");
    if (!doc) return;
    replace(doc);
    useAuditStore().record("created", "assessment", doc.id);
    return doc.id;
  };

  const log = (action: "created" | "published", doc: AssessmentDoc) =>
    useAuditStore().record(action, "assessment", `${latest(doc).content.name} v${latest(doc).number}`);

  const publish = async (id: string) => {
    const doc = find(id);
    if (!doc || latest(doc).publishedOn) return false;
    await endEdit(id);
    await queue;
    if (failure.value) return false;
    const next = await change(`/${id}/publish`, "POST");
    if (!next) return false;
    replace(next);
    log("published", next);
    return true;
  };

  const startDraft = async (id: string) => {
    const next = await change(`/${id}/drafts`, "POST");
    if (!next) return;
    replace(next);
    log("created", next);
  };

  const setDefault = async (id: string) => {
    const next = await change(`/${id}/default`, "PUT", {});
    if (next) docs.value = docs.value.map((doc) => ({ ...doc, isDefault: doc.id === id }));
  };

  return { docs, failure, find, load, create, saveContent, publish, startDraft, endEdit, setDefault };
});
