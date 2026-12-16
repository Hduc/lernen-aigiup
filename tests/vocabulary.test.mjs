import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { vocabulary } from "../lib/vocabulary.ts";

const search = (query) => {
  const q = query.trim().toLocaleLowerCase();
  return vocabulary.filter((item) => !q || [item.german, item.article, item.vietnamese].some((value) => value?.toLocaleLowerCase().includes(q)));
};

test("search finds by German and Vietnamese without case sensitivity", () => {
  assert.deepEqual(search("HAUS").map((item) => item.id), ["haus"]);
  assert.deepEqual(search("NGÔI NHÀ").map((item) => item.id), ["haus"]);
  assert.deepEqual(search(" der ").map((item) => item.id).slice(0, 1), ["apfel"]);
});

test("all levels have vocabulary and all entries have unique ids and examples", () => {
  assert.deepEqual(new Set(vocabulary.map((item) => item.level)), new Set(["A0", "A1", "A2", "B1", "B2"]));
  assert.equal(new Set(vocabulary.map((item) => item.id)).size, vocabulary.length);
  assert.ok(vocabulary.every(({ german, vietnamese, example, exampleVi }) => german && vietnamese && example && exampleVi));
});

test("page uses speech synthesis configured for German and accessible word labels", async () => {
  const source = await readFile(new URL("../app/vocabulary/page.tsx", import.meta.url), "utf8");
  assert.match(source, /utterance\.lang = "de-DE"/);
  assert.match(source, /aria-label=\{`Nghe phát âm/);
  assert.match(source, /speechSynthesis\.cancel\(\)/);
});
