"use strict";

// Original classroom passages. Braces give context-specific glosses, not fragments of the articles.
const PASSAGE_FUNCTION_WORDS = new Map(Object.entries({
  a: "一个；一", an: "一个；一", the: "定冠词，指上下文中特定的人或事物",
  and: "和；并且", or: "或者", but: "但是", so: "因此", that: "那个；引出从句",
  this: "这个", these: "这些", it: "它；有时作形式主语", they: "它们；他们", them: "它们；他们（宾格）", their: "它们的；他们的",
  its: "它的", we: "我们", you: "你；你们", your: "你的", some: "一些", each: "每个", both: "两者都",
  is: "是；处于", are: "是；处于（复数）", was: "是；处于（过去时）", were: "是；处于（过去时）", be: "是；成为",
  can: "可以；能够", may: "可能；可以", could: "可能；能够", will: "将会", must: "必须",
  in: "在……中", on: "在……上；关于", at: "在（某处或某时）", of: "……的", from: "从；来自",
  to: "向；到；也用于不定式", for: "为了；对于", with: "用；带有；和", by: "借助；通过", as: "作为；如同", than: "比",
  after: "在……之后", before: "在……之前", during: "在……期间", when: "当……时", while: "当……时；而", because: "因为",
  where: "在哪里；……的地方", how: "如何", why: "为什么", what: "什么；……的事物", which: "哪个；引出定语从句",
  not: "不", into: "进入；变为", out: "向外", only: "仅；只", also: "也",
}));

