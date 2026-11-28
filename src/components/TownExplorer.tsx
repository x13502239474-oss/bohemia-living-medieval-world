import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Users,
  ScrollText,
  BookOpen,
  Shield,
  Clock,
  Sparkles,
  ChevronRight,
  Compass,
} from 'lucide-react';
import type { CharacterData, HistoricalEvent, LocationData, SubArea } from '../types/world';

interface TownExplorerProps {
  locations: LocationData[];
  characters: CharacterData[];
  events: HistoricalEvent[];
  activeLocationId: string;
  onSelectLocation: (id: string) => void;
  onSelectCharacter: (id: string) => void;
  onBackToMap: () => void;
  onJumpToHistory: (eventId?: string) => void;
}

const MONASTIC_SCHEDULE = [
  { time: '02:00', latin: 'Matutinum', title: '夜祷与晨祷', desc: '寒夜钟声敲响，修士起身步入教堂唱诵诗篇。' },
  { time: '06:00', latin: 'Prima & Missa', title: '晨间弥撒', desc: '全院修士齐聚哥特大教堂，领受圣餐并听取一日分工。' },
  { time: '08:00', latin: 'Scriptorium', title: '抄写室与炼金', desc: '用鹅毛笔誊抄拉丁文手稿，或在草药室煎制治伤药剂。' },
  { time: '12:00', latin: 'Prandium', title: '静默午膳', desc: '在食堂进食简朴汤饼，期间禁止交谈，仅听诵读圣徒传。' },
  { time: '18:00', latin: 'Vesperae', title: '晚祷与缄默', desc: '暮钟回荡萨扎瓦河谷，修道院大门落锁，进入大缄默时段。' },
];

