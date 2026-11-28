import type { CharacterData, CharacterRelation } from '../../types/world';

export const KCD1_CHARACTERS: CharacterData[] = [
  // ==========================================
  // A. RATTAY & BOHEMIAN NOBILITY
  // ==========================================
  {
    id: 'hanush',
    worldId: 'kcd1',
    name: '汉努什·莱帕',
    englishName: 'Hanush of Leipa',
    title: '莱帕领主 · 拉泰监护执政官',
    category: 'nobility',
    featured: true,
    house: '莱帕家族（Lords of Leipa / z Lipé）',
    factionId: 'wenceslas-loyalists',
    homeLocationId: 'rattay',
    associatedLocationIds: ['rattay', 'pirkstein', 'vranik', 'talmberg'],
    heraldryColors: ['#1b1917', '#b18d47'],
    monogram: 'HL',
    shortBio:
      '拉泰的实际掌权者，汉斯·卡蓬的监护人与宗族长辈。务实、脾气火爆、注重秩序与军事威慑，是1403年萨扎瓦地区抵抗西吉斯蒙德势力的核心支柱。',
    detailedBio:
      '汉努什·莱帕出身波西米亚显赫的罗诺夫—莱帕大贵族血脉。在皮尔克施泰因分支的年轻继承人汉斯·卡蓬正式成年并接管全部领地前，汉努什依法担任其监护人与拉泰实际执政者。他不像传统宫廷贵族那样讲究浮华礼节，反而以粗犷直率、精于政务与果断用兵著称。面对斯卡里茨难民涌入、新屯马场遇袭与伪币渗透，他既要维持拉泰市集的民生秩序，又要与拉德季、迪维什协同作战。',
    relationshipWithHenry:
      '最初视亨利为拉德季麾下微不足道的铁匠之子，但随着亨利在新屯追凶、普里比斯拉维茨侦察与拉泰事务中屡建奇功，汉努什逐渐给予其罕见的赏识、封赏与信任，并在关键战役中将其视作得力干将。',
    keyStoryArcs: [
      '收容流亡的拉德季·科比拉与斯卡里茨难民，稳定萨扎瓦东南局势',
      '在新屯马场遇袭后迅速派出伯纳德队长与亨利追查幕后匪帮',
      '屡次严厉管教贪玩闯祸的汉斯·卡蓬，同时在背后竭力保全其领地与家族声望',
      '主导拉泰、塔尔木堡联军围攻弗拉尼克与解救塔尔木堡',
    ],
    historicalContext:
      '真实历史上的莱帕的汉努什（Hanuš z Lipé，约1360—1415）确曾担任年轻的扬·普塔切克（即汉斯·卡蓬）的监护人并管理拉泰。他后来还成为波西米亚王国最高元帅之一，并在1412年前后将拉泰正式移交予已成年的扬·普塔切克。',
    gameVsHistory:
      '真实历史中汉努什确实长期延迟移交拉泰领地引发一定摩擦，但游戏进一步放大了他的幽默暴躁性格与对汉斯既严苛又隐含关怀的长辈形象。',
    quote: '“拉泰不是给毛头小子玩闹的花园，在我把钥匙交出去之前，这里的每一块城砖都归我负责！”',
    graphPosition: { x: 260, y: 150 },
  },
  {
    id: 'hans-capon',
    worldId: 'kcd1',
    name: '汉斯·卡蓬',
    englishName: 'Hans Capon (Jan Ptáček of Pirkstein)',
    title: '皮尔克施泰因领主继承人 · 拉泰合法领主',
    category: 'nobility',
    featured: true,
    house: '皮尔克施泰因分支（Lords of Pirkstein / z Pirkštejna）',
    factionId: 'wenceslas-loyalists',
    homeLocationId: 'rattay',
    associatedLocationIds: ['rattay', 'pirkstein', 'talmberg', 'forest-camp'],
    heraldryColors: ['#b18d47', '#6f221d'],
    monogram: 'HC',
    shortBio:
      '拉泰与皮尔克施泰因的年轻合法继承人。初登场时骄纵轻狂、沉迷狩猎与酒色，却在历经生死劫难与战火洗礼后，与亨利结下跨越阶层的真挚情谊，显露出贵族的担当与勇气。',
    detailedBio:
      '汉斯·卡蓬（捷克语原名 Jan Ptáček z Pirkštejna）是拉泰领地的合法继承人，居于皮尔克施泰因庄园。由于年纪尚轻，领地实权暂由监护人汉努什代管。这种“名义上是领主、实际上事事受限”的处境，使他既渴望证明自己的贵族威严，又常以纵情声色、打猎比箭来反抗汉努什的管束。然而在面对库曼人伏击、塔尔木堡夜袭救援与外事出使时，汉斯展现出了骨子里的义气与成长潜质。',
    relationshipWithHenry:
      '全作最具弧光的人物关系之一：两人从拉泰酒馆拳脚相向、贵族与铁匠之子的阶层对立起步，在密林狩猎遭遇库曼人后生死相托，最终成为彼此最信赖的挚友与并肩策马前往特罗斯基（续作起点）的同行者。',
    keyStoryArcs: [
      '拉泰酒馆与演武场同亨利针锋相对，因违反宵禁被汉努什严厉斥责',
      '与亨利赴林地狩猎遭遇库曼人绑架，被亨利救出后彻底放下傲慢',
      '在塔尔木堡围城战中主动请缨夜潜城堡营救人质，险些中箭身亡',
      '结局受命作为贵族使节携带书信前往特罗斯基，钦点亨利随行护卫',
    ],
    historicalContext:
      '历史上确有其人——皮尔克施泰因的扬·普塔切克（Jan Ptáček z Pirkštejna，约1388—1419），1403年时年约15岁，后正式执掌拉泰与波尔纳领地，并在胡斯战争前夕活跃于波西米亚政坛，其子海涅克更是胡斯派重要贵族领袖。',
    gameVsHistory:
      '游戏将1403年时的汉斯塑造得比历史上15岁的少年略显成熟（约18—20岁青年形象），以便更好地展开与亨利的友情与冒险剧情。',
    quote: '“我是皮尔克施泰因的领主，不是随便哪个乡下铁匠的儿子能指手画脚的——不过，今晚那杯酒算我请你的，亨利。”',
    graphPosition: { x: 520, y: 150 },
  },
  {
    id: 'radzig',
    worldId: 'kcd1',
    name: '拉德季·科比拉',
    englishName: 'Radzig Kobyla of Dvorce',
    title: '王室海特曼（Hetman） · 前斯卡里茨领主',
    category: 'nobility',
    featured: true,
    house: '德沃尔采的科比拉家族（Kobyla of Dvorce）',
    factionId: 'wenceslas-loyalists',
    homeLocationId: 'rattay',
    associatedLocationIds: ['skalitz', 'rattay', 'pirkstein', 'merhojed', 'vranik'],
    heraldryColors: ['#6f221d', '#cfb06d'],
    monogram: 'RK',
    shortBio:
      '忠于国王瓦茨拉夫四世的王室重臣，原银斯卡里茨守将。沉稳睿智、深谋远虑，在斯卡里茨陷落后率残部退守拉泰，亲自提拔亨利进入侍卫行列，并藏着关乎亨利身世的重大秘密。',
    detailedBio:
      '拉德季·科比拉身为国王瓦茨拉夫四世任命的王室海特曼，负责掌管斯卡里茨银矿重镇。1403年西吉斯蒙德大军压境时，他冷静组织突围，保住了火种。寄居拉泰皮尔克施泰因期间，他与汉努什、迪维什结成紧密的保王同盟，统筹侦查伪币、追剿普里比斯拉维茨与弗拉尼克敌军。他对亨利始终抱有超越寻常主仆的关切与期许。',
    relationshipWithHenry:
      '既是亨利名义上的效忠领主与导师，也是亨利的亲生父亲。这一身世真相直到弗拉尼克与塔尔木堡风云之后才正式揭开，重塑了亨利对自身命运的认知。',
    keyStoryArcs: [
      '委托斯卡里茨铁匠马丁打造精良长剑，并在袭击当夜率残部突围前往拉泰',
      '接纳孤身求援的亨利，将其编入拉泰侍卫并委以侦查重任',
      '统筹调查新屯劫案、莫霍杰德疫病与莎邵伪币网',
      '在塔尔木堡危机中遭伊斯特万挟持，最终与亨利父子相认',
    ],
    historicalContext:
      '真实历史上的拉德季·科比拉（Racek Kobyla ze Dvorce，？—1416）确为瓦茨拉夫四世亲信与银斯卡里茨长官。1403年他成功撤离斯卡里茨，后来官至波西米亚重要王室官员，1416年在库特纳霍拉征收王室税款时遇刺身亡。',
    gameVsHistory:
      '拉德季逃离斯卡里茨、效忠瓦茨拉夫四世及1403年避居拉泰周边均契合史实；而他与铁匠之妻生下私生子亨利则是游戏核心原创剧情。',
    quote: '“复仇或许能点燃一时怒火，但唯有守护活着的人，才配握紧手中的剑。”',
    graphPosition: { x: 260, y: 340 },
  },
  {
    id: 'divish',
    worldId: 'kcd1',
    name: '迪维什·塔尔木堡',
    englishName: 'Divish of Talmberg',
    title: '塔尔木堡领主 · 前布拉格城堡总管',
    category: 'nobility',
    house: '塔尔木堡家族（Lords of Talmberg）',
    factionId: 'wenceslas-loyalists',
    homeLocationId: 'talmberg',
    associatedLocationIds: ['talmberg', 'pribyslavitz', 'rattay'],
    heraldryColors: ['#6f221d', '#e5d8bc'],
    monogram: 'DT',
    shortBio:
      '稳重仁厚的资深波西米亚贵族，曾因政治变故惨遭囚禁七年。虽年迈体衰，却在斯卡里茨陷落当夜庇护亨利、在普里比斯拉维茨战后授权重建，展现老派领主的格局与风度。',
    detailedBio:
      '迪维什领主曾任布拉格城堡总管，后因波西米亚贵族内讧遭政敌长期囚禁，出狱后归隐经营塔尔木堡。漫长牢狱生涯磨去了他的锋芒，却赋予他深沉的洞察力与克制。面对西吉斯蒙德大军压境，他以老练的外交辞令化解了塔尔木堡当夜被屠的危机。',
    relationshipWithHenry:
      '在亨利最绝望的逃亡之夜给予庇护与忠告；战后赏识其才能，在DLC《废土新生》中委任亨利担任普里比斯拉维茨执达官。',
    keyStoryArcs: [
      '斯卡里茨陷落当夜收留报信的亨利，并与城下西吉斯蒙德将领周旋',
      '出兵参与普里比斯拉维茨“火焰洗礼”战役',
      '城堡遭伊斯特万偷袭后与拉泰联军展开艰难围城战',
    ],
    historicalContext:
      '历史上确有塔尔木堡的迪维什（Diviš z Talmberka），曾于1390年代被梅德洛夫家族强占城堡并囚禁多年，直至1397年前后才在王室干预下重获自由并夺回祖业。',
    gameVsHistory:
      '迪维什的被囚经历、年迈稳重与塔尔木堡领主身份高度忠于史料记载。',
    graphPosition: { x: 110, y: 245 },
  },
  {
    id: 'stephanie',
    worldId: 'kcd1',
    name: '斯蒂法妮夫人',
    englishName: 'Lady Stephanie of Talmberg',
    title: '塔尔木堡领主夫人',
    category: 'nobility',
    house: '塔尔木堡家族',
    factionId: 'wenceslas-loyalists',
    homeLocationId: 'talmberg',
    associatedLocationIds: ['talmberg'],
    heraldryColors: ['#6f221d', '#cfb06d'],
    monogram: 'ST',
    shortBio:
      '迪维什领主年轻贤淑的妻子。优雅、敏锐且富有同情心，在深墙古堡中操持内务，也是亨利初到塔尔木堡时最温暖的照拂者。',
    detailedBio:
      '斯蒂法妮夫人嫁予年长且饱经磨难的迪维什，肩负起维持塔尔木堡家族体面与后勤的重任。她对丈夫敬重有加，但常年居于偏远要塞与膝下无子的遗憾，使她内心藏着深沉的寂寞。',
    relationshipWithHenry:
      '在亨利逃亡至塔尔木堡时悄悄提供食物、盘缠与关切，并在筹备表妹婚礼时委托亨利奔走拉泰、乌兹茨与莎邵。',
    keyStoryArcs: [
      '照料初逃至塔尔木堡的亨利，讲述迪维什早年蒙难往事',
      '在塔尔木堡失守期间成为伊斯特万挟持的关键人质之一',
    ],
    historicalContext:
      '中世纪波西米亚城堡主母负责管理仆役、医疗草药、宴会筹备与领主外出时的内城事务。',
    gameVsHistory:
      '游戏基于历史中迪维什领主的婚姻背景进行了戏剧化的人物塑造。',
  },

  // ==========================================
  // B. PROTAGONIST & CORE COMPANIONS
  // ==========================================
  {
    id: 'henry',
    worldId: 'kcd1',
    name: '亨利',
    englishName: 'Henry of Skalitz',
    title: '斯卡里茨铁匠之子 · 拉德季侍卫',
    category: 'protagonist',
    featured: true,
    house: '斯卡里茨平民（后揭晓为科比拉血脉）',
    factionId: 'wenceslas-loyalists',
    homeLocationId: 'skalitz',
    associatedLocationIds: ['skalitz', 'rattay', 'talmberg', 'sasau', 'uzhitz', 'pribyslavitz'],
    heraldryColors: ['#722620', '#cbb994'],
    monogram: 'HS',
    shortBio:
      '本是一名普通的斯卡里茨铁匠学徒，既不识字也不通剑术。1403年的战火夺走了他的父母与故乡，迫使他一步步踏入贵族政治、骑士训练与真实战争的洪流。',
    detailedBio:
      '亨利并非天选英雄，而是一个在15世纪波西米亚泥泞与战火中挣扎求生的普通青年。他从连弓弦都拉不开、被酒馆醉汉打倒的铁匠学徒起步，在伯纳德队长的严酷操练下习得剑术，在乌兹茨抄写员处学会识字，在拉泰与莎邵的调查中锻炼洞察力，最终成长为拉德季与汉斯·卡蓬不可或缺的股肱。',
    relationshipWithHenry: '玩家所扮演的核心视角人物，串连起整个1403年萨扎瓦河谷的世界。',
    keyStoryArcs: [
      '亲历斯卡里茨陷落与双亲遇难，侥幸逃往塔尔木堡',
      '在拉泰演武场拜师伯纳德队长，并与汉斯·卡蓬从宿敌成为挚友',
      '深入新屯、乌兹茨、莫霍杰德、莎邵修道院与弗拉尼克追查幕后阴谋',
      '得知自己乃拉德季·科比拉私生子，并随汉斯启程前往特罗斯基',
    ],
    historicalContext:
      '亨利代表了15世纪动荡波西米亚中，因战乱脱离原生阶层、凭借军功与效忠领主实现阶层流动的普通手工业者后代。',
    gameVsHistory: '亨利为游戏原创主角，其经历精准嵌套在1403年真实波西米亚内战历史框架之中。',
    quote: '“我只是个铁匠的儿子，但我发誓要夺回那把剑，给逝去的人一个交代。”',
    graphPosition: { x: 520, y: 340 },
  },
  {
    id: 'theresa',
    worldId: 'kcd1',
    name: '特蕾莎',
    englishName: 'Theresa',
    title: '斯卡里茨幸存者 · 拉泰磨坊主侄女',
    category: 'protagonist',
    house: '斯卡里茨磨坊之家',
    factionId: 'commoners',
    homeLocationId: 'peshek-mill',
    associatedLocationIds: ['skalitz', 'peshek-mill', 'rattay'],
    heraldryColors: ['#4a5a44', '#e5d8bc'],
    monogram: 'TH',
    shortBio:
      '坚韧勇敢的斯卡里茨姑娘。在故乡沦陷之日冒死引开库曼兵救下亨利，后寄居舅舅佩舍克的拉泰磨坊，是亨利在残酷乱世中最踏实的情感依托。',
    detailedBio:
      '特蕾莎原本是斯卡里茨磨坊主的女儿，在1403年浩劫中失去父兄，却展现出非凡的胆识与韧性。她不仅在废墟中救回重伤濒死的亨利，更在拉泰磨坊悉心照料其康复，扛起日常劳作（DLC《女人的宿命》进一步以她的视角还原了斯卡里茨沦陷全过程）。',
    relationshipWithHenry: '青梅竹马的同乡、救命恩人与重要情感伴侣，始终提醒亨利不忘平民本色。',
    keyStoryArcs: [
      '斯卡里茨袭击日与亨利彼此救援，并从废墟中将重伤的亨利拖回拉泰磨坊',
      '在拉泰河谷与亨利共度战火间隙的宁静时光',
    ],
    historicalContext: '展现15世纪波西米亚普通女性在家庭劳作、战乱避难与自我求生中的真实处境。',
    gameVsHistory: '游戏原创核心角色。',
    graphPosition: { x: 740, y: 340 },
  },
  {
    id: 'matthew-fritz',
    worldId: 'kcd1',
    name: '马修与弗里茨',
    englishName: 'Matthew & Fritz',
    title: '斯卡里茨旧友 · 落魄流民',
    category: 'protagonist',
    house: '斯卡里茨平民',
    factionId: 'commoners',
    homeLocationId: 'skalitz',
    associatedLocationIds: ['skalitz', 'sasau', 'ledetchko', 'pribyslavitz'],
    heraldryColors: ['#55595c', '#cbb994'],
    monogram: 'MF',
    shortBio:
      '亨利在斯卡里茨一起长大的两位损友。战后沦为无业难民，徘徊在莎邵与林间旅店之间，在谋生与铤而走险的边缘不断挣扎。',
    detailedBio:
      '马修精于算计却好高骛远，弗里茨冲动鲁莽。斯卡里茨毁灭后，他们既无法融入拉泰行会，又不甘受雇于人，逐渐滑向抢劫矿区工薪的危险边缘——真实折射出15世纪战乱难民沦为盗匪的社会轨迹。',
    relationshipWithHenry: '童年挚友，亨利可以选择替他们寻觅正当差事（甚至引入普里比斯拉维茨），或任由他们走向歧途。',
    keyStoryArcs: [
      '战前在斯卡里茨与亨利一同恶作剧',
      '战后流落莎邵与林间旅店，引发一系列关于友情与律法的抉择',
    ],
    historicalContext: '中世纪战争制造的大量无地流民，正是波西米亚各地土匪与私兵团的主要兵源。',
    gameVsHistory: '游戏原创角色，用于刻画战争对普通底层青年的长远撕裂。',
  },
  {
    id: 'godwin',
    worldId: 'kcd1',
    name: '戈德温神父',
    englishName: 'Father Godwin',
    title: '乌兹茨教区神父',
    category: 'protagonist',
    house: '没落小贵族出身',
    factionId: 'bohemian-clergy',
    homeLocationId: 'uzhitz',
    associatedLocationIds: ['uzhitz', 'rattay'],
    heraldryColors: ['#3d3226', '#cfb06d'],
    monogram: 'FG',
    shortBio:
      '乌兹茨最离经叛道也最受村民爱戴的教区神父。曾上过战场的他嗜酒、善剑、同情扬·胡斯的改革理念，绝非刻板印象中的清修教士。',
    detailedBio:
      '戈德温年轻时作为小贵族次子曾驰骋疆场，后遵从家族安排出任乌兹茨神父。他直言不讳地抨击高层教会的贪婪与赎罪券买卖，宁愿在酒馆与农夫痛饮，也不愿对权贵阿谀奉承。',
    relationshipWithHenry: '与亨利在乌兹茨酒馆一醉方休后结成忘年交，是亨利调查新屯劫案的关键助力。',
    keyStoryArcs: [
      '在乌兹茨酒馆与亨利彻夜豪饮、打架敲钟，次日由宿醉的亨利代为布道',
      '以坦荡直率的作风赢得乌兹茨村民的拥戴',
    ],
    historicalContext: '15世纪初波西米亚基层教士生活窘迫且高度世俗化，许多人成为后来胡斯宗教改革运动的积极响应者。',
    gameVsHistory: '游戏原创人物，精准浓缩了胡斯战争前夕波西米亚基层教士的精神风貌。',
  },

  // ==========================================
  // C. MILITARY & KNIGHTS
  // ==========================================
  {
    id: 'bernard',
    worldId: 'kcd1',
    name: '伯纳德队长',
    englishName: 'Captain Bernard',
    title: '拉泰守备队长 · 汉努什亲信军官',
    category: 'military',
    featured: true,
    house: '小贵族骑士阶层',
    factionId: 'wenceslas-loyalists',
    homeLocationId: 'rattay',
    associatedLocationIds: ['rattay', 'neuhof', 'vranik'],
    heraldryColors: ['#2b2e30', '#b18d47'],
    monogram: 'CB',
    shortBio:
      '拉泰军事防务的铁血支柱。严厉、刻板、极度重视纪律与实战技艺，对贵族娇纵与菜鸟鲁莽毫无耐心，却倾囊相授将亨利锤炼成合格战士。',
    detailedBio:
      '伯纳德队长常年驻守拉泰上城门外的演武场，负责拉泰守备队的日常操练、巡防调度与清剿盗匪行动。他曾亲身经历无数血战，深知战场上花哨礼仪毫无用处，唯有扎实格挡、反击与纪律才能保命。',
    relationshipWithHenry:
      '最严厉的剑术导师与军事上级。起初极为轻视毫无经验的亨利，但在新屯侦查与多次实战后对亨利刮目相看，授以大师反击等高阶剑技。',
    keyStoryArcs: [
      '在拉泰演武场教授亨利基础剑术、连招与大师反击',
      '率队驰援新屯马场，指挥调查与清剿周边匪营',
      '随汉努什出征弗拉尼克与塔尔木堡围城战',
    ],
    historicalContext: '代表15世纪波西米亚受雇于大领主、负责统领城堡守备队的低阶骑士/职业军官（Hejtman / Burgrave 属下队长）。',
    gameVsHistory: '游戏原创军事角色，其训练体系基于真实的德意志长剑术（Kunst des Fechtens）。',
    quote: '“在战场上，敌人可不会等你摆好架势！举起你的剑，再来一遍！”',
    graphPosition: { x: 110, y: 420 },
  },
  {
    id: 'robard',
    worldId: 'kcd1',
    name: '罗巴德队长',
    englishName: 'Captain Robard',
    title: '塔尔木堡守备队长',
    category: 'military',
    house: '塔尔木堡家臣骑士',
    factionId: 'wenceslas-loyalists',
    homeLocationId: 'talmberg',
    associatedLocationIds: ['talmberg', 'pribyslavitz', 'vranik'],
    heraldryColors: ['#6f221d', '#55595c'],
    monogram: 'CR',
    shortBio:
      '迪维什领主最忠诚的老牌卫队长。沉着厚道、经验丰富，亲自带队从斯卡里茨废墟救出险些丧命的亨利，并在塔尔木堡围城战中负责前线指挥。',
    detailedBio:
      '与伯纳德的暴躁严苛不同，罗巴德队长更具长者风范。他深谙边境城堡的守备之道，对迪维什领主忠心耿耿，面对险境总能保持冷静判断。',
    relationshipWithHenry: '救命恩人与温和的军事前辈，在塔尔木堡危机与围城期间与亨利密切配合。',
    keyStoryArcs: [
      '率骑兵驰援斯卡里茨废墟，从矮子手下救出重伤的亨利',
      '统率塔尔木堡守军参与普里比斯拉维茨与塔尔木堡反攻战',
    ],
    historicalContext: '展现中世纪城堡家臣队长兼具防务指挥与领主亲信的双重职责。',
    gameVsHistory: '游戏原创角色。',
  },
  {
    id: 'ulrich',
    worldId: 'kcd1',
    name: '乌尔里希',
    englishName: 'Ulrich of Passau',
    title: '帕绍老骑士 · 帝国密使',
    category: 'military',
    house: '神圣罗马帝国骑士',
    factionId: 'imperial-envoys',
    homeLocationId: 'sasau',
    associatedLocationIds: ['sasau', 'skalitz-mines'],
    heraldryColors: ['#2b2e30', '#92332a'],
    monogram: 'UL',
    shortBio:
      '奉波西米亚高阶势力密令前来追查伪币案的德意志老牌骑士。身披厚重板甲，恪守骑士信条，在莎邵与亨利不打不相识。',
    detailedBio:
      '乌尔里希冷峻寡言，受雇主委派秘密追查流向中欧的劣质银币。他在与亨利决斗较量后认可其身手，两人联手深入矿洞摧毁伪币工坊。',
    relationshipWithHenry: '先敌后友的骑士前辈，最终因立场分歧面临生死或放走的抉择。',
    keyStoryArcs: [
      '在莎邵柳树下与亨利交锋并达成临时同盟',
      '联手突袭斯卡里茨附近隐秘矿洞中的伪币铸造点',
    ],
    historicalContext: '15世纪伪造布拉格格罗申属重罪，不仅动摇王室财政，也引起周边德意志诸侯的高度警觉。',
    gameVsHistory: '游戏原创骑士角色。',
  },

  // ==========================================
  // D. SASAU & CLERGY
  // ==========================================
  {
    id: 'abbot-peter',
    worldId: 'kcd1',
    name: '彼得院长（莎邵修道院）',
    englishName: 'Abbot Peter of Sasau',
    title: '莎邵本笃会修道院院长',
    category: 'clergy',
    house: '本笃会（Order of Saint Benedict）',
    factionId: 'bohemian-clergy',
    homeLocationId: 'sasau',
    associatedLocationIds: ['sasau'],
    heraldryColors: ['#1c1813', '#cfb06d'],
    monogram: 'AP',
    shortBio:
      '掌管莎邵本笃会修道院的最高宗教领袖。因年迈多病深居简出，引发副院长与纠察修士之间的权力暗流。',
    detailedBio:
      '在1403年的政局动荡中，莎邵修道院既要维持庞大的哥特式教堂建设，又面临内部派系倾轧与世俗领主的觊觎。修道院内由副院长、纠察修士约翰与斯蒂博尔（Circators John & Stibor）严格监督日常戒律，形成封闭而森严的宗教小社会。',
    relationshipWithHenry: '亨利乔装见习修士潜入回廊期间，必须在修道院戒律与暗中调查之间小心周旋。',
    keyStoryArcs: [
      '修道院院长继承权暗战（内夫拉斯与内维尔派系博弈）',
      '封闭回廊内追查化名藏匿的弗拉尼克叛徒“虔诚者”',
    ],
    historicalContext: '历史上莎邵修道院在1403年前后确实经历扩建停滞与内部管理困境，最终在胡斯战争中遭劫掠。',
    gameVsHistory: '基于真实本笃会修道院架构（院长、副院长、纠察修士、药剂师与抄写员）进行严谨还原。',
  },
  {
    id: 'johanka',
    worldId: 'kcd1',
    name: '约翰卡',
    englishName: 'Johanka',
    title: '斯卡里茨难民 · 修道院医护所照料者',
    category: 'clergy',
    house: '斯卡里茨平民',
    factionId: 'commoners',
    homeLocationId: 'sasau',
    associatedLocationIds: ['sasau', 'skalitz'],
    heraldryColors: ['#3b4d3e', '#e5d8bc'],
    monogram: 'JH',
    shortBio:
      '同样逃离斯卡里茨浩劫的年轻女子。在莎邵修道院医护所日夜照料伤病同乡，展现出极强的同理心与虔诚信念（亦是DLC《女人的宿命》后篇核心人物）。',
    detailedBio:
      '在缺乏药品、粮食与官方支持的困境下，约翰卡几乎凭一己之力撑起莎邵难民伤患的救治。她既承受着来自管理官塞巴斯蒂安的施压，也在苦难中走向深沉的宗教觉醒。',
    relationshipWithHenry: '同乡旧识，多次向亨利求助筹集草药、救治伤员，见证乱世中平民彼此扶持的微光。',
    keyStoryArcs: [
      '在莎邵医护所组织救治斯卡里茨伤患（《上帝之手》）',
      '【DLC《女人的宿命》】因异象布道卷入教会异端审讯风波',
    ],
    historicalContext: '15世纪波西米亚民间虔诚运动兴起，普通信徒公开批评教士堕落常面临宗教裁判风险。',
    gameVsHistory: '游戏原创角色，深刻呈现中世纪女性的信仰与社会处境。',
  },
  {
    id: 'sebastian',
    worldId: 'kcd1',
    name: '塞巴斯蒂安·冯·贝格',
    englishName: 'Custodian Sebastian vom Berg',
    title: '莎邵修道院世俗管理官（Custodian）',
    category: 'clergy',
    house: '冯·贝格家族',
    factionId: 'bohemian-clergy',
    homeLocationId: 'sasau',
    associatedLocationIds: ['sasau'],
    heraldryColors: ['#451513', '#8a8e91'],
    monogram: 'SB',
    shortBio:
      '负责监管莎邵修道院工程与世俗财产的傲慢贵族官员。贪恋权势、轻视难民，与约翰卡和亨利矛盾重重。',
    detailedBio:
      '作为修道院的世俗管理官，塞巴斯蒂安手握建筑资金、采石供应与外院治安大权，却将精力耗费在敛财、攀附权贵与骚扰约翰卡之上，体现中世纪教会与世俗官僚结合下的腐败一面。',
    relationshipWithHenry: '多次刁难亨利，在莎邵医护所与石匠工地事件中与亨利正面冲突。',
    keyStoryArcs: ['克扣修道院医护所物资与石匠工钱', '利用职权向约翰卡施压'],
    historicalContext: '中世纪大型修道院常设有世俗护教官/管理官处理法律与工程事务，极易滋生腐败。',
    gameVsHistory: '游戏原创角色。',
  },

  // ==========================================
  // E. ANTAGONISTS & PLOT FIGURES
  // ==========================================
  {
    id: 'istvan-toth',
    worldId: 'kcd1',
    name: '伊斯特万·托特',
    englishName: 'Istvan Toth',
    title: '匈牙利贵族 · 西吉斯蒙德秘密代理人',
    category: 'antagonist',
    featured: true,
    house: '匈牙利没落贵族',
    factionId: 'sigismund-league',
    homeLocationId: 'vranik',
    associatedLocationIds: ['vranik', 'talmberg', 'rattay', 'merhojed'],
    heraldryColors: ['#451513', '#1c1813'],
    monogram: 'IT',
    shortBio:
      '冷酷狡诈的幕后黑手。表面以温文尔雅的匈牙利访客身份拜会拉泰，暗中却在弗拉尼克集结匪帮、伪造银币、策动新屯屠马并奇袭占领塔尔木堡。',
    detailedBio:
      '伊斯特万·托特自称在匈牙利失去领地后投效西吉斯蒙德。他精于心理博弈与阴谋策划：一方面利用强盗与库曼人制造混乱、削弱保王贵族，另一方面以精准的调虎离山之计在联军强攻弗拉尼克时反手夺占塔尔木堡，将拉德季与斯蒂法妮夫人扣为人质，更将拉德季之剑据为己有。',
    relationshipWithHenry:
      '亨利在第一部最直接的宿敌。他折磨并嘲弄了潜入弗拉尼克的亨利，夺走拉德季之剑，并在结局以人质迫使联军放其脱身，留下延续至第二部的血仇。',
    keyStoryArcs: [
      '以贵族宾客身份造访拉泰，暗中窥探汉努什与拉德季虚实',
      '幕后操纵新屯劫案、莫霍杰德投毒与莎邵伪币网',
      '在弗拉尼克揭露真实面目并酷刑审讯亨利',
      '奇袭占领塔尔木堡，最终携拉德季之剑全身而退',
    ],
    historicalContext: '1403年西吉斯蒙德确实依靠大量匈牙利贵族与雇佣兵代理人渗透波西米亚地方势力。',
    gameVsHistory: '游戏原创核心反派，其手下由埃里克（Erik）辅佐；严格依据游戏设定，未虚构无关势力人物。',
    quote: '“历史从不记住谁更高尚，只记住谁笑到最后。”',
    graphPosition: { x: 740, y: 150 },
  },
  {
    id: 'markvart',
    worldId: 'kcd1',
    name: '马科瓦特·冯·奥利茨',
    englishName: 'Markvart von Aulitz',
    title: '西吉斯蒙德麾下将领 · 斯卡里茨屠城执行者',
    category: 'antagonist',
    house: '德意志骑士家族（von Aulitz / z Úlic）',
    factionId: 'sigismund-league',
    homeLocationId: 'skalitz',
    associatedLocationIds: ['skalitz'],
    heraldryColors: ['#2b2e30', '#722620'],
    monogram: 'MA',
    shortBio:
      '率领库曼大军踏平银斯卡里茨的冷血将领。他在亨利眼前亲手斩杀铁匠马丁，成为亨利踏上复仇与成长之路的最初梦魇。',
    detailedBio:
      '身披精良黑金板甲的职业将领，忠实执行西吉斯蒙德摧毁瓦茨拉夫四世银矿据点的焦土命令。虽然第一部中他仅在开场现身，但其阴影始终笼罩在亨利心头。',
    relationshipWithHenry: '杀父仇人（养父马丁），贯穿第一部乃至第二部的复仇执念源头。',
    keyStoryArcs: ['1403年3月率西吉斯蒙德军队与库曼佣兵攻陷并焚毁银斯卡里茨'],
    historicalContext: '历史上确有奥利茨的马科瓦特（Markvart z Úlic），为布拉格城守与西吉斯蒙德支持者，但真实历史中他已于1402年底在围攻苏赫多尔（Suchdol）时中箭身亡。',
    gameVsHistory: '【重要史实区分】真实历史中的马科瓦特死于1402年12月，早于1403年3月斯卡里茨之战；游戏为强化戏剧冲突将其存活时间延后并设为斯卡里茨指挥官。',
  },
];

