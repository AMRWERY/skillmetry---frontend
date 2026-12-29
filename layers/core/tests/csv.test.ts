import assert from "node:assert/strict";
import { test } from "node:test";
import { toCsv } from "../utils/csv.ts";

const body = (cell: string | number | null) => toCsv(["h"], [[cell]]).slice("\uFEFFh\r\n".length);
test("starts with a BOM and keeps Arabic", () => assert.equal(toCsv(["الاسم"], []), "\uFEFFالاسم"));
test("quotes commas, quotes and newlines", () => assert.equal(body('a,"b"\nc'), '"a,""b""\nc"'));
test("neutralises formulas", () => {
  for (const bad of ["=1+1", "+1", "-1", "@x"]) assert.equal(body(bad), `'${bad}`);
});
test("numbers and empties stay plain", () => {
  assert.equal(body(-5), "-5");
  assert.equal(body(null), "");
});
