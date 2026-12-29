import type { InviteIssue, StaffUser, UserChange, UserGuard } from "../types/admin.ts";
import { isEmail } from "./validate.ts";

const isActiveAdmin = (user: StaffUser) =>
  user.role === "admin" && user.status === "active" && user.invite === "accepted";

export function userGuard(
  users: StaffUser[],
  id: string,
  change: UserChange,
  selfId: string,
): UserGuard {
  const target = users.find((user) => user.id === id);
  if (!target) return null;
  if (id === selfId && change.status === "deactivated") return "self";
  const losesAdmin = isActiveAdmin(target) && !isActiveAdmin({ ...target, ...change });
  if (losesAdmin && users.filter(isActiveAdmin).length === 1) return "lastAdmin";
  return null;
}

export function inviteIssues(
  input: { name: string; email: string },
  users: StaffUser[],
): InviteIssue[] {
  const issues: InviteIssue[] = [];
  const email = input.email.trim().toLowerCase();
  if (!input.name.trim()) issues.push("name");
  if (!isEmail(email)) issues.push("email");
  else if (users.some((user) => user.email.toLowerCase() === email)) issues.push("duplicate");
  return issues;
}
