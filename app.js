"use strict";

const STORAGE_KEY = "daily-english.progress.v1";
const DAY_MS = 86400000;
const byId = (id) => document.getElementById(id);
const localDay = (date = new Date()) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS;
const asDate = (day) => new Date(day * DAY_MS);
const fullDate = new Intl.DateTimeFormat("zh-CN", { dateStyle: "full", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric", timeZone: "UTC" });
const statusNames = { known: "已记住", again: "待复习" };

let today = localDay();
let viewedDay = today;
let wordIndex = 0;
let revealed = false;
let activeCards = [];
let activeArticles = [];
const progress = loadProgress();

function showStorageNotice() {
  const label = byId("storage-label");
  label.textContent = "进度仅保留到本次关闭";
  label.parentElement.classList.add("unavailable");
}

function loadProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (data && Number.isInteger(data.startDay) && data.days && typeof data.days === "object") return data;
  } catch {
    showStorageNotice();
  }
  return { startDay: today, days: {} };
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    showStorageNotice();
  }
}

function dayProgress(day = viewedDay, create = false) {
  const existing = progress.days[day];
  if (existing) return existing;
  const blank = { words: {}, articles: {} };
  if (create) progress.days[day] = blank;
  return blank;
}

function packIndex(day) {
  return Math.max(0, day - progress.startDay) % WORD_PACKS.length;
}

function countsFor(day) {
  const { words, articles } = dayProgress(day);
  const deckIndex = packIndex(day);
  const cards = WORD_PACKS[deckIndex].cards;
  const readings = READING_PACKS[deckIndex].articles;
  return {
    known: cards.filter(({ word }) => words[word] === "known").length,
    read: readings.filter(({ url }) => articles[url] === true).length,
    total: cards.length + readings.length,
    started: Object.keys(words).length > 0 || Object.values(articles).includes(true),
  };
}

function renderDays() {
  const first = Math.max(Math.min(progress.startDay, today), today - 6);
  const buttons = Array.from({ length: 7 }, (_, index) => {
    const day = first + index;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day";
    button.dataset.day = day;
    button.disabled = day > today;
    button.append(shortDate.format(asDate(day)));
    const dot = document.createElement("span");
    dot.className = "day-dot";
    dot.setAttribute("aria-hidden", "true");
    button.append(dot);
    return button;
  });
  byId("day-strip").replaceChildren(...buttons);
}

function renderProgress() {
  const { known, read, total } = countsFor(viewedDay);
  byId("word-count").textContent = `${known} / ${activeCards.length} 已记住`;
  byId("reading-count").textContent = `${read} / ${activeArticles.length} 已读`;
  byId("daily-meter").max = total;
  byId("daily-meter").value = known + read;
  byId("progress-percent").textContent = `${Math.round((known + read) * 100 / total)}%`;
  for (const button of byId("day-strip").children) {
    const day = Number(button.dataset.day);
    const counts = countsFor(day);
    const completed = counts.known + counts.read === counts.total;
    const mark = button.disabled ? "未开放" : completed ? "已完成" : counts.started ? "学习中" : "未开始";
    button.classList.toggle("started", counts.started);
    button.classList.toggle("completed", completed);
    button.setAttribute("aria-pressed", String(day === viewedDay));
    if (day === today) button.setAttribute("aria-current", "date");
    else button.removeAttribute("aria-current");
    button.title = `${fullDate.format(asDate(day))} · ${mark}`;
    button.setAttribute("aria-label", button.title);
  }
}

function renderCard() {
  const { word, type, meaning } = activeCards[wordIndex];
  const status = dayProgress().words[word] || "";
  byId("card-position").textContent = `${String(wordIndex + 1).padStart(2, "0")} / ${activeCards.length}`;
  byId("card-label").textContent = statusNames[status] || "未标记";
  byId("card-label").dataset.kind = status;
  byId("card-word").textContent = word;
  byId("card-meaning").textContent = `${type} ${meaning}`;
  byId("card-meaning").hidden = !revealed;
  byId("flip").textContent = revealed ? "隐藏释义" : "显示释义";
  byId("flip").setAttribute("aria-expanded", String(revealed));
  byId("previous").disabled = wordIndex === 0;
  byId("next").disabled = wordIndex === activeCards.length - 1;
  byId("speak").setAttribute("aria-label", `播放 ${word} 的发音`);
}

function changeCard(index) {
  wordIndex = index;
  revealed = false;
  renderCard();
}

function renderWordList() {
  const items = activeCards.map(({ word, type, meaning }, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "word-row";
    button.dataset.index = index;
    const rank = document.createElement("span");
    rank.className = "rank";
    rank.textContent = String(index + 1).padStart(2, "0");
    const term = document.createElement("span");
    term.className = "term";
    const english = document.createElement("span");
    english.lang = "en";
    english.textContent = word;
    const translation = document.createElement("small");
    translation.textContent = `${type} ${meaning}`;
    term.append(english, translation);
    const status = document.createElement("span");
    status.className = "status";
    button.append(rank, term, status);
    item.append(button);
    return item;
  });
  byId("list-count").textContent = activeCards.length;
  byId("word-items").replaceChildren(...items);
  updateWordList();
}

