import { Router, Request, Response } from 'express';
import { getAgentContext, agentsData } from '../data/agents';
import { chatWithAgent, ChatMessage } from '../services/ollama.service';
import { getStore, createEntity, SanctuaryEntity } from '../data/persistence';

const router = Router();

// Get the roster of all available specialized agents AND humans
router.get('/roster', (req: Request, res: Response) => {
  res.json(getStore());
});

// Create a new Agent entity dynamically
router.post('/create', (req: Request, res: Response) => {
  const newEntity: SanctuaryEntity = req.body;
  if (!newEntity.name || !newEntity.id) {
    return res.status(400).json({ error: 'Name and ID are required to summon an entity.' });
  }
  const created = createEntity(newEntity);
  res.status(201).json(created);
});

// Main execution endpoint for an agent
router.post('/chat', async (req: Request, res: Response): Promise<void> => {
  try {
    const { agentId, level, history = [], prompt } = req.body;

    if (!agentId || !level || !prompt) {
      res.status(400).json({ error: 'Agent ID, Level, and Prompt are required.' });
      return;
    }

    // 1. Resolve character context 
    const systemPromptText = getAgentContext(agentId, level as 1 | 3 | 5);

    // 2. Build Message Array for Ollama
    const messages: ChatMessage[] = [
      { role: 'system', content: systemPromptText },
      ...history, // Add previous context if provided
      { role: 'user', content: prompt }
    ];

    // 3. Initiate Chat
    console.log(`[Sanctuary Telemetry] Invoking ${agentId} at Level ${level}...`);
    const output = await chatWithAgent(process.env.OLLAMA_MODEL || 'llama3.1', messages);

    res.json({ message: output });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
