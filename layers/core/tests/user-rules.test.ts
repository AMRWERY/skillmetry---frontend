import assert from "node:assert/strict";
import { test } from "node:test";
import { inviteIssues, userGuard } from "../utils/user-rules.ts";
import type { StaffUser } from "../types/admin.ts";

const user = (id: string, over: Partial<StaffUser> = {}): StaffUser =>
  ({ id, name: id, email: `${id}@acme-eng.internal`, role: "admin", status: "active", invite: "accepted", ...over });
const users = [user("u1", { email: "layla@acme-eng.internal" }), user("u2", { role: "evaluator" }), user("u3", { invite: "pending" })];

test("the last active admin cannot be demoted", () =>
  assert.equal(userGuard(users, "u1", { role: "evaluator" }, "u1"), "lastAdmin"));
test("you cannot deactivate yourself", () =>
  assert.equal(userGuard(users, "u1", { status: "deactivated" }, "u1"), "self"));
test("another user can be deactivated", () =>
  assert.equal(userGuard(users, "u2", { status: "deactivated" }, "u1"), null));
test("a duplicate email is refused whatever its case", () =>
  assert.deepEqual(inviteIssues({ name: "X", email: "  LAYLA@acme-eng.internal " }, users), ["duplicate"]));
