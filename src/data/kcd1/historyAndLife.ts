import type {
  FactionData,
  HistoricalEvent,
  MedievalLifeTopic,
  TavernHotspot,
} from '../../types/world';

export const KCD1_FACTIONS: FactionData[] = [
  {
    id: 'wenceslas-loyalists',
    name: '瓦茨拉夫四世保王贵族同盟',
    englishName: 'Loyalists of King Wenceslas IV',
    alignment: '捍卫波西米亚合法王权与地方秩序',
    color: '#b18d47',
    description:
      '由莱帕的汉努什、德沃尔采的拉德季·科比拉与塔尔木堡的迪维什等波西米亚贵族组成。在国王瓦茨拉夫四世被囚维也纳期间，竭力保卫萨扎瓦河谷免受西吉斯蒙德与雇佣兵吞并。',
    keyFigures: ['hanush', 'hans-capon', 'radzig', 'divish', 'bernard', 'robard'],
  },
  {
    id: 'sigismund-league',
    name: '西吉斯蒙德与库曼雇佣军势力',
    englishName: 'Sigismund of Luxembourg & Cuman Mercenaries',
    alignment: '匈牙利国王武力干涉与贵族联盟',
    color: '#722620',
    description:
      '卢森堡的西吉斯蒙德联合不满瓦茨拉夫统治的波西米亚大贵族（贵族联盟），率领匈牙利军队与骁勇善战的库曼轻骑兵侵入波西米亚，劫掠银矿并扶植伊斯特万·托特等代理人颠覆保王领地。',
    keyFigures: ['istvan-toth', 'markvart'],
  },
  {
    id: 'bohemian-clergy',
    name: '波西米亚教会与本笃会修道院',
    englishName: 'Bohemian Church & Benedictine Order',
    alignment: '宗教权威、知识保存与改革前夜的裂痕',
    color: '#8f7d5b',
    description:
      '以莎邵本笃会修道院与各教区教堂为代表。既有保存典籍与医疗的静修传统，也存在管理腐败；同时在乌兹茨等基层教区，扬·胡斯的改革思潮正悄然萌芽。',
    keyFigures: ['abbot-peter', 'godwin', 'sebastian'],
  },
  {
    id: 'commoners',
    name: '萨扎瓦城镇平民、工匠与难民',
    englishName: 'Burghers, Craftsmen & Skalitz Refugees',
    alignment: '在战乱夹缝中求生的普通波西米亚人',
    color: '#4f6250',
    description:
      '铁匠、磨坊主、农夫、草药师与失去家园的斯卡里茨幸存者。他们既无铠甲也无封地，却是真正承受战争代价并支撑起整个中世纪社会运转的基石。',
    keyFigures: ['henry', 'theresa', 'johanka', 'matthew-fritz'],
  },
];

