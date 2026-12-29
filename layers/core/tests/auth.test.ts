import assert from "node:assert/strict";
import { test } from "node:test";
import { isEmail, isPassword, matchesAccount } from "../utils/validate.ts";

test("email needs a dotted domain", () => {
  assert.equal(isEmail("layla@acme-eng.internal"), true);
  for (const bad of ["", "layla", "layla@acme", "a b@c.d"]) assert.equal(isEmail(bad), false);
});
test("password needs 8 characters", () => {
  assert.equal(isPassword("1234567"), false);
  assert.equal(isPassword("12345678"), true);
});

test("only the demo account signs in", () => {
  const account = { email: "amr@acme-eng.internal", password: "Secret123" };
  assert.equal(matchesAccount(account, "  AMR@acme-eng.internal ", "Secret123"), true);
  assert.equal(matchesAccount(account, "amr@acme-eng.internal", "secret123"), false);
  assert.equal(matchesAccount(account, "other@acme-eng.internal", "Secret123"), false);
});
