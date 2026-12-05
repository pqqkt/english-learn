"use strict";

const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

const context = vm.createContext({});
for (const name of ["words.js", "readings.js", "reading-practice.js"]) {
  const path = resolve(__dirname, "..", name);
  vm.runInContext(readFileSync(path, "utf8"), context, { filename: path });
}
const { words, readings, practice, tokenize } = vm.runInContext(
  "({ words: WORD_PACKS, readings: READING_PACKS, practice: READING_PRACTICE, tokenize: passageTokens })",
  context,
);

test("seven days have 50 distinct, complete CET-6 cards each", () => {
  assert.equal(words.length, 7);
  const entries = new Set();
  for (const { theme, cards } of words) {
    assert.ok(theme);
    assert.equal(cards.length, 50);
    for (const { word, type, meaning } of cards) {
      assert.match(word, /^[a-z]{1,64}$/);
      assert.ok(type && meaning);
      assert.ok(!entries.has(word), `Duplicate word: ${word}`);
      entries.add(word);
    }
  }
});

test("all 21 articles have a unique source link and fully glossed practice passages", () => {
  assert.equal(readings.length, 7);
  assert.equal(practice.length, readings.length);
  const links = new Set();
  for (const [index, { articles }] of readings.entries()) {
    assert.equal(articles.length, 3);
    assert.equal(practice[index].length, articles.length);
    for (const [position, { title, url }] of articles.entries()) {
      assert.equal(new URL(url).protocol, "https:");
      assert.ok(!links.has(url), `Duplicate article: ${url}`);
      links.add(url);
      const passages = practice[index][position];
      assert.equal(passages.length, 2, title);
      for (const [annotated, chinese] of passages) {
        assert.match(chinese, /\p{Script=Han}/u, title);
        const tokens = tokenize(annotated);
        assert.ok(tokens.filter(({ word }) => word).length > 10, title);
        const english = tokens.map(({ word, text }) => word ?? text).join("");
        assert.equal(english, annotated.replace(/\{[^}]+\}/g, ""), title);
        for (const { word, meaning } of tokens) {
          if (word) assert.match(meaning ?? "", /\p{Script=Han}/u, `${title}: ${word}`);
        }
      }
    }
  }
});