const READING_PRACTICE = [
  [
    [
      ["A city{城市} can stay{保持} warmer{更热} than the countryside{乡村} around{围绕} it. Trees{树木} offer{提供} shade{阴凉}, but their benefits{益处} may reach{延伸到} beyond{超出} the street{街道} where they grow{生长}.", "城市的气温可能比周围的乡村更高。树木提供阴凉，而它们带来的益处可能不只限于树木所在的那条街。"],
      ["Researchers{研究人员} looked{考察} beyond{超出} the centre{市中心} and compared{比较} cities{城市} with their surroundings{周边环境}. Their findings{研究发现} suggest{表明} that urban{城市的} planning{规划} should{应该} consider{考虑} the wider{更广的} landscape{地貌与景观}.", "研究者把目光投向市中心以外，对比城市及其周边环境。研究结果表明，城市规划应当把更广范围的景观纳入考虑。"],
    ],
    [
      ["On a hot{炎热的} day{一天}, a garden{花园} and a paved{铺了硬质路面的} square{广场} may feel{让人感觉} very{非常} different{不同的}. Plants{植物} provide{提供} shade{阴凉} and release{释放} moisture{水分} into the air{空气}.", "在炎热的一天，花园和铺了硬质地面的广场给人的感受可能截然不同。植物不仅提供阴凉，还会向空气中释放水分。"],
      ["A study{研究} compared{比较} several{几种} kinds{种类} of urban{城市的} green{绿色的} space{空间}. Botanical{植物学的} gardens{花园} offered{带来} strong{显著的} cooling{降温}, although{尽管} the effect{效果} can vary{不同} from place{地方} to place{地方}.", "一项研究比较了几种城市绿地。植物园的降温效果显著，不过具体效果因地而异。"],
    ],
    [
      ["A beaver{海狸} dam{水坝} can slow{减慢} a stream{溪流} and spread{使扩散} water{水} across{遍及} nearby{附近的} land{土地}. The result{结果} can be a wetland{湿地} with several{多个} distinct{不同的} habitats{栖息地}.", "海狸筑的坝能减缓溪水流速，使水流漫过附近的土地。由此可能形成一片湿地，包含几种不同的栖息地。"],
      ["Wetlands{湿地} created{形成} in this way{方式} can support{为……提供生存条件} bats{蝙蝠} and pollinating{传粉的} insects{昆虫}. One{一个} animal{动物} can therefore{因此} change{改变} the conditions{生存条件} for many{许多} others{其他动物}.", "以这种方式形成的湿地能为蝙蝠和传粉昆虫提供生存条件。因此，一种动物就能改变许多其他动物的生存环境。"],
    ],
  ],
  [
    [
      ["A solar{太阳的} eclipse{日食} begins{开始} when the Moon{月球} moves{移动} between{在……之间} Earth{地球} and the Sun{太阳}. The Moon{月球} casts{投下} a shadow{影子} on part{一部分} of Earth{地球}.", "月球运行到地球和太阳之间时，日食开始。月球的影子落在地球的一部分区域上。"],
      ["A total{完全的} eclipse{日食} is visible{可见的} only from a narrow{狭窄的} path{地带}. People{人们} outside{在……之外} that path{地带} may see{看到} a partial{部分的} eclipse{日食} instead{作为另一种情况}.", "只有在一条较窄的地带内才能看到日全食。在这条地带之外，人们可能只能看到日偏食。"],
    ],
    [
      ["During a lunar{月球的} eclipse{月食}, Earth{地球} passes{经过} between{在……之间} the Moon{月球} and the Sun{太阳}. Its shadow{影子} falls{落} on the lunar{月球的} surface{表面}.", "月食发生时，地球运行到月球和太阳之间，地球的影子落在月球表面。"],
      ["In a partial{部分的} eclipse{月食}, only part{一部分} of the Moon{月球} enters{进入} the darkest{最暗的} section{区域} of that shadow{影子}. This can make{使得} a small{一小片的} area{区域} look{看起来} darker{更暗}.", "月偏食期间，只有一部分月面进入地球影子最暗的区域，所以月面上一小片地方看起来会更暗。"],
    ],
    [
      ["Mars{火星} has{有} two{两颗} small{小型的} moons{卫星}. A spacecraft{航天器} called{名为} Hope{希望号} photographed{拍摄了} Deimos{戴莫斯}, the smaller{更小的} of the pair{两个一组}.", "火星有两颗小卫星。一艘名为「希望号」的航天器拍摄了其中较小的一颗，也就是戴莫斯。"],
      ["Close{近距离的} images{图像} reveal{呈现} features{特征} that are difficult{困难的} to see{看见} from far{远} away{离开}. Those{那些} details{细节} give{提供} researchers{研究人员} clues{线索} about{关于} the moon's{卫星的} origin{来历}.", "近距离图像能够呈现远处难以看清的特征。这些细节为研究人员提供了关于这颗卫星来历的线索。"],
    ],
  ],
  [
    [
      ["A sourdough{酸面团的} starter{发酵引子} begins{开始} with flour{面粉} and water{水}. The mixture{混合物} supports{能维持} a small{小型的} community{群落} of yeast{酵母} and bacteria{细菌}.", "酸面团的发酵引子从面粉和水开始。这种混合物可以维持一个由酵母和细菌构成的小群落。"],
      ["As the microbes{微生物} grow{生长}, they change{改变} the dough{面团}. Gas{气体} helps{帮助} it rise{发起来}, while acids{酸类} contribute{有助于形成} to the loaf's{一条面包的} distinctive{独特的} flavor{风味}.", "微生物在生长过程中改变面团。气体帮助面团膨胀，而酸类则参与形成面包独特的风味。"],
    ],
    [
      ["Fermentation{发酵} changes{改变} the flavor{风味} and texture{质地} of food{食物}. It connects{连接} everyday{日常的} dishes{菜肴} such{例如} as kimchi{韩式泡菜} and sourdough{酸面包}.", "发酵会改变食物的风味和质地。韩式泡菜和酸面包等日常食品，看似不同，却都与发酵有关。"],
      ["Writer{作家} Sandor{桑多尔} Katz{卡茨} treats{看待} fermentation{发酵} as a practical{实用的} skill{技能}, not just{仅仅} a trend{潮流}. His{他的} experience{经历} shows{表明} how home{家庭} cooks{厨师} can learn{学习} by experimenting{做试验}.", "作家桑多尔·卡茨把发酵视为一门实用技能，而不只是潮流。他的经历说明，在家做饭的人也能边尝试边学习。"],
    ],
    [
      ["Tangzhong{汤种} is a paste{糊状物} made{制成} by heating{加热} flour{面粉} with liquid{液体}. A baker{面包师} adds{加入} it to the remaining{剩下的} dough{面团} ingredients{配料}.", "汤种是加热面粉和液体得到的糊状物。制作面包时，把它加入其余的面团配料中。"],
      ["The paste{糊状物} helps{帮助} the dough{面团} hold{留住} more{更多} moisture{水分}. The bread{面包} can therefore{因此} stay{保持} soft{松软的} for longer{更久}.", "这种面糊能帮助面团留住更多水分，因此面包可以保持松软更长时间。"],
    ],
  ],
  [
    [
      ["In a laboratory{实验室}, a bumblebee{大黄蜂} faced{面对} a flower{花朵} that was too{过于} high{高的} to reach{够到} directly{直接地}. A small{小的} ball{球} lay{放着} nearby{在附近}.", "在实验室里，一只大黄蜂面对一朵高得无法直接够到的花，附近放着一个小球。"],
      ["The bee{蜂} rolled{滚动} the ball{球} under{到……下面} the flower{花朵} and used{使用} it as a platform{垫脚的平台}. The behavior{行为} raises{提出} questions{问题} about{关于} how insects{昆虫} solve{解决} unfamiliar{不熟悉的} problems{问题}.", "这只蜂把球滚到花朵下方，把它当成垫脚台。这种行为让人思考，昆虫是如何解决陌生问题的。"],
    ],
    [
      ["A cockatoo{凤头鹦鹉} could see{看见} a cashew{腰果} through{透过} a clear{透明的} box{盒子}, but one{一件} tool{工具} was not enough{足够的} to get{取到} it.", "凤头鹦鹉能透过透明盒看到一颗腰果，但仅用一件工具取不出来。"],
      ["The bird{鸟} needed{需要} a tool{工具} to open{打开} a barrier{隔挡} and another{另一件} to reach{够到} the nut{坚果}. The test{测试} explored{探究} whether{是否} it could carry{携带} the tools{工具} it needed{需要}.", "这只鸟需要先用一件工具打开隔挡，再用另一件够到坚果。试验探究了它是否会带上所需的工具。"],
    ],
    [
      ["New{新} Caledonian{喀里多尼亚的} crows{乌鸦} can use{使用} sticks{木棍} to obtain{取得} food{食物}. In one{一项} experiment{实验}, the useful{有用的} stick{木棍} was out of reach{够得到的范围}.", "新喀里多尼亚乌鸦能用木棍取得食物。在一项实验中，那根用得上的木棍一开始够不到。"],
      ["A shorter{较短的} stick{木棍} helped{帮助} a crow{乌鸦} pull{拉} the longer{较长的} one{一根木棍} closer{更近}. The sequence{顺序} shows{展示} that a tool{工具} can solve{解决} an intermediate{中间的} problem{问题}.", "一根较短的木棍帮乌鸦把较长的那根拉近。这个步骤说明，工具可以用来先解决一个中间问题。"],
    ],
  ],
  [
    [
      ["Corals{珊瑚} live{生活} with tiny{微小的} algae{藻类} in their tissues{组织}. These partners{伙伴} contribute{有助于形成} to the color{色彩} of many{许多} reef{珊瑚礁的} corals{珊瑚}.", "珊瑚的组织与微小的藻类共生。这些伙伴参与形成了许多造礁珊瑚的色彩。"],
      ["When water{水} becomes{变得} too{过于} warm{温暖的}, stressed{受到胁迫的} corals{珊瑚} may expel{排出} the algae{藻类}. The coral{珊瑚} then{随后} looks{看起来} pale{苍白的}, a change{变化} known{被称为} as bleaching{白化}.", "水温过高时，受到胁迫的珊瑚可能会排出藻类。珊瑚随后看起来发白，这种变化被称为白化。"],
    ],
    [
      ["Oysters{牡蛎} do{助动词，用于否定} not have{拥有} ears{耳朵}, but their larvae{幼体} can respond{作出反应} to vibrations{振动} in the water{水}. The sound{声音} of a reef{礁石} may offer{提供} a clue{线索}.", "牡蛎没有耳朵，但它们的幼体能对水中振动做出反应。礁石区域的声音可能为它们提供线索。"],
      ["In a test{试验}, more{更多} larvae{幼体} settled{附着} near{靠近} a reef{礁石的} recording{录音} than near{靠近} a recording{录音} from farther{更远} away{离开}. Sound{声音} may therefore{因此} help{帮助} them find{找到} suitable{合适的} habitat{栖息地}.", "在一项试验中，比起较远处的录音，有更多幼体选择在礁区录音附近附着。因此，声音可能有助于它们找到合适的栖息地。"],
    ],
    [
      ["A healthy{健康的} reef{珊瑚礁} is not silent{安静的}. The animals{动物} that live{生活} there{那里} produce{发出} sounds{声音} that can travel{传播} through{穿过} the water{水}.", "健康的珊瑚礁并不是寂静的。生活在那里的动物发出的声音能够在水中传播。"],
      ["A restoration{修复} project{项目} near{靠近} Jamaica{牙买加} plays{播放} recordings{录音} of a healthy{健康的} reef{珊瑚礁}. The speakers{扬声器} let{让} researchers{研究人员} test{验证} whether{是否} sound{声音} can support{促进} recovery{恢复}.", "牙买加附近的一项修复工程播放健康珊瑚礁的录音。借助扬声器，研究人员可以测试声音能否帮助珊瑚礁恢复。"],
    ],
  ],
  [
    [
      ["Monarch{帝王蝶的} butterflies{蝴蝶} travel{行进} long{很长的} distances{距离} to spend{度过} winter{冬季} in central{中部的} Mexico{墨西哥}. Finding{找到} their stopping{停留的} points{地点} is harder{更困难的} than mapping{绘制出} the destination{目的地}.", "帝王蝶长途跋涉，到墨西哥中部过冬。与在地图上标出目的地相比，找出沿途停留点更困难。"],
      ["Tiny{微小的} trackers{追踪器} help{帮助} scientists{科学家} follow{追踪} individual{单个的} butterflies{蝴蝶}. The data{数据} can reveal{揭示} which places{地方} matter{重要} during the journey{旅程}.", "微型追踪器帮助科学家追踪单只蝴蝶。这些数据可以揭示其迁徙途中哪些地点至关重要。"],
    ],
    [
      ["Beijing{北京} swifts{雨燕} spend{度过} part{一部分} of the year{一年} in China{中国} and winter{过冬} in southern{南部的} Africa{非洲}. Their route{路线} crosses{横跨} a remarkable{非同寻常的} distance{距离}.", "北京雨燕一年中有一段时间生活在中国，到非洲南部过冬。它们的迁徙路线横跨很长的距离。"],
      ["Tracking{追踪} makes{使得} the journey{旅程} visible{可见的} to researchers{研究人员}. It can show{显示} how a small{小型的} bird{鸟} moves{迁移} between{在……之间} distant{遥远的} regions{区域}.", "追踪让研究人员能够观察这段旅程。它可以展示一只小鸟是如何往返于遥远地区的。"],
    ],
    [
      ["An Arctic{北极的} tern{燕鸥} can travel{迁徙} from northern{北部的} breeding{繁殖的} grounds{场所} to Antarctic{南极的} waters{水域}. The round{往返的} trip{旅程} covers{行经} a vast{广阔的} distance{距离}.", "北极燕鸥能从北方繁殖地飞到南极水域，这段往返旅程跨越极远的距离。"],
      ["Researchers{研究人员} attached{系上} a small{小型的} tracker{追踪器} to a bird's{鸟的} leg{腿}. Its route{路线} showed{显示} that the journey{旅程} need{需要} not follow{沿着} a straight{笔直的} line{路线}.", "研究人员把一个小型追踪器系在鸟腿上。记录的路线表明，这段旅程不一定沿直线飞行。"],
    ],
  ],
  [
    [
      ["A library{借用中心} of things{物品} lends{借出} equipment{设备} instead{作为替代} of books{书籍}. A carpet{地毯的} cleaner{清洁机}, for example{例子}, may be useful{有用的} only a few{少数的} times{次} a year{一年}.", "物品借用中心出借的是设备，而不是书。以地毯清洁机为例，一年里可能只会用到几次。"],
      ["Borrowing{借用} can reduce{减少} the cost{费用} of occasional{偶尔的} jobs{活儿}. It also gives{提供} several{多个} households{家庭} access{使用机会} to the same{同一的} piece{一件} of equipment{设备}.", "借用可以降低偶尔干一次活的费用，也让多个家庭有机会使用同一件设备。"],
    ],
    [
      ["At a repair{维修} café{咖啡馆}, visitors{来访者} bring{带来} damaged{损坏的} household{家用的} items{物品}. Volunteers{志愿者} examine{检查} them and try{尝试} to fix{修理} them.", "在维修咖啡馆，来访者会带来坏掉的家用物品。志愿者检查这些物品，尝试把它们修好。"],
      ["The repair{维修} can keep{留住；使保持} a useful{有用的} item{物品} out of the waste{垃圾的} stream{流向}. Visitors{来访者} may also learn{学会} a skill{技能} that helps{有帮助} next{下次的} time{时候}.", "修理可以避免还有用的物品变成垃圾。来访者还有可能学到下次用得上的技能。"],
    ],
    [
      ["A group{小组} of friends{朋友} in Portland{波特兰} shares{共用} tools{工具} and kitchen{厨房的} equipment{设备}. Members{成员} can lend{借出} items{物品} that would{会} otherwise{否则} sit{闲置} unused{未使用的}.", "波特兰的一群朋友共用工具和厨具。成员可以把原本会闲置的物品借出去。"],
      ["A simple{简单的} record{记录} of who{谁} has{持有} each item{物品} helps{有助于} the group{小组} stay{保持} organized{井井有条的}. The group{小组} can share{共享} more{更多} without{无须} buying{购买} more{更多}.", "简单记录每件物品在谁那里，有助于让共享井井有条。大家不必多买，也能共用更多物品。"],
    ],
  ],
];

function passageTokens(text) {
  const pattern = /(\p{Script=Latin}+(?:['’-]\p{Script=Latin}+)*)(?:\{([^}]+)\})?/gu;
  const tokens = [];
  let start = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > start) tokens.push({ text: text.slice(start, match.index) });
    const word = match[1];
    tokens.push({ word, meaning: match[2] || PASSAGE_FUNCTION_WORDS.get(word.toLowerCase()) });
    start = match.index + match[0].length;
  }
  if (start < text.length) tokens.push({ text: text.slice(start) });
  return tokens;
}
