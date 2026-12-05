"use strict";

const READING_THEME = "六级外刊精选 · 科技 / 环境 / 社会";

// Original practice passages use these articles as references.
const READING_ARTICLES = [
  {
    id: "navigation",
    title: "Finding Our Own Way in a Digital World",
    source: "Scientific American",
    url: "https://www.scientificamerican.com/article/how-gps-weakens-memory-mdash-and-what-we-can-do-about-it/",
    summary: "导航软件让出行更方便，但过度依赖它，是否会影响我们认识陌生环境的能力？",
    question: "Why does the author suggest occasionally choosing our own routes?",
    answer: "It encourages us to notice landmarks and build a mental map instead of merely following instructions.",
  },
  {
    id: "lighting",
    title: "Rethinking the Lights We Leave On",
    source: "The Guardian",
    url: "https://www.theguardian.com/environment/2026/feb/11/lights-belgian-park-lamps-light-polluted-night-time-environment-wildlife",
    summary: "从比利时国家公园减少夜间照明的尝试出发，思考公共安全与自然环境之间如何取得平衡。",
    question: "What principle should guide decisions about public lighting?",
    answer: "Lighting should be provided where and when it serves a genuine purpose, rather than everywhere by default.",
  },
  {
    id: "labels",
    title: "The Hidden Cost of Confusing Food Labels",
    source: "AP News",
    url: "https://apnews.com/article/california-sell-by-food-labels-ban-bf426a5c0146cc9435d371c072e6a9d3",
    summary: "从食品日期标签改革看微小的信息设计如何影响消费者决策和食物浪费。",
    question: "Why are clearer date labels only part of the solution to food waste?",
    answer: "Waste also reflects shopping habits, storage practices and other factors that labels alone cannot change.",
  },
];
