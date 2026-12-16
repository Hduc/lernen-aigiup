import test from "node:test";
import assert from "node:assert/strict";
import { parseVocabularyCsv } from "../lib/vocabulary-csv.ts";

test("parses quoted CSV fields and returns normalized vocabulary rows", () => {
  const csv = 'german,translation,example,level,published\nHaus,"ngôi nhà, căn hộ","Das Haus, ist groß.",A0,true';
  assert.deepEqual(parseVocabularyCsv(csv), [{ german: "Haus", translation: "ngôi nhà, căn hộ", example: "Das Haus, ist groß.", level: "A0", published: true }]);
});

test("rejects invalid levels, missing translations, malformed CSV, and oversized imports", () => {
  assert.throws(() => parseVocabularyCsv("german,translation,example,level,published\nHaus,,Test,A0,true"), /dòng 2/i);
  assert.throws(() => parseVocabularyCsv("german,translation,example,level,published\nHaus,nhà,Test,C1,true"), /dòng 2/i);
  assert.throws(() => parseVocabularyCsv('german,translation,level\n"Haus,nhà,A0'), /CSV/i);
  assert.throws(() => parseVocabularyCsv("german,translation,example,level,published\n" + "Haus,nhà,Test,A0,true\n".repeat(5001)), /5[.]000/i);
});

test("admin CRUD is guarded by verified owner email in the PocketBase schema", async () => {
  const { readFile } = await import("node:fs/promises");
  const { resolve } = await import("node:path");
  const schema = JSON.parse(await readFile(resolve(process.cwd(), "pocketbase/schema.json"), "utf8"));
  const collection = schema.collections.find((item) => item.name === "vocabulary");
  assert.match(collection.rules.list, /@request.auth.verified = true/);
  assert.match(collection.rules.view, /@request.auth.verified = true/);
  for (const action of ["create", "update", "delete"]) {
    assert.match(collection.rules[action], /nghoangducit@gmail\.com/);
    assert.match(collection.rules[action], /verified = true/);
  }
});
