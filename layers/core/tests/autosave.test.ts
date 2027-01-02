import assert from "node:assert/strict";
import { test } from "node:test";
import { createAutosave } from "../utils/autosave.ts";

const setup = (delay = 10_000) => {
  const values: Record<string, string> = { a: "one" };
  const sent: string[] = [];
  const server = { up: true, onSave: () => {} };
  const autosave = createAutosave<string>(
    (id) => values[id],
    async (_id, value) => {
      server.onSave();
      if (server.up) sent.push(value);
      return server.up;
    },
    delay,
  );
  return { values, sent, server, autosave };
};

test("a failed save is kept and sent again", async () => {
  const { sent, server, autosave } = setup();
  server.up = false;
  autosave.touch("a");
  await autosave.flush();
  assert.equal(autosave.has("a"), true);
  server.up = true;
  await autosave.flush();
  assert.deepEqual(sent, ["one"]);
  assert.equal(autosave.has("a"), false);
});

test("a change made while saving is not forgotten", async () => {
  const { values, sent, server, autosave } = setup();
  server.onSave = () => {
    values.a = "two";
    server.onSave = () => {};
  };
  autosave.touch("a");
  await autosave.flush();
  assert.equal(autosave.has("a"), true);
  await autosave.flush();
  assert.deepEqual(sent, ["one", "two"]);
  assert.equal(autosave.any(), false);
});

test("remembers what was changed since a load began, even if already saved", async () => {
  const { autosave } = setup();
  const mark = autosave.mark();
  autosave.touch("a");
  await autosave.flush();
  assert.equal(autosave.changedSince("a", mark), true);
  assert.equal(autosave.changedSince("a", autosave.mark()), false);
});

test("saves once after a pause in typing", async () => {
  const { values, sent, autosave } = setup(5);
  autosave.touch("a");
  values.a = "two";
  autosave.touch("a");
  await new Promise((resolve) => setTimeout(resolve, 30));
  assert.deepEqual(sent, ["two"]);
});

test("a discarded change is not sent", async () => {
  const { sent, autosave } = setup();
  autosave.touch("a");
  autosave.discard("a");
  await autosave.flush();
  assert.deepEqual(sent, []);
});
