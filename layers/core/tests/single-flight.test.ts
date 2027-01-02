import assert from "node:assert/strict";
import { test } from "node:test";
import { singleFlight } from "../utils/single-flight.ts";

const deferred = () => {
  let done!: () => void;
  const promise = new Promise<void>((resolve) => (done = resolve));
  return { promise, done };
};

test("reports what is running, and ignores a second press until it has finished", async () => {
  const seen: string[] = [];
  const run = singleFlight((key) => seen.push(key));
  const first = deferred();
  let calls = 0;
  const work = () => (calls++, first.promise);
  const running = run("save", work);
  await run("save", work);
  await run("publish", work);
  assert.equal(calls, 1);
  first.done();
  await running;
  assert.deepEqual(seen, ["save", ""]);
});

test("is free again after a failure", async () => {
  const seen: string[] = [];
  const run = singleFlight((key) => seen.push(key));
  await assert.rejects(run("save", async () => {
    throw new Error("no");
  }));
  await run("save", async () => {});
  assert.deepEqual(seen, ["save", "", "save", ""]);
});
