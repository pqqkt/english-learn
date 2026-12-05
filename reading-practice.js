"use strict";

// Braces give context-specific glosses; common function words use the shared list.
const PASSAGE_FUNCTION_WORDS = new Map(Object.entries({
  a: "一个；一", an: "一个；一", the: "定冠词，指上下文中特定的人或事物",
  and: "和；并且", or: "或者", but: "但是", so: "因此", that: "那个；引出从句",
  this: "这个", these: "这些", those: "那些", it: "它；有时作形式主语", they: "它们；他们", them: "它们；他们（宾格）", their: "它们的；他们的",
  its: "它的", we: "我们", our: "我们的", us: "我们（宾格）", you: "你；你们", your: "你的", some: "一些", each: "每个", both: "两者都",
  is: "是；处于", are: "是；处于（复数）", was: "是；处于（过去时）", were: "是；处于（过去时）", be: "是；成为", been: "be 的过去分词",
  have: "拥有；也作完成时助动词", has: "拥有；也作完成时助动词", had: "拥有（过去式）；也作助动词", do: "做；也作助动词", does: "do 的第三人称单数", did: "do 的过去式",
  can: "可以；能够", may: "可能；可以", could: "可能；能够", will: "将会", would: "会；将会", must: "必须", should: "应该",
  in: "在……中", on: "在……上；关于", at: "在（某处或某时）", of: "……的", from: "从；来自",
  to: "向；到；也用于不定式", for: "为了；对于", with: "用；带有；和", by: "借助；通过", as: "作为；如同", than: "比",
  after: "在……之后", before: "在……之前", during: "在……期间", when: "当……时", while: "当……时；而", because: "因为",
  where: "在哪里；……的地方", how: "如何", why: "为什么", what: "什么；……的事物", which: "哪个；引出定语从句", who: "谁；……的人",
  not: "不", into: "进入；变为", out: "向外", only: "仅；只", also: "也", if: "如果；是否", whether: "是否",
  about: "关于；大约", between: "在……之间", without: "没有；不借助", more: "更多；更", less: "更少；较不", most: "大多数；最",
  rather: "相反；宁可（rather than：而不是）", even: "甚至", such: "这样的（such as：例如）", very: "非常",
  all: "所有", no: "没有；不", one: "一个；一种", another: "另一个", other: "其他的",
}));

