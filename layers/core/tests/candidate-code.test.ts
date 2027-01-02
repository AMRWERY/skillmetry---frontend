import assert from "node:assert/strict";
import { test } from "node:test";
import { candidateCode } from "../utils/candidate-code.ts";

test("shortens an account id into a readable candidate number", () =>
  assert.equal(candidateCode("1795cd09-f9a3-4ea6-9024-b80d44de6e97"), "TRN-1795CD"));
