import assert from "node:assert/strict";
import { test } from "node:test";
import { magnetOffset, tiltAngles } from "../utils/interactions.ts";

test("a card tilts toward the pointer and not at all from its centre", () => {
  assert.deepEqual(tiltAngles(180, 100, 360, 200), { x: 0, y: 0 });
  assert.deepEqual(tiltAngles(360, 0, 360, 200), { x: 4, y: 4 });
  assert.deepEqual(tiltAngles(0, 200, 360, 200), { x: -4, y: -4 });
});

test("large cards tilt less, so their edges move no further than a small card's", () => {
  assert.equal(tiltAngles(1440, 0, 1440, 200).x, 1);
  assert.equal(tiltAngles(360, 0, 360, 800).y, 1);
});

test("a button follows the pointer a little, up to a limit", () => {
  assert.equal(magnetOffset(10), 2.8);
  assert.equal(magnetOffset(500), 10);
  assert.equal(magnetOffset(-500), -10);
});
