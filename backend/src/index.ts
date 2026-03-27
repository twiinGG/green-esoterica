import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import aiRoutes from './routes/ai.routes';
import npcRoutes from './routes/npc.routes';

import { seedStore } from './data/seed';

dotenv.config();

// Initialize Database persistence
seedStore();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/agent', aiRoutes);
app.use('/api/npc', npcRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Sanctuary Telemetry Online', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`[Esoterica] Sanctuary Architecture is running on port ${PORT}`);
});