export const KCD1_EVENTS: HistoricalEvent[] = [
  {
    id: 'charles-iv-death',
    worldId: 'kcd1',
    dateLabel: '1378年11月',
    year: 1378,
    title: '查理四世驾崩，瓦茨拉夫四世继位',
    englishTitle: 'Death of Emperor Charles IV',
    sourceType: 'historical',
    characterIds: [],
    summary:
      '被誉为“祖国之父”的波西米亚国王兼神圣罗马帝国皇帝查理四世辞世，波西米亚黄金时代落幕。其长子瓦茨拉夫四世继位，却因倦于政务与大贵族尖锐对立，为1403年内战埋下伏笔。',
    historicalReality:
      '真实历史事件。瓦茨拉夫四世在位期间与波西米亚大贵族联盟（Panská jednota）爆发多次冲突，并在1400年被德意志选帝侯废黜罗马人民的国王头衔。',
    gameDepiction: '作为《天国：拯救》开场序言的核心历史背景，奠定整个1403年乱世基调。',
  },
  {
    id: 'wenceslas-imprisoned',
    worldId: 'kcd1',
    dateLabel: '1402年3月',
    year: 1402,
    title: '西吉斯蒙德绑架瓦茨拉夫四世',
    englishTitle: 'Capture of King Wenceslas IV',
    sourceType: 'historical',
    characterIds: [],
    summary:
      '匈牙利国王西吉斯蒙德（瓦茨拉夫四世同父异母之弟）趁乱介入波西米亚政局，将兄长软禁于维也纳，并借机率领匈牙利与库曼军队掠夺波西米亚银矿重镇。',
    historicalReality:
      '真实历史事件。西吉斯蒙德于1402年囚禁瓦茨拉夫四世并劫掠库特纳霍拉（Kuttenberg）王室国库，引发波西米亚保王派贵族强烈反抗。',
    gameDepiction: '直接导致1403年春波西米亚陷入无王可用的内战状态，拉泰与塔尔木堡贵族被迫各自备战。',
  },
  {
    id: 'skalitz-raid',
    worldId: 'kcd1',
    dateLabel: '1403年3月23日',
    year: 1403,
    title: '银斯卡里茨之劫',
    englishTitle: 'The Razing of Silver Skalitz',
    sourceType: 'hybrid',
    locationId: 'skalitz',
    characterIds: ['radzig', 'henry', 'theresa', 'markvart', 'divish'],
    summary:
      '西吉斯蒙德麾下大军与库曼雇佣兵突袭忠于瓦茨拉夫四世的王室银矿重镇斯卡里茨。全城焚毁，拉德季·科比拉趁暴风雨夜率残部撤往拉泰，幸存者四散逃亡。',
    historicalReality:
      '【真实历史】1403年3月，西吉斯蒙德确曾攻打拉德季·科比拉驻守的银斯卡里茨；拉德季趁夜雨带领守军与部分居民撤离，城堡与小镇随后被焚毁。',
    gameDepiction:
      '【游戏剧情】铁匠马丁一家遇难、亨利单骑奔赴塔尔木堡报信以及马科瓦特·冯·奥利茨亲率此役（历史上马科瓦特已于1402年底阵亡）属于游戏艺术化叙事。',
  },
  {
    id: 'rattay-refuge',
    worldId: 'kcd1',
    dateLabel: '1403年春',
    year: 1403,
    title: '拉泰庇护与双堡结盟',
    englishTitle: 'Refuge in Rattay',
    sourceType: 'hybrid',
    locationId: 'rattay',
    characterIds: ['hanush', 'hans-capon', 'radzig', 'henry', 'theresa', 'bernard'],
    summary:
      '流亡的拉德季·科比拉与斯卡里茨难民抵达拉泰。汉努什·莱帕接纳拉德季暂驻皮尔克施泰因庄园，拉泰成为萨扎瓦保王同盟的指挥中枢。',
    historicalReality:
      '【历史契合】拉德季撤离斯卡里茨后确在拉泰与萨扎瓦地区获得保王贵族庇护，此时拉泰由汉努什作为年轻领主扬·普塔切克（汉斯·卡蓬）的监护人执政。',
    gameDepiction:
      '【游戏剧情】亨利在拉泰磨坊苏醒，入列拉泰守备队，并与汉斯·卡蓬从冲突走向结盟。',
  },
  {
    id: 'neuhof-investigation',
    worldId: 'kcd1',
    dateLabel: '1403年春末',
    year: 1403,
    title: '新屯马场血案与追凶',
    englishTitle: 'Massacre at Neuhof',
    sourceType: 'game_story',
    locationId: 'neuhof',
    characterIds: ['bernard', 'radzig', 'henry', 'godwin'],
    summary:
      '身份不明的匪徒夜袭拉泰命脉新屯马场，屠杀大批良马与牧工。线索顺着烧炭工密林一路延伸至乌兹茨，逐渐揭开幕后有组织军事阴谋的冰山一角。',
    historicalReality:
      '【历史背景】中世纪波西米亚内战中，袭击敌方领地牧场与烧毁农庄是削弱领主经济与骑兵补给的常见游击手段。',
    gameDepiction:
      '【游戏主线】纯游戏原创侦查剧情，串联起新屯、北部林区烧炭工与乌兹茨戈德温神父。',
  },
  {
    id: 'baptism-of-fire',
    worldId: 'kcd1',
    dateLabel: '1403年初夏',
    year: 1403,
    title: '普里比斯拉维茨“火焰洗礼”之战',
    englishTitle: 'Battle of Pribyslavitz (Baptism of Fire)',
    sourceType: 'game_story',
    locationId: 'pribyslavitz',
    characterIds: ['radzig', 'divish', 'hanush', 'robard', 'henry'],
    summary:
      '拉泰与塔尔木堡联军深入西北密林，强攻库曼人与匪帮盘踞的普里比斯拉维茨营地。亨利在山坡破败教堂阁楼击败宿敌矮子，但夺回拉德季之剑的希望再度落空。',
    historicalReality:
      '【历史背景】15世纪初波西米亚林区确有大量失控雇佣兵与匪帮盘踞废弃村落，地方领主须联合出兵清剿。',
    gameDepiction:
      '【游戏主线】第一部中段最宏大的野战攻防战；战后聚落重建归属官方DLC《废土新生》。',
  },
  {
    id: 'sasau-counterfeit',
    worldId: 'kcd1',
    dateLabel: '1403年夏',
    year: 1403,
    title: '莫霍杰德投毒案与莎邵伪币网',
    englishTitle: 'Merhojed Poisoning & Sasau Counterfeiters',
    sourceType: 'game_story',
    locationId: 'sasau',
    characterIds: ['henry', 'radzig', 'ulrich', 'abbot-peter'],
    summary:
      '敌方势力在莫霍杰德水井投毒掩盖情报，并利用莎邵工匠与废弃银矿私铸劣质布拉格格罗申筹措军费。亨利不仅协助救治村庄，更乔装见习修士潜入莎邵本笃会回廊追查内鬼。',
    historicalReality:
      '【历史背景】波西米亚1403年战乱期间伪造银币泛滥，货币贬值严重冲击城镇商贸。',
    gameDepiction: '【游戏主线】通过医疗、侦探与修道院潜行展现中世纪社会的多个切面。',
  },
  {
    id: 'vranik-assault',
    worldId: 'kcd1',
    dateLabel: '1403年夏末',
    year: 1403,
    title: '弗拉尼克强攻与塔尔木堡围城战',
    englishTitle: 'Assault on Vranik & Siege of Talmberg',
    sourceType: 'game_story',
    locationId: 'talmberg',
    characterIds: ['hanush', 'hans-capon', 'radzig', 'divish', 'stephanie', 'robard', 'istvan-toth', 'henry'],
    summary:
      '联军强攻弗拉尼克营地却落入调虎离山之计——伊斯特万·托特趁虚夺占塔尔木堡并扣押拉德季与斯蒂法妮夫人。联军被迫动用巨型配重投石机展开旷日持久的围城，最终伊斯特万携剑脱身，汉斯与亨利则受命北上出使特罗斯基。',
    historicalReality:
      '【历史背景】1403年底瓦茨拉夫四世成功逃离维也纳重返波西米亚，波西米亚局势进入新一轮贵族博弈（亦衔接《天国：拯救2》时代背景）。',
    gameDepiction:
      '【游戏主线高潮】真实还原15世纪配重投石机架设、围城后勤筹备与谈判交换人质的战争常态。',
  },
];

