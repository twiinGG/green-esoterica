# One-Shot Prompt for Lovable / Google Stitch

**Copy and paste the following prompt into Lovable or Google Stitch to generate the Green Hat HQ interactive prototype.**

---

**PROMPT:**

```text
Build a React/Vite web application that serves as an interactive "Digital Twin" and virtual office for a B2B marketing agency called "Green Hat". The app is called "Project Esoterica".

The application must be a visually stunning, gamified 2D environment inspired by "Zelda: Breath of the Wild" but set in a magical, esoteric cyberpunk sanctuary where data flows like rivers. It should not look like a literal office or an 8-bit game, but rather an expansive, mythical landscape (floating platforms, glowing starry skies, ancient high-tech ruins) rendered with high-end, modern web aesthetics using Glassmorphism, Tailwind CSS, and Framer Motion.

## 1. Aesthetic & UI
*   **Colors:** Deep twilight blues and blacks (`bg-slate-950`) with vibrant, glowing Neon Green (`text-green-400`, `border-green-500`) used for magical energy and data streams. Cyan/Teal (`text-teal-400`) for secondary accents.
*   **Menus:** Use intense glassmorphism (heavy backdrop blur, translucent dark backgrounds, thin glowing borders) for all UI panels.
*   **Typography:** A mystical serif font (like Cormorant Garamond) for headings, combined with a clean modern sans-serif (Inter) for dense UI text and chat logs.

## 2. Core Screens & Flow
*   **Loading Screen:** A deep twilight screen with a single, pulsing Neon Green Hat logo. Render a sequence of text lines fading in and out: "Initializing Sanctuary Telemetry...", "Awakening the Alchemist...", "Calibrating Strategy Matrix...".
*   **Title Screen:** A breathtaking, full-screen background of the floating sanctuary. A softly glowing, glass button says "Enter the Twin".
*   **Main Environment (The Sanctuary):** Once entered, present a top-down or isometric 2D view (you can mock the map with a beautiful stylized SVG background or interconnected floating CSS grids). The user can pan around this map.

## 3. The 14 AI Agents & Humans (NPCs)
Populate the map with interactive nodes/characters:
*   **Human Team (Guild Masters):** Andrew, Kade, Jacob, Megan, Stu, Emma, Kate, Cordelia, Joel.
    *   *Interaction:* Clicking a human opens a Glassmorphic Chat Panel. The UI should simulate sending a message to them via Telegram/Slack APIs. Mock this by rendering a "Sending to Telegram..." loading spinner, followed by a mocked automated response.
*   **The 14 AI Agents (The Magic Entities):** 
    *   *The Roster:* The Alchemist (VoC Insight), The Oracle (Predictive ABM), The Architect (Strategy), The Scribe (Ghostwriter), The Diplomat (Outreach), The Artisan (Assets), The Watcher (Intel), The Scholar (Librarian), The Inspector (QA), The Courier (Social), The Catalyst (Paid Ads), The Sculptor (Personalization), The Emissary (Chatbot), The Navigator (Meeting Synth).
    *   *Visuals:* Agents are not human sprites. They are glowing geometric shapes, floating eyes, or ethereal multi-armed constructs rendered via CSS animations (pulsing, rotating).
    *   *Interaction:* Clicking an Agent opens their specific interface.

## 4. Agent Interaction & Gamification (Skill Trees)
*   **Chat / Execution:** When an Agent interface opens, the user can chat with the agent or run commands. Mock the backend AI generation with a simulated "Ollama local API" delay (e.g., streaming text response over 2 seconds).
*   **Gamification (XP & Leveling):** Track XP for each agent. Every time the user interacts with an agent, they gain +10 "Resonance" (XP). 
*   **Skill Tree UI:** Every agent panel has a "Constellation" tab showing a skill tree. As XP hits thresholds (Lvl 1, 3, 5), a new node in the constellation lights up, unlocking a new predefined prompt or complex capability for that agent. Build a visual XP progress bar using a magical glowing green aesthetic.

Please ensure all components are fully functional, state is managed (React Context or Zustand for keeping track of Agent XP and unlocks), and the animations (Framer Motion) feel fluid and magical. Use Lucide-React for arcane, minimalist icons.
```
