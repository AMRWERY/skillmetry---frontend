import assert from "node:assert/strict";
import { test } from "node:test";
import { paginate } from "../utils/paginate.ts";

const list = [1, 2, 3, 4, 5];
test("returns one page", () => assert.deepEqual(paginate(list, 2, 2), { rows: [3, 4], page: 2, pages: 3 }));
test("clamps a page past the end", () => assert.deepEqual(paginate(list, 9, 2), { rows: [5], page: 3, pages: 3 }));
test("an empty list has one empty page", () => assert.deepEqual(paginate([], 1, 10), { rows: [], page: 1, pages: 1 }));
