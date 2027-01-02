import type { AuditAction, AuditEntity, AuditEntry } from "@skillmetry/core/types/admin";
import { auditEntries } from "~/mocks/audit.mock";

export const useAuditStore = defineStore("audit", () => {
  const entries = ref<AuditEntry[]>(structuredClone(auditEntries));

  // A copy, so later edits to the live object do not rewrite history.
  const snapshot = (value?: object) =>
    value && (JSON.parse(JSON.stringify(value)) as Record<string, unknown>);

  const record = (
    action: AuditAction,
    entity: AuditEntity,
    target: string,
    before?: object,
    after?: object,
  ) => {
    const stamp = Date.now();
    entries.value.unshift({
      id: `log-${stamp}-${entries.value.length}`,
      at: new Date(stamp).toISOString(),
      actor: useAuthStore().user?.name ?? "",
      action,
      entity,
      target,
      requestId: `req-${stamp.toString(16).slice(-6)}`,
      before: snapshot(before),
      after: snapshot(after),
    });
  };

  return { entries, record };
});
