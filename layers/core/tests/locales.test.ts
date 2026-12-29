import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";

const keys = (value: object, prefix = ""): string[] =>
  Object.entries(value).flatMap(([key, child]) =>
    typeof child === "object" ? keys(child, `${prefix}${key}.`) : [prefix + key],
  );

for (const folder of ["apps/admin/app/i18n", "apps/web/app/i18n", "layers/core/i18n"]) {
  const load = (code: string) =>
    keys(JSON.parse(readFileSync(new URL(`../../../${folder}/locales/${code}.json`, import.meta.url), "utf8"))).sort();
  test(`${folder}: en and ar have the same keys`, () => assert.deepEqual(load("ar"), load("en")));
}
