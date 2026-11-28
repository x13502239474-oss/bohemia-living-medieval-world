import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Network,
  MapPin,
  Shield,
  BookOpen,
  Scale,
  Quote,
} from 'lucide-react';
import type {
  CharacterData,
  CharacterRelation,
  FactionData,
  LocationData,
  RelationType,
} from '../types/world';

interface CharacterAtlasProps {
  characters: CharacterData[];
  relationships: CharacterRelation[];
  factions: FactionData[];
  locations: LocationData[];
  selectedCharacterId: string;
  onSelectCharacter: (id: string) => void;
  onEnterLocation: (locationId: string) => void;
}

const RELATION_STYLES: Record<
  RelationType,
  { label: string; color: string; dash?: string }
> = {
  guardianship: { label: '贵族监护与继承', color: '#cfb06d' },
  family: { label: '血缘家族', color: '#c45b4b' },
  politics: { label: '贵族政治同盟', color: '#8f9e7a', dash: '6 3' },
  military: { label: '军事隶属与师徒', color: '#8a99a8', dash: '4 3' },
  master_servant: { label: '主仆与委任', color: '#a89268', dash: '2 4' },
  friendship: { label: '跨越阶层的友谊', color: '#6ca37b' },
  rivalry: { label: '敌对与血仇', color: '#9e2f26', dash: '8 4' },
  religion: { label: '宗教与教区关系', color: '#b59c72' },
};

const CATEGORY_TABS: { id: 'all' | CharacterData['category']; label: string }[] = [
  { id: 'all', label: '全部人物' },
  { id: 'nobility', label: '拉泰与波西米亚贵族' },
  { id: 'protagonist', label: '主角与核心伙伴' },
  { id: 'military', label: '军事与骑士' },
  { id: 'clergy', label: '莎邵与宗教势力' },
  { id: 'antagonist', label: '反派与剧情人物' },
];

