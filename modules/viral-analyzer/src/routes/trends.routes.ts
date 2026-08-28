import { Router } from 'express';

const router = Router();

router.get('/top-trends', (req, res) => {
  res.json({
    success: true,
    trends: [
      { topic: 'AI Tools Productivity 2025', viralScore: 94, platform: 'youtube' },
      { topic: 'ChatGPT Business Use Cases', viralScore: 89, platform: 'tiktok' },
      { topic: 'Runway Gen-4 Video AI', viralScore: 87, platform: 'instagram' }
    ]
  });
});

export default router;
