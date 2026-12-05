"use strict";

// Each row supplies ten flashcards in English | part of speech | Chinese order.
const WORD_PACKS = [
  ["城市与环境", `
    canopy|n.|树冠层; shade|n.|阴凉处; urban|adj.|城市的; suburb|n.|郊区; street|n.|街道; square|n.|广场; district|n.|地区；行政区; avenue|n.|大街; pavement|n.|人行道（英式）; crossing|n.|过街处;
    traffic|n.|交通；车流; commute|v.|通勤; pedestrian|n.|行人; cyclist|n.|骑自行车的人; route|n.|路线; landmark|n.|地标; landscape|n.|景观; rooftop|n.|屋顶; courtyard|n.|庭院; fountain|n.|喷泉;
    climate|n.|气候; heatwave|n.|热浪; temperature|n.|温度; breeze|n.|微风; humidity|n.|湿度; rainfall|n.|降雨量; shelter|n.|遮蔽处；庇护所; surface|n.|表面; absorb|v.|吸收; reflect|v.|反射;
    shade tree|n.|遮阴树; reduce|v.|减少; improve|v.|改善; maintain|v.|维护；维持; plant|v.|栽种; protect|v.|保护; expand|v.|扩大; compare|v.|比较; measure|v.|测量; monitor|v.|监测;
    habitat|n.|栖息地; species|n.|物种; wetland|n.|湿地; biodiversity|n.|生物多样性; pollution|n.|污染; emission|n.|排放物；排放; sustainable|adj.|可持续的; resident|n.|居民; neighborhood|n.|街区；邻里; community|n.|社区;
  `],
  ["天空与太空", `
    eclipse|n.|日食；月食; orbit|n.|轨道; planet|n.|行星; satellite|n.|卫星; telescope|n.|望远镜; galaxy|n.|星系; universe|n.|宇宙; star|n.|恒星; moon|n.|月球；卫星; sunlight|n.|阳光;
    shadow|n.|影子；阴影; horizon|n.|地平线; atmosphere|n.|大气层; gravity|n.|重力；引力; rotation|n.|自转；旋转; axis|n.|轴; hemisphere|n.|半球; asteroid|n.|小行星; comet|n.|彗星; crater|n.|陨石坑;
    probe|n.|探测器; spacecraft|n.|航天器; astronaut|n.|宇航员; rocket|n.|火箭; mission|n.|任务; launch|v.|发射; observe|v.|观测; detect|v.|探测到; capture|v.|捕捉；拍摄; image|n.|图像;
    visible|adj.|可见的; distant|adj.|遥远的; partial|adj.|部分的; total|adj.|完全的；全部的; align|v.|排成一线；对齐; block|v.|挡住; pass|v.|经过; approach|v.|接近; vanish|v.|消失; emerge|v.|出现;
    phase|n.|阶段；月相; cycle|n.|周期; predict|v.|预测; evidence|n.|证据; discovery|n.|发现; mystery|n.|谜团; diameter|n.|直径; scale|n.|尺度；比例; angle|n.|角度; position|n.|位置;
  `],
  ["厨房与食物科学", `
    ingredient|n.|配料; recipe|n.|食谱; dough|n.|面团; flour|n.|面粉; yeast|n.|酵母; starter|n.|发酵引子; sourdough|n.|酸面包；酸面团; crust|n.|面包外皮; crumb|n.|面包内瓤；碎屑; loaf|n.|一条面包;
    fermentation|n.|发酵; bacteria|n.|细菌; microbe|n.|微生物; moisture|n.|水分; texture|n.|质地；口感; flavor|n.|风味; aroma|n.|香气; mixture|n.|混合物; leaven|v.|使面团发起; batch|n.|一批；一炉;
    knead|v.|揉面; stir|v.|搅拌; blend|v.|混合; pour|v.|倒入; whisk|v.|快速搅打; slice|v.|切片; sprinkle|v.|撒; bake|v.|烘烤; roast|v.|烤制; simmer|v.|用小火慢煮;
    boil|v.|煮沸; steam|v.|蒸; preserve|v.|保存；保鲜; chill|v.|冷却；冷藏; dissolve|v.|溶解; dilute|v.|稀释; thicken|v.|使变稠; sour|adj.|酸的; crisp|adj.|酥脆的; tender|adj.|软嫩的;
    sticky|adj.|黏的; soft|adj.|柔软的; fresh|adj.|新鲜的; ripe|adj.|成熟的; portion|n.|一份; staple|n.|主食; grain|n.|谷物；谷粒; liquid|n.|液体; container|n.|容器; homemade|adj.|家里做的;
  `],
  ["动物与工具", `
    bee|n.|蜜蜂; bumblebee|n.|大黄蜂; cockatoo|n.|凤头鹦鹉; crow|n.|乌鸦; parrot|n.|鹦鹉; insect|n.|昆虫; feather|n.|羽毛; beak|n.|鸟喙; claw|n.|爪子; wing|n.|翅膀;
    tool|n.|工具; stick|n.|棍；枝条; ball|n.|球; box|n.|盒子; nut|n.|坚果; seed|n.|种子; reward|n.|奖励; puzzle|n.|谜题; barrier|n.|障碍物; opening|n.|开口;
    grip|v.|紧握; grasp|v.|抓住；理解; lift|v.|抬起; carry|v.|携带; roll|v.|滚动; push|v.|推; pull|v.|拉; reach|v.|够到; poke|v.|戳；捅; insert|v.|插入;
    remove|v.|移除; choose|v.|选择; solve|v.|解决; attempt|v.|尝试; copy|v.|模仿；复制; repeat|v.|重复; adapt|v.|适应；调整; train|v.|训练; explore|v.|探索; combine|v.|组合;
    clever|adj.|聪明的; flexible|adj.|灵活的; curious|adj.|好奇的; complex|adj.|复杂的; behavior|n.|行为; experiment|n.|实验; trial|n.|试验；尝试; sequence|n.|顺序；序列; task|n.|任务; success|n.|成功;
  `],
  ["海洋与珊瑚", `
    ocean|n.|海洋; coast|n.|海岸; shore|n.|岸边; reef|n.|礁; coral|n.|珊瑚; algae|n.|藻类; oyster|n.|牡蛎; shell|n.|壳; larva|n.|幼体；幼虫; tide|n.|潮汐;
    wave|n.|波浪; current|n.|洋流；水流; shallow|adj.|浅的; depth|n.|深度; seabed|n.|海床; marine|adj.|海洋的; underwater|adj.|水下的; waterproof|adj.|防水的; acoustic|adj.|声音的；声学的; vibration|n.|振动;
    frequency|n.|频率; signal|n.|信号; noise|n.|噪声; recording|n.|录音; speaker|n.|扬声器; attract|v.|吸引; settle|v.|定居；附着; attach|v.|附着；连接; float|v.|漂浮; sink|v.|下沉;
    bleach|v.|使变白；白化; expel|v.|排出; stress|n.|压力；胁迫; tissue|n.|组织; healthy|adj.|健康的; damaged|adj.|受损的; recover|v.|恢复; restore|v.|修复; conserve|v.|保护；保存; survive|v.|存活;
    die off|phr. v.|相继死亡; ecosystem|n.|生态系统; organism|n.|生物体; symbiosis|n.|共生关系; colony|n.|群落；群体; nursery|n.|育幼场；苗圃; threaten|v.|威胁; decline|n.|下降；衰退; project|n.|项目; research|n.|研究;
  `],
  ["动物与迁徙", `
    migrate|v.|迁徙; migration|n.|迁徙; monarch|n.|帝王蝶；君主; butterfly|n.|蝴蝶; swift|n.|雨燕; tern|n.|燕鸥; flock|n.|一群鸟; nest|n.|巢; breed|v.|繁殖; hatch|v.|孵化;
    tracking|n.|追踪; tracker|n.|追踪器; miniature|adj.|微型的; device|n.|装置; data|n.|数据; chart|n.|图表；海图; location|n.|地点；位置; distance|n.|距离; journey|n.|旅程; destination|n.|目的地;
    direction|n.|方向; navigate|v.|导航；辨别路线; orient|v.|确定方向; guide|v.|引导; depart|v.|出发; arrive|v.|到达; return|v.|返回; land|v.|降落; stopover|n.|中途停留; crossing point|n.|通行点；穿越点;
    tailwind|n.|顺风; headwind|n.|逆风; altitude|n.|海拔；高度; fly|v.|飞行; soar|v.|翱翔; glide|v.|滑翔; pace|n.|速度；步调; endurance|n.|耐力; survive the winter|phr.|熬过冬天; season|n.|季节;
    inland|adv.|向内陆；在内陆; northward|adv.|向北; southward|adv.|向南; continent|n.|大陆；大洲; border|n.|边界; across|prep.|穿过；横过; remarkable|adj.|非凡的；显著的; record|n.|纪录；记录; pattern|n.|模式；规律; population|n.|种群；人口;
  `],
  ["维修与共享", `
    repair|v.|修理; mend|v.|修补; replace|v.|替换; fix|v.|修好；解决; reuse|v.|再利用; recycle|v.|回收利用; borrow|v.|借入; lend|v.|借出; rent|v.|租用；出租; share|v.|分享；共用;
    donate|v.|捐赠; exchange|v.|交换; volunteer|n.|志愿者; owner|n.|所有者; member|n.|成员; contact|v.|联系; register|v.|登记；注册; reserve|v.|预订；保留; collect|v.|领取；收集; deliver|v.|交付;
    workshop|n.|工坊；工作坊; appliance|n.|家用电器; handle|n.|把手; button|n.|按钮；纽扣; cable|n.|电缆; plug|n.|插头; battery|n.|电池; switch|n.|开关; screw|n.|螺丝; screwdriver|n.|螺丝刀;
    drill|n.|钻机；钻头; hammer|n.|锤子; needle|n.|针; thread|n.|线；线索; glue|n.|胶水; tape|n.|胶带; scissors|n.|剪刀; carpet|n.|地毯; cleaner|n.|清洁工具；清洁剂; equipment|n.|设备;
    broken|adj.|坏了的; spare|adj.|备用的；多余的; available|adj.|可获得的；有空的; affordable|adj.|负担得起的; durable|adj.|耐用的; waste|n.|废物；浪费; expense|n.|开支；费用; fee|n.|费用; budget|n.|预算; consumption|n.|消费；消耗;
  `],
].map(([theme, text]) => ({
  theme,
  cards: text.trim().split(";").map((entry) => entry.trim()).filter(Boolean).map((entry) => {
    const [word, type, meaning] = entry.split("|");
    return { word, type, meaning };
  }),
}));