export const CharacterAtlas: React.FC<CharacterAtlasProps> = ({
  characters,
  relationships,
  factions,
  locations,
  selectedCharacterId,
  onSelectCharacter,
  onEnterLocation,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | CharacterData['category']>('all');
  const [selectedRelationId, setSelectedRelationId] = useState<string>('rel-hanush-hans');

  const selectedChar = useMemo(
    () => characters.find((c) => c.id === selectedCharacterId) ?? characters[0],
    [characters, selectedCharacterId]
  );

  const filteredCharacters = useMemo(() => {
    if (categoryFilter === 'all') return characters;
    return characters.filter((c) => c.category === categoryFilter);
  }, [characters, categoryFilter]);

  // Featured Rattay Nobility Network nodes (characters with graphPosition)
  const graphNodes = useMemo(
    () => characters.filter((c) => Boolean(c.graphPosition)),
    [characters]
  );

  const graphEdges = useMemo(
    () =>
      relationships.filter((r) => {
        const s = graphNodes.some((n) => n.id === r.source);
        const t = graphNodes.some((n) => n.id === r.target);
        return s && t;
      }),
    [relationships, graphNodes]
  );

  const selectedRelation = useMemo(
    () => relationships.find((r) => r.id === selectedRelationId) ?? relationships[0],
    [relationships, selectedRelationId]
  );

  const charRelations = useMemo(
    () =>
      relationships.filter(
        (r) => r.source === selectedChar?.id || r.target === selectedChar?.id
      ),
    [relationships, selectedChar]
  );

  const charFaction = useMemo(
    () => factions.find((f) => f.id === selectedChar?.factionId),
    [factions, selectedChar]
  );

  const charById = useMemo(() => {
    const m = new Map<string, CharacterData>();
    characters.forEach((c) => m.set(c.id, c));
    return m;
  }, [characters]);

  const locById = useMemo(() => {
    const m = new Map<string, LocationData>();
    locations.forEach((l) => m.set(l.id, l));
    return m;
  }, [locations]);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 lg:px-8 space-y-8">
      {/* Header */}
      <div>
        <p className="font-display text-xs uppercase tracking-[0.3em] text-[#cfb06d]">
          Personae et Factio · 1403 Bohemia
        </p>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl text-[#f3ead6]">
          波西米亚人物档案与关系图谱
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-[#cbb994]/85">
          以拉泰贵族权力网络为核心起点，完整呈现汉努什·莱帕、汉斯·卡蓬、拉德季·科比拉、亨利及萨扎瓦各阶层人物的血缘、监护、军事与命运羁绊。点击图谱中的人物节点或关系连线即可深入查阅。
        </p>
      </div>

      {/* =====================================================
          PART 1: INTERACTIVE RATTAY NOBILITY RELATIONSHIP GRAPH
         ===================================================== */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8 parchment-panel p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Network className="h-4 w-4 text-[#cfb06d]" />
              <span className="font-display text-sm tracking-[0.14em] text-[#f3ead6]">
                拉泰贵族与核心人物关系图谱（可点击节点与连线）
              </span>
            </div>
            <div className="flex flex-wrap gap-3 text-[11px] text-[#cbb994]">
              {(['guardianship', 'family', 'politics', 'friendship', 'rivalry'] as RelationType[]).map(
                (t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <span
                      className="inline-block h-1.5 w-4"
                      style={{ backgroundColor: RELATION_STYLES[t].color }}
                    />
                    {RELATION_STYLES[t].label}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="overflow-x-auto border border-[#b18d47]/20 bg-[#14110d]">
            <svg
              viewBox="0 0 860 500"
              className="h-[390px] sm:h-[450px] w-full min-w-[640px]"
              role="img"
              aria-label="拉泰贵族与核心人物关系网络图"
            >
              {/* Subtle parchment grid rings */}
              <circle cx="430" cy="250" r="210" fill="none" stroke="#b18d47" strokeOpacity="0.08" strokeDasharray="4 6" />
              <circle cx="430" cy="250" r="120" fill="none" stroke="#b18d47" strokeOpacity="0.08" />

              {/* Relationship Edges */}
              {graphEdges.map((edge) => {
                const s = charById.get(edge.source);
                const t = charById.get(edge.target);
                if (!s?.graphPosition || !t?.graphPosition) return null;

                const style = RELATION_STYLES[edge.type];
                const isSelected = selectedRelation?.id === edge.id;
                const isRelatedToChar =
                  selectedChar?.id === edge.source || selectedChar?.id === edge.target;

                const mx = (s.graphPosition.x + t.graphPosition.x) / 2;
                const my = (s.graphPosition.y + t.graphPosition.y) / 2;

                return (
                  <g
                    key={edge.id}
                    onClick={() => setSelectedRelationId(edge.id)}
                    className="cursor-pointer"
                  >
                    {/* Invisible wider hit area for effortless clicking */}
                    <line
                      x1={s.graphPosition.x}
                      y1={s.graphPosition.y}
                      x2={t.graphPosition.x}
                      y2={t.graphPosition.y}
                      stroke="transparent"
                      strokeWidth="16"
                    />
                    <line
                      x1={s.graphPosition.x}
                      y1={s.graphPosition.y}
                      x2={t.graphPosition.x}
                      y2={t.graphPosition.y}
                      stroke={style.color}
                      strokeWidth={isSelected ? 3.5 : isRelatedToChar ? 2.2 : 1.4}
                      strokeDasharray={style.dash}
                      strokeOpacity={isSelected ? 1 : isRelatedToChar ? 0.82 : 0.42}
                    />
                    {/* Edge Midpoint Badge for Selected or Featured Guardianship */}
                    {(isSelected || edge.id === 'rel-hanush-hans') && (
                      <g transform={`translate(${mx}, ${my})`}>
                        <rect
                          x="-48"
                          y="-11"
                          width="96"
                          height="20"
                          rx="2"
                          fill="#1c1711"
                          stroke={style.color}
                          strokeWidth="1"
                        />
                        <text
                          x="0"
                          y="3"
                          textAnchor="middle"
                          fontSize="10"
                          fill="#f3ead6"
                          fontFamily="Noto Sans SC, sans-serif"
                        >
                          {edge.label.slice(0, 8)}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Character Nodes */}
              {graphNodes.map((node) => {
                if (!node.graphPosition) return null;
                const isSelected = selectedChar?.id === node.id;
                const isFeaturedPair = node.id === 'hanush' || node.id === 'hans-capon';
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.graphPosition.x}, ${node.graphPosition.y})`}
                    onClick={() => onSelectCharacter(node.id)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle
                        cx="0"
                        cy="0"
                        r="34"
                        fill="none"
                        stroke="#cfb06d"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                    )}
                    <circle
                      cx="0"
                      cy="0"
                      r={isFeaturedPair ? 26 : 22}
                      fill={node.heraldryColors[0]}
                      stroke={isSelected ? '#f3ead6' : '#b18d47'}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                    <text
                      x="0"
                      y="5"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill="#f3ead6"
                      fontFamily="Cinzel, serif"
                    >
                      {node.monogram}
                    </text>
                    <rect
                      x="-52"
                      y="30"
                      width="104"
                      height="21"
                      rx="2"
                      fill={isSelected ? '#2e2418' : 'rgba(20, 17, 13, 0.92)'}
                      stroke={isSelected ? '#cfb06d' : 'rgba(177, 141, 71, 0.35)'}
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="44"
                      textAnchor="middle"
                      fontSize="11.5"
                      fill="#f3ead6"
                      fontFamily="Noto Serif SC, serif"
                    >
                      {node.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right: Selected Relationship Dossier (Special spotlight on Hanush & Hans Capon) */}
        <div className="xl:col-span-4 flex flex-col gap-4">
          {selectedRelation && (
            <div className="parchment-panel p-5 sm:p-6 flex-1">
              <div className="text-[11px] font-display uppercase tracking-[0.22em] text-[#cfb06d]">
                人物关系档案 · 点击图谱连线切换
              </div>

              <div className="mt-3 flex items-center gap-2 text-base font-display text-[#f3ead6]">
                <button
                  type="button"
                  onClick={() => onSelectCharacter(selectedRelation.source)}
                  className="hover:text-[#cfb06d] cursor-pointer underline decoration-[#b18d47]/50 underline-offset-4"
                >
                  {charById.get(selectedRelation.source)?.name}
                </button>
                <span className="text-[#cfb06d]">↔</span>
                <button
                  type="button"
                  onClick={() => onSelectCharacter(selectedRelation.target)}
                  className="hover:text-[#cfb06d] cursor-pointer underline decoration-[#b18d47]/50 underline-offset-4"
                >
                  {charById.get(selectedRelation.target)?.name}
                </button>
              </div>

              <div className="mt-2 inline-flex items-center gap-2 border border-[#b18d47]/40 bg-[#251d14] px-2.5 py-1 text-xs text-[#cfb06d]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: RELATION_STYLES[selectedRelation.type].color }}
                />
                {RELATION_STYLES[selectedRelation.type].label} · {selectedRelation.label}
              </div>

              <div className="hairline-gold my-4" />

              <p className="text-sm leading-relaxed text-[#e5d8bc]/90">
                {selectedRelation.description}
              </p>

              {/* Quick Relation Presets */}
              <div className="mt-5 pt-4 border-t border-[#b18d47]/20">
                <div className="text-[11px] text-[#9f8c69] mb-2">核心关系直达：</div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'rel-hanush-hans',
                    'rel-hans-henry',
                    'rel-radzig-henry',
                    'rel-hanush-radzig',
                    'rel-hanush-bernard',
                    'rel-istvan-radzig',
                  ].map((rid) => {
                    const rel = relationships.find((r) => r.id === rid);
                    if (!rel) return null;
                    return (
                      <button
                        key={rid}
                        type="button"
                        onClick={() => setSelectedRelationId(rid)}
                        className={`px-2.5 py-1 text-[11px] border transition cursor-pointer ${
                          selectedRelation.id === rid
                            ? 'border-[#cfb06d] bg-[#2e2418] text-[#f3ead6]'
                            : 'border-[#b18d47]/20 bg-[#17130e] text-[#cbb994]/80 hover:border-[#b18d47]/50'
                        }`}
                      >
                        {charById.get(rel.source)?.name.split('·')[0]} ↔{' '}
                        {charById.get(rel.target)?.name.split('·')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =====================================================
          PART 2: FULL CHARACTER DIRECTORY + 10-POINT DOSSIER
         ===================================================== */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Character Roster List */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-2.5 py-1 text-xs border transition cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'border-[#cfb06d] bg-[#2c2216] text-[#f3ead6]'
                    : 'border-[#b18d47]/20 bg-[#17130e] text-[#cbb994]/80 hover:border-[#b18d47]/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="max-h-[680px] overflow-y-auto space-y-2 pr-1">
            {filteredCharacters.map((char) => {
              const active = char.id === selectedChar?.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => onSelectCharacter(char.id)}
                  className={`flex w-full items-center gap-3.5 p-3.5 text-left border transition cursor-pointer ${
                    active
                      ? 'border-[#cfb06d] bg-[#2a2116]'
                      : 'border-[#b18d47]/20 bg-[#17130e] hover:border-[#b18d47]/50 hover:bg-[#1f1912]'
                  }`}
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#cfb06d]/55 font-display text-sm font-bold text-[#f3ead6]"
                    style={{
                      background: `linear-gradient(135deg, ${char.heraldryColors[0]}, ${char.heraldryColors[1]})`,
                    }}
                  >
                    {char.monogram}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm text-[#f3ead6] truncate">
                        {char.name}
                      </span>
                      {char.featured && (
                        <span className="text-[10px] text-[#cfb06d] border border-[#b18d47]/40 px-1.5">
                          核心
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#9f8c69] truncate">{char.title}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Complete 10-Point Character Dossier */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {selectedChar && (
              <motion.article
                key={selectedChar.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="parchment-panel p-6 sm:p-8 space-y-6"
              >
                {/* Header & Heraldic Crest */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 border-b border-[#b18d47]/25 pb-6">
                  <div
                    className="flex h-20 w-20 shrink-0 items-center justify-center border-2 border-[#cfb06d]/70 font-display text-2xl font-bold text-[#f3ead6] shadow-lg"
                    style={{
                      background: `linear-gradient(145deg, ${selectedChar.heraldryColors[0]}, ${selectedChar.heraldryColors[1]})`,
                    }}
                  >
                    {selectedChar.monogram}
                  </div>
                  <div className="flex-1">
                    <p className="font-serif-body text-sm italic text-[#cfb06d]">
                      {selectedChar.englishName}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#f3ead6]">
                      {selectedChar.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#cbb994]">{selectedChar.title}</p>
                    <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                      <span className="border border-[#b18d47]/30 bg-[#1a1510] px-2.5 py-0.5 text-[#e5d8bc]">
                        家族/出身：{selectedChar.house}
                      </span>
                      {charFaction && (
                        <span className="border border-[#b18d47]/30 bg-[#1a1510] px-2.5 py-0.5 text-[#cfb06d]">
                          势力：{charFaction.name}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quote if present */}
                {selectedChar.quote && (
                  <blockquote className="flex items-start gap-3 border-l-2 border-[#cfb06d] bg-[#17130e] p-4 font-serif-body text-base italic text-[#f3ead6]/95">
                    <Quote className="h-4 w-4 shrink-0 text-[#cfb06d] mt-1" />
                    <span>{selectedChar.quote}</span>
                  </blockquote>
                )}

                {/* Detailed Bio */}
                <div>
                  <h4 className="font-display text-sm tracking-[0.18em] text-[#cfb06d] uppercase mb-2">
                    人物生平与地位
                  </h4>
                  <p className="text-sm leading-relaxed text-[#e5d8bc]/90">
                    {selectedChar.detailedBio}
                  </p>
                </div>

                {/* Relationship with Henry + Key Story Arcs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-[#b18d47]/20 bg-[#17130e] p-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#cfb06d] mb-2">
                      <Users className="h-3.5 w-3.5" />
                      与亨利的关系
                    </div>
                    <p className="text-xs leading-relaxed text-[#cbb994]/90">
                      {selectedChar.relationshipWithHenry}
                    </p>
                  </div>

                  <div className="border border-[#b18d47]/20 bg-[#17130e] p-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#cfb06d] mb-2">
                      <BookOpen className="h-3.5 w-3.5" />
                      重要剧情经历
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#cbb994]/90">
                      {selectedChar.keyStoryArcs.map((arc, idx) => (
                        <li key={idx} className="leading-relaxed">
                          · {arc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Historical Context vs Game Depiction */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-[#2c4435] bg-[#141c16] p-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#a8c49a] mb-2">
                      <Shield className="h-3.5 w-3.5" />
                      真实历史背景
                    </div>
                    <p className="text-xs leading-relaxed text-[#d9e2d4]/90">
                      {selectedChar.historicalContext}
                    </p>
                  </div>

                  <div className="border border-[#722620]/50 bg-[#201412] p-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#e09d8f] mb-2">
                      <Scale className="h-3.5 w-3.5" />
                      游戏设定与真实历史的区别
                    </div>
                    <p className="text-xs leading-relaxed text-[#ebd8d3]/90">
                      {selectedChar.gameVsHistory}
                    </p>
                  </div>
                </div>

                {/* Cross-links: Locations & Direct Relations */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#b18d47]/20">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#9f8c69] mb-2">
                      <MapPin className="h-3.5 w-3.5 text-[#cfb06d]" />
                      关联城镇与领地（点击步入）
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedChar.associatedLocationIds.map((lid) => {
                        const loc = locById.get(lid);
                        if (!loc) return null;
                        return (
                          <button
                            key={lid}
                            type="button"
                            onClick={() => onEnterLocation(lid)}
                            className="border border-[#b18d47]/35 bg-[#221b13] px-2.5 py-1 text-xs text-[#f3ead6] hover:border-[#cfb06d] cursor-pointer"
                          >
                            {loc.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {charRelations.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-[#9f8c69] mb-2">
                        <Network className="h-3.5 w-3.5 text-[#cfb06d]" />
                        直接关联人物
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {charRelations.map((r) => {
                          const otherId =
                            r.source === selectedChar.id ? r.target : r.source;
                          const other = charById.get(otherId);
                          if (!other) return null;
                          return (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() => {
                                setSelectedRelationId(r.id);
                                onSelectCharacter(other.id);
                              }}
                              className="border border-[#cbb994]/25 bg-[#1b1610] px-2.5 py-1 text-xs text-[#e5d8bc] hover:border-[#cfb06d] cursor-pointer"
                            >
                              {other.name}（{r.label.slice(0, 6)}）
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Factions Overview */}
      <div className="pt-4">
        <h3 className="font-display text-xl text-[#f3ead6] mb-4">1403年萨扎瓦主要势力格局</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {factions.map((fac) => (
            <div key={fac.id} className="vellum-card p-5">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="h-3 w-3 shrink-0"
                  style={{ backgroundColor: fac.color }}
                />
                <span className="font-display text-sm text-[#f3ead6]">{fac.name}</span>
              </div>
              <div className="text-[11px] text-[#cfb06d] mb-2">{fac.alignment}</div>
              <p className="text-xs leading-relaxed text-[#cbb994]/85">{fac.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
