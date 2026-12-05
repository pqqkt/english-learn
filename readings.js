"use strict";

// Titles, guides, and questions are written for this site. The links open the original articles.
const READING_PACKS = [
  ["城市里的自然", [
    ["Trees Around Cities", "The Guardian", "https://www.theguardian.com/news/article/2024/aug/02/surrounding-cities-trees-bring-down-urban-heat",
      "城市边缘的树林和大湖，能让市中心凉快多少？", "How much did the city centres cool in the study?", "0.5°C."],
    ["Gardens That Cool Streets", "The Guardian", "https://www.theguardian.com/environment/2024/feb/23/botanical-gardens-most-effective-green-space-at-cooling-streets-in-heatwaves",
      "研究者对比了热浪期间不同城市绿地的降温能力。", "Which type of green space was reported to be most effective?", "Botanical gardens."],
    ["Beavers Build Better Habitats", "Smithsonian Magazine", "https://www.smithsonianmag.com/smart-news/beavers-are-dam-good-for-biodiversity-bringing-bats-butterflies-and-other-critters-to-their-neighborhoods-180987717/",
      "海狸筑坝形成的湿地，为蝙蝠和传播花粉的昆虫等动物创造了栖息空间。", "What kind of habitat can beavers create?", "Wetlands."],
  ]],
  ["抬头看天空", [
    ["When the Moon Blocks the Sun", "The Guardian", "https://www.theguardian.com/science/2024/apr/06/total-solar-eclipse-explained",
      "以 2024 年北美日食为例，理解日全食是怎样形成的。", "What blocks the Sun during a total solar eclipse?", "The Moon."],
    ["A Partial Lunar Eclipse", "The Guardian", "https://www.theguardian.com/science/2024/sep/16/starwatch-partial-lunar-eclipse-offers-small-scale-drama",
      "月偏食发生时，太阳、地球和月球是怎么排列的？", "Which body passes between the Sun and the Moon during a lunar eclipse?", "Earth."],
    ["A Close Look at Deimos", "Smithsonian Magazine", "https://www.smithsonianmag.com/smart-news/see-the-first-detailed-close-ups-of-mars-moon-deimos-180982052/",
      "一台探测器拍下火星卫星戴莫斯的高清近照，为它的来历提供了线索。", "What was the name of the probe that took the photos?", "Hope."],
  ]],
  ["厨房里的科学", [
    ["The Science Behind Sourdough", "The Guardian", "https://www.theguardian.com/science/2020/may/23/the-science-of-making-sourdough-bread",
      "做酸面包时，面团里的酵母和细菌到底做了什么？", "What two ingredients are mixed to make the starter?", "Flour and water."],
    ["Fermentation Is Not a Fad", "The Guardian", "https://www.theguardian.com/food/2020/oct/18/sandor-katz-why-fermentation-isnt-a-fad-bubbles-kimchi-sourdough",
      "一位食物作家从泡菜和酸面包谈起，回顾自己与发酵食物的关系。", "Who is interviewed about fermentation?", "Sandor Katz."],
    ["Why Tangzhong Keeps Bread Soft", "AP News", "https://apnews.com/article/milk-street-challah-recipe-9cb1bf0a6ac94bfcfed1e8e7f1362eb4",
      "从一份面包食谱认识汤种，以及它让面包松软的原理。", "What is tangzhong made from?", "Flour and liquid."],
  ]],
  ["动物怎样使用工具", [
    ["The Bee and the Ball", "The Guardian", "https://www.theguardian.com/environment/2026/jun/04/bees-use-tools-to-solve-problems-study-finds",
      "研究者观察到大黄蜂搬来一个小物件，踩在上面够到高处的花。", "What object did the bee roll under the flower?", "A ball."],
    ["A Cashew Puzzle for Cockatoos", "The Guardian", "https://www.theguardian.com/science/2023/feb/10/goffins-cockatoos-use-toolset-complete-tasks",
      "戈芬氏凤头鹦鹉得用两种工具，才能取出透明盒里的食物。", "What kind of nut was inside the box?", "A cashew."],
    ["Crows That Use Tools in Sequence", "The Guardian", "https://www.theguardian.com/science/2007/aug/17/1",
      "乌鸦如何用一件工具拿到另一件工具，最终够到食物？", "Which crows were tested?", "New Caledonian crows."],
  ]],
  ["海底的声音与色彩", [
    ["Why Coral Turns White", "Smithsonian Magazine", "https://www.smithsonianmag.com/smart-news/eerie-video-shows-how-coral-bleaches-180960151/",
      "延时摄影记录了水温上升时珊瑚白化的过程。", "What do stressed corals expel?", "The algae living in their tissues."],
    ["Oysters Follow the Sound of a Reef", "Smithsonian Magazine", "https://www.smithsonianmag.com/smart-news/oysters-dont-have-ears-but-still-use-sound-to-choose-their-homes-8117006/",
      "牡蛎没有耳朵，但它们的幼体似乎能凭水中的振动寻找落脚点。", "Which recording attracted more oyster larvae: a reef or the area farther away?", "The reef recording."],
    ["Playing Reef Sounds Underwater", "The Guardian", "https://www.theguardian.com/environment/2026/apr/24/coral-reefs-jamaica",
      "牙买加附近的珊瑚礁修复项目，尝试在水下播放声音。", "What do the waterproof speakers play?", "Recordings of a healthy reef."],
  ]],
  ["动物的长途旅行", [
    ["Tiny Trackers for Monarch Butterflies", "AP News", "https://apnews.com/article/monarch-butterflies-migration-tracking-conservation-threats-437fd1b19ade1acc4dbb78fbcd12a699",
      "微型追踪器让科学家看见帝王蝶迁徙途中在哪里停留。", "Where do these monarchs spend the winter?", "In central Mexico."],
    ["From Beijing to Southern Africa", "The Guardian", "https://www.theguardian.com/environment/2015/may/25/swifts-migrate-beijing-southern-africa-without-landing",
      "随着追踪数据，一起看北京雨燕如何往返于亚洲和非洲。", "Where do the Beijing swifts spend the winter?", "Southern Africa."],
    ["Following an Arctic Tern", "The Guardian", "https://www.theguardian.com/environment/2016/jun/07/arctic-tern-makes-longest-ever-migration-equal-to-flying-twice-around-the-planet",
      "一只北极燕鸥携带微型追踪器飞向南极洲，再折返北方。", "Where was the tracker attached?", "To the bird's leg."],
  ]],
  ["借来的工具，修好的物品", [
    ["Borrow a Carpet Cleaner", "The Guardian", "https://www.theguardian.com/money/article/2024/may/06/how-rental-libraries-of-things-have-become-the-new-way-to-save-money",
      "在借物图书馆，可以借到不经常用的清洁设备、工具和小家电。", "What was the most popular item to borrow?", "A carpet cleaner."],
    ["An Afternoon at a Repair Café", "The Guardian", "https://www.theguardian.com/world/2018/mar/15/can-we-fix-it-the-repair-cafes-waging-war-on-throwaway-culture",
      "居民把坏掉的日用品带到社区聚会，由志愿者试着修好。", "Do people at the Reading Repair Café pay for repairs?", "No."],
    ["Share Tools With Friends", "The Guardian", "https://www.theguardian.com/thefilter-us/2026/sep/13/how-to-start-your-own-tool-library",
      "作者和朋友组建了小型的工具共享库，既借电钻，也借烘焙用品。", "In which city does the author's group share tools?", "Portland, Oregon."],
  ]],
].map(([theme, entries]) => ({
  theme,
  articles: entries.map(([title, source, url, summary, question, answer]) => ({ title, source, url, summary, question, answer })),
}));
