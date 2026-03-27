import fs from 'fs';
import path from 'path';
import { SanctuaryEntity } from './persistence';
import { agentsData as promptDefs } from './agents';

const STORE_PATH = path.join(__dirname, 'store.json');

const createSkills = (names: string[]) =>
  names.map((name, i) => ({ description: name, level: i * 2 + 1, promptModifier: `Execute ${name}` }));

const SEED_AI = [
  { id: 'alchemist', name: 'The Alchemist', title: 'VoC Insight', shape: 'eye', zone: 'library' },
  { id: 'oracle', name: 'The Oracle', title: 'Predictive ABM', shape: 'octahedron', zone: 'warroom' },
  { id: 'architect', name: 'The Architect', title: 'Strategy', shape: 'cube', zone: 'warroom' },
  { id: 'scribe', name: 'The Scribe', title: 'Ghostwriter', shape: 'spiral', zone: 'forge' },
  { id: 'diplomat', name: 'The Diplomat', title: 'Outreach', shape: 'prism', zone: 'warroom' },
  { id: 'artisan', name: 'The Artisan', title: 'Assets', shape: 'star', zone: 'forge' },
  { id: 'watcher', name: 'The Watcher', title: 'Intel', shape: 'eye', zone: 'library' },
  { id: 'scholar', name: 'The Scholar', title: 'Librarian', shape: 'hex', zone: 'library' },
  { id: 'inspector', name: 'The Inspector', title: 'QA', shape: 'diamond', zone: 'forge' },
  { id: 'courier', name: 'The Courier', title: 'Social', shape: 'ring', zone: 'warroom' },
  { id: 'catalyst', name: 'The Catalyst', title: 'Paid Ads', shape: 'flame', zone: 'warroom' },
  { id: 'sculptor', name: 'The Sculptor', title: 'Personalization', shape: 'pyramid', zone: 'forge' },
  { id: 'emissary', name: 'The Emissary', title: 'Chatbot', shape: 'orb', zone: 'library' },
  { id: 'navigator', name: 'The Navigator', title: 'Meeting Synth', shape: 'cross', zone: 'warroom' }
];

const SEED_HUMANS = [
  { id: 'andrew', name: 'Andrew', title: 'Guild Master', lore: 'Founding strategist and visionary.', zone: 'warroom' },
  { id: 'kade', name: 'Kade', title: 'Guild Master', lore: 'Technology architect and data wizard.', zone: 'library' },
  { id: 'jacob', name: 'Jacob', title: 'Guild Master', lore: 'Creative director and brand guardian.', zone: 'forge' },
  { id: 'megan', name: 'Megan', title: 'Guild Master', lore: 'Campaign strategist and ABM expert.', zone: 'warroom' },
  { id: 'stu', name: 'Stu', title: 'Guild Master', lore: 'Analytics lead and metrics sage.', zone: 'library' },
  { id: 'emma', name: 'Emma', title: 'Guild Master', lore: 'Content lead and narrative crafter.', zone: 'forge' },
  { id: 'kate', name: 'Kate', title: 'Guild Master', lore: 'Client relations and partnership lead.', zone: 'warroom' },
  { id: 'cordelia', name: 'Cordelia', title: 'Guild Master', lore: 'Operations manager and process architect.', zone: 'library' },
  { id: 'joel', name: 'Joel', title: 'Guild Master', lore: 'Design lead and visual storyteller.', zone: 'forge' }
];

export const seedStore = () => {
  if (fs.existsSync(STORE_PATH) && fs.readFileSync(STORE_PATH, 'utf-8').trim() !== '[]') {
    return; // Already seeded
  }

  const store: SanctuaryEntity[] = [];

  SEED_AI.forEach(ai => {
    const promptDef = promptDefs.find(p => p.id === ai.id);
    store.push({
      id: ai.id,
      name: ai.name,
      title: ai.title,
      type: 'ai',
      shape: ai.shape as any,
      zone: ai.zone as any,
      level: 1,
      xp: 0,
      lore: promptDef?.lore || 'An arcane intelligence entity.',
      basePrompt: promptDef?.basePrompt || 'You are ' + ai.name,
      skills: promptDef?.skills || createSkills(['Skill 1', 'Skill 2', 'Skill 3']),
      inventory: ['Local Vector Knowledge']
    });
  });

  SEED_HUMANS.forEach(human => {
    store.push({
      ...human,
      type: 'human',
      shape: 'orb',
      zone: human.zone as any,
      level: 1,
      xp: 0,
      inventory: ['M365', 'Slack', 'Figma']
    });
  });

  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2));
  console.log('[Sanctuary Telemetry] Successfully seeded the Local JSON store.');
};
