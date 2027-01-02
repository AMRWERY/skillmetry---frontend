import assert from "node:assert/strict";
import { test } from "node:test";
import { atLeast, SPINNER_MS } from "../utils/at-least.ts";

const timed = async (run: () => Promise<unknown>) => {
  const from = performance.now();
  await run().catch(() => {});
  return performance.now() - from;
};

test("a spinner stays for two to three seconds", () => {
  assert.ok(SPINNER_MS >= 2000 && SPINNER_MS <= 3000);
});

test("holds back a quick answer, and keeps its value", async () => {
  let value: string | undefined;
  const took = await timed(async () => (value = await atLeast(Promise.resolve("done"), 60)));
  assert.ok(took >= 55, `took ${took}`);
  assert.equal(value, "done");
});

test("holds back a quick failure too, and still fails", async () => {
  const took = await timed(() => atLeast(Promise.reject(new Error("no")), 60));
  assert.ok(took >= 55, `took ${took}`);
  await assert.rejects(atLeast(Promise.reject(new Error("no")), 1), /no/);
});

test("adds nothing to a slow answer", async () => {
  const slow = new Promise((resolve) => setTimeout(resolve, 120));
  assert.ok((await timed(() => atLeast(slow, 60))) < 175);
});
