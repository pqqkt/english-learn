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
  "({ words: WORD_PACKS, readings: READING_ARTICLES, practice: READING_PRACTICE, tokenize: passageTokens })",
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

test("all three readings have a unique source and five fully glossed, translated passages", () => {
  assert.equal(readings.length, 3);
  assert.deepEqual(Object.keys(practice).sort(), Array.from(readings, ({ id }) => id).sort());
  const links = new Set();
  for (const { id, title, url, question, answer } of readings) {
    assert.equal(new URL(url).protocol, "https:");
    assert.ok(!links.has(url), `Duplicate article: ${url}`);
    assert.ok(question && answer, title);
    links.add(url);
    const passages = practice[id];
    assert.equal(passages.length, 5, title);
    let wordCount = 0;
    for (const [annotated, chinese] of passages) {
      assert.match(chinese, /\p{Script=Han}/u, title);
      const tokens = tokenize(annotated);
      const paragraphWordCount = tokens.filter(({ word }) => word).length;
      assert.ok(paragraphWordCount >= 45, title);
      wordCount += paragraphWordCount;
      const english = tokens.map(({ word, text }) => word ?? text).join("");
      assert.equal(english, annotated.replace(/\{[^}]+\}/g, ""), title);
      for (const { word, meaning } of tokens) {
        if (word) assert.match(meaning ?? "", /\p{Script=Han}/u, `${title}: ${word}`);
      }
    }
    assert.ok(wordCount >= 300 && wordCount <= 420, `${title}: ${wordCount} words`);
  }
});
