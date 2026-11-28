import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ACTIVE_DEFAULT_WORLD, WORLD_REGISTRY } from './data/worlds';
import type { AmbientSceneId, WorldEditionId } from './types/world';
import { bohemiaAudio } from './utils/ambientAudio';
import { EntranceHero } from './components/EntranceHero';
import { WorldNavigation, type ActiveSectionId } from './components/WorldNavigation';
import { WorldMap } from './components/WorldMap';
import { TownExplorer } from './components/TownExplorer';
import { CastleExplorer } from './components/CastleExplorer';
import { CharacterAtlas } from './components/CharacterAtlas';
import { HistoryTimelineView, MedievalLifeView } from './components/HistoryAndLife';

export function App() {
  const [hasEnteredWorld, setHasEnteredWorld] = useState(false);
  const [activeWorldId] = useState<WorldEditionId>(ACTIVE_DEFAULT_WORLD);
  const [activeSection, setActiveSection] = useState<ActiveSectionId>('map');

  const world = WORLD_REGISTRY[activeWorldId];

  const [selectedLocationId, setSelectedLocationId] = useState<string>('rattay');
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>('hanush');
  const [highlightedEventId, setHighlightedEventId] = useState<string | undefined>(undefined);

  // Ambient Audio State (Strictly muted by default)
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [ambientScene, setAmbientScene] = useState<AmbientSceneId>('rain');
  const [audioVolume, setAudioVolume] = useState(0.35);

  const handleToggleAudio = useCallback(() => {
    const next = bohemiaAudio.toggle(ambientScene);
    setAudioEnabled(next);
  }, [ambientScene]);

  const handleChangeAmbientScene = useCallback((scene: AmbientSceneId) => {
    setAmbientScene(scene);
    bohemiaAudio.setScene(scene);
  }, []);

  const handleChangeVolume = useCallback((v: number) => {
    setAudioVolume(v);
    bohemiaAudio.setVolume(v);
  }, []);

  const syncAmbientForSection = useCallback(
    (section: ActiveSectionId, locId?: string) => {
      let targetScene: AmbientSceneId = 'rain';
      if (section === 'life') {
        targetScene = 'tavern';
      } else if (section === 'towns' && locId) {
        const loc = world.locations.find((l) => l.id === locId);
        if (loc) targetScene = loc.ambientPreset;
      } else if (section === 'castles') {
        targetScene = 'castle';
      } else if (section === 'map') {
        targetScene = 'forest';
      }
      setAmbientScene(targetScene);
      bohemiaAudio.setScene(targetScene);
    },
    [world.locations]
  );

  const handleSelectSection = useCallback(
    (section: ActiveSectionId) => {
      setActiveSection(section);
      syncAmbientForSection(section, selectedLocationId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [selectedLocationId, syncAmbientForSection]
  );

  const handleEnterLocation = useCallback(
    (locationId: string) => {
      setSelectedLocationId(locationId);
      setActiveSection('towns');
      syncAmbientForSection('towns', locationId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [syncAmbientForSection]
  );

  const handleSelectCharacter = useCallback((characterId: string) => {
    setSelectedCharacterId(characterId);
    setActiveSection('characters');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToHistory = useCallback((eventId?: string) => {
    setHighlightedEventId(eventId);
    setActiveSection('history');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (!hasEnteredWorld) {
    return (
      <EntranceHero
        onEnterWorld={() => {
          setHasEnteredWorld(true);
          setActiveSection('map');
          window.scrollTo({ top: 0 });
        }}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#12100d] text-[#e5d8bc] flex flex-col">
      <WorldNavigation
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onReturnEntrance={() => setHasEnteredWorld(false)}
        activeWorldId={activeWorldId}
        audioEnabled={audioEnabled}
        ambientScene={ambientScene}
        audioVolume={audioVolume}
        onToggleAudio={handleToggleAudio}
        onChangeAmbientScene={handleChangeAmbientScene}
        onChangeVolume={handleChangeVolume}
      />

      <main className="flex-1">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {activeSection === 'map' && (
              <WorldMap
                locations={world.locations}
                characters={world.characters}
                selectedLocationId={selectedLocationId}
                onSelectLocation={setSelectedLocationId}
                onEnterLocation={handleEnterLocation}
                onSelectCharacter={handleSelectCharacter}
              />
            )}

            {activeSection === 'towns' && (
              <TownExplorer
                locations={world.locations}
                characters={world.characters}
                events={world.events}
                activeLocationId={selectedLocationId}
                onSelectLocation={(id) => {
                  setSelectedLocationId(id);
                  syncAmbientForSection('towns', id);
                }}
                onSelectCharacter={handleSelectCharacter}
                onBackToMap={() => handleSelectSection('map')}
                onJumpToHistory={handleJumpToHistory}
              />
            )}

            {activeSection === 'castles' && (
              <CastleExplorer
                castles={world.castles}
                characters={world.characters}
                onEnterLocation={handleEnterLocation}
                onSelectCharacter={handleSelectCharacter}
              />
            )}

            {activeSection === 'characters' && (
              <CharacterAtlas
                characters={world.characters}
                relationships={world.relationships}
                factions={world.factions}
                locations={world.locations}
                selectedCharacterId={selectedCharacterId}
                onSelectCharacter={setSelectedCharacterId}
                onEnterLocation={handleEnterLocation}
              />
            )}

            {activeSection === 'history' && (
              <HistoryTimelineView
                events={world.events}
                locations={world.locations}
                characters={world.characters}
                highlightedEventId={highlightedEventId}
                onEnterLocation={handleEnterLocation}
                onSelectCharacter={handleSelectCharacter}
              />
            )}

            {activeSection === 'life' && (
              <MedievalLifeView
                tavernHotspots={world.tavernHotspots}
                topics={world.medievalLifeTopics}
                locations={world.locations}
                onEnterLocation={handleEnterLocation}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="mt-14 border-t border-[#b18d47]/20 bg-[#0f0d0a] py-8 px-4 lg:px-8">
        <div className="mx-auto max-w-[1440px] flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-[#9f8c69]">
          <div>
            <div className="font-display tracking-[0.24em] text-[#e5d8bc]">
              BOHEMIA — A LIVING MEDIEVAL WORLD
            </div>
            <p className="mt-1">
              基于《天国：拯救》（Kingdom Come: Deliverance）第一部世界观与 1403 年波西米亚真实历史构建的沉浸式数字世界。
            </p>
          </div>
          <div className="text-[11px] leading-relaxed md:text-right">
            <div>所有场景视觉均已标注「艺术化历史复原」，历史文献与游戏剧情严格区分。</div>
            <div>已预留第二卷《天国：拯救2》（特罗斯基 / 库特纳霍拉）多世界数据扩展架构。</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
