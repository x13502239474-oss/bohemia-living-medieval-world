export type WorldEditionId = 'kcd1' | 'kcd2';

export type LocationCategory =
  | 'town'
  | 'castle'
  | 'monastery'
  | 'village'
  | 'camp'
  | 'manor'
  | 'landmark';

export type AmbientSceneId = 'rain' | 'forest' | 'castle' | 'tavern' | 'monastery';

export interface SubArea {
  id: string;
  name: string;
  englishName: string;
  role: string;
  description: string;
  x: number; // percentage 0-100 on location visual or schematic
  y: number; // percentage 0-100
  highlights: string[];
  relatedCharacterIds?: string[];
  isDlc?: boolean;
  dlcName?: string;
}

export interface LocationStateVariant {
  id: string;
  label: string;
  yearLabel: string;
  image: string;
  caption: string;
  description: string;
}

export interface LocationData {
  id: string;
  worldId: WorldEditionId;
  name: string;
  englishName: string;
  czechName: string;
  category: LocationCategory;
  tier: 'core' | 'settlement' | 'landmark';
  parentLocationId?: string; // e.g., Pirkstein belongs to Rattay
  regionLabel: string;
  mapCoords: { x: number; y: number }; // 0-1000 x 0-700 SVG coordinate space
  connectedTo: string[];
  summary: string;
  historicalBackground: string;
  atmosphereNote: string;
  ambientPreset: AmbientSceneId;
  accentColor: string;
  layoutStyle: 'rattay' | 'talmberg' | 'sasau' | 'uzhitz' | 'skalitz' | 'settlement';
  heroImage?: string;
  mediaLabel: string; // Strictly distinguishes artistic historical reconstruction vs real footage
  stateVariants?: LocationStateVariant[]; // e.g., Skalitz before/after 1403, Pribyslavitz ruins/rebuilt
  isDlcRelated?: boolean;
  dlcNote?: string;
  subAreas: SubArea[];
  characterIds: string[];
  eventIds: string[];
  quests: { title: string; summary: string; isDlc?: boolean }[];
  medievalLifeNotes: { title: string; content: string }[];
}

export interface CastleZone {
  id: string;
  name: string;
  functionType: '防御' | '居所' | '政治' | '宗教' | '经济';
  description: string;
  architecturalDetail: string;
}

export interface CastleData {
  id: string;
  locationId: string;
  name: string;
  englishName: string;
  typeLabel: string;
  lordship: string;
  status1403: string;
  image: string;
  mediaLabel: string;
  overview: string;
  defensiveCharacter: string;
  socialCharacter: string;
  zones: CastleZone[];
  characterIds: string[];
}

export type RelationType =
  | 'family'
  | 'guardianship'
  | 'politics'
  | 'military'
  | 'master_servant'
  | 'friendship'
  | 'rivalry'
  | 'religion';

export interface CharacterData {
  id: string;
  worldId: WorldEditionId;
  name: string;
  englishName: string;
  title: string;
  category: 'nobility' | 'protagonist' | 'military' | 'clergy' | 'antagonist';
  featured?: boolean;
  house: string;
  factionId: string;
  homeLocationId: string;
  associatedLocationIds: string[];
  heraldryColors: [string, string];
  monogram: string;
  shortBio: string;
  detailedBio: string;
  relationshipWithHenry: string;
  keyStoryArcs: string[];
  historicalContext: string;
  gameVsHistory: string;
  quote?: string;
  graphPosition?: { x: number; y: number };
}

export interface CharacterRelation {
  id: string;
  source: string;
  target: string;
  type: RelationType;
  label: string;
  description: string;
  isFeaturedRattay?: boolean;
}

export interface FactionData {
  id: string;
  name: string;
  englishName: string;
  alignment: string;
  color: string;
  description: string;
  keyFigures: string[];
}

export interface HistoricalEvent {
  id: string;
  worldId: WorldEditionId;
  dateLabel: string;
  year: number;
  title: string;
  englishTitle: string;
  sourceType: 'historical' | 'game_story' | 'hybrid';
  locationId?: string;
  characterIds: string[];
  summary: string;
  historicalReality: string;
  gameDepiction: string;
}

export interface TavernHotspot {
  id: string;
  name: string;
  englishName: string;
  x: number;
  y: number;
  category: string;
  summary: string;
  historicalDetail: string;
}

export interface MedievalLifeTopic {
  id: string;
  title: string;
  englishTitle: string;
  category: string;
  summary: string;
  details: string[];
  bohemianFact: string;
  relatedLocationIds: string[];
}

export interface WorldDefinition {
  id: WorldEditionId;
  name: string;
  englishName: string;
  eraLabel: string;
  regionLabel: string;
  status: 'active' | 'planned';
  description: string;
  locations: LocationData[];
  castles: CastleData[];
  characters: CharacterData[];
  relationships: CharacterRelation[];
  factions: FactionData[];
  events: HistoricalEvent[];
  medievalLifeTopics: MedievalLifeTopic[];
  tavernHotspots: TavernHotspot[];
}
