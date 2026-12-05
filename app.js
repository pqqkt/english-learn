"use strict";

const STORAGE_KEY = "daily-english.progress.v1";
const DAY_MS = 86400000;
const byId = (id) => document.getElementById(id);
const localDay = (date = new Date()) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS;
const asDate = (day) => new Date(day * DAY_MS);
const fullDate = new Intl.DateTimeFormat("zh-CN", { dateStyle: "full", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat("zh-CN", { month: "numeric", day: "numeric", timeZone: "UTC" });
const statusNames = { known: "已记住", again: "待复习" };
const cardByWord = new Map(WORD_PACKS.flatMap(({ cards }) => cards.map((card) => [card.word, card])));

let today = localDay();
let viewedDay = today;
let wordIndex = 0;
let revealed = false;
let activeCards = [];
let activeArticles = [];
let progressKey = STORAGE_KEY;
let progress = loadProgress(progressKey);
let cloud = null;
let user = null;
let cloudReview = new Map();
let reviewView = "pending";
let reviewBusy = false;

function showStorageNotice() {
  const label = byId("storage-label");
  label.textContent = "进度仅保留到本次关闭";
  label.parentElement.classList.add("unavailable");
}

function loadProgress(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (data && Number.isInteger(data.startDay) && data.days && typeof data.days === "object") return data;
  } catch {
    showStorageNotice();
  }
  return { startDay: today, days: {} };
}

function saveProgress() {
  try {
    localStorage.setItem(progressKey, JSON.stringify(progress));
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

async function markWord(status) {
  const cardIndex = wordIndex;
  const day = viewedDay;
  const pack = activeCards;
  const key = progressKey;
  const { word } = pack[cardIndex];
  if (status === "known") {
    if (reviewBusy) return;
    const saved = await changeReview(word);
    if (!saved || key !== progressKey) return;
  }
  const { words } = dayProgress(day, true);
  words[word] = status;
  updateWordList();
  saveProgress();
  renderProgress();
  if (status === "known") byId("word-feedback").textContent = `${word} 已保存到复习词表`;
  byId("announcement").textContent = `${word}：${statusNames[status]}`;

  if (day !== viewedDay || cardIndex !== wordIndex) return;
  const upcoming = pack.findIndex((card, index) => index > cardIndex && !words[card.word]);
  const unmarked = pack.findIndex((card) => !words[card.word]);
  const review = pack.findIndex((card, index) => index !== cardIndex && words[card.word] === "again");
  changeCard(upcoming >= 0 ? upcoming : unmarked >= 0 ? unmarked : review >= 0 ? review : cardIndex);
}

function updateReadingButton(button, completed) {
  button.setAttribute("aria-pressed", String(completed));
  button.querySelector("span").textContent = completed ? "已读" : "标为已读";
}

function createPassage([text, translation], index) {
  const section = document.createElement("section");
  section.className = "passage";
  const heading = document.createElement("h3");
  heading.textContent = `第 ${index + 1} 段`;
  const paragraph = document.createElement("p");
  paragraph.className = "passage-english";
  paragraph.lang = "en";
  const gloss = document.createElement("p");
  gloss.className = "passage-gloss";
  gloss.setAttribute("role", "status");
  let selected = null;
  for (const token of passageTokens(text)) {
    if (!token.word || !token.meaning) {
      paragraph.append(token.word ?? token.text);
      continue;
    }
    const button = document.createElement("button");
    button.type = "button";
    button.className = "reading-word";
    button.textContent = token.word;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      selected?.setAttribute("aria-pressed", "false");
      selected = button;
      button.setAttribute("aria-pressed", "true");
      const word = document.createElement("strong");
      word.lang = "en";
      word.textContent = token.word;
      gloss.replaceChildren(word, `：${token.meaning}`);
    });
    paragraph.append(button);
  }
  const details = document.createElement("details");
  details.className = "paragraph-translation";
  const summary = document.createElement("summary");
  summary.textContent = "段落译文";
  const translated = document.createElement("p");
  translated.textContent = translation;
  details.append(summary, translated);
  section.append(heading, paragraph, gloss, details);
  return section;
}

function openPractice(article, passages) {
  byId("practice-source").textContent = `${article.source} · 原创精读`;
  byId("practice-title").textContent = article.title;
  byId("practice-link").href = article.url;
  byId("practice-passage").replaceChildren(...passages.map(createPassage));
  const dialog = byId("reading-dialog");
  dialog.showModal();
  dialog.scrollTop = 0;
}

function renderArticles() {
  const { articles } = dayProgress();
  const practice = READING_PRACTICE[packIndex(viewedDay)];
  const elements = activeArticles.map((article, index) => {
    const node = byId("article-template").content.firstElementChild.cloneNode(true);
    node.querySelector(".article-number").textContent = String(index + 1).padStart(2, "0");
    node.querySelector(".article-source").textContent = article.source;
    node.querySelector("h3").textContent = article.title;
    node.querySelector(".article-summary").textContent = article.summary;
    node.querySelector(".question").textContent = article.question;
    node.querySelector(".article-answer p").textContent = article.answer;
    node.querySelector(".practice-open").addEventListener("click", () => openPractice(article, practice[index]));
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
  byId("word-feedback").textContent = "";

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
  const current = ["#today", "#vocabulary", "#reading", "#review"].includes(location.hash) ? location.hash : "#today";
  for (const link of document.querySelectorAll(".nav a")) {
    if (link.hash === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function renderReview() {
  const list = user ? [...cloudReview] : Object.entries(progress.review || {});
  const entries = list.filter(([word]) => cardByWord.has(word));
  const pending = entries.filter(([, reviewed]) => !reviewed).length;
  const showDone = reviewView === "done";
  const rows = entries.filter(([, reviewed]) => reviewed === showDone).sort(([a], [b]) => a.localeCompare(b));
  byId("review-scope").textContent = user ? "账号词表" : "访客 · 本机词表";
  byId("review-count").textContent = `${pending} 个待复习`;
  const empty = byId("review-empty");
  empty.hidden = rows.length > 0;
  empty.textContent = reviewBusy ? "正在同步词表…" : showDone ? "还没有已复习单词。" : "还没有待复习单词。";
  for (const button of document.querySelectorAll(".segments [data-view]")) {
    button.setAttribute("aria-pressed", String(button.dataset.view === reviewView));
  }
  byId("refresh-review").hidden = !user;
  byId("refresh-review").disabled = reviewBusy;
  byId("known").disabled = reviewBusy;
  byId("again").disabled = reviewBusy;
  const listElement = byId("review-words");
  const focusedWord = listElement.contains(document.activeElement) ? document.activeElement.dataset.word : null;
  listElement.replaceChildren(...rows.map(([word]) => {
    const card = cardByWord.get(word);
    const item = document.createElement("li");
    const copy = document.createElement("div");
    const term = document.createElement("strong");
    const meaning = document.createElement("span");
    term.lang = "en";
    term.textContent = card.word;
    meaning.textContent = `${card.type} ${card.meaning}`;
    copy.append(term, meaning);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button secondary";
    button.dataset.word = word;
    button.textContent = showDone ? "重新复习" : "完成复习";
    button.disabled = reviewBusy;
    button.addEventListener("click", async () => {
      if (await changeReview(word, !showDone)) {
        document.querySelector(`.segments [data-view="${reviewView}"]`).focus();
      }
    });
    item.append(copy, button);
    return item;
  }));
  if (focusedWord && !reviewBusy) {
    const same = [...listElement.querySelectorAll("button")].find((button) => button.dataset.word === focusedWord);
    same?.focus();
  }
}

async function changeReview(word, reviewed) {
  if (!user) {
    const entries = progress.review ??= {};
    if (reviewed !== undefined || !Object.hasOwn(entries, word)) entries[word] = reviewed ?? false;
    saveProgress();
    renderReview();
    return true;
  }
  if (reviewBusy) return false;
  const userId = user.id;
  reviewBusy = true;
  byId("review-feedback").textContent = "";
  byId("word-feedback").textContent = reviewed === undefined ? "正在保存…" : "";
  renderReview();
  try {
    const result = reviewed === undefined ? await cloud.saveWord(userId, word) : await cloud.setReviewed(userId, word, reviewed);
    if (user?.id !== userId) return false;
    cloudReview.set(result.word, result.reviewed);
    byId("review-feedback").textContent = "已保存到账号";
    return true;
  } catch {
    if (user?.id === userId) {
      byId("review-feedback").textContent = "未能保存，请重试。";
      if (reviewed === undefined) byId("word-feedback").textContent = "未能保存到账号，请重试。";
    }
    return false;
  } finally {
    if (user?.id === userId) {
      reviewBusy = false;
      renderReview();
    }
  }
}

async function refreshReview() {
  if (!user || reviewBusy) return;
  const userId = user.id;
  reviewBusy = true;
  byId("review-feedback").textContent = "正在刷新…";
  renderReview();
  try {
    const rows = await cloud.listWords(userId);
    if (user?.id !== userId) return;
    cloudReview = new Map(rows.map(({ word, reviewed }) => [word, reviewed]));
    byId("review-feedback").textContent = "";
  } catch {
    if (user?.id === userId) byId("review-feedback").textContent = "加载失败，请重试。";
  } finally {
    if (user?.id === userId) {
      reviewBusy = false;
      renderReview();
    }
  }
}

const accountDialog = byId("account-dialog");
let accountBusy = false;
let accountMode = "login";
let accountHint = "未连接云端账号服务。当前使用访客模式。";

function renderAccount() {
  byId("account-caption").textContent = user ? "账号" : "登录";
  byId("account-email").textContent = user?.email ?? "";
  byId("account-session").hidden = !user;
  byId("account-credentials").hidden = !cloud || !!user;
  byId("account-unavailable").hidden = !!cloud;
  byId("account-unavailable").textContent = accountHint;
  byId("account-logout").disabled = accountBusy;
  byId("account-submit").disabled = accountBusy;
  byId("account-submit").textContent = accountMode === "register" ? "注册" : "登录";
  const passwordInput = byId("account-password");
  passwordInput.autocomplete = accountMode === "register" ? "new-password" : "current-password";
  passwordInput.minLength = accountMode === "register" ? 8 : 1;
  for (const button of byId("auth-modes").children) {
    button.disabled = accountBusy;
    button.setAttribute("aria-pressed", String(button.dataset.mode === accountMode));
  }
  if (!byId("storage-label").parentElement.classList.contains("unavailable")) {
    byId("storage-label").textContent = user ? "复习词表同步至账号" : "进度保存在此浏览器";
  }
}

function changeAccount(nextUser) {
  const nextId = nextUser?.id;
  const changed = user?.id !== nextId;
  user = nextUser;
  renderAccount();
  if (!changed) return;
  progressKey = nextId ? `${STORAGE_KEY}.${nextId}` : STORAGE_KEY;
  progress = loadProgress(progressKey);
  cloudReview = new Map();
  reviewBusy = false;
  reviewView = "pending";
  byId("review-feedback").textContent = "";
  renderDays();
  showDay(today);
  renderReview();
  saveProgress();
  if (user) void refreshReview();
}

function authError(error) {
  switch (error.code) {
    case "email_not_confirmed": return "请先通过邮件链接确认邮箱。";
    case "invalid_credentials": return "登录失败：请检查邮箱和密码。";
    case "weak_password": return "密码强度不足，请更换一个密码。";
    case "user_already_exists": return "此邮箱已注册，请尝试登录。";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit": return "操作过于频繁，请稍后再试。";
    default: return "账号服务未完成请求，请稍后重试。";
  }
}

byId("account-open").addEventListener("click", () => {
  byId("account-message").textContent = "";
  accountDialog.showModal();
});
byId("auth-modes").addEventListener("click", (event) => {
  const button = event.target.closest("[data-mode]");
  if (!button || accountBusy) return;
  accountMode = button.dataset.mode;
  byId("account-password").value = "";
  byId("account-message").textContent = "";
  renderAccount();
});
byId("account-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!cloud || accountBusy) return;
  accountBusy = true;
  byId("account-message").textContent = "";
  renderAccount();
  const email = byId("account-email-input").value.trim();
  const password = byId("account-password").value;
  try {
    if (accountMode === "register") {
      const data = await cloud.signUp(email, password);
      if (!data.session) {
        accountMode = "login";
        byId("account-message").textContent = "如果可注册，确认邮件会发送到此邮箱。确认后再登录。";
      } else {
        changeAccount(data.session.user);
        byId("account-form").reset();
        accountDialog.close();
      }
    } else {
      const data = await cloud.signIn(email, password);
      changeAccount(data.user);
      byId("account-form").reset();
      accountDialog.close();
    }
  } catch (error) {
    byId("account-message").textContent = authError(error);
  } finally {
    byId("account-password").value = "";
    accountBusy = false;
    renderAccount();
  }
});
byId("account-logout").addEventListener("click", async () => {
  if (!cloud || !user || accountBusy) return;
  accountBusy = true;
  renderAccount();
  try {
    await cloud.signOut();
    changeAccount(null);
    accountMode = "login";
    byId("account-form").reset();
    accountDialog.close();
  } catch {
    byId("account-message").textContent = "未能退出登录，请重试。";
  } finally {
    accountBusy = false;
    renderAccount();
  }
});
accountDialog.addEventListener("close", () => { byId("account-password").value = ""; });
for (const button of document.querySelectorAll(".segments [data-view]")) {
  button.addEventListener("click", () => { reviewView = button.dataset.view; renderReview(); });
}
byId("refresh-review").addEventListener("click", refreshReview);

window.addEventListener("hashchange", syncNav);
window.addEventListener("focus", syncDay);
document.addEventListener("visibilitychange", () => { if (!document.hidden) syncDay(); });
window.setInterval(syncDay, 30000);

syncNav();
renderDays();
showDay(today);
renderReview();
saveProgress();
renderAccount();
if (hasLearningCloud(LEARNING_CLOUD_CONFIG)) {
  accountHint = "正在连接云端账号服务…";
  renderAccount();
  connectLearningCloud(LEARNING_CLOUD_CONFIG, changeAccount).then((client) => {
    cloud = client;
    renderAccount();
  }).catch(() => {
    accountHint = "账号服务暂不可用。当前使用访客模式。";
    renderAccount();
  });
}
