# Frontend UI Generation Prompt (De Bono Personality + Digital Twins)

Use this prompt with Lovable, v0, or similar frontend generation tools to create the UI components for the Personality Engine and Digital Twin upgrades.

---

```text
I am extending an existing React/Vite web app (Project Esoterica) which is a gamified "Virtual HQ" for an agency. We use Tailwind CSS, Framer Motion, and Lucide-React. The UI has a dark, esoteric aesthetic (bg-slate-950, glowing neon green hsl(142, 71%, 45%) accents, glassmorphism).

I need you to generate two new UI components and update the state to support a new "Personality Engine" based on Edward de Bono's Six Thinking Hats:

1. Modifying the "Character Creator" Flow:
   - Add a new "Step 4: The Forge of the Soul".
   - This step requires 6 independent range sliders (1 to 10) representing the 6 De Bono hats:
     - White (Facts/Information)
     - Red (Emotion/Intuition)
     - Black (Caution/Critical)
     - Yellow (Optimism/Value)
     - Green (Creativity/Alternatives)
     - Blue (Process/Control)
   - These sliders should visually normalize themselves into Percentages summing to 100% in real-time text beside them (e.g. if I max out the Red slider and lower the rest, Red's percentage should dynamically show ~60%, White 10%, etc).
   - Use distinct colors for each slider based on the Hat it represents (White = gray/white, Red = red, Black = slate-800, Yellow = amber, Green = emerald, Blue = blue).
   - When moving from Step 2 to Step 3, auto-suggest a starting balance based on the entity's zone, archetype title, and type. For example:
     - Zone "forge" suggests higher Green (creativity) and Red (intuition)
     - Zone "library" suggests higher White (facts) and Blue (process)
     - Zone "warroom" suggests higher Black (caution) and Yellow (optimism)
     - Type "ai" reduces Red (emotion) and boosts White and Blue
     - Type "human" raises Red and moderates across all hats

2. Modifying the "Agent Panel" (Chat Interface):
   - Currently, when selecting an Agent on the map, a sliding right-panel opens to chat with them.
   - I want to visually represent the exact De Bono Hat traits (the "Soul") of the selected entity while chatting.
   - Build a small "Radar Chart" SVG or a set of compact vertical progress bars embedded at the top of the chat panel.
   - It should elegantly show the balance of their 6 Hat Percentages using each hat's distinct color.
   - Update the UI to support calling this Chat Interface not just for AI Agents, but for Human Entities as well.
   - When a Human entity is selected, show a "Digital Twin" badge/label in the header instead of the sparkle icon. The chat still routes through the AI backend using the human's lore as persona.

3. State Updates (Zustand store):
   - Add a `personality` field to the Agent interface: `{ white: number, red: number, black: number, yellow: number, green: number, blue: number }`
   - Include `personality` in the `fetchEntities` data mapping
   - Include `personality` in the CharacterCreator's `handleSummon` payload

Please provide the updated React components using `lucide-react` for icons. Ensure everything fits our dark esoteric cyberpunk aesthetic with heavy glass effects (backdrop-blur), neon green primary accents, and smooth framer-motion transitions.
```
