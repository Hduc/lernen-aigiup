import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { numberToGerman, germanToNumber } from "../lib/german-numbers.ts";

test("converts numbers to German cardinal words, including German compounds", () => {
  assert.equal(numberToGerman(0), "null");
  assert.equal(numberToGerman(1), "eins");
  assert.equal(numberToGerman(21), "einundzwanzig");
  assert.equal(numberToGerman(105), "einhundertfünf");
  assert.equal(numberToGerman(1234), "eintausendzweihundertvierunddreißig");
  assert.equal(numberToGerman(1_000_000), "eine Million");
  assert.equal(numberToGerman(2_000_001), "zwei Millionen eins");
  assert.equal(numberToGerman(-42), "minus zweiundvierzig");
});

test("parses German cardinal words to numbers", () => {
  assert.equal(germanToNumber("einundzwanzig"), 21);
  assert.equal(germanToNumber("einhundertfünf"), 105);
  assert.equal(germanToNumber("eintausendzweihundertvierunddreißig"), 1234);
  assert.equal(germanToNumber("eine Million zwei"), 1_000_002);
  assert.equal(germanToNumber("minus zweiundvierzig"), -42);
  assert.equal(germanToNumber("  DREI  "), 3);
});

test("rejects malformed words and values outside the supported safe range", () => {
  assert.throws(() => germanToNumber("haus"), /Zahlwort/);
  assert.throws(() => numberToGerman(1.5), /ganze Zahl/);
  assert.throws(() => numberToGerman(Number.MAX_SAFE_INTEGER + 1), /Bereich/);
});

test("plain navigation links keep dark readable text; filled CTAs keep white text", async () => {
  const source = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(source, /a\[class\*="hover:bg-"\]:not\(\[class\*="bg-"\]\)\s*\{\s*color:\s*var\(--color-text\)/);
  assert.match(source, /a\[class\*="bg-white"\]\s*\{\s*color:\s*var\(--color-text\) !important/);
  assert.match(source, /a\[class\*="bg-"\]:not\(\[class\*="bg-white"\]\)\s*\{\s*color:\s*#fff !important/);
  assert.match(source, /button\[class\*="bg-white"\]\s*\{\s*color:\s*var\(--color-text\) !important/);
  assert.match(source, /button\[class\*="bg-"\]:not\(\[class\*="bg-white"\]\)\s*\{\s*color:\s*#fff !important/);
});
