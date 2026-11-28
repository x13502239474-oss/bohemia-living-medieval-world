import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Compass,
  ArrowRight,
  Users,
  MapPin,
  Shield,
  Church,
  Home,
  Flame,
  Lock,
  Unlock,
} from 'lucide-react';
import type { CharacterData, LocationData } from '../types/world';

interface WorldMapProps {
  locations: LocationData[];
  characters: CharacterData[];
  selectedLocationId: string;
  onSelectLocation: (id: string) => void;
  onEnterLocation: (id: string) => void;
  onSelectCharacter: (id: string) => void;
}

type MapFilter = 'all' | 'core' | 'settlement' | 'landmark';

const CATEGORY_LABELS: Record<LocationData['category'], string> = {
  town: '核心城镇',
  castle: '防御城堡',
  monastery: '修道院与市镇',
  village: '波西米亚村庄',
  camp: '军事营地 / 遗址',
  manor: '拉泰附属庄园',
  landmark: '地理探索点',
};

export const WorldMap: React.FC<WorldMapProps> = ({
  locations,
  characters,
  selectedLocationId,
  onSelectLocation,
  onEnterLocation,
  onSelectCharacter,
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isLocked, setIsLocked] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [filter, setFilter] = useState<MapFilter>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number; moved: boolean } | null>(null);

  const selectedLocation = useMemo(
    () => locations.find((l) => l.id === selectedLocationId) ?? locations[0],
    [locations, selectedLocationId]
  );

  const visibleLocations = useMemo(() => {
    if (filter === 'all') return locations;
    return locations.filter((l) => l.tier === filter);
  }, [locations, filter]);

  const locationById = useMemo(() => {
    const map = new Map<string, LocationData>();
    locations.forEach((l) => map.set(l.id, l));
    return map;
  }, [locations]);

  const focusOnLocation = (loc: LocationData) => {
    onSelectLocation(loc.id);
    // Keep map completely steady when locked so mobile taps never cause disorienting jumps
    if (isLocked) return;
    const targetZoom = Math.max(zoom, 1.25);
    setZoom(targetZoom);
    const offsetX = (500 - loc.mapCoords.x) * 0.48;
    const offsetY = (350 - loc.mapCoords.y) * 0.48;
    setPan({
      x: Math.max(-240, Math.min(240, offsetX)),
      y: Math.max(-180, Math.min(180, offsetY)),
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isLocked) return;
    if ((e.target as HTMLElement).closest('button[data-marker="true"]')) return;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isLocked || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (!dragStartRef.current.moved && Math.hypot(dx, dy) < 8) return;
    dragStartRef.current.moved = true;
    setIsDragging(true);
    setPan({
      x: Math.max(-320, Math.min(320, dragStartRef.current.panX + dx)),
      y: Math.max(-240, Math.min(240, dragStartRef.current.panY + dy)),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isLocked) return;
    if (!e.ctrlKey && Math.abs(e.deltaY) < 40) return;
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.15 : 0.15;
    setZoom((z) => Math.max(0.9, Math.min(2.2, +(z + delta).toFixed(2))));
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsLocked(true);
  };

  // Deduplicated road segments between connected locations
  const roadPairs = useMemo(() => {
    const seen = new Set<string>();
    const pairs: { from: LocationData; to: LocationData; highlighted: boolean }[] = [];
    locations.forEach((loc) => {
      loc.connectedTo.forEach((targetId) => {
        const target = locationById.get(targetId);
        if (!target) return;
        const key = [loc.id, target.id].sort().join('--');
        if (seen.has(key)) return;
        seen.add(key);
        const highlighted =
          loc.id === selectedLocation?.id || target.id === selectedLocation?.id;
        pairs.push({ from: loc, to: target, highlighted });
      });
    });
    return pairs;
  }, [locations, locationById, selectedLocation]);

  const linkedCharacters = useMemo(() => {
    if (!selectedLocation) return [];
    return characters.filter((c) => selectedLocation.characterIds.includes(c.id));
  }, [characters, selectedLocation]);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 lg:px-8">
      {/* Section Heading */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-[#cfb06d]">
            Tabula Bohemiae · Anno 1403
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl text-[#f3ead6]">
            波西米亚交互式舆图 · 萨扎瓦河谷
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#cbb994]/85">
            拖动或缩放羊皮纸古地图，点选任一城镇、城堡、修道院或村落以查看地理关联、历史背景与驻地人物，并直接步入该地的独立数字空间。
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: `全部地点 (${locations.length})` },
              { id: 'core', label: '核心城镇与城堡 (5)' },
              { id: 'settlement', label: '重要村落与营地 (7)' },
              { id: 'landmark', label: '地标与附属建筑 (4)' },
            ] as { id: MapFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`border px-3 py-1.5 text-xs transition cursor-pointer ${
                filter === tab.id
                  ? 'border-[#b18d47] bg-[#2a2216] text-[#f3ead6]'
                  : 'border-[#b18d47]/25 bg-[#18140f] text-[#cbb994]/80 hover:border-[#b18d47]/55'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Parchment Map Canvas + Selected Location Dossier Drawer */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Interactive 15th-Century Map Viewport */}
        <div className="relative xl:col-span-8 overflow-hidden border border-[#b18d47]/40 bg-[#1a1510] shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
          {/* Map Lock / Unlock Toggle (Top Left) */}
          <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (!isLocked) {
                  resetView();
                } else {
                  setIsLocked(false);
                }
              }}
              className={`flex items-center gap-1.5 border px-3 py-1.5 text-xs backdrop-blur-sm transition cursor-pointer ${
                isLocked
                  ? 'border-[#b18d47]/65 bg-[#17130e]/90 text-[#f3ead6] hover:bg-[#2a2217]'
                  : 'border-[#722620] bg-[#451513]/90 text-[#f3ead6] hover:bg-[#5c1c19]'
              }`}
              title={isLocked ? '点击解锁自由拖动与缩放' : '点击固定舆图并回正'}
            >
              {isLocked ? (
                <>
                  <Lock className="h-3.5 w-3.5 text-[#cfb06d]" />
                  <span>舆图已固定 · 点此解锁拖动</span>
                </>
              ) : (
                <>
                  <Unlock className="h-3.5 w-3.5 text-[#cfb06d]" />
                  <span>自由拖动中 · 点此固定回正</span>
                </>
              )}
            </button>
          </div>

          {/* Map Controls Overlay (Shown when unlocked, or clicking zoom automatically unlocks) */}
          <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => {
                setIsLocked(false);
                setZoom((z) => Math.min(2.2, +(z + 0.2).toFixed(2)));
              }}
              className="border border-[#b18d47]/45 bg-[#17130e]/90 p-2 text-[#e5d8bc] hover:bg-[#2a2217] cursor-pointer"
              title="放大地图"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                const nextZoom = Math.max(1, +(zoom - 0.2).toFixed(2));
                setZoom(nextZoom);
                if (nextZoom === 1) {
                  setPan({ x: 0, y: 0 });
                }
              }}
              className="border border-[#b18d47]/45 bg-[#17130e]/90 p-2 text-[#e5d8bc] hover:bg-[#2a2217] cursor-pointer"
              title="缩小地图"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={resetView}
              className="border border-[#b18d47]/45 bg-[#17130e]/90 p-2 text-[#e5d8bc] hover:bg-[#2a2217] cursor-pointer"
              title="回正并固定舆图"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          {/* Map Legend Bar */}
          <div className="absolute bottom-3 left-3 z-20 hidden sm:flex items-center gap-4 border border-[#b18d47]/30 bg-[#16120d]/88 px-3.5 py-2 text-[11px] text-[#cbb994] backdrop-blur-sm">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rotate-45 border border-[#f3ead6] bg-[#b18d47]" />
              核心城镇/城堡
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#8f7d5b] border border-[#f3ead6]" />
              村庄/营地
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#722620] border border-[#cfb06d]" />
              事件/附属建筑
            </span>
            <span className="text-[#9f8c69]">
              {isLocked ? '已固定（直接点选地点）' : '已解锁（可拖动平移与缩放）'}
            </span>
          </div>

          {/* Fixed-by-default / Optional Draggable Map Surface */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onWheel={handleWheel}
            className={`relative h-[360px] sm:h-[520px] lg:h-[600px] w-full overflow-hidden ${
              isLocked
                ? 'touch-pan-y cursor-default'
                : isDragging
                  ? 'touch-none cursor-grabbing'
                  : 'touch-none cursor-grab'
            }`}
          >
            <motion.div
              className="h-full w-full origin-center"
              animate={{ x: pan.x, y: pan.y, scale: zoom }}
              transition={
                isDragging
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 130, damping: 24 }
              }
            >
              <svg
                viewBox="0 0 1000 700"
                className="h-full w-full select-none"
                role="img"
                aria-label="1403年波西米亚萨扎瓦河谷古地图"
              >
                <defs>
                  {/* Aged parchment gradient */}
                  <radialGradient id="parchmentBg" cx="50%" cy="48%" r="65%">
                    <stop offset="0%" stopColor="#d9c69e" />
                    <stop offset="55%" stopColor="#c3ab7e" />
                    <stop offset="100%" stopColor="#947c54" />
                  </radialGradient>

                  {/* Ink vignette */}
                  <radialGradient id="mapVignette" cx="50%" cy="50%" r="70%">
                    <stop offset="68%" stopColor="rgba(34,25,15,0)" />
                    <stop offset="100%" stopColor="rgba(22,16,10,0.62)" />
                  </radialGradient>

                  {/* Subtle river glow */}
                  <filter id="inkSoft" x="-10%" y="-10%" width="120%" height="120%">
                    <feGaussianBlur stdDeviation="1.2" />
                  </filter>
                </defs>

                {/* Base Parchment */}
                <rect width="1000" height="700" fill="url(#parchmentBg)" />

                {/* Subtle cartographic rhumb lines */}
                <g stroke="#5c472c" strokeOpacity="0.16" strokeWidth="0.8">
                  <line x1="0" y1="350" x2="1000" y2="350" />
                  <line x1="500" y1="0" x2="500" y2="700" />
                  <line x1="0" y1="0" x2="1000" y2="700" />
                  <line x1="1000" y1="0" x2="0" y2="700" />
                  <circle cx="500" cy="350" r="240" fill="none" strokeDasharray="4 6" />
                </g>

                {/* Hand-drawn Bohemian Hills & Ridges */}
                <g fill="none" stroke="#634d31" strokeOpacity="0.48" strokeWidth="1.5">
                  {/* Northern Skalitz / Pribyslavitz Hills */}
                  <path d="M 75 110 Q 105 75 135 110 M 115 102 Q 150 68 185 102 M 210 85 Q 250 52 290 85" />
                  <path d="M 340 120 Q 380 85 420 120 M 410 135 Q 445 102 480 135" />
                  {/* Eastern Uplands */}
                  <path d="M 770 210 Q 810 175 850 210 M 820 265 Q 860 232 900 265" />
                  {/* Southern Vranik Ridge */}
                  <path d="M 270 645 Q 315 605 360 645 M 340 655 Q 380 620 420 655" />
                  {/* Rattay Cliffs */}
                  <path d="M 745 585 Q 785 552 825 585 M 780 615 Q 825 580 870 615" />
                </g>

                {/* Hand-drawn Bohemian Forest Clusters */}
                <g fill="#354731" fillOpacity="0.28" stroke="#2c3a27" strokeOpacity="0.4" strokeWidth="1">
                  {[
                    [235, 130], [285, 145], [320, 170], [360, 195],
                    [570, 210], [615, 250], [655, 285], [695, 315],
                    [615, 355], [755, 315], [790, 355], [405, 445],
                    [445, 515], [275, 585], [140, 360], [160, 420],
                  ].map(([fx, fy], idx) => (
                    <g key={idx} transform={`translate(${fx}, ${fy})`}>
                      <path d="M -12 8 L 0 -14 L 12 8 Z" />
                      <path d="M 4 12 L 15 -8 L 26 12 Z" />
                      <path d="M -22 13 L -11 -6 L 0 13 Z" />
                    </g>
                  ))}
                </g>

                {/* Sázava River (Authentic East-to-West meandering flow) */}
                <path
                  d="M 960 610 C 870 590, 770 595, 705 568 C 655 545, 628 505, 590 480 C 545 452, 485 470, 425 505 C 350 545, 275 565, 210 538 C 155 516, 115 470, 40 445"
                  fill="none"
                  stroke="#3b5a63"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeOpacity="0.62"
                />
                <path
                  d="M 960 610 C 870 590, 770 595, 705 568 C 655 545, 628 505, 590 480 C 545 452, 485 470, 425 505 C 350 545, 275 565, 210 538 C 155 516, 115 470, 40 445"
                  fill="none"
                  stroke="#799ba3"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeOpacity="0.55"
                />
                {/* Northern tributary stream */}
                <path
                  d="M 275 70 C 260 140, 240 200, 225 270 C 210 345, 195 430, 205 535"
                  fill="none"
                  stroke="#3b5a63"
                  strokeWidth="4.2"
                  strokeOpacity="0.45"
                />

                {/* River Latin inscription */}
                <text
                  x="430"
                  y="495"
                  fill="#293d44"
                  fontSize="13"
                  fontFamily="Cormorant Garamond, serif"
                  fontStyle="italic"
                  letterSpacing="4"
                  transform="rotate(-16 430 495)"
                >
                  Flumen Sázava
                </text>

                {/* Medieval Trade & Military Roads */}
                <g>
                  {roadPairs.map(({ from, to, highlighted }, idx) => {
                    const mx = (from.mapCoords.x + to.mapCoords.x) / 2;
                    const my = (from.mapCoords.y + to.mapCoords.y) / 2 - 12;
                    return (
                      <path
                        key={idx}
                        d={`M ${from.mapCoords.x} ${from.mapCoords.y} Q ${mx} ${my} ${to.mapCoords.x} ${to.mapCoords.y}`}
                        fill="none"
                        stroke={highlighted ? '#722620' : '#5b452a'}
                        strokeWidth={highlighted ? 2.6 : 1.4}
                        strokeDasharray={highlighted ? '6 3' : '4 5'}
                        strokeOpacity={highlighted ? 0.9 : 0.48}
                      />
                    );
                  })}
                </g>

                {/* Regional Script Watermarks */}
                <text
                  x="530"
                  y="95"
                  fill="#4a3822"
                  fillOpacity="0.45"
                  fontSize="18"
                  fontFamily="Cinzel, serif"
                  letterSpacing="8"
                >
                  REGNUM BOHEMIAE
                </text>

                {/* Antique Compass Rose (Bottom Right) */}
                <g transform="translate(905, 100)" opacity="0.78">
                  <circle cx="0" cy="0" r="36" fill="none" stroke="#45331e" strokeWidth="1.2" />
                  <circle cx="0" cy="0" r="31" fill="none" stroke="#45331e" strokeWidth="0.6" strokeDasharray="2 3" />
                  <polygon points="0,-34 6,-6 0,-10 -6,-6" fill="#722620" />
                  <polygon points="0,34 6,6 0,10 -6,6" fill="#45331e" />
                  <polygon points="-34,0 -6,-6 -10,0 -6,6" fill="#45331e" />
                  <polygon points="34,0 6,-6 10,0 6,6" fill="#45331e" />
                  <text x="-4" y="-40" fontSize="11" fill="#45331e" fontFamily="Cinzel, serif" fontWeight="700">
                    N
                  </text>
                </g>

                {/* Scale Bar (Bottom Right) */}
                <g transform="translate(805, 650)" opacity="0.82">
                  <line x1="0" y1="0" x2="140" y2="0" stroke="#3c2d1a" strokeWidth="2" />
                  <line x1="0" y1="-5" x2="0" y2="5" stroke="#3c2d1a" strokeWidth="1.5" />
                  <line x1="70" y1="-4" x2="70" y2="4" stroke="#3c2d1a" strokeWidth="1.2" />
                  <line x1="140" y1="-5" x2="140" y2="5" stroke="#3c2d1a" strokeWidth="1.5" />
                  <text x="16" y="-8" fontSize="10" fill="#3c2d1a" fontFamily="Cinzel, serif">
                    1 波西米亚里 · 约 7.5 公里
                  </text>
                </g>

                {/* Decorative Double Medieval Cartographic Border */}
                <rect
                  x="14"
                  y="14"
                  width="972"
                  height="672"
                  fill="none"
                  stroke="#3b2c1a"
                  strokeWidth="2.4"
                />
                <rect
                  x="22"
                  y="22"
                  width="956"
                  height="656"
                  fill="none"
                  stroke="#5c4529"
                  strokeWidth="1"
                  strokeDasharray="6 3"
                />

                {/* Vignette overlay */}
                <rect width="1000" height="700" fill="url(#mapVignette)" pointerEvents="none" />

                {/* Interactive Location Markers */}
                {visibleLocations.map((loc) => {
                  const isSelected = selectedLocation?.id === loc.id;
                  const isHovered = hoveredId === loc.id;
                  const isCore = loc.tier === 'core';
                  const isLandmark = loc.tier === 'landmark';
                  const isConnected = selectedLocation?.connectedTo.includes(loc.id);

                  return (
                    <g
                      key={loc.id}
                      transform={`translate(${loc.mapCoords.x}, ${loc.mapCoords.y})`}
                      onMouseEnter={() => setHoveredId(loc.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => focusOnLocation(loc)}
                      className="cursor-pointer"
                    >
                      {/* Highlight Pulse Ring */}
                      {(isSelected || isHovered) && (
                        <circle
                          cx="0"
                          cy="0"
                          r={isCore ? 24 : 17}
                          fill="none"
                          stroke={isSelected ? '#722620' : '#4a351d'}
                          strokeWidth={isSelected ? 2.2 : 1.3}
                          strokeDasharray={isSelected ? 'none' : '3 3'}
                        />
                      )}

                      {/* Connected Indicator */}
                      {isConnected && !isSelected && (
                        <circle
                          cx="0"
                          cy="0"
                          r={16}
                          fill="rgba(114, 38, 32, 0.16)"
                          stroke="#722620"
                          strokeWidth="1"
                        />
                      )}

                      {/* Marker Symbol by Tier */}
                      {isCore ? (
                        <g>
                          <polygon
                            points="0,-13 13,0 0,13 -13,0"
                            fill={isSelected ? '#722620' : '#261e15'}
                            stroke="#f3ead6"
                            strokeWidth="2"
                          />
                          <circle cx="0" cy="0" r="3.5" fill="#cfb06d" />
                        </g>
                      ) : isLandmark ? (
                        <circle
                          cx="0"
                          cy="0"
                          r={isSelected ? 8 : 6}
                          fill={isSelected ? '#722620' : '#5d261f'}
                          stroke="#f3ead6"
                          strokeWidth="1.5"
                        />
                      ) : (
                        <circle
                          cx="0"
                          cy="0"
                          r={isSelected ? 9 : 7}
                          fill={isSelected ? '#722620' : '#3a3023'}
                          stroke="#f3ead6"
                          strokeWidth="1.6"
                        />
                      )}

                      {/* Hand-lettered Name Label */}
                      <g transform={`translate(0, ${isCore ? -19 : -13})`}>
                        <rect
                          x={-(loc.name.length * 7 + 12)}
                          y="-15"
                          width={loc.name.length * 14 + 24}
                          height="19"
                          rx="2"
                          fill={isSelected ? '#211912' : 'rgba(243, 234, 214, 0.86)'}
                          stroke={isSelected ? '#cfb06d' : 'rgba(74, 54, 31, 0.45)'}
                          strokeWidth="1"
                        />
                        <text
                          x="0"
                          y="-2"
                          textAnchor="middle"
                          fontSize={isCore ? '12.5' : '10.5'}
                          fontWeight={isCore ? '700' : '600'}
                          fill={isSelected ? '#f3ead6' : '#241a10'}
                          fontFamily="Noto Serif SC, serif"
                        >
                          {loc.name}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Selected Location Cartographic Dossier */}
        <div className="xl:col-span-4">
          {selectedLocation && (
            <motion.aside
              key={selectedLocation.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="parchment-panel flex h-full flex-col justify-between p-5 sm:p-6"
            >
                <div>
                  {/* Preview Image if Core Location */}
                  {selectedLocation.heroImage && (
                    <div className="relative mb-4 h-44 w-full overflow-hidden border border-[#b18d47]/30">
                      <img
                        src={selectedLocation.heroImage}
                        alt={selectedLocation.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#16130e] via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2 bg-[#14110d]/85 px-2 py-0.5 text-[10px] text-[#cbb994]">
                        {selectedLocation.mediaLabel}
                      </span>
                    </div>
                  )}

                  {/* Category & Region */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 border border-[#b18d47]/45 bg-[#2a2216] px-2.5 py-0.5 text-[#cfb06d]">
                      {selectedLocation.category === 'castle' ? (
                        <Shield className="h-3 w-3" />
                      ) : selectedLocation.category === 'monastery' ? (
                        <Church className="h-3 w-3" />
                      ) : selectedLocation.category === 'camp' ? (
                        <Flame className="h-3 w-3" />
                      ) : (
                        <Home className="h-3 w-3" />
                      )}
                      {CATEGORY_LABELS[selectedLocation.category]}
                    </span>
                    <span className="text-[#9f8c69]">{selectedLocation.regionLabel}</span>
                    {selectedLocation.isDlcRelated && (
                      <span className="border border-[#722620] bg-[#451513]/70 px-2 py-0.5 text-[10px] text-[#f3ead6]">
                        含DLC内容
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl text-[#f3ead6]">
                    {selectedLocation.name}
                  </h3>
                  <p className="font-serif-body text-sm italic text-[#cbb994]/80">
                    {selectedLocation.englishName} · {selectedLocation.czechName}
                  </p>

                  {selectedLocation.parentLocationId && (
                    <div className="mt-2 border-l-2 border-[#b18d47] bg-[#211b13] px-3 py-1.5 text-xs text-[#e5d8bc]">
                      隶属区域：<strong>拉泰（Rattay）</strong>附属独立建筑，非独立城镇。
                    </div>
                  )}

                  <div className="hairline-gold my-4" />

                  {/* Summary */}
                  <p className="text-sm leading-relaxed text-[#e5d8bc]/90">
                    {selectedLocation.summary}
                  </p>

                  {/* Atmosphere Quote */}
                  <p className="mt-3 border-l-2 border-[#722620] pl-3 text-xs italic text-[#cbb994]/80">
                    {selectedLocation.atmosphereNote}
                  </p>

                  {/* Connected Roads */}
                  {selectedLocation.connectedTo.length > 0 && (
                    <div className="mt-4">
                      <div className="mb-1.5 flex items-center gap-1.5 text-xs text-[#9f8c69]">
                        <MapPin className="h-3.5 w-3.5 text-[#b18d47]" />
                        <span>驿道相连地点</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedLocation.connectedTo.map((cid) => {
                          const target = locationById.get(cid);
                          if (!target) return null;
                          return (
                            <button
                              key={cid}
                              type="button"
                              onClick={() => focusOnLocation(target)}
                              className="border border-[#b18d47]/25 bg-[#1b1610] px-2.5 py-1 text-xs text-[#e5d8bc] hover:border-[#b18d47] cursor-pointer"
                            >
                              {target.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Linked Characters */}
                  {linkedCharacters.length > 0 && (
                    <div className="mt-4">
                      <div className="mb-1.5 flex items-center gap-1.5 text-xs text-[#9f8c69]">
                        <Users className="h-3.5 w-3.5 text-[#b18d47]" />
                        <span>重要关联人物（点击查看档案）</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {linkedCharacters.map((char) => (
                          <button
                            key={char.id}
                            type="button"
                            onClick={() => onSelectCharacter(char.id)}
                            className="border border-[#cbb994]/25 bg-[#221c15] px-2.5 py-1 text-xs text-[#f3ead6] hover:border-[#cfb06d] hover:text-[#cfb06d] cursor-pointer"
                          >
                            {char.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Primary Enter Location CTA */}
                <div className="relative z-30 mt-6 pt-4 border-t border-[#b18d47]/20">
                  <button
                    type="button"
                    onClick={() => onEnterLocation(selectedLocation.id)}
                    className="group flex w-full items-center justify-between border border-[#b18d47]/70 bg-[#2b2217] px-5 py-3.5 text-sm font-medium tracking-[0.14em] text-[#f3ead6] transition hover:bg-[#3a2d1d] active:scale-[0.99] cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Compass className="h-4 w-4 text-[#cfb06d]" />
                      步入 {selectedLocation.name} 独立探索空间
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#cfb06d] transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.aside>
          )}
        </div>
      </div>

      {/* Quick Directory Strip for All 16 Locations */}
      <div className="mt-6 border border-[#b18d47]/20 bg-[#17130e]/90 p-4">
        <div className="mb-2.5 flex items-center justify-between text-xs text-[#9f8c69]">
          <span className="font-display tracking-[0.2em] uppercase text-[#cfb06d]">
            第一部萨扎瓦全境名录（点击地图自动定位）
          </span>
          <span>共 {locations.length} 处真实考据地点</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {locations.map((loc) => {
            const active = selectedLocation?.id === loc.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => focusOnLocation(loc)}
                className={`px-2.5 py-1 text-xs transition cursor-pointer border ${
                  active
                    ? 'border-[#cfb06d] bg-[#312619] text-[#f3ead6]'
                    : 'border-[#b18d47]/15 bg-[#1d1812] text-[#cbb994]/85 hover:border-[#b18d47]/50'
                }`}
              >
                {loc.name}
                {loc.tier === 'core' && <span className="ml-1 text-[#cfb06d]">★</span>}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
