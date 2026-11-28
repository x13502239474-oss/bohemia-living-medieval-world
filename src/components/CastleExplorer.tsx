import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Castle, Compass, Users, Layers } from 'lucide-react';
import type { CastleData, CharacterData } from '../types/world';

interface CastleExplorerProps {
  castles: CastleData[];
  characters: CharacterData[];
  onEnterLocation: (locationId: string) => void;
  onSelectCharacter: (characterId: string) => void;
}

export const CastleExplorer: React.FC<CastleExplorerProps> = ({
  castles,
  characters,
  onEnterLocation,
  onSelectCharacter,
}) => {
  const [selectedCastleId, setSelectedCastleId] = useState(castles[0]?.id ?? '');
  const activeCastle = useMemo(
    () => castles.find((c) => c.id === selectedCastleId) ?? castles[0],
    [castles, selectedCastleId]
  );

  const [selectedZoneId, setSelectedZoneId] = useState(activeCastle?.zones[0]?.id ?? '');

  const handleSelectCastle = (castle: CastleData) => {
    setSelectedCastleId(castle.id);
    setSelectedZoneId(castle.zones[0]?.id ?? '');
  };

  const activeZone =
    activeCastle?.zones.find((z) => z.id === selectedZoneId) ?? activeCastle?.zones[0];

  const residentChars = useMemo(
    () => characters.filter((c) => activeCastle?.characterIds.includes(c.id)),
    [characters, activeCastle]
  );

  if (!activeCastle) return null;

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 lg:px-8">
      <div className="mb-6">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-[#cfb06d]">
          Arx et Praedium · 15th-Century Fortifications
        </p>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl text-[#f3ead6]">
          城堡、贵族庄园与修道院建筑群
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-[#cbb994]/85">
          每一座石砌建筑都铭刻着领主的身份、财力与防务使命：从拉泰上城的政治中枢、悬崖上的皮尔克施泰因庄园、纯粹军事要塞塔尔木堡，到未完工的莎邵本笃会哥特大教堂。
        </p>
      </div>

      {/* Castle Selector Bar */}
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {castles.map((castle) => {
          const active = castle.id === activeCastle.id;
          return (
            <button
              key={castle.id}
              type="button"
              onClick={() => handleSelectCastle(castle)}
              className={`p-4 text-left border transition cursor-pointer ${
                active
                  ? 'border-[#cfb06d] bg-[#2a2116] text-[#f3ead6]'
                  : 'border-[#b18d47]/20 bg-[#17130e] text-[#cbb994]/80 hover:border-[#b18d47]/50'
              }`}
            >
              <div className="text-[10px] uppercase tracking-[0.18em] text-[#cfb06d]">
                {castle.typeLabel}
              </div>
              <div className="mt-1 font-display text-base text-[#f3ead6]">{castle.name}</div>
              <div className="mt-0.5 text-[11px] text-[#9f8c69]">{castle.englishName}</div>
            </button>
          );
        })}
      </div>

      {/* Castle Architectural Dossier */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCastle.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left: Visual & Overview */}
          <div className="lg:col-span-7 space-y-5">
            <div className="relative overflow-hidden border border-[#b18d47]/35">
              <img
                src={activeCastle.image}
                alt={activeCastle.name}
                loading="lazy"
                className="h-72 sm:h-96 w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15120d] via-transparent to-transparent" />
              <span className="absolute top-3 left-3 bg-[#14110d]/85 px-2.5 py-1 text-[11px] text-[#cbb994]">
                {activeCastle.mediaLabel}
              </span>
              <div className="absolute bottom-4 inset-x-5">
                <span className="text-xs text-[#cfb06d]">{activeCastle.typeLabel}</span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#f3ead6]">
                  {activeCastle.name}
                </h3>
              </div>
            </div>

            <div className="parchment-panel p-5 sm:p-6 space-y-4">
              <p className="text-sm leading-relaxed text-[#e5d8bc]/90">
                {activeCastle.overview}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="border border-[#b18d47]/20 bg-[#17130e] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#cfb06d] mb-1.5">
                    <Shield className="h-3.5 w-3.5" />
                    军事防御特征
                  </div>
                  <p className="text-xs leading-relaxed text-[#cbb994]/85">
                    {activeCastle.defensiveCharacter}
                  </p>
                </div>
                <div className="border border-[#b18d47]/20 bg-[#17130e] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#cfb06d] mb-1.5">
                    <Castle className="h-3.5 w-3.5" />
                    领主身份与风貌
                  </div>
                  <p className="text-xs leading-relaxed text-[#cbb994]/85">
                    {activeCastle.socialCharacter}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#b18d47]/20 pt-4 text-xs text-[#cbb994]/85 space-y-1">
                <div>
                  <strong className="text-[#cfb06d]">领主归属：</strong>
                  {activeCastle.lordship}
                </div>
                <div>
                  <strong className="text-[#cfb06d]">1403年状况：</strong>
                  {activeCastle.status1403}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Architectural Zones & Residents */}
          <div className="lg:col-span-5 space-y-5">
            <div className="parchment-panel p-5 sm:p-6">
              <h4 className="font-display text-lg text-[#f3ead6] flex items-center gap-2 mb-4">
                <Layers className="h-4 w-4 text-[#cfb06d]" />
                建筑空间解析
              </h4>

              <div className="space-y-2 mb-4">
                {activeCastle.zones.map((zone) => {
                  const active = activeZone?.id === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZoneId(zone.id)}
                      className={`w-full flex items-center justify-between p-3 text-left border transition cursor-pointer ${
                        active
                          ? 'border-[#cfb06d] bg-[#2a2116] text-[#f3ead6]'
                          : 'border-[#b18d47]/20 bg-[#17130e] text-[#cbb994]/85 hover:border-[#b18d47]/45'
                      }`}
                    >
                      <span className="text-sm font-medium">{zone.name}</span>
                      <span className="border border-[#b18d47]/35 px-2 py-0.5 text-[10px] text-[#cfb06d]">
                        {zone.functionType}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeZone && (
                <div className="border-l-2 border-[#cfb06d] bg-[#16120d] p-4 space-y-2">
                  <div className="text-sm font-medium text-[#f3ead6]">{activeZone.name}</div>
                  <p className="text-xs leading-relaxed text-[#e5d8bc]/90">
                    {activeZone.description}
                  </p>
                  <p className="text-xs text-[#9f8c69]">
                    <strong className="text-[#cbb994]">营造细节：</strong>
                    {activeZone.architecturalDetail}
                  </p>
                </div>
              )}
            </div>

            {/* Associated Characters & Town Entry */}
            <div className="parchment-panel p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-display text-[#f3ead6] mb-3">
                <Users className="h-4 w-4 text-[#cfb06d]" />
                驻留与关联人物
              </div>
              <div className="flex flex-wrap gap-2 mb-5">
                {residentChars.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectCharacter(c.id)}
                    className="border border-[#b18d47]/30 bg-[#1a1510] px-3 py-1.5 text-xs text-[#f3ead6] hover:border-[#cfb06d] cursor-pointer"
                  >
                    {c.name}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onEnterLocation(activeCastle.locationId)}
                className="flex w-full items-center justify-center gap-2 border border-[#b18d47]/65 bg-[#2a2116] py-3 text-xs tracking-[0.16em] text-[#f3ead6] hover:bg-[#382c1d] cursor-pointer"
              >
                <Compass className="h-4 w-4 text-[#cfb06d]" />
                进入所在城镇/领地探索空间
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
