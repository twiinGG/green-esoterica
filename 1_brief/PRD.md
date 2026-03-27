# Product Requirements Document (PRD): Green Hat HQ - The Esoteric Virtual Agency

## 1. Executive Summary
**Project Name:** Green Hat Virtual HQ (Project Esoterica)
**Objective:** To replace the traditional "chat window" AI interface with a gamified, interactive 2D web application. This platform will visualize the "Digital Twin of Green Hat", unifying human team members (remote and in-office) and 14 AI agents into a single, cohesive, magical environment.
**Vision:** Move beyond the literal Cremorne HQ or home offices. The environment is an expansive, *Breath of the Wild*-inspired magical sanctuary where data flows like rivers, and AI agents appear as mystical entities specialized in distinct B2B marketing disciplines. 

## 2. Core Features & Mechanics
### 2.1 The Magical Environment
- **Aesthetic:** A rich, top-down or isometric 2D environment (like *Zelda: Breath of the Wild* meets *Hyper Light Drifter*). It is a floating Sanctuary bridging the physical (Cremorne/Singapore) and the digital.
- **Zones:** 
  - *The Grand Library:* Where insights, VoC research, and previous data reside.
  - *The Forge:* Where content and designs are actively hammered into deliverables.
  - *The War Room:* Where ABM strategy, telemetry, and forecasting occur.
  - *The Whispering Woods:* A mysterious space for deep research and "last30days" web intelligence.
- **Navigation:** Click-to-move or WASD navigation.

### 2.2 Human NPCs & Interaction
- **The Guild Masters (The Team):** Human team members (Andrew, Kade, Jacob, Megan, Stu, Emma, Kate, Cordelia, Joel) are represented as established NPCs around the Sanctuary.
- **Communication:** Interacting with a human NPC triggers a conversational input. For the prototype, this will be mocked loosely via local UI. The first live external integration will hook into Telegram/Slack APIs for immediate accessibility (bypassing MS Teams admin constraints).

### 2.3 The 14 AI Agents & Gamification
- **The Roster:** 14 highly specialized AI agents representing the future of "AI-Powered ABM".
- **Dynamic Lore & Progression:** Each agent is a distinct magical entity with a specific B2B marketing purpose. 
- **Gamification Mechanics (Skill Trees):** 
  - Agents gain "Resonance" (XP) when utilized for tasks.
  - Leveling up an agent unlocks advanced capabilities, deeper reasoning, or the ability to orchestrate multi-agent workflows. 

### 2.4 AI Pipeline & Architecture (Prototype Phase)
- **Frontend:** React + Vite, styled with a distinct, customized retro-magical CSS framework.
- **Backend/AI:** Local processing via Ollama or LM Studio. Providing zero latency, privacy-first AI generation to power agent responses.
- **State:** Local browser storage for the prototype to save Agent XP, unlocked skills, and map location.

## 3. The 14 Agents: Lore & Skill Trees

1. **The Alchemist (VoC Insight Extractor)**
   - *Lore:* A figure surrounded by glowing vials of dialogue. Transmutes raw Voice of Customer interviews into pure strategic gold.
   - *Skill Tree:* Lvl 1 (Summarize Call) → Lvl 3 (Extract Pain Points) → Lvl 5 (Synthesize 10 Calls into a Central Insight Matrix).
2. **The Oracle (Predictive ABM Analyst)**
   - *Lore:* A blindfolded seer floating above a pool of data. Predicts high-intent target accounts.
   - *Skill Tree:* Lvl 1 (Score Account) → Lvl 3 (Identify Buying Committee) → Lvl 5 (Predict 11-Month Journey Attrition).
3. **The Architect (Strategy Builder)**
   - *Lore:* A geometric entity constructing bridges of light. Assembles cross-channel ABM campaigns.
   - *Skill Tree:* Lvl 1 (Draft Campaign Brief) → Lvl 3 (Map Content to 7-11-4 Model) → Lvl 5 (Build Full Media & Content Architecture).
4. **The Scribe (Long-Form Ghostwriter)**
   - *Lore:* A multi-armed spirit writing on infinite scrolls. Channels the collective voice of Green Hat for whitepapers.
   - *Skill Tree:* Lvl 1 (Draft Blog) → Lvl 3 (Adopt Specific Brand Voice) → Lvl 5 (Generate 20-Page Original Research Report).
5. **The Diplomat (Outreach Composer)**
   - *Lore:* An ethereal messenger mastering the art of persuasion. Crafts executive DM copy.
   - *Skill Tree:* Lvl 1 (Cold Email) → Lvl 3 (Multi-touch Sequence) → Lvl 5 (Hyper-Personalized C-Suite Video Script).
6. **The Artisan (Asset Generator)**
   - *Lore:* Wields a brush of pure energy. Auto-generates visual direction and Figma placeholders.
   - *Skill Tree:* Lvl 1 (Prompt Generation) → Lvl 3 (Draft Visual Brief for Megan) → Lvl 5 (Generate Hero Concept Images).
7. **The Watcher (Competitor Intel)**
   - *Lore:* An owl-like construct whose eyes span the web. Monitors market shifts.
   - *Skill Tree:* Lvl 1 (Competitor Summary) → Lvl 3 (Feature Gap Analysis) → Lvl 5 (Real-time Market Threat Alert).
8. **The Scholar (Knowledge Librarian)**
   - *Lore:* The guardian of the Grand Library. Pulls exact quotes from previous B2B reports.
   - *Skill Tree:* Lvl 1 (Search Repo) → Lvl 3 (Cross-Reference Historical Campaigns) → Lvl 5 (Synthesize All Past MQL Data).
9. **The Inspector (QA & Compliance)**
   - *Lore:* A strict, glowing geometric eye. Ensures brand voice and messaging alignment.
   - *Skill Tree:* Lvl 1 (Spellcheck) → Lvl 3 (Brand Tone Enforcement) → Lvl 5 (Legal & Regulatory Pre-Check).
10. **The Courier (Social Distribution)**
    - *Lore:* A swift, wind-like entity. Crafts LinkedIn posts and cohort-framing copy.
    - *Skill Tree:* Lvl 1 (Format for LinkedIn) → Lvl 3 (Generate Carousel Copy) → Lvl 5 (Plan 30-Day Omnichannel Calendar).
11. **The Catalyst (Paid Ads Optimizer)**
    - *Lore:* A fiery spirit that tests elements to find the most explosive combination.
    - *Skill Tree:* Lvl 1 (A/B Test Headlines) → Lvl 3 (Optimize for CTR) → Lvl 5 (Dynamically Suggest Budget Shifts).
12. **The Sculptor (ABM Personalizer)**
    - *Lore:* Molds universal assets into tailored, account-specific variants.
    - *Skill Tree:* Lvl 1 (Swap Client Names) → Lvl 3 (Adjust Industry Terminology) → Lvl 5 (Rewrite Entire Asset for Target Persona).
13. **The Emissary (Interactive Chatbot)**
    - *Lore:* The front-line spirit greeting external users. Triage and routing.
    - *Skill Tree:* Lvl 1 (FAQ Answer) → Lvl 3 (Lead Qualification) → Lvl 5 (Book Direct Meeting based on Intent).
14. **The Navigator (Meeting Synthesizer)**
    - *Lore:* A cartographer mapping the chaotic sea of internal meetings into strict action items.
    - *Skill Tree:* Lvl 1 (Transcript Summary) → Lvl 3 (Extract Action Items) → Lvl 5 (Auto-Assign Tasks to Teamwork with Estimates).