export const KCD1_TAVERN_HOTSPOTS: TavernHotspot[] = [
  {
    id: 'tavern-tankard',
    name: '锡制麦酒杯',
    englishName: 'Pewter Ale Tankard',
    x: 24,
    y: 66,
    category: '饮食与饮水',
    summary: '波西米亚人每日不可或缺的“液体面包”。',
    historicalDetail:
      '15世纪城镇井水常受污染，经过发酵的淡麦酒（Pivo）反而更安全卫生。波西米亚早已盛行啤酒花酿造工艺，无论农夫还是教士每日都会饮用低度麦酒补充热量。',
  },
  {
    id: 'tavern-bread',
    name: '粗黑麦面包',
    englishName: 'Coarse Rye Bread',
    x: 42,
    y: 72,
    category: '日常主食',
    summary: '中世纪平民餐桌的绝对核心，既作主食也可充当餐盘。',
    historicalDetail:
      '细白小麦面包是贵族专属，普通波西米亚村民食用由黑麦、大麦或燕麦烤制的深色硬面包。在酒馆中，厚面包片（Trencher）常被用来盛放炖肉与浓汤，浸透肉汁后再吃掉。',
  },
  {
    id: 'tavern-dice',
    name: '木制骰盅与骨骰',
    englishName: 'Farkle Dice Cup',
    x: 56,
    y: 68,
    category: '酒馆娱乐',
    summary: '拉泰与乌兹茨酒馆夜里最热闹的博弈——六骰子“法克尔”（Farkle）。',
    historicalDetail:
      '中世纪酒馆是平民难得的社交与消遣空间。手雕牛骨骰子随处可见，甚至催生了在骰子内部灌铅作弊的“灌铅骰”，领主法令虽屡禁赌博，却从未真正杜绝。',
  },
  {
    id: 'tavern-groschen',
    name: '布拉格格罗申钱袋',
    englishName: 'Prague Groschen Pouch',
    x: 68,
    y: 73,
    category: '商贸与货币',
    summary: '中欧最受信任的银币，铸有波西米亚双尾狮与王冠纹样。',
    historicalDetail:
      '1300年由瓦茨拉夫二世在库特纳霍拉推行铸造的布拉格格罗申（Pražský groš）含银量高、通行中欧。1403年战乱引发的私铸伪币危机，直接威胁到集市物价与普通工匠的生计。',
  },
  {
    id: 'tavern-candle',
    name: '牛油蜡烛与烛台',
    englishName: 'Tallow Candle',
    x: 34,
    y: 44,
    category: '照明与昼夜',
    summary: '入夜后唯一的光源，昂贵的蜂蜡仅归教堂与大贵族所有。',
    historicalDetail:
      '中世纪乡村与酒馆普遍燃烧廉价的动物油脂（牛油）蜡烛，烟气较重且需频繁剪去烛芯。正因夜间照明昂贵且城外危险，拉泰等城镇严格执行入夜持火把通行的宵禁规矩。',
  },
  {
    id: 'tavern-hearth',
    name: '石砌壁炉与铁锅',
    englishName: 'Stone Hearth & Perpetual Stew',
    x: 76,
    y: 38,
    category: '取暖与烹饪',
    summary: '终日微沸的杂烩大锅，维系着寒冷雨夜里旅人的体温。',
    historicalDetail:
      '酒馆灶台上的铁锅通常连续数日不断添加豆类、卷心菜、洋葱、燕麦与少量咸肉熬煮（“永续炖锅”），旅人花上寥寥数枚铜币即可舀上一碗热食。',
  },
];

