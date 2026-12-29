import assert from "node:assert/strict";
import { test } from "node:test";
import { latest, moveItem, newDraft, publishLatest } from "../utils/versioning.ts";

const doc = { id: "d", versions: [{ number: 1, content: { name: "A" }, publishedOn: "2026-12-01" }] };
test("a new draft copies the published version", () => {
  const next = newDraft(doc);
  latest(next).content.name = "B";
  assert.equal(latest(next).number, 2);
  assert.equal(next.versions[0]!.content.name, "A");
});
test("a second draft is not added", () => assert.equal(newDraft(newDraft(doc)).versions.length, 2));
test("publishing keeps the first date", () => assert.equal(latest(publishLatest(doc, "2030-01-01")).publishedOn, "2026-12-01"));
test("moving past an end changes nothing", () => assert.deepEqual(moveItem([1, 2], 0, -1), [1, 2]));
test("moves an item down", () => assert.deepEqual(moveItem([1, 2, 3], 0, 1), [2, 1, 3]));