export const KCD1_RELATIONSHIPS: CharacterRelation[] = [
  // Featured Rattay Nobility Network
  {
    id: 'rel-hanush-hans',
    source: 'hanush',
    target: 'hans-capon',
    type: 'guardianship',
    label: '监护人与领地继承人',
    description:
      '【拉泰核心权力纽带】汉努什是莱帕宗族长辈，依法担任年轻领主汉斯·卡蓬的监护人并暂代执掌拉泰。汉努什嫌汉斯骄纵浮躁、迟迟不愿交权；汉斯则不满处处受管束，常以饮酒狩猎抗衡。但两人并非普通上下级，而是血脉相连、权力交接张力与长辈护短并存的典型中世纪贵族监护关系。',
    isFeaturedRattay: true,
  },
  {
    id: 'rel-hans-henry',
    source: 'hans-capon',
    target: 'henry',
    type: 'friendship',
    label: '从宿敌到生死挚友',
    description:
      '跨越15世纪森严阶层的珍贵情谊：两人最初在拉泰酒馆拳脚相向、互相鄙夷，却在密林狩猎遭库曼人伏击时生死相托。此后无论是澡堂闹剧还是塔尔木堡夜袭，两人皆并肩作战，成为彼此最信任的伙伴。',
    isFeaturedRattay: true,
  },
  {
    id: 'rel-hanush-radzig',
    source: 'hanush',
    target: 'radzig',
    type: 'politics',
    label: '保王贵族同盟',
    description:
      '共同效忠被囚国王瓦茨拉夫四世的政治与军事盟友。斯卡里茨陷落后，汉努什毫不犹豫地向流亡的拉德季敞开拉泰与皮尔克施泰因的大门，共御西吉斯蒙德势力。',
    isFeaturedRattay: true,
  },
  {
    id: 'rel-radzig-henry',
    source: 'radzig',
    target: 'henry',
    type: 'family',
    label: '效忠领主 / 亲生父子',
    description:
      '表面上是王室领主与斯卡里茨铁匠之子的主仆效忠关系，实则是深藏二十年的亲生父子。拉德季以严而不苛的方式将亨利引入贵族与军事世界，最终在战火后父子相认。',
    isFeaturedRattay: true,
  },
  {
    id: 'rel-hanush-bernard',
    source: 'hanush',
    target: 'bernard',
    type: 'military',
    label: '领主与守备队长',
    description:
      '伯纳德队长是汉努什最倚重的军事干将，负责拉泰城防、卫队操练与清剿新屯匪帮，是汉努什治理拉泰的铁腕执行者。',
    isFeaturedRattay: true,
  },
  {
    id: 'rel-bernard-henry',
    source: 'bernard',
    target: 'henry',
    type: 'military',
    label: '严师与侍卫新兵',
    description:
      '伯纳德队长以毫不留情的实战操练打磨亨利的剑术，虽口头严苛，却在实战中真正将亨利培养成独当一面的战士。',
    isFeaturedRattay: true,
  },
  {
    id: 'rel-hanush-henry',
    source: 'hanush',
    target: 'henry',
    type: 'master_servant',
    label: '赏识与委任',
    description:
      '汉努什起初视亨利为无名小卒，但因亨利屡次解决拉泰与新屯危机，多次给予重赏并放手委以重要侦查与外交随行任务。',
    isFeaturedRattay: true,
  },
  {
    id: 'rel-radzig-hans',
    source: 'radzig',
    target: 'hans-capon',
    type: 'politics',
    label: '流亡暂驻与长辈提携',
    description:
      '拉德季暂居于汉斯世袭的皮尔克施泰因庄园。相比暴躁的汉努什，沉稳的拉德季更擅长以温和引导鼓励年轻的汉斯承担贵族责任。',
    isFeaturedRattay: true,
  },
  // Broader Bohemia Network
  {
    id: 'rel-hanush-divish',
    source: 'hanush',
    target: 'divish',
    type: 'politics',
    label: '萨扎瓦防务同盟',
    description:
      '拉泰与塔尔木堡两大领主互为犄角，在普里比斯拉维茨与塔尔木堡围城战中共同出兵。',
    isFeaturedRattay: true,
  },
  {
    id: 'rel-henry-theresa',
    source: 'henry',
    target: 'theresa',
    type: 'friendship',
    label: '同乡挚爱与救命之恩',
    description:
      '同为斯卡里茨幸存者，特蕾莎冒死救下亨利并在拉泰磨坊悉心照料，成为亨利乱世中最真挚的情感归宿。',
    isFeaturedRattay: true,
  },
  {
    id: 'rel-istvan-radzig',
    source: 'istvan-toth',
    target: 'radzig',
    type: 'rivalry',
    label: '政治死敌与人质博弈',
    description:
      '伊斯特万奉西吉斯蒙德密令破坏保王贵族领地，最终奇袭塔尔木堡并将拉德季扣为人质，夺走其长剑。',
    isFeaturedRattay: true,
  },
  {
    id: 'rel-istvan-henry',
    source: 'istvan-toth',
    target: 'henry',
    type: 'rivalry',
    label: '弗拉尼克血仇',
    description:
      '伊斯特万识破并严刑折磨潜入弗拉尼克的亨利，夺走拉德季之剑，令两人结下不共戴天之仇。',
    isFeaturedRattay: true,
  },
  {
    id: 'rel-divish-robard',
    source: 'divish',
    target: 'robard',
    type: 'military',
    label: '领主与忠诚卫队长',
    description: '罗巴德队长长期拱卫塔尔木堡，是迪维什领主最信赖的军事臂助。',
  },
  {
    id: 'rel-divish-stephanie',
    source: 'divish',
    target: 'stephanie',
    type: 'family',
    label: '领主夫妇',
    description: '共同执掌塔尔木堡的贵族夫妇，相敬如宾却因年龄与过往磨难而各自背负重担。',
  },
  {
    id: 'rel-abbot-sebastian',
    source: 'abbot-peter',
    target: 'sebastian',
    type: 'religion',
    label: '修道院与世俗管理官',
    description: '修道院宗教权威与世俗工程管辖权之间的微妙制衡。',
  },
  {
    id: 'rel-johanka-sebastian',
    source: 'johanka',
    target: 'sebastian',
    type: 'rivalry',
    label: '慈善救护与官僚冷漠',
    description: '约翰卡竭力为难民筹措医药，却屡遭管理官塞巴斯蒂安的冷遇与不当纠缠。',
  },
];
