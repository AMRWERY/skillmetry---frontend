import assert from "node:assert/strict";
import { test } from "node:test";
import { avatarProblem, isValidName } from "../utils/profile.ts";

test("a name needs 2 to 60 characters, not counting outer spaces", () => {
  assert.equal(isValidName("Nadia"), true);
  assert.equal(isValidName("  A  "), false);
  assert.equal(isValidName("x".repeat(61)), false);
});

test("only png, jpeg and webp images up to 10 MB are accepted", () => {
  assert.equal(avatarProblem("image/png", 10 * 1024 * 1024), null);
  assert.equal(avatarProblem("image/svg+xml", 1000), "type");
  assert.equal(avatarProblem("image/jpeg", 10 * 1024 * 1024 + 1), "size");
});