const READING_PRACTICE = {
  navigation: [
    ["Imagine{想象} arriving{到达} in an unfamiliar{不熟悉的} city{城市} with thirty{三十} minutes{分钟} to find{找到} a particular{特定的} address{地址}. In the past{过去}, a visitor{访客} might{可能} have studied{研究} a paper{纸质的} map{地图}, asked{询问} for directions{路线指引}, and tried{尝试} to remember{记住} a few{几个} significant{重要的} landmarks{地标}. Today{如今}, a smartphone{智能手机} can guide{引导} the same{同一个} person{人} almost{几乎} effortlessly{毫不费力地}. This remarkable{显著的} convenience{便利} raises{引出} an interesting{有趣的} question{问题}: what happens{发生} to our understanding{理解} of an environment{环境} when the responsibility{责任} for navigation{导航} is transferred{转移} to a device{设备}?",
      "想象一下，你来到一个陌生的城市，只有三十分钟找到某个地址。过去，访客可能会研究纸质地图、问路，并努力记住几个重要地标。如今，智能手机几乎不费吹灰之力就能为同一个人指路。这种便利引出一个有趣的问题：当导航的责任转移到设备上时，我们对环境的理解会发生什么变化？"],
    ["Navigation{导航} involves{涉及} two{两种} distinct{不同的} abilities{能力}. The first{第一种} is reaching{到达} a destination{目的地} efficiently{高效地}. The second{第二种} is developing{建立} a mental{头脑中的} picture{图景} of the surrounding{周围的} area{区域}. Someone{某个人} who follows{遵循} instructions{指令} may succeed{成功} at the former{前者} without improving{提高} at the latter{后者}. For example{例子}, a commuter{通勤者} who turns{转弯} whenever{每当} a voice{语音} tells{告诉} them to may pay{给予（pay attention：关注）} little{很少的} attention{注意力} to the relationship{关系} between individual{各个的} streets{街道}.",
      "导航涉及两种不同的能力。第一种是高效到达目的地，第二种是在头脑中建立周边地区的整体图景。一个按照指令走的人可能做到了前者，却没有提升后者。例如，一位每次听到语音指令就转弯的通勤者，可能很少关注各条街道之间的位置关系。"],
    ["Researchers{研究人员} studying{研究} digital{数字化的} navigation{导航} have explored{探索} ways{方法} of preserving{保留} this active{主动的} process{过程}. Instead{作为替代（instead of：而不是）} of supplying{提供} precise{精确的} directions{路线指示} at every{每一个} intersection{路口}, an alternative{替代的} system{系统} might{可能} indicate{指示} the general{大致的} location{位置} of a destination{目的地}. Users{使用者} would then{随后} select{选择} a route{路线} themselves{他们自己}, observe{观察} their surroundings{周边环境}, and revise{调整} their decisions{决定} when necessary{必要的}. Such{这种} an approach{方法} makes{使得} reaching{到达} a destination{目的地} slightly{稍微} more demanding{费力的}, yet{然而} it also creates{创造} opportunities{机会} to acquire{获得} spatial{空间的} knowledge{知识}.",
      "研究数字导航的学者一直在探索保留这种主动认知过程的方法。替代性的系统可以不在每个路口给出精确方向，而只指示目的地的大致位置。用户随后自行选择路线、观察周围环境，并在必要时调整决定。这种方法会让到达目的地稍微费力一些，却也创造了获得空间知识的机会。"],
    ["The implications{影响} extend{延伸} beyond{超出} navigation{导航}. Technologies{技术} often{经常} eliminate{消除} difficulties{困难} that once{曾经} required{需要} people{人们} to exercise{运用} particular{特定的} skills{技能}. That does not necessarily{必然} mean{意味着} that those skills{技能} should disappear{消失}. A calculator{计算器}, for instance{例子}, is extremely{极其} useful{有用的}, although{尽管} basic{基本的} numerical{数字的} judgment{判断力} remains{仍然} valuable{有价值的}. Similarly{同样地}, the ability{能力} to recognize{识别} familiar{熟悉的} places{地点} and estimate{估计} distances{距离} may become{变得} especially{尤其} important{重要的} when a battery{电池} fails{失效} or a signal{信号} is unavailable{无法获得的}.",
      "这一问题的影响不限于导航。技术常常消除曾经需要人们运用某种技能才能克服的困难，但并不一定意味着这些技能应该消失。例如，计算器非常有用，基本的数字判断力却仍然很有价值。同样，识别熟悉地点和估算距离的能力，在电池没电或没有信号时可能尤其重要。"],
    ["Ultimately{归根结底}, the challenge{挑战} is not to reject{拒绝} GPS{全球定位系统}, but to use{使用} it deliberately{有意识地}. On a routine{日常的} journey{行程}, someone{某个人} might{可以} occasionally{偶尔} choose{选择} their own{自己的} route{路线} and identify{辨认} a new{新的} landmark{地标}. In uncertain{不确定的} circumstances{情况}, precise{精确的} guidance{指引} may still{仍然} be preferable{更合适的}. The aim{目标} is to enjoy{享受} technological{技术上的} assistance{帮助} while retaining{保留} the capacity{能力} to understand{理解} the world{世界} independently{独立地}.",
      "归根结底，真正的挑战不是拒绝 GPS，而是有意识地使用它。在日常出行中，我们有时可以自行选择路线，并辨认一个新地标。在情况不确定时，精确的导航指引仍可能是更合适的选择。目标是在享受技术帮助的同时，保留独立理解世界的能力。"],
  ],
  lighting: [
    ["For many{许多} decades{数十年}, brighter{更明亮的} streets{街道} have been regarded{被视为} as evidence{证据} of progress{进步}. Artificial{人工的} lighting{照明} allows{使得} businesses{商家} to remain{保持} open{营业的} after sunset{日落}, helps{帮助} pedestrians{行人} recognize{辨认} obstacles{障碍物}, and makes{使得} public{公共的} spaces{空间} accessible{可使用的} for longer{更长的} periods{时段}. Yet{然而} the widespread{广泛的} availability{可获得性} of electricity{电力} has also encouraged{促使} communities{社区} to illuminate{照亮} locations{场所} where light{灯光} serves{发挥} little{很少的} practical{实际的} purpose{用途}. The consequences{后果}, although{尽管} easily{容易地} overlooked{被忽视} by humans{人类}, are significant{显著的} for the natural{自然的} world{世界}.",
      "几十年来，更明亮的街道一直被视为进步的标志。人工照明让商家能在日落后继续营业，帮助行人辨认障碍，并延长公共空间的可使用时间。然而，电力的普及也让社区倾向于照亮那些灯光几乎没有实际用途的地方。其后果虽然容易被人类忽视，却对自然界产生显著影响。"],
    ["An example{例子} from a Belgian{比利时的} national{国家的} park{公园} illustrates{说明} a different{不同的} attitude{态度}. Rather than assuming{假定} that every{每一条} road{道路} requires{需要} permanent{持续的} illumination{照明}, local{当地的} authorities{管理部门} have considered{考虑} reducing{减少} unnecessary{不必要的} lighting{照明} along{沿着} selected{选定的} routes{路段}. The proposal{提议} reflects{反映} growing{日益增长的} awareness{认识} that darkness{黑暗} is not simply{仅仅} the absence{缺乏} of a public{公共的} service{服务}. In environments{环境} inhabited{栖息} by nocturnal{夜间活动的} wildlife{野生动物}, it is an essential{必要的} feature{特征} of a healthy{健康的} ecosystem{生态系统}.",
      "比利时的一座国家公园体现出一种不同的态度。当地管理部门没有假定每条道路都需要持续照明，而是考虑在选定路段减少不必要的灯光。这项提议反映出人们日益意识到，黑暗不只是缺少公共服务。在夜行动物栖息的环境里，它是健康生态系统不可缺少的特征。"],
    ["Animals{动物} that are active{活跃的} at night{夜晚} have adapted{适应} to particular{特定的} patterns{规律} of light{光线} and darkness{黑暗}. Excessive{过多的} illumination{照明} can interfere{干扰} with activities{活动} such as finding{寻找} food{食物}, attracting{吸引} partners{伴侣}, or moving{移动} through{穿过} an unfamiliar{陌生的} landscape{地形环境}. A road{道路} that appears{显得} harmless{无害的} to a driver{驾驶者} may therefore{因此} represent{构成} a barrier{障碍} to a small{小型的} creature{生物} trying{试图} to travel{移动} between suitable{适宜的} habitats{栖息地}. The cumulative{累积的} effect{影响} of numerous{许多的} individual{单独的} lights{灯} deserves{值得} attention{关注}.",
      "夜间活跃的动物已适应特定的明暗规律。过度照明可能干扰觅食、吸引伴侣或穿越陌生地形等活动。因此，一条在驾驶者看来毫无危害的路，对试图在适宜栖息地之间移动的小型生物而言，可能构成障碍。众多单个灯具所产生的累积影响值得关注。"],
    ["However{然而}, turning{使变为（turn off：关闭）} off{关闭；离开} lights{灯} everywhere{到处} would be an equally{同样地} simplistic{过于简单化的} response{应对措施}. Residents{居民} may have legitimate{合理的} concerns{担忧} about visibility{能见度} and personal{个人的} security{安全}. An effective{有效的} policy{政策} must therefore{因此} distinguish{区分} between places{地点} where illumination{照明} is necessary{必要的} and those where it produces{带来} few{很少的} benefits{益处}. Local{当地的} planners{规划者} could consult{征询} residents{居民}, assess{评估} traffic{交通} conditions{状况}, and consider{考虑} options{选择} such as directing{引导} light{灯光} towards{朝向} the ground{地面} rather than the surrounding{周围的} countryside{乡野}.",
      "然而，到处关闭灯光也是一种同样过于简单化的应对措施。居民可能有关于能见度和人身安全的合理担忧。因此，有效的政策必须区分确实需要照明的地点和照明收益很小的地点。当地规划者可以征询居民意见、评估交通状况，并考虑把光照向地面而不是周围乡野等方案。"],
    ["The broader{更广泛的} lesson{启示} is that technological{技术上的} progress{进步} does not always{总是} require{需要} more equipment{设备} or greater{更多的} consumption{消耗}. Sometimes{有时}, improvement{改善} comes{来自} from recognizing{认识到} when an existing{已有的} service{服务} is unnecessary{不必要的}. A thoughtful{经过深思的} approach{方法} to lighting{照明} can respect{兼顾} the needs{需求} of people{人们} and wildlife{野生动物} by providing{提供} light{灯光} where and when it serves{发挥} a genuine{真正的} purpose{作用}.",
      "更广泛的启示是，技术进步并不总是需要更多设备或更大消耗。有时，认识到已有的服务何时不再必要，就能够带来改善。经过深思的照明方案，可以在灯光确实发挥作用的地点和时段提供照明，从而兼顾人类与野生动物的需求。"],
  ],
  labels: [
    ["Consider{思考} a consumer{消费者} standing{站立} in front{前面（in front of：在……前面）} of a refrigerator{冰箱}, holding{拿着} a container{容器} of food{食物}. The printed{印刷的} date{日期} has apparently{似乎} passed{过去}, yet{然而} the purpose{含义} of that date{日期} is unclear{不明确的}. Is it a warning{警告} about safety{安全}, an estimate{估计} of peak{最佳的} quality{品质}, or merely{仅仅} a reminder{提醒} intended{旨在} for the retailer{零售商}? Faced{面对} with this uncertainty{不确定性}, the consumer{消费者} may decide{决定} to discard{丢弃} the product{商品}. Repeated{重复发生} across{遍及} thousands{数以千计} of households{家庭}, decisions{决定} of this kind{类型} could contribute{促成} to considerable{大量的} waste{浪费}.",
      "设想一位消费者站在冰箱前，手里拿着一盒食品。印在包装上的日期似乎已经过了，但这个日期的含义并不明确。它是安全警告、最佳品质的估计日期，还是仅仅给零售商看的提醒？面对这种不确定性，消费者可能决定丢掉这份食品。数千个家庭反复做出类似决定，就可能造成大量浪费。"],
    ["One source{根源} of confusion{困惑} is the variety{多样性} of expressions{措辞} used{使用} to describe{描述} dates{日期}. Different{不同的} phrases{短语} may appear{看起来} interchangeable{可以互换的} to an ordinary{普通的} shopper{购物者}, although{尽管} they convey{传达} different{不同的} information{信息}. A date{日期} intended{旨在} to assist{协助} a store{商店} in managing{管理} its inventory{库存}, for instance{例子}, does not serve{具有} the same{相同的} function{功能} as a label{标签} that communicates{传达} a safety{安全} concern{问题}. Without{缺乏} consistent{一致的} terminology{术语}, consumers{消费者} must interpret{理解} these differences{区别} on their own{自己}.",
      "困惑的一个根源是描述食品日期的措辞多种多样。不同短语在普通购物者看来可能可以互换，尽管它们其实传达不同的信息。例如，为帮助商店管理库存而设定的日期，与传达安全问题的标签具有不同功能。如果没有统一的术语，消费者就必须自行理解其中的区别。"],
    ["California{加利福尼亚州} has pursued{推进} a more standardized{标准化的} approach{方案} to food{食品} date{日期} labeling{标签标注}. The idea{思路} is to distinguish{区分} information{信息} about freshness{新鲜程度} from information{信息} about safety{安全性}, rather than presenting{呈现} shoppers{购买者} with several{多个} ambiguous{含义模糊的} expressions{措辞}. Clearer{更清晰的} wording{用语} does not change{改变} the characteristics{特性} of the food{食品} itself{本身}, but it may reduce{减少} the mental{认知的} effort{精力} required{所需的} to interpret{理解} a package{包装}. That matters{很重要} particularly{尤其} when people{人们} are making{做出} rapid{快速的} decisions{决定} amid{在……之中} many{许多} competing{相互竞争的} demands{需求}.",
      "加利福尼亚州推进了更加标准化的食品日期标注方案。其思路是区分新鲜程度和安全性的信息，而不是给购物者呈现好几个含义模糊的说法。更明确的用语不会改变食品自身的特性，却可能减少理解包装所需的认知精力。当人们在应付许多其他需求的同时必须快速做决定时，这一点尤为重要。"],
    ["Nevertheless{然而}, a revised{经过修订的} label{标签} cannot{不能} solve{解决} the entire{全部的} problem{问题} of food{食品} waste{浪费}. Purchasing{购买} excessive{过多的} quantities{数量}, forgetting{忘记} products{食品} already{已经} stored{储存} at home{家中}, and failing{未能} to plan{规划} meals{饮食} are also important{重要的} factors{因素}. In addition{此外（in addition）}, the safety{安全性} of food{食品} depends{取决于} on its particular{具体的} type{种类} and the conditions{条件} under{在……下} which it has been handled{处理} and stored{储存}. Labels{标签} therefore{因此} need{需要} to be understood{理解} within{在……范围内} a broader{更广泛的} context{背景}, not treated{对待} as a universal{普遍适用的} solution{解决办法}.",
      "然而，修订后的标签无法解决食品浪费的全部问题。买得过多、忘记家里已经储存的食品，以及没有规划饮食，也都是重要因素。此外，食品安全取决于具体食品的种类，以及处理和储存它的条件。因此，需要结合更广泛的背景理解标签，而不能把它当成一种万能方案。"],
    ["This example{例子} offers{提供} a useful{有价值的} lesson{启示} for public{公共的} policy{政策}. Complex{复杂的} social{社会的} problems{问题} do not always{总是} demand{需要} complicated{繁杂的} interventions{干预措施}. By making{使得} everyday{日常的} information{信息} easier{更容易} to understand{理解}, governments{政府} and businesses{企业} can help{帮助} individuals{个人} make{做出} more informed{知情的} choices{选择}. Such{这样的} improvements{改进} are modest{有限的} in isolation{单独来看}, but their influence{影响} can become{变得} substantial{可观的} when millions{数百万} of choices{选择} are made{做出} each day{天}.",
      "这一例子为公共政策提供了有价值的启示。复杂的社会问题并不总是需要繁杂的干预措施。通过让日常信息更加易于理解，政府和企业可以帮助个人做出信息更充分的选择。单独来看，这些改进可能有限，但当每天有数百万人做出选择时，它们的影响就可能相当可观。"],
  ],
};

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
