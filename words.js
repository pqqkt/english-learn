"use strict";

// Editorial CET-6 practice selection; neither an official list nor a frequency ranking.
const WORD_PACKS = [
  ["学术阅读 · 论证与证据", `
    assess|v.|评估; analyze|v.|分析; assumption|n.|假设; attribute|v.|把……归因于; coherent|adj.|条理清晰的; comprehensive|adj.|全面的; consistent|adj.|一致的；始终如一的; demonstrate|v.|证明；展示; empirical|adj.|以实证为依据的; evidence|n.|证据;
    evaluation|n.|评估；评价; explicit|adj.|明确的; hypothesis|n.|假说; implication|n.|隐含意义；可能的后果; infer|v.|推断; interpretation|n.|解释；解读; justify|v.|证明……有道理; objective|adj.|客观的; premise|n.|前提; preliminary|adj.|初步的;
    relevant|adj.|相关的; reliable|adj.|可靠的; representative|adj.|有代表性的; rigorous|adj.|严谨的; sequence|n.|顺序；序列; whereas|conj.|然而；相比之下; valid|adj.|有效的；站得住脚的; verify|v.|核实; bias|n.|偏见；偏差; criterion|n.|标准（复数 criteria）;
    distinguish|v.|区分; elaborate|v.|详尽阐述; emphasize|v.|强调; exclude|v.|排除; identify|v.|识别；确定; indicate|v.|表明; integrate|v.|整合; investigate|v.|调查；探究; modify|v.|修改；调整; propose|v.|提出；建议;
    acknowledge|v.|承认；确认; ambiguous|adj.|含义不明确的; apparent|adj.|明显的；表面上的; contradict|v.|与……矛盾; dispute|v.|对……提出质疑; rational|adj.|理性的; specify|v.|具体说明; statistical|adj.|统计的; substantial|adj.|大量的；实质性的; trace|v.|追踪；追溯;
  `],
  ["科技创新 · 工具与变化", `
    anticipate|v.|预料；预期; accelerate|v.|加快; adjacent|adj.|相邻的; advanced|adj.|先进的；高级的; automate|v.|使自动化; capacity|n.|容量；能力; compatible|adj.|兼容的; component|n.|组成部分；部件; configuration|n.|配置；结构; conventional|adj.|传统的；惯常的;
    conversion|n.|转换; database|n.|数据库; detect|v.|探测到；发现; dimension|n.|维度；尺寸; efficiency|n.|效率; eliminate|v.|消除；淘汰; enhance|v.|增强；提高; equivalent|adj.|等同的; expertise|n.|专业知识; facilitate|v.|促进；使便利;
    feasible|adj.|可行的; flexible|adj.|灵活的; formulate|v.|制定；清楚地表达; implement|v.|实施; innovation|n.|创新; instruction|n.|指令；说明; interface|n.|接口；界面; launch|v.|推出；发射; mechanism|n.|机制；机械装置; mode|n.|模式；方式;
    monitor|v.|监测; obstacle|n.|障碍; occurrence|n.|发生；发生的事; operate|v.|运行；操作; optimize|v.|优化; parameter|n.|参数; patent|n.|专利; precision|n.|精确性; procedure|n.|程序；步骤; process|n.|过程；流程;
    prototype|n.|原型; replicate|v.|复制；复现; restrict|v.|限制; refine|v.|改进；提炼; substitute|n.|替代品; transform|v.|使转变; transmission|n.|传播；传输; transparent|adj.|透明的；公开的; undertake|v.|承担；着手做; utility|n.|实用性；公用事业;
  `],
  ["经济职场 · 资源与决策", `
    abundance|n.|大量；充足; accountant|n.|会计师; accumulate|v.|积累; acquire|v.|获得；学到; allocate|v.|分配; allowance|n.|津贴；限额; asset|n.|资产；有价值的事物; attain|v.|达到；取得; boost|v.|促进；推动; commerce|n.|商业；贸易;
    commission|n.|佣金；委员会; compensate|v.|补偿；弥补; competitive|adj.|有竞争力的; considerable|adj.|相当多的；相当大的; consume|v.|消耗；消费; contract|n.|合同; corporation|n.|公司；企业法人; currency|n.|货币; deadline|n.|截止日期; deficit|n.|赤字；不足;
    demand|n.|需求；要求; deposit|n.|存款；押金; distribute|v.|分发；分配; earnings|n.|收入；收益; enterprise|n.|企业；创业精神; expenditure|n.|支出；花费; export|v.|出口; fluctuation|n.|波动; incentive|n.|激励；刺激因素; inflation|n.|通货膨胀;
    investment|n.|投资; labor|n.|劳动；劳动力; liability|n.|法律责任；负债; margin|n.|差额；利润率; negotiate|v.|谈判; occupation|n.|职业；占领; obtain|v.|获得; output|n.|产量；输出; personnel|n.|全体员工; postpone|v.|推迟;
    premium|n.|保险费；溢价; productivity|n.|生产率; purchase|v.|购买; recruit|v.|招聘；招募; revenue|n.|收入；收益; sector|n.|部门；行业; sponsor|v.|赞助; strategy|n.|策略；战略; transaction|n.|交易; welfare|n.|福利；福祉;
  `],
  ["环境生态 · 保护与治理", `
    absorb|v.|吸收; adaptation|n.|适应；改编; adverse|adj.|不利的; agricultural|adj.|农业的; atmosphere|n.|大气；氛围; biodiversity|n.|生物多样性; catastrophe|n.|灾难; climate|n.|气候; conservation|n.|保护；保存; contaminate|v.|污染;
    cultivation|n.|耕作；培养; deteriorate|v.|恶化; devastate|v.|严重破坏; discharge|v.|排放；排出; disposal|n.|处置；处理; domestic|adj.|国内的；家庭的; drought|n.|干旱; ecology|n.|生态学; ecosystem|n.|生态系统; emission|n.|排放；排放物;
    endangered|adj.|濒危的; erosion|n.|侵蚀；腐蚀; exhaust|v.|使耗尽；使精疲力竭; extinction|n.|灭绝; farming|n.|农业；耕作; fossil|n.|化石; fragile|adj.|脆弱的；易碎的; habitat|n.|栖息地; hazardous|adj.|危险的; humidity|n.|湿度;
    irrigation|n.|灌溉; landscape|n.|地貌；景观; marine|adj.|海洋的; migrate|v.|迁移；迁徙; mineral|n.|矿物；矿物质; nutrient|n.|营养物；养分; organic|adj.|有机的; pollutant|n.|污染物; preservation|n.|保护；保存; recycle|v.|回收利用;
    renewable|adj.|可再生的; regulate|v.|监管；调节; restoration|n.|修复；恢复; rural|adj.|农村的; scarcity|n.|稀缺; sustainable|adj.|可持续的; toxic|adj.|有毒的; vegetation|n.|植被; vulnerable|adj.|易受伤害的；脆弱的; yield|v.|产出；让步;
  `],
  ["社会文化 · 公共生活", `
    accessible|adj.|可使用的；可理解的; accommodate|v.|容纳；为……提供住宿; advocate|v.|倡导; alienate|v.|使疏远; appreciate|v.|欣赏；感激; assimilate|v.|吸收；融入; authority|n.|权力；当局; civic|adj.|市民的；公民的; civilization|n.|文明; collective|adj.|集体的;
    community|n.|社区；群体; complementary|adj.|互补的; comply|v.|遵从; compromise|n.|妥协；折中; conform|v.|遵守；与……相符; consensus|n.|共识; consequence|n.|结果；后果; contemporary|adj.|当代的; counterpart|n.|对应的人或事物; custom|n.|习俗;
    demographic|adj.|人口统计的; diverse|adj.|多样的; discrimination|n.|歧视；区别对待; eligible|adj.|有资格的; equality|n.|平等; establish|v.|建立；证实; ethical|adj.|道德的；合乎伦理的; exclusion|n.|排斥；排除; heritage|n.|遗产；传统; hierarchy|n.|等级制度;
    immigrant|n.|移民; indigenous|adj.|本土的；原住民的; inequality|n.|不平等; institution|n.|机构；制度; legislation|n.|立法；法律; minority|n.|少数群体；少数; mutual|adj.|相互的；共同的; norm|n.|规范；常态; perspective|n.|视角；观念; prejudice|n.|偏见;
    privilege|n.|特权; prominent|adj.|显著的；杰出的; recognition|n.|承认；认可；识别; regulation|n.|规则；监管; represent|v.|代表；表征; solidarity|n.|团结；声援; stereotype|n.|刻板印象; tradition|n.|传统; urbanization|n.|城市化; voluntary|adj.|自愿的;
  `],
  ["教育心理 · 学习与认知", `
    aptitude|n.|天资；能力倾向; attentive|adj.|专注的；留心的; anxiety|n.|焦虑; articulate|v.|清楚表达; awareness|n.|意识；认识; cognitive|adj.|认知的; collaborate|v.|合作；协作; competence|n.|能力；胜任; comprehend|v.|理解; concentration|n.|专注；集中;
    contemplate|v.|仔细思考; creativity|n.|创造力; critique|n.|评论；评析; curiosity|n.|好奇心; curriculum|n.|课程体系; dedicate|v.|把……奉献给；致力于; deficiency|n.|不足；缺乏; diminish|v.|减少；削弱; discipline|n.|学科；纪律; distract|v.|分散注意力;
    encounter|v.|遇到；遭遇; engage|v.|参与；吸引; enrich|v.|丰富; exert|v.|施加；运用; familiarity|n.|熟悉；通晓; feedback|n.|反馈; fundamental|adj.|基础的；根本的; hesitation|n.|犹豫; ignorance|n.|无知；不了解; initiative|n.|主动性；倡议;
    insight|n.|深刻理解；洞察; intellectual|adj.|智力的；理性的; internalize|v.|内化; intuition|n.|直觉; literacy|n.|读写能力；素养; maturity|n.|成熟; memorization|n.|记忆；背诵; mindset|n.|思维方式; motivation|n.|动机；动力; nurture|v.|培养；养育;
    perceive|v.|察觉；认为; preference|n.|偏好; proficiency|n.|熟练程度; reflect|v.|反思；反映; reinforce|v.|强化；加强; retain|v.|保留；记住; scholarship|n.|奖学金；学术研究; simulate|v.|模拟; strive|v.|努力；奋斗; tolerance|n.|容忍；耐受性;
  `],
  ["健康生活 · 风险与应对", `
    acute|adj.|急性的；严重的; addiction|n.|成瘾; adolescent|n.|青少年; alleviate|v.|减轻；缓解; appetite|n.|食欲；欲望; beneficial|adj.|有益的; chronic|adj.|慢性的；长期的; circulation|n.|循环；流通; clinical|adj.|临床的; cognition|n.|认知;
    condition|n.|状况；疾病; constrain|v.|限制；约束; susceptible|adj.|易受影响的；易感染的; contagious|adj.|传染性的；有感染力的; cope|v.|应付；应对; diagnose|v.|诊断; digestive|adj.|消化的; disorder|n.|紊乱；疾病; duration|n.|持续时间; fatigue|n.|疲劳;
    exposure|n.|接触；暴露; hygiene|n.|卫生; immune|adj.|免疫的；不受影响的; impairment|n.|损伤；功能障碍; incidence|n.|发生率; inevitable|adj.|不可避免的; inhibit|v.|抑制；阻止; intentional|adj.|有意的；故意的; intense|adj.|强烈的；紧张的; intervention|n.|干预;
    maintain|v.|维持；保养; moderate|adj.|适度的；中等的; mortality|n.|死亡率; neglect|v.|忽视；疏于照料; obesity|n.|肥胖症; outpatient|n.|门诊病人; persistent|adj.|持续的；坚持不懈的; precaution|n.|预防措施; prescribe|v.|开处方；规定; prevention|n.|预防;
    rehabilitation|n.|康复; remedy|n.|补救办法；疗法; resilience|n.|恢复力；韧性; sedentary|adj.|久坐的; severe|adj.|严重的；严厉的; symptom|n.|症状; therapy|n.|疗法；治疗; undergo|v.|经历；遭受; vaccine|n.|疫苗; vitality|n.|活力；生命力;
  `],
].map(([theme, text]) => ({
  theme,
  cards: text.trim().split(";").map((entry) => entry.trim()).filter(Boolean).map((entry) => {
    const [word, type, meaning] = entry.split("|").map((value) => value.trim());
    return { word, type, meaning };
  }),
}));
