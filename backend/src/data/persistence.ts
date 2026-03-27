import fs from 'fs';
import path from 'path';

const STORE_PATH = path.join(__dirname, 'store.json');

export interface SkillDefinition {
  level: number;
  description: string;
  promptModifier: string;
}

export interface SanctuaryEntity {
  id: string;
  name: string;
  title: string;
  type: 'ai' | 'human';
  xp: number;
  level: number;
  zone: 'library' | 'warroom' | 'forge';
  shape: string;
  lore: string;              // Lore for AI, Description for Humans
  basePrompt?: string;       // AI Only
  skills?: SkillDefinition[];// AI Only: Level-based unlocks
  inventory?: string[];      // For M365, Figma, Claude, Hubspot, etc.
}

// Ensure store exists
if (!fs.existsSync(STORE_PATH)) {
  fs.writeFileSync(STORE_PATH, JSON.stringify([], null, 2));
}

export const getStore = (): SanctuaryEntity[] => {
  try {
    const data = fs.readFileSync(STORE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading store.json, returning empty array', err);
    return [];
  }
};

export const saveStore = (entities: SanctuaryEntity[]) => {
  fs.writeFileSync(STORE_PATH, JSON.stringify(entities, null, 2));
};

export const createEntity = (entity: SanctuaryEntity) => {
  const store = getStore();
  
  // Enforce defaults
  if (!entity.inventory) entity.inventory = [];
  if (!entity.xp) entity.xp = (entity.level - 1) * 50; // Calculate base XP for requested level
  
  store.push(entity);
  saveStore(store);
  return entity;
};
