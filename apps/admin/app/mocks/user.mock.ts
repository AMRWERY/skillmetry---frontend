// Fictional sample data. Replace with users.api.ts once the backend endpoint exists.
import type { StaffUser } from "@skillmetry/core/types/admin";

const user = (
  id: string,
  name: string,
  email: string,
  role: StaffUser["role"],
  rest: Partial<StaffUser> = {},
): StaffUser => ({
  id,
  name,
  email: `${email}@acme-eng.internal`,
  role,
  status: "active",
  invite: "accepted",
  lastSignIn: "2026-12-28",
  ...rest,
});

export const staffUsers: StaffUser[] = [
  user("U-01", "Amr Mohamed", "amr.mohamed", "admin", { lastSignIn: "2026-12-29" }),
  user("U-02", "Samir Aziz", "samir.aziz", "admin", { lastSignIn: "2026-12-20" }),
  user("U-03", "Karim Haddad", "karim.haddad", "evaluator"),
  user("U-04", "Nadia Mansour", "nadia.mansour", "trainee"),
  user("U-05", "Tariq Al-Harbi", "tariq.alharbi", "trainee"),
  user("U-06", "Youssef Benali", "youssef.benali", "trainee", { invite: "pending", lastSignIn: undefined }),
  user("U-07", "Hana Saleh", "hana.saleh", "evaluator", { invite: "expired", lastSignIn: undefined }),
  user("U-08", "Former Member", "former", "evaluator", { status: "deactivated", lastSignIn: "2026-10-02" }),
];