function updateWordList() {
  const { words } = dayProgress();
  for (const button of byId("word-items").querySelectorAll("button")) {
    const status = words[activeCards[Number(button.dataset.index)].word] || "";
    button.dataset.kind = status;
    button.querySelector(".status").textContent = statusNames[status] || "未标记";
  }
}

function markWord(status) {
  const { word } = activeCards[wordIndex];
  const { words } = dayProgress(viewedDay, true);
  words[word] = status;
  updateWordList();
  saveProgress();
  renderProgress();
  byId("announcement").textContent = `${word}：${statusNames[status]}`;

  const upcoming = activeCards.findIndex((card, index) => index > wordIndex && !words[card.word]);
  const unmarked = activeCards.findIndex((card) => !words[card.word]);
  const review = activeCards.findIndex((card, index) => index !== wordIndex && words[card.word] === "again");
  changeCard(upcoming >= 0 ? upcoming : unmarked >= 0 ? unmarked : review >= 0 ? review : wordIndex);
}

function updateReadingButton(button, completed) {
  button.setAttribute("aria-pressed", String(completed));
  button.querySelector("span").textContent = completed ? "已读" : "标为已读";
}

function renderArticles() {
  const { articles } = dayProgress();
  const elements = activeArticles.map((article, index) => {
    const node = byId("article-template").content.firstElementChild.cloneNode(true);
    node.querySelector(".article-number").textContent = String(index + 1).padStart(2, "0");
    node.querySelector(".article-source").textContent = article.source;
    node.querySelector("h3").textContent = article.title;
    node.querySelector(".article-summary").textContent = article.summary;
    node.querySelector(".question").textContent = article.question;
    node.querySelector(".article-answer p").textContent = article.answer;
    const link = node.querySelector(".article-link");
    link.href = article.url;
    link.setAttribute("aria-label", `阅读原文：${article.title}（在新标签页打开）`);
    const button = node.querySelector(".read-toggle");
    updateReadingButton(button, articles[article.url] === true);
    button.addEventListener("click", () => {
      const { articles } = dayProgress(viewedDay, true);
      const completed = articles[article.url] !== true;
      articles[article.url] = completed;
      updateReadingButton(button, completed);
      saveProgress();
      renderProgress();
    });
    return node;
  });
  byId("articles").replaceChildren(...elements);
}

function showDay(day) {
  viewedDay = day;
  const index = packIndex(day);
  const wordPack = WORD_PACKS[index];
  const readingPack = READING_PACKS[index];
  activeCards = wordPack.cards;
  activeArticles = readingPack.articles;
  const ordinal = Math.max(1, day - progress.startDay + 1);
  byId("edition").textContent = `DAY ${String(ordinal).padStart(2, "0")}${ordinal > WORD_PACKS.length ? " · 循环复习" : ""}`;
  byId("day-date").dateTime = asDate(day).toISOString().slice(0, 10);
  byId("day-date").textContent = fullDate.format(asDate(day));
  byId("page-title").textContent = day === today ? "今日英语" : "当日英语";
  byId("word-theme").textContent = wordPack.theme;
  byId("reading-theme").textContent = readingPack.theme;

  const { words } = dayProgress();
  const unmarked = activeCards.findIndex(({ word }) => !words[word]);
  const review = activeCards.findIndex(({ word }) => words[word] === "again");
  changeCard(unmarked >= 0 ? unmarked : Math.max(review, 0));
  renderWordList();
  renderArticles();
  renderProgress();
}

function syncDay() {
  const date = localDay();
  if (date === today) return;
  today = date;
  renderDays();
  showDay(today);
}

byId("day-strip").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-day]");
  if (button && !button.disabled) showDay(Number(button.dataset.day));
});
byId("word-items").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  changeCard(Number(button.dataset.index));
  byId("flip").focus();
});
byId("flip").addEventListener("click", () => {
  revealed = !revealed;
  renderCard();
});
byId("previous").addEventListener("click", () => changeCard(wordIndex - 1));
byId("next").addEventListener("click", () => changeCard(wordIndex + 1));
byId("known").addEventListener("click", () => markWord("known"));
byId("again").addEventListener("click", () => markWord("again"));

const speakButton = byId("speak");
speakButton.disabled = !("speechSynthesis" in window && "SpeechSynthesisUtterance" in window);
if (speakButton.disabled) speakButton.title = "此浏览器不支持发音";
speakButton.addEventListener("click", () => {
  const utterance = new SpeechSynthesisUtterance(activeCards[wordIndex].word);
  utterance.lang = "en-US";
  utterance.rate = 0.86;
  utterance.onerror = (event) => {
    if (event.error !== "canceled" && event.error !== "interrupted") {
      byId("announcement").textContent = "发音未能播放，请检查设备的英语语音设置。";
      speakButton.title = "发音未能播放";
    }
  };
  window.speechSynthesis.cancel();
  speakButton.title = "播放发音";
  window.speechSynthesis.speak(utterance);
});

function syncNav() {
  const current = ["#today", "#vocabulary", "#reading"].includes(location.hash) ? location.hash : "#today";
  for (const link of document.querySelectorAll(".nav a")) {
    if (link.hash === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("hashchange", syncNav);
window.addEventListener("focus", syncDay);
document.addEventListener("visibilitychange", () => { if (!document.hidden) syncDay(); });
window.setInterval(syncDay, 30000);

syncNav();
renderDays();
showDay(today);
saveProgress();
