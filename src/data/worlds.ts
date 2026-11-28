import type { WorldDefinition, WorldEditionId } from '../types/world';
import { KCD1_LOCATIONS } from './kcd1/locations';
import { KCD1_CASTLES } from './kcd1/castles';
import { KCD1_CHARACTERS, KCD1_RELATIONSHIPS } from './kcd1/characters';
import {
  KCD1_EVENTS,
  KCD1_FACTIONS,
  KCD1_MEDIEVAL_LIFE,
  KCD1_TAVERN_HOTSPOTS,
} from './kcd1/historyAndLife';

/**
 * Modular multi-world registry.
 * Stage 1 ships complete Kingdom Come: Deliverance I (1403 Sázava Region).
 * Architecture cleanly isolates each world's map, locations, castles, characters,
 * factions, timeline, and life modules for seamless Kingdom Come: Deliverance II expansion.
 */
export const WORLD_REGISTRY: Record<WorldEditionId, WorldDefinition> = {
  kcd1: {
    id: 'kcd1',
    name: '第一卷 · 萨扎瓦河谷',
    englishName: 'Kingdom Come: Deliverance I',
    eraLabel: '公元 1403 年',
    regionLabel: '拉泰 · 塔尔木堡 · 莎邵 · 斯卡里茨',
    status: 'active',
    description:
      '从银斯卡里茨的焦土出发，沿着萨扎瓦河谷走进拉泰双堡、塔尔木堡要塞、莎邵本笃会修道院与乌兹茨乡村，亲历1403年波西米亚乱世中的权力、信仰与日常。',
    locations: KCD1_LOCATIONS,
    castles: KCD1_CASTLES,
    characters: KCD1_CHARACTERS,
    relationships: KCD1_RELATIONSHIPS,
    factions: KCD1_FACTIONS,
    events: KCD1_EVENTS,
    medievalLifeTopics: KCD1_MEDIEVAL_LIFE,
    tavernHotspots: KCD1_TAVERN_HOTSPOTS,
  },
  kcd2: {
    id: 'kcd2',
    name: '第二卷 · 特罗斯基与库特纳霍拉',
    englishName: 'Kingdom Come: Deliverance II',
    eraLabel: '公元 1403 年秋 · 未来扩展',
    regionLabel: '波西米亚天堂（特罗斯基） · 库特纳霍拉银城',
    status: 'planned',
    description:
      '架构已就绪：未来将独立接入特罗斯基城堡（Trosky）、库特纳霍拉（Kuttenberg）银矿大城、全新世界地图、奥托·冯·贝尔戈夫等新贵族势力与汉斯·卡蓬、亨利的后续篇章。',
    locations: [],
    castles: [],
    characters: [],
    relationships: [],
    factions: [],
    events: [],
    medievalLifeTopics: [],
    tavernHotspots: [],
  },
};

export const ACTIVE_DEFAULT_WORLD: WorldEditionId = 'kcd1';
