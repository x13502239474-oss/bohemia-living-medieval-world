import React, { useState } from 'react';
import {
  Map,
  Compass,
  Castle,
  Users,
  ScrollText,
  Flame,
  Volume2,
  VolumeX,
  Menu,
  X,
  Layers,
} from 'lucide-react';
import type { AmbientSceneId, WorldEditionId } from '../types/world';
import { WORLD_REGISTRY } from '../data/worlds';

export type ActiveSectionId =
  | 'map'
  | 'towns'
  | 'castles'
  | 'characters'
  | 'history'
  | 'life';

interface WorldNavigationProps {
  activeSection: ActiveSectionId;
  onSelectSection: (section: ActiveSectionId) => void;
  onReturnEntrance: () => void;
  activeWorldId: WorldEditionId;
  audioEnabled: boolean;
  ambientScene: AmbientSceneId;
  audioVolume: number;
  onToggleAudio: () => void;
  onChangeAmbientScene: (scene: AmbientSceneId) => void;
  onChangeVolume: (v: number) => void;
}

const NAV_ITEMS: { id: ActiveSectionId; label: string; icon: React.ReactNode }[] = [
  { id: 'map', label: '波西米亚舆图', icon: <Map className="h-4 w-4" /> },
  { id: 'towns', label: '城镇探索', icon: <Compass className="h-4 w-4" /> },
  { id: 'castles', label: '城堡与庄园', icon: <Castle className="h-4 w-4" /> },
  { id: 'characters', label: '人物与势力', icon: <Users className="h-4 w-4" /> },
  { id: 'history', label: '历史与战争', icon: <ScrollText className="h-4 w-4" /> },
  { id: 'life', label: '中世纪生活', icon: <Flame className="h-4 w-4" /> },
];

const AMBIENT_LABELS: Record<AmbientSceneId, string> = {
  rain: '雨后乡村与风声',
  forest: '波西米亚密林鸟鸣',
  castle: '城堡与铁匠锻打',
  tavern: '酒馆壁炉炭火',
  monastery: '莎邵修道院钟声',
};