export const TownExplorer: React.FC<TownExplorerProps> = ({
  locations,
  characters,
  events,
  activeLocationId,
  onSelectLocation,
  onSelectCharacter,
  onBackToMap,
  onJumpToHistory,
}) => {
  const location = useMemo(
    () => locations.find((l) => l.id === activeLocationId) ?? locations[0],
    [locations, activeLocationId]
  );

  const [selectedSubAreaId, setSelectedSubAreaId] = useState<string>(
    location.subAreas[0]?.id ?? ''
  );
  const [skalitzState, setSkalitzState] = useState<'before' | 'after'>('before');
  const [monasticHourIdx, setMonasticHourIdx] = useState(2);

  useEffect(() => {
    setSelectedSubAreaId(location.subAreas[0]?.id ?? '');
    if (location.id === 'skalitz') {
      setSkalitzState('before');
    }
  }, [location]);

  const activeSubArea: SubArea | undefined = useMemo(
    () => location.subAreas.find((s) => s.id === selectedSubAreaId) ?? location.subAreas[0],
    [location, selectedSubAreaId]
  );

  const coreLocations = useMemo(() => locations.filter((l) => l.tier === 'core'), [locations]);
  const otherLocations = useMemo(() => locations.filter((l) => l.tier !== 'core'), [locations]);

  const linkedChars = useMemo(
    () => characters.filter((c) => location.characterIds.includes(c.id)),
    [characters, location]
  );

  const linkedEvents = useMemo(
    () => events.filter((e) => location.eventIds.includes(e.id)),
    [events, location]
  );

  const activeVisualImage = useMemo(() => {
    if (location.id === 'skalitz' && location.stateVariants) {
      const found = location.stateVariants.find((v) => v.id === skalitzState);
      return found?.image ?? location.heroImage;
    }
    return location.heroImage;
  }, [location, skalitzState]);

  const activeSkalitzVariant = useMemo(() => {
    if (location.id !== 'skalitz' || !location.stateVariants) return null;
    return location.stateVariants.find((v) => v.id === skalitzState) ?? location.stateVariants[0];
  }, [location, skalitzState]);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 lg:px-8">
      {/* Top Location Switcher & Return to Map */}
      <div className="mb-6 flex flex-col gap-4 border-b border-[#b18d47]/20 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-2 border border-[#b18d47]/40 bg-[#1c1711] px-3.5 py-2 text-xs tracking-[0.14em] text-[#e5d8bc] hover:border-[#cfb06d] hover:bg-[#282016] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#cfb06d]" />
            返回波西米亚舆图
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {coreLocations.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => onSelectLocation(loc.id)}
                className={`px-3.5 py-1.5 text-xs tracking-[0.12em] transition cursor-pointer border ${
                  loc.id === location.id
                    ? 'border-[#cfb06d] bg-[#2e2418] text-[#f3ead6]'
                    : 'border-[#b18d47]/20 bg-[#17130e] text-[#cbb994]/80 hover:border-[#b18d47]/50'
                }`}
              >
                {loc.name}
              </button>
            ))}
          </div>
        </div>

        {/* Secondary Villages & Landmarks Strip */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="mr-1 text-[#9f8c69]">其他聚落与探索点：</span>
          {otherLocations.map((loc) => (
            <button
              key={loc.id}
              type="button"
              onClick={() => onSelectLocation(loc.id)}
              className={`px-2.5 py-1 transition cursor-pointer border ${
                loc.id === location.id
                  ? 'border-[#cfb06d] bg-[#2b2217] text-[#f3ead6]'
                  : 'border-[#b18d47]/15 bg-[#15120d] text-[#9f8c69] hover:text-[#e5d8bc]'
              }`}
            >
              {loc.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Immersive Location Stage */}
      <motion.div
        key={location.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
      >
          {/* Bespoke Atmospheric Header + Interactive Scene */}
          <div className="relative overflow-hidden border border-[#b18d47]/35 bg-[#15120d]">
            {activeVisualImage ? (
              <div className="relative h-[380px] sm:h-[480px] w-full overflow-hidden">
                <motion.img
                  key={activeVisualImage}
                  src={activeVisualImage}
                  alt={location.name}
                  initial={{ opacity: 0.35, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7 }}
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,13,10,0.48) 0%, rgba(16,13,10,0.18) 38%, rgba(18,16,13,0.94) 100%)',
                  }}
                />

                {/* Interactive Sub-Area Hotspots on the Panoramic Scene */}
                {location.subAreas.map((area, idx) => {
                  const isActive = activeSubArea?.id === area.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setSelectedSubAreaId(area.id)}
                      style={{ left: `${area.x}%`, top: `${area.y}%` }}
                      className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 border px-2.5 py-1.5 text-xs transition cursor-pointer backdrop-blur-sm ${
                        isActive
                          ? 'border-[#cfb06d] bg-[#2a2115]/95 text-[#f3ead6] shadow-[0_0_24px_rgba(207,176,109,0.4)] scale-105'
                          : 'border-[#e5d8bc]/45 bg-[#14110d]/75 text-[#e5d8bc] hover:border-[#cfb06d] hover:bg-[#241c13]/90'
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                          isActive
                            ? 'bg-[#cfb06d] text-[#17130e]'
                            : 'bg-[#722620] text-[#f3ead6]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="hidden sm:inline whitespace-nowrap">{area.name}</span>
                    </button>
                  );
                })}

                {/* Top Left: Media Authenticity Tag */}
                <div className="absolute top-4 left-4 z-20 border border-[#b18d47]/35 bg-[#14110d]/80 px-3 py-1 text-[11px] text-[#cbb994] backdrop-blur-sm">
                  {activeSkalitzVariant ? activeSkalitzVariant.caption : location.mediaLabel}
                </div>

                {/* SKALITZ UNIQUE FEATURE: 1403 Before/After Time Switcher */}
                {location.id === 'skalitz' && location.stateVariants && (
                  <div className="absolute top-4 right-4 z-20 flex border border-[#b18d47]/50 bg-[#14110d]/88 p-1 backdrop-blur-sm">
                    {location.stateVariants.map((variant) => (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSkalitzState(variant.id as 'before' | 'after')}
                        className={`px-3 py-1.5 text-xs transition cursor-pointer ${
                          skalitzState === variant.id
                            ? variant.id === 'after'
                              ? 'bg-[#722620] text-[#f3ead6]'
                              : 'bg-[#364431] text-[#f3ead6]'
                            : 'text-[#cbb994] hover:text-[#f3ead6]'
                        }`}
                      >
                        {variant.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-5 inset-x-5 sm:inset-x-8 z-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                  <div>
                    <p className="font-display text-xs uppercase tracking-[0.3em] text-[#cfb06d]">
                      {location.englishName} · {location.czechName}
                    </p>
                    <h2 className="mt-1 font-display text-3xl sm:text-5xl text-[#f3ead6]">
                      {location.name}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#cbb994]/90">
                      {location.regionLabel} · {location.atmosphereNote}
                    </p>
                  </div>
                  <div className="text-xs text-[#cbb994]/80">
                    点击画面中编号锚点探索不同区域
                  </div>
                </div>
              </div>
            ) : (
              /* Authentic Settlement / Landmark Header (No fake stock photos masquerading as KCD villages) */
              <div className="relative p-6 sm:p-10 bg-[radial-gradient(ellipse_at_top_right,rgba(177,141,71,0.12),transparent_60%)]">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#cfb06d] mb-2">
                  <Compass className="h-4 w-4" />
                  <span className="font-display uppercase tracking-[0.26em]">
                    {location.englishName} · {location.czechName}
                  </span>
                  <span className="text-[#9f8c69]">· {location.regionLabel}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-[#f3ead6]">
                  {location.name}
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#e5d8bc]/90">
                  {location.summary}
                </p>
                {location.dlcNote && (
                  <div className="mt-4 border-l-2 border-[#722620] bg-[#2a1714]/75 px-4 py-2.5 text-xs text-[#f3ead6]">
                    <strong>DLC 内容标注：</strong>
                    {location.dlcNote}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* =====================================================
              BESPOKE LOCATION-SPECIFIC INTERACTIVE STRIPS
             ===================================================== */}

          {/* 1. RATTAY UNIQUE: Progressive Ascent Route + Hanush/Hans Spotlight */}
          {location.id === 'rattay' && (
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-8 parchment-panel p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-xs tracking-[0.24em] text-[#cfb06d] uppercase">
                    拉泰山脊行进路线 · 从下城河谷步入上城城堡
                  </span>
                  <span className="text-[11px] text-[#9f8c69]">点击节点切换探索区域</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {[
                    'rattay-lower-tavern',
                    'rattay-pirkstein',
                    'rattay-market',
                    'rattay-combat-arena',
                    'rattay-upper-castle',
                  ].map((areaId, index) => {
                    const area = location.subAreas.find((a) => a.id === areaId);
                    if (!area) return null;
                    const active = activeSubArea?.id === area.id;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => setSelectedSubAreaId(area.id)}
                        className={`p-3 text-left border transition cursor-pointer ${
                          active
                            ? 'border-[#cfb06d] bg-[#2f2518] text-[#f3ead6]'
                            : 'border-[#b18d47]/20 bg-[#191510] text-[#cbb994]/80 hover:border-[#b18d47]/50'
                        }`}
                      >
                        <div className="text-[10px] text-[#cfb06d] mb-1">第 {index + 1} 站</div>
                        <div className="text-xs font-medium leading-snug">{area.name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-4 border border-[#722620]/50 bg-gradient-to-br from-[#291714] to-[#1a1510] p-5">
                <div className="text-[11px] font-display tracking-[0.22em] text-[#cfb06d] uppercase">
                  拉泰权力双核
                </div>
                <h3 className="mt-1 font-display text-lg text-[#f3ead6]">
                  汉努什与汉斯·卡蓬的监护张力
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#e5d8bc]/85">
                  拉泰由上城城堡与西南悬崖上的皮尔克施泰因庄园构成双堡格局。汉努什代为执掌拉泰军政，而合法继承人汉斯·卡蓬正处在从轻狂贵族向真正领主蜕变的前夜。
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectCharacter('hanush')}
                    className="border border-[#b18d47]/50 bg-[#221a12] px-3 py-1.5 text-xs text-[#f3ead6] hover:border-[#cfb06d] cursor-pointer"
                  >
                    汉努什档案
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCharacter('hans-capon')}
                    className="border border-[#b18d47]/50 bg-[#221a12] px-3 py-1.5 text-xs text-[#f3ead6] hover:border-[#cfb06d] cursor-pointer"
                  >
                    汉斯·卡蓬档案
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. SASAU UNIQUE: Benedictine Monastic Daily Schedule (Horarium) */}
          {location.id === 'sasau' && (
            <div className="mt-6 parchment-panel p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#cfb06d]" />
                  <span className="font-display text-xs tracking-[0.22em] text-[#cfb06d] uppercase">
                    莎邵本笃会修道院 · 钟声与日课时刻表（Ora et Labora）
                  </span>
                </div>
                <span className="text-xs text-[#9f8c69]">点击时辰感受修道院一日作息</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {MONASTIC_SCHEDULE.map((slot, i) => (
                  <button
                    key={slot.time}
                    type="button"
                    onClick={() => setMonasticHourIdx(i)}
                    className={`p-3 text-left border transition cursor-pointer ${
                      monasticHourIdx === i
                        ? 'border-[#cfb06d] bg-[#2a2216] text-[#f3ead6]'
                        : 'border-[#b18d47]/20 bg-[#18140f] text-[#cbb994]/80 hover:border-[#b18d47]/45'
                    }`}
                  >
                    <div className="font-display text-xs text-[#cfb06d]">{slot.time} · {slot.latin}</div>
                    <div className="mt-1 text-xs font-medium">{slot.title}</div>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#e5d8bc]/90 border-l-2 border-[#b18d47] pl-3">
                <strong>{MONASTIC_SCHEDULE[monasticHourIdx].time} {MONASTIC_SCHEDULE[monasticHourIdx].title}：</strong>
                {MONASTIC_SCHEDULE[monasticHourIdx].desc}
              </p>
            </div>
          )}

          {/* 3. SKALITZ UNIQUE: Historical State Narrative Banner */}
          {location.id === 'skalitz' && activeSkalitzVariant && (
            <div className="mt-6 border border-[#722620]/50 bg-[#1e1512] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="text-xs font-display tracking-[0.22em] text-[#cfb06d]">
                  {activeSkalitzVariant.yearLabel}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#e5d8bc]/90">
                  {activeSkalitzVariant.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSkalitzState((s) => (s === 'before' ? 'after' : 'before'))}
                className="shrink-0 border border-[#b18d47]/60 bg-[#2b2116] px-4 py-2 text-xs text-[#f3ead6] hover:bg-[#3a2c1c] cursor-pointer"
              >
                切换至「{skalitzState === 'before' ? '1403年战后废墟' : '袭击前历史复原'}」
              </button>
            </div>
          )}

          {/* =====================================================
              MAIN CONTENT GRID: SUB-AREAS + HISTORY + PEOPLE + LIFE
             ===================================================== */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left 7 Cols: Interactive Sub-Area Exploration + Historical Background */}
            <div className="lg:col-span-7 space-y-6">
              {/* Sub-Area Selector & Detail */}
              <div className="parchment-panel p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-lg text-[#f3ead6] flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#cfb06d]" />
                    建筑与区域探索
                  </h3>
                  <span className="text-xs text-[#9f8c69]">
                    共 {location.subAreas.length} 处核心空间
                  </span>
                </div>

                {/* Area Tabs */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {location.subAreas.map((area, idx) => (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setSelectedSubAreaId(area.id)}
                      className={`px-3 py-1.5 text-xs border transition cursor-pointer ${
                        activeSubArea?.id === area.id
                          ? 'border-[#cfb06d] bg-[#2e2418] text-[#f3ead6]'
                          : 'border-[#b18d47]/20 bg-[#18140f] text-[#cbb994]/80 hover:border-[#b18d47]/50'
                      }`}
                    >
                      {idx + 1}. {area.name}
                    </button>
                  ))}
                </div>

                {/* Selected Area Details */}
                {activeSubArea && (
                  <div className="border border-[#b18d47]/25 bg-[#17130e] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="font-display text-xl text-[#f3ead6]">
                          {activeSubArea.name}
                        </h4>
                        <p className="text-xs italic text-[#9f8c69]">
                          {activeSubArea.englishName} · {activeSubArea.role}
                        </p>
                      </div>
                      {activeSubArea.isDlc && (
                        <span className="border border-[#722620] bg-[#451513]/75 px-2.5 py-0.5 text-[11px] text-[#f3ead6]">
                          DLC：{activeSubArea.dlcName}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#e5d8bc]/90">
                      {activeSubArea.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeSubArea.highlights.map((hl, i) => (
                        <span
                          key={i}
                          className="border border-[#b18d47]/25 bg-[#221c14] px-2.5 py-1 text-xs text-[#cbb994]"
                        >
                          · {hl}
                        </span>
                      ))}
                    </div>

                    {activeSubArea.relatedCharacterIds && activeSubArea.relatedCharacterIds.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-[#b18d47]/15 flex flex-wrap items-center gap-2 text-xs">
                        <span className="text-[#9f8c69]">驻留/关联人物：</span>
                        {activeSubArea.relatedCharacterIds.map((cid) => {
                          const c = characters.find((ch) => ch.id === cid);
                          if (!c) return null;
                          return (
                            <button
                              key={cid}
                              type="button"
                              onClick={() => onSelectCharacter(c.id)}
                              className="text-[#cfb06d] hover:underline cursor-pointer"
                            >
                              {c.name}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Historical Background */}
              <div className="parchment-panel p-5 sm:p-6">
                <h3 className="font-display text-lg text-[#f3ead6] flex items-center gap-2 mb-3">
                  <ScrollText className="h-4 w-4 text-[#cfb06d]" />
                  历史背景与地理考据
                </h3>
                <p className="text-sm leading-relaxed text-[#e5d8bc]/90">
                  {location.historicalBackground}
                </p>

                {/* Medieval Life Notes */}
                {location.medievalLifeNotes.length > 0 && (
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {location.medievalLifeNotes.map((note, idx) => (
                      <div
                        key={idx}
                        className="border border-[#b18d47]/20 bg-[#17130e] p-4"
                      >
                        <div className="flex items-center gap-1.5 text-xs font-medium text-[#cfb06d] mb-1.5">
                          <BookOpen className="h-3.5 w-3.5" />
                          {note.title}
                        </div>
                        <p className="text-xs leading-relaxed text-[#cbb994]/85">
                          {note.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right 5 Cols: Linked Characters, Quests & Historical Events */}
            <div className="lg:col-span-5 space-y-6">
              {/* Characters in this Location */}
              <div className="parchment-panel p-5 sm:p-6">
                <h3 className="font-display text-lg text-[#f3ead6] flex items-center gap-2 mb-4">
                  <Users className="h-4 w-4 text-[#cfb06d]" />
                  此地重要人物
                </h3>
                <div className="space-y-2.5">
                  {linkedChars.map((char) => (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => onSelectCharacter(char.id)}
                      className="group flex w-full items-center justify-between border border-[#b18d47]/20 bg-[#18140f] p-3 text-left transition hover:border-[#cfb06d] hover:bg-[#221c14] cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#cfb06d]/50 font-display text-xs font-semibold text-[#f3ead6]"
                          style={{
                            background: `linear-gradient(135deg, ${char.heraldryColors[0]}, ${char.heraldryColors[1]})`,
                          }}
                        >
                          {char.monogram}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#f3ead6] group-hover:text-[#cfb06d]">
                            {char.name}
                          </div>
                          <div className="text-[11px] text-[#9f8c69]">{char.title}</div>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#9f8c69] group-hover:text-[#cfb06d]" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Quests / Story Threads */}
              <div className="parchment-panel p-5 sm:p-6">
                <h3 className="font-display text-lg text-[#f3ead6] flex items-center gap-2 mb-4">
                  <Sparkles className="h-4 w-4 text-[#cfb06d]" />
                  相关剧情与任务脉络
                </h3>
                <div className="space-y-3">
                  {location.quests.map((q, idx) => (
                    <div
                      key={idx}
                      className="border-l-2 border-[#b18d47]/60 bg-[#17130e] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2 text-xs font-medium text-[#f3ead6]">
                        <span>{q.title}</span>
                        {q.isDlc && (
                          <span className="bg-[#451513] px-1.5 py-0.5 text-[10px] text-[#f3ead6]">
                            DLC
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#cbb994]/85">
                        {q.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Historical Events */}
              {linkedEvents.length > 0 && (
                <div className="parchment-panel p-5 sm:p-6">
                  <h3 className="font-display text-lg text-[#f3ead6] flex items-center gap-2 mb-3">
                    <Shield className="h-4 w-4 text-[#cfb06d]" />
                    关联历史与战事
                  </h3>
                  <div className="space-y-2">
                    {linkedEvents.map((ev) => (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => onJumpToHistory(ev.id)}
                        className="w-full text-left border border-[#b18d47]/20 bg-[#17130e] p-3 hover:border-[#cfb06d] transition cursor-pointer"
                      >
                        <div className="text-[11px] text-[#cfb06d]">{ev.dateLabel}</div>
                        <div className="text-xs font-medium text-[#f3ead6] mt-0.5">
                          {ev.title}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
      </motion.div>
    </section>
  );
};
