import assert from "node:assert/strict";
import { test } from "node:test";
import { isEmail, isPassword } from "../utils/validate.ts";

test("email needs a dotted domain", () => {
  assert.equal(isEmail("layla@acme-eng.internal"), true);
  for (const bad of ["", "layla", "layla@acme", "a b@c.d"]) assert.equal(isEmail(bad), false);
});
test("password needs 8 characters", () => {
  assert.equal(isPassword("1234567"), false);
  assert.equal(isPassword("12345678"), true);
});
