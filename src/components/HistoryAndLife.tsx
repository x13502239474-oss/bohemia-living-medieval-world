import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ScrollText,
  MapPin,
  Users,
  Flame,
  BookOpen,
  Scale,
  Sparkles,
} from 'lucide-react';
import type {
  CharacterData,
  HistoricalEvent,
  LocationData,
  MedievalLifeTopic,
  TavernHotspot,
} from '../types/world';

interface HistoryViewProps {
  events: HistoricalEvent[];
  locations: LocationData[];
  characters: CharacterData[];
  highlightedEventId?: string;
  onEnterLocation: (id: string) => void;
  onSelectCharacter: (id: string) => void;
}

const SOURCE_BADGES: Record<
  HistoricalEvent['sourceType'],
  { label: string; className: string }
> = {
  historical: {
    label: '真实历史文献',
    className: 'border-[#4a6b4e] bg-[#1a2b1d] text-[#c2dec6]',
  },
  hybrid: {
    label: '史实与游戏剧情融合',
    className: 'border-[#b18d47] bg-[#2d2315] text-[#f3ead6]',
  },
  game_story: {
    label: '游戏主线剧情',
    className: 'border-[#722620] bg-[#361714] text-[#f2d0cb]',
  },
};

export const HistoryTimelineView: React.FC<HistoryViewProps> = ({
  events,
  locations,
  characters,
  highlightedEventId,
  onEnterLocation,
  onSelectCharacter,
}) => {
  const [sourceFilter, setSourceFilter] = useState<'all' | HistoricalEvent['sourceType']>('all');

  const visibleEvents = useMemo(() => {
    if (sourceFilter === 'all') return events;
    return events.filter((e) => e.sourceType === sourceFilter);
  }, [events, sourceFilter]);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-[#cfb06d]">
            Chronica Bohemiae · 1378 — 1403
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl text-[#f3ead6]">
            历史与战争编年史
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#cbb994]/85">
            从查理四世辞世、瓦茨拉夫四世遭囚，到西吉斯蒙德与库曼铁骑席卷银斯卡里茨。所有条目严格区分「真实历史」与「游戏剧情」。
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: '全部编年' },
              { id: 'historical', label: '仅看真实历史' },
              { id: 'hybrid', label: '史实与剧情融合' },
              { id: 'game_story', label: '游戏主线战役' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSourceFilter(tab.id)}
              className={`border px-3 py-1.5 text-xs transition cursor-pointer ${
                sourceFilter === tab.id
                  ? 'border-[#cfb06d] bg-[#2c2216] text-[#f3ead6]'
                  : 'border-[#b18d47]/25 bg-[#17130e] text-[#cbb994]/80 hover:border-[#b18d47]/55'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical Illuminated Chronicle */}
      <div className="relative border-l border-[#b18d47]/35 pl-6 sm:pl-10 space-y-8">
        {visibleEvents.map((ev) => {
          const badge = SOURCE_BADGES[ev.sourceType];
          const loc = ev.locationId ? locations.find((l) => l.id === ev.locationId) : null;
          const evChars = characters.filter((c) => ev.characterIds.includes(c.id));
          const isHighlighted = highlightedEventId === ev.id;

          return (
            <article
              key={ev.id}
              className={`relative parchment-panel p-5 sm:p-7 transition ${
                isHighlighted ? 'ring-1 ring-[#cfb06d]' : ''
              }`}
            >
              {/* Timeline Seal Marker */}
              <span className="absolute -left-[33px] sm:-left-[49px] top-7 flex h-4 w-4 items-center justify-center rotate-45 border border-[#cfb06d] bg-[#1b1610]">
                <span className="h-1.5 w-1.5 bg-[#cfb06d]" />
              </span>

              <div className="flex flex-wrap items-center gap-2.5 text-xs mb-2">
                <span className="font-display tracking-[0.18em] text-[#cfb06d]">
                  {ev.dateLabel}
                </span>
                <span className={`border px-2 py-0.5 text-[11px] ${badge.className}`}>
                  {badge.label}
                </span>
                {loc && (
                  <button
                    type="button"
                    onClick={() => onEnterLocation(loc.id)}
                    className="inline-flex items-center gap-1 text-[#cbb994] hover:text-[#cfb06d] cursor-pointer"
                  >
                    <MapPin className="h-3 w-3" />
                    {loc.name}
                  </button>
                )}
              </div>

              <h3 className="font-display text-xl sm:text-2xl text-[#f3ead6]">{ev.title}</h3>
              <p className="font-serif-body text-xs italic text-[#9f8c69] mb-3">
                {ev.englishTitle}
              </p>

              <p className="text-sm leading-relaxed text-[#e5d8bc]/90 mb-4">{ev.summary}</p>

              {/* Strict Historical vs Game Separation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="border border-[#2c4435] bg-[#141c16] p-3.5">
                  <div className="flex items-center gap-1.5 font-medium text-[#a8c49a] mb-1">
                    <ScrollText className="h-3.5 w-3.5" />
                    真实历史考据
                  </div>
                  <p className="leading-relaxed text-[#d9e2d4]/85">{ev.historicalReality}</p>
                </div>
                <div className="border border-[#b18d47]/25 bg-[#1a1510] p-3.5">
                  <div className="flex items-center gap-1.5 font-medium text-[#cfb06d] mb-1">
                    <Scale className="h-3.5 w-3.5" />
                    游戏剧情呈现
                  </div>
                  <p className="leading-relaxed text-[#cbb994]/90">{ev.gameDepiction}</p>
                </div>
              </div>

              {evChars.length > 0 && (
                <div className="mt-4 pt-3 border-t border-[#b18d47]/15 flex flex-wrap items-center gap-2 text-xs">
                  <Users className="h-3.5 w-3.5 text-[#9f8c69]" />
                  {evChars.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSelectCharacter(c.id)}
                      className="border border-[#b18d47]/25 bg-[#1b1610] px-2.5 py-0.5 text-[#e5d8bc] hover:border-[#cfb06d] cursor-pointer"
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

/* =====================================================
   INTERACTIVE MEDIEVAL LIFE: TAVERN SCENE + THEMES
   ===================================================== */
interface MedievalLifeViewProps {
  tavernHotspots: TavernHotspot[];
  topics: MedievalLifeTopic[];
  locations: LocationData[];
  onEnterLocation: (id: string) => void;
}

export const MedievalLifeView: React.FC<MedievalLifeViewProps> = ({
  tavernHotspots,
  topics,
  locations,
  onEnterLocation,
}) => {
  const [selectedHotspotId, setSelectedHotspotId] = useState(tavernHotspots[0]?.id ?? '');
  const activeHotspot = useMemo(
    () => tavernHotspots.find((h) => h.id === selectedHotspotId) ?? tavernHotspots[0],
    [tavernHotspots, selectedHotspotId]
  );

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 lg:px-8 space-y-10">
      <div>
        <p className="font-display text-xs uppercase tracking-[0.3em] text-[#cfb06d]">
          Vita Cotidiana · Everyday 15th-Century Bohemia
        </p>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl text-[#f3ead6]">
          中世纪生活：走进雨夜的波西米亚酒馆
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-[#cbb994]/85">
          窗外细雨沥沥，橡木长桌旁烛火摇曳。点击酒馆中的任意器物——锡制麦酒杯、粗黑麦面包、骨制骰盅、布拉格格罗申钱袋、牛油蜡烛或石砌壁炉——触碰15世纪普通人最真实的日常细节。
        </p>
      </div>

      {/* Interactive Tavern Scene */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8 relative overflow-hidden border border-[#b18d47]/40 bg-[#14100c]">
          <div className="relative h-[380px] sm:h-[520px] w-full">
            <img
              src="./images/life-tavern.jpg"
              alt="15世纪波西米亚雨夜酒馆内景"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            {/* Warm flickering candle ambiance overlay */}
            <div
              className="pointer-events-none absolute inset-0 animate-candle mix-blend-soft-light"
              style={{
                background:
                  'radial-gradient(circle at 38% 48%, rgba(255, 190, 105, 0.32), transparent 55%)',
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100d]/85 via-transparent to-[#12100d]/35" />

            <span className="absolute top-4 left-4 z-10 border border-[#b18d47]/35 bg-[#14110d]/80 px-3 py-1 text-[11px] text-[#cbb994] backdrop-blur-sm">
              艺术化历史复原 · 交互式15世纪波西米亚酒馆场景
            </span>

            {/* Clickable Object Hotspots */}
            {tavernHotspots.map((spot) => {
              const active = activeHotspot?.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedHotspotId(spot.id)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 border px-2.5 py-1.5 text-xs transition cursor-pointer backdrop-blur-sm ${
                    active
                      ? 'border-[#cfb06d] bg-[#2e2214]/95 text-[#f3ead6] scale-105 shadow-[0_0_24px_rgba(207,176,109,0.45)]'
                      : 'border-[#f3ead6]/45 bg-[#16120d]/75 text-[#e5d8bc] hover:border-[#cfb06d]'
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      active ? 'bg-[#cfb06d]' : 'bg-[#92332a]'
                    }`}
                  />
                  <span className="hidden sm:inline whitespace-nowrap">{spot.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Tavern Object Story Card */}
        <div className="xl:col-span-4">
          {activeHotspot && (
            <motion.aside
              key={activeHotspot.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="parchment-panel flex h-full flex-col justify-between p-6"
            >
                <div>
                  <div className="inline-flex items-center gap-1.5 border border-[#b18d47]/40 bg-[#251d14] px-2.5 py-1 text-xs text-[#cfb06d]">
                    <Flame className="h-3.5 w-3.5" />
                    {activeHotspot.category}
                  </div>

                  <h3 className="mt-3 font-display text-2xl text-[#f3ead6]">
                    {activeHotspot.name}
                  </h3>
                  <p className="font-serif-body text-sm italic text-[#9f8c69]">
                    {activeHotspot.englishName}
                  </p>

                  <div className="hairline-gold my-4" />

                  <p className="text-sm font-medium text-[#f3ead6]/95 mb-3">
                    {activeHotspot.summary}
                  </p>
                  <p className="text-sm leading-relaxed text-[#cbb994]/90">
                    {activeHotspot.historicalDetail}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#b18d47]/20">
                  <div className="text-[11px] text-[#9f8c69] mb-2">切换酒馆器物：</div>
                  <div className="flex flex-wrap gap-1.5">
                    {tavernHotspots.map((spot) => (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setSelectedHotspotId(spot.id)}
                        className={`px-2.5 py-1 text-xs border transition cursor-pointer ${
                          spot.id === activeHotspot.id
                            ? 'border-[#cfb06d] bg-[#2e2418] text-[#f3ead6]'
                            : 'border-[#b18d47]/20 bg-[#17130e] text-[#cbb994]/80 hover:border-[#b18d47]/50'
                        }`}
                      >
                        {spot.name}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.aside>
          )}
        </div>
      </div>

      {/* Thematic Pillars of 15th-Century Bohemian Life */}
      <div>
        <h3 className="font-display text-2xl text-[#f3ead6] mb-5 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#cfb06d]" />
          15世纪波西米亚社会切面
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {topics.map((topic) => (
            <div key={topic.id} className="parchment-panel p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs font-display tracking-[0.2em] text-[#cfb06d] uppercase">
                  {topic.category} · {topic.englishTitle}
                </div>
                <h4 className="mt-1 font-display text-xl text-[#f3ead6]">{topic.title}</h4>
                <p className="mt-2 text-sm text-[#e5d8bc]/90">{topic.summary}</p>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#cbb994]/85">
                  {topic.details.map((d, idx) => (
                    <li key={idx}>· {d}</li>
                  ))}
                </ul>

                <div className="mt-4 border-l-2 border-[#b18d47] bg-[#17130e] px-3.5 py-2.5 text-xs text-[#e5d8bc]">
                  <span className="inline-flex items-center gap-1 text-[#cfb06d] font-medium mr-1">
                    <Sparkles className="h-3 w-3" />
                    波西米亚史实注记：
                  </span>
                  {topic.bohemianFact}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#b18d47]/15 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[#9f8c69]">关联实地探索：</span>
                {topic.relatedLocationIds.map((lid) => {
                  const loc = locations.find((l) => l.id === lid);
                  if (!loc) return null;
                  return (
                    <button
                      key={lid}
                      type="button"
                      onClick={() => onEnterLocation(lid)}
                      className="border border-[#b18d47]/30 bg-[#1c1610] px-2.5 py-0.5 text-[#f3ead6] hover:border-[#cfb06d] cursor-pointer"
                    >
                      {loc.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
