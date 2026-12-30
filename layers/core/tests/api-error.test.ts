import assert from "node:assert/strict";
import { test } from "node:test";
import { apiFailure, authErrorKey, newPasswordErrorKey } from "../utils/api-error.ts";

test("keeps the server's code and field errors", () =>
  assert.deepEqual(apiFailure({ data: { code: "VALIDATION", fieldErrors: { name: "x" } } }), {
    code: "VALIDATION",
    fieldErrors: { name: "x" },
  }));
test("no server answer is not a wrong password", () => {
  for (const error of [new TypeError("fetch failed"), { data: "Bad Gateway" }, undefined])
    assert.equal(apiFailure(error).code, "UNREACHABLE");
  assert.equal(authErrorKey("UNREACHABLE"), "auth.unreachable");
});
test("each failure has its own message", () => {
  assert.equal(authErrorKey("INVALID_CREDENTIALS"), "auth.signIn.refused");
  assert.equal(authErrorKey("EMAIL_TAKEN"), "auth.emailTaken");
  assert.equal(authErrorKey("RATE_LIMITED"), "auth.rateLimited");
  assert.equal(authErrorKey("INTERNAL"), "auth.genericError");
});
test("a refused new password says why", () => {
  assert.equal(newPasswordErrorKey({ code: "PASSWORD_UNCHANGED" }), "auth.change.same");
  assert.equal(newPasswordErrorKey({ code: "VALIDATION", fieldErrors: { password: "x" } }), "auth.passwordTooLong");
  assert.equal(newPasswordErrorKey({ code: "UNREACHABLE" }), "auth.unreachable");
});
