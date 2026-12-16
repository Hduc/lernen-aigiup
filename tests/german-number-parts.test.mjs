import test from "node:test";
import assert from "node:assert/strict";
import { numberToGerman, numberToGermanParts } from "../lib/german-numbers.ts";

test("converts all numbers from ten through nineteen to German teen words", () => {
  assert.deepEqual(Array.from({ length: 10 }, (_, i) => numberToGerman(i + 10)), [
    "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn",
  ]);
  assert.deepEqual(numberToGermanParts(15), [{ text: "fünfzehn", kind: "rest" }]);
});

test("renders hundreds in separately colored German morpheme parts", async () => {
  const source = await (await import("node:fs/promises")).readFile(new URL("../app/numbers/page.tsx", import.meta.url), "utf8");
  assert.match(source, /numberToGermanParts/);
  assert.match(source, /data-number-part=/);
  assert.match(source, /text-\[#365b45\]/);
  assert.match(source, /text-\[#b34a3c\]/);
  assert.deepEqual(numberToGermanParts(101), [{ text: "einhundert", kind: "hundreds" }, { text: "eins", kind: "rest" }]);
});
