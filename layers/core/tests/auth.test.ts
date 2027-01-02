import assert from "node:assert/strict";
import { test } from "node:test";
import { isEmail, isPassword, isWorkEmail } from "../utils/validate.ts";

test("email needs a dotted domain", () => {
  assert.equal(isEmail("layla@acme-eng.internal"), true);
  for (const bad of ["", "layla", "layla@acme", "a b@c.d"]) assert.equal(isEmail(bad), false);
});
test("password needs 8 characters", () => {
  assert.equal(isPassword("1234567"), false);
  assert.equal(isPassword("12345678"), true);
});

test("a candidate's email must be on the company domain", () => {
  assert.equal(isWorkEmail("layla@code95.com"), true);
  assert.equal(isWorkEmail("Layla@Code95.COM"), true);
  for (const bad of ["layla@gmail.com", "layla@code95.com.eg", "layla@sub.code95.com", "layla@notcode95.com", "@code95.com", ""])
    assert.equal(isWorkEmail(bad), false, bad);
});