export const WorldNavigation: React.FC<WorldNavigationProps> = ({
  activeSection,
  onSelectSection,
  onReturnEntrance,
  activeWorldId,
  audioEnabled,
  ambientScene,
  audioVolume,
  onToggleAudio,
  onChangeAmbientScene,
  onChangeVolume,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audioPanelOpen, setAudioPanelOpen] = useState(false);
  const [kcd2ModalOpen, setKcd2ModalOpen] = useState(false);

  const currentWorld = WORLD_REGISTRY[activeWorldId];
  const kcd2World = WORLD_REGISTRY.kcd2;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#b18d47]/25 bg-[#14110d]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 lg:px-8">
          {/* Brand & World Switcher */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onReturnEntrance}
              className="text-left group cursor-pointer"
              title="返回波西米亚入口"
            >
              <div className="font-display text-lg tracking-[0.24em] text-[#f3ead6] group-hover:text-[#cfb06d] transition">
                BOHEMIA
              </div>
              <div className="text-[10px] tracking-[0.18em] text-[#9f8c69]">
                {currentWorld.eraLabel} · {currentWorld.name}
              </div>
            </button>

            {/* Discreet KCD2 Extensibility Badge */}
            <button
              type="button"
              onClick={() => setKcd2ModalOpen(true)}
              className="hidden xl:inline-flex items-center gap-1.5 border border-[#b18d47]/25 bg-[#1f1a14] px-2.5 py-1 text-[11px] text-[#cbb994]/85 transition hover:border-[#b18d47]/60 hover:text-[#f3ead6] cursor-pointer"
              title="查看《天国：拯救2》扩展架构预留"
            >
              <Layers className="h-3 w-3 text-[#b18d47]" />
              <span>第二卷架构</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="主导航">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 text-sm transition cursor-pointer border-b-2 ${
                    active
                      ? 'border-[#b18d47] bg-[#241d15]/80 text-[#f3ead6]'
                      : 'border-transparent text-[#cbb994]/80 hover:bg-[#1e1812] hover:text-[#f3ead6]'
                  }`}
                >
                  <span className={active ? 'text-[#cfb06d]' : 'text-[#9f8c69]'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Ambient Sound + Mobile Menu */}
          <div className="flex items-center gap-2 relative">
            <button
              type="button"
              onClick={() => setAudioPanelOpen((o) => !o)}
              className={`flex items-center gap-2 border px-3 py-1.5 text-xs transition cursor-pointer ${
                audioEnabled
                  ? 'border-[#b18d47]/65 bg-[#251f16] text-[#f3ead6]'
                  : 'border-[#cbb994]/25 bg-[#191510] text-[#cbb994]/80 hover:border-[#b18d47]/50'
              }`}
            >
              {audioEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[#cfb06d]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[#9f8c69]" />
              )}
              <span className="hidden sm:inline">
                {audioEnabled ? AMBIENT_LABELS[ambientScene] : '环境音（静音）'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden border border-[#b18d47]/30 p-2 text-[#e5d8bc] hover:bg-[#231d15] cursor-pointer"
              aria-label="打开菜单"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {/* Ambient Audio Popover */}
            {audioPanelOpen && (
              <div className="absolute right-0 top-12 z-50 w-72 parchment-panel p-4 shadow-2xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-xs tracking-[0.2em] text-[#cfb06d]">
                    波西米亚环境音景
                  </span>
                  <button
                    type="button"
                    onClick={onToggleAudio}
                    className={`px-2.5 py-1 text-xs border cursor-pointer transition ${
                      audioEnabled
                        ? 'border-[#722620] bg-[#451513] text-[#f3ead6]'
                        : 'border-[#b18d47] bg-[#2a2217] text-[#f3ead6]'
                    }`}
                  >
                    {audioEnabled ? '关闭声音' : '开启声音'}
                  </button>
                </div>

                <div className="space-y-1.5 mb-3">
                  {(Object.keys(AMBIENT_LABELS) as AmbientSceneId[]).map((scene) => (
                    <button
                      key={scene}
                      type="button"
                      onClick={() => {
                        onChangeAmbientScene(scene);
                        if (!audioEnabled) onToggleAudio();
                      }}
                      className={`w-full text-left px-2.5 py-1.5 text-xs transition cursor-pointer border ${
                        ambientScene === scene
                          ? 'border-[#b18d47]/60 bg-[#2a2218] text-[#f3ead6]'
                          : 'border-transparent bg-[#191510]/60 text-[#cbb994]/80 hover:bg-[#221c14]'
                      }`}
                    >
                      {AMBIENT_LABELS[scene]}
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#b18d47]/20">
                  <div className="flex items-center justify-between text-[11px] text-[#9f8c69] mb-1">
                    <span>音量控制</span>
                    <span>{Math.round(audioVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={audioVolume}
                    onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
                    className="w-full accent-[#b18d47]"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#b18d47]/20 bg-[#16130e] px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectSection(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-2.5 text-sm cursor-pointer ${
                    active
                      ? 'bg-[#282117] text-[#f3ead6] border-l-2 border-[#b18d47]'
                      : 'text-[#cbb994]/85'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setKcd2ModalOpen(true);
                setMobileOpen(false);
              }}
              className="flex w-full items-center gap-3 px-3 py-2 text-xs text-[#9f8c69] border-t border-[#b18d47]/15 mt-2 pt-3 cursor-pointer"
            >
              <Layers className="h-3.5 w-3.5 text-[#b18d47]" />
              <span>未来扩展：《天国：拯救2》世界架构</span>
            </button>
          </div>
        )}
      </header>

      {/* KCD2 Future Architecture Modal (Clean, non-intrusive, no empty placeholder pages) */}
      {kcd2ModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setKcd2ModalOpen(false)}
        >
          <div
            className="parchment-panel max-w-xl w-full p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-xs tracking-[0.26em] text-[#cfb06d] uppercase">
                  Multi-World Architecture · Stage II Ready
                </p>
                <h3 className="mt-1 font-display text-2xl text-[#f3ead6]">
                  {kcd2World.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setKcd2ModalOpen(false)}
                className="p-1 text-[#9f8c69] hover:text-[#f3ead6] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="hairline-gold my-4" />

            <p className="text-sm leading-relaxed text-[#e5d8bc]/90">
              {kcd2World.description}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="border border-[#b18d47]/20 bg-[#18140f] p-3">
                <div className="text-[#cfb06d] font-medium mb-1">独立世界注册表</div>
                <p className="text-[#cbb994]/75">
                  `WORLD_REGISTRY[&apos;kcd2&apos;]` 已与第一部完全解耦，支持独立坐标舆图、地点与势力数据。
                </p>
              </div>
              <div className="border border-[#b18d47]/20 bg-[#18140f] p-3">
                <div className="text-[#cfb06d] font-medium mb-1">续作衔接脉络</div>
                <p className="text-[#cbb994]/75">
                  紧接第一部结局：汉斯·卡蓬与亨利携拉泰书信北上特罗斯基与库特纳霍拉。
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setKcd2ModalOpen(false)}
                className="border border-[#b18d47]/60 bg-[#261f16] px-5 py-2 text-xs tracking-[0.18em] text-[#f3ead6] hover:bg-[#33291d] cursor-pointer"
              >
                返回 1403 萨扎瓦河谷
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
