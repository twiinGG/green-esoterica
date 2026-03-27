import { Router, Request, Response } from 'express';

const router = Router();

// Mock sending messages to Telegram / Slack for Human Guild Masters
// In the MVP, we just simulate an automated response delay

router.post('/sendMessage', (req: Request, res: Response) => {
  const { npcName, message } = req.body;

  if (!npcName || !message) {
    return res.status(400).json({ error: 'npcName and message are required.' });
  }

  // Simulate network delay to slack
  setTimeout(() => {
    res.json({
      success: true,
      npc: npcName,
      status: "Message dispatched to the human realm",
      mockReply: `(Automated Mock Response from ${npcName}): I've received your message: "${message}". I will review this shortly in the Sanctuary.`
    });
  }, 1500); 
});

export default router;
