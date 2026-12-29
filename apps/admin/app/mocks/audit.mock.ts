// Fictional sample data. Replace with audit.api.ts once the backend endpoint exists.
import type { AuditAction, AuditEntity, AuditEntry } from "@skillmetry/core/types/admin";

const amr = "Amr Mohamed";
const karim = "Karim Haddad";
const samir = "Samir Aziz";

type Seed = [string, AuditAction, AuditEntity, string];

const seeds: Seed[] = [
  [amr, "published", "assessment", "Onboarding Assessment v1"],
  [amr, "published", "roadmap", "Vue & Nuxt Foundations v1"],
  [karim, "published", "review", "Nadia Mansour · Quiz: Pinia Stores"],
  [samir, "invited", "user", "youssef.benali@acme-eng.internal"],
  [samir, "invited", "user", "hana.saleh@acme-eng.internal"],
  [samir, "deactivated", "user", "Former Member"],
  [amr, "created", "skill", "Vitest & Component Testing"],
  [amr, "updated", "skill", "Pinia State Management"],
  [amr, "created", "question", "Rollback a failed update"],
  [amr, "published", "question", "Rollback a failed update"],
  [karim, "published", "review", "Nadia Mansour · Lab 04"],
  [karim, "published", "review", "Nadia Mansour · TypeScript Generics"],
  [amr, "archived", "question", "Options API lifecycle"],
  [amr, "statusChanged", "question", "Explain SSR hydration"],
  [amr, "updated", "assessment", "Foundations Check"],
  [amr, "updated", "roadmap", "Nuxt Advanced"],
  [samir, "roleChanged", "user", "Karim Haddad"],
  [samir, "inviteResent", "user", "hana.saleh@acme-eng.internal"],
  [amr, "updated", "settings", "Organization"],
  [karim, "published", "review", "Tariq Al-Harbi · Slots & Emits"],
  [amr, "created", "assessment", "Foundations Check"],
  [amr, "created", "roadmap", "Nuxt Advanced"],
  [samir, "reactivated", "user", "Karim Haddad"],
];

const seeded: AuditEntry[] = seeds.map(([actor, action, entity, target], index) => ({
  id: `log-${index}`,
  at: new Date(Date.UTC(2026, 11, 27 - index, 9 + (index % 8), 15)).toISOString(),
  actor,
  action,
  entity,
  target,
  requestId: `req-${(48213 + index * 977).toString(16)}`,
}));

export const auditEntries: AuditEntry[] = [
  {
    id: "log-score",
    at: "2026-12-28T11:20:00.000Z",
    actor: karim,
    action: "updated",
    entity: "review",
    target: "Claire Moreau · Watchers Quiz score",
    requestId: "req-a91f",
    before: { score: 34 },
    after: { score: 38 },
  },
  {
    id: "log-recommendation",
    at: "2026-12-28T10:05:00.000Z",
    actor: amr,
    action: "updated",
    entity: "review",
    target: "Nadia Mansour · recommendation override",
    requestId: "req-a90c",
    before: { stage: "Vue 3 Core" },
    after: { stage: "Nuxt 3 SSR", reason: "Strong practical evidence" },
  },
  ...seeded,
];
