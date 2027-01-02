import assert from "node:assert/strict";
import { test } from "node:test";
import { errorKind } from "../utils/error-page.ts";

test("each status has its own explanation, and the rest share one", () => {
  assert.equal(errorKind(401), "unauthenticated");
  assert.equal(errorKind(403), "forbidden");
  assert.equal(errorKind(404), "notFound");
  assert.equal(errorKind(500), "failed");
  assert.equal(errorKind(undefined), "failed");
});
