export interface NameItem {
  id: string;
  name: string;
  phonetic: string; // e.g. "/ˈaɪ.lɑː/"
  meaning: string;
  origin: string; // e.g. "Gaelic / Celtic", "Japanese", "Yoruba"
  gender: 'Female' | 'Male' | 'Unisex' | 'Non-binary';
  style: string[]; // e.g. ["Classic", "Nature", "Royal"]
  popularity: number; // 1-100 scale
  syllables: number;
  culturalStory: string;
  personalityTraits: string[];
  famousBearers?: string[];
  similarNames: string[];
}

export interface FilterOptions {
  origin: string;
  gender: string;
  style: string;
  startLetter: string;
  syllables: string;
  prompt: string;
  nameLength?: 'Any' | 'Short' | 'Medium' | 'Long';
  vibeChip?: string;
}

export interface CulturalRegion {
  id: string;
  region: string;
  flag: string;
  originsIncluded: string[];
  namingCustoms: string;
  ceremonies: string;
  taboos: string;
  popularExamples: string[];
}

export type ActiveTab = 'generator' | 'lookup' | 'explorer' | 'compare' | 'favorites';