export const KCD1_MEDIEVAL_LIFE: MedievalLifeTopic[] = [
  {
    id: 'life-smithy',
    title: '铁匠铺、锻剑与盔甲工艺',
    englishTitle: 'Blacksmithing & Armourcraft',
    category: '手工业',
    summary: '从农夫的铁犁到骑士的板甲，15世纪初正值欧洲锁子甲向全身板甲过渡的关键年代。',
    details: [
      '1403年的波西米亚战场上，普通民兵与守备兵多穿绗缝武装衣（Gambeson）、锁子甲与铁帽；唯有富裕骑士与大贵族才负担得起定制的胸甲与巴昔涅头盔（Bascinet）。',
      '锻造一把优质长剑需要反复折叠锻打高碳钢刃与韧性铁芯，并在油或水中精准淬火，拉德季之剑便凝聚了马丁毕生技艺。',
    ],
    bohemianFact: '在拉泰与莎邵，普通铁匠（Blacksmith）、武器匠（Swordsmith）与盔甲匠（Armoursmith）分属不同行会，技术壁垒分明。',
    relatedLocationIds: ['skalitz', 'rattay', 'sasau'],
  },
  {
    id: 'life-monastic',
    title: '修道院、抄写室与草药医学',
    englishTitle: 'Monasticism, Scriptoria & Medicine',
    category: '宗教与知识',
    summary: '在印刷术诞生前的半个世纪，修道院是波西米亚保存拉丁典籍、抄录手稿与钻研草药炼金的知识堡垒。',
    details: [
      '本笃会修士遵循严密的日课时刻表：凌晨晨祷、弥撒、抄写羊皮纸典籍、照料药草园与晚祷，连进餐时也须保持静默聆听圣经诵读。',
      '中世纪医疗结合草药煎剂、放血疗法与体液平衡观念；莎邵医护所与莫霍杰德疫病事件真实体现了当时对抗突发疾病的艰难。',
    ],
    bohemianFact: '一份精美的手抄羊皮纸书卷需要消耗数十张小牛皮与数月人工，价值往往堪比一座农庄。',
    relatedLocationIds: ['sasau', 'merhojed', 'uzhitz'],
  },
  {
    id: 'life-nobility',
    title: '贵族礼仪、领地治理与比武',
    englishTitle: 'Nobility, Lordship & Tournaments',
    category: '政治与阶层',
    summary: '贵族不仅是特权阶层，更承担着维护领地治安、主持司法审判与战时率军出征的封建义务。',
    details: [
      '拉泰的汉努什领主既要听取执达官汇报、仲裁难民纠纷，也要举办比武大会维持武备与贵族威望。',
      '像汉斯·卡蓬这样的年轻贵族从小学习骑射、礼仪、狩猎与拉丁文，但只有在监护期结束、正式接管领地后，才能真正掌握封地大权。',
    ],
    bohemianFact: '15世纪波西米亚贵族分为高阶大贵族（Páni，如莱帕家族）与低阶骑士贵族（Zemani），政治话语权差距悬殊。',
    relatedLocationIds: ['rattay', 'pirkstein', 'talmberg'],
  },
  {
    id: 'life-rural',
    title: '乡村耕作、磨坊与集市贸易',
    englishTitle: 'Peasantry, Mills & Market Days',
    category: '日常劳作',
    summary: '超过八成的波西米亚人口终生生活在乌兹茨、萨莫佩什、洛德茨科这样的乡村聚落之中。',
    details: [
      '农夫实行三圃轮作制（冬麦、春麦与休耕地），按季节向领主缴纳实物地租并服劳役（Robota）。',
      '磨坊建于萨扎瓦河水力充沛处，农夫必须将谷物运至领主特许的磨坊碾磨并缴纳磨坊税。',
    ],
    bohemianFact: '集市日是乡村与城镇沟通的命脉，农夫挑着鸡蛋、亚麻与家禽步行数里前往拉泰市集换取盐巴、铁器与布匹。',
    relatedLocationIds: ['uzhitz', 'ledetchko', 'samopesh', 'peshek-mill'],
  },
];
