import { Router } from 'express';

const router = Router();

router.post('/dispatch', async (req, res) => {
  const { videoId, platforms, scheduledTime } = req.body;
  res.json({
    success: true,
    jobId: `pub-${Date.now()}`,
    status: scheduledTime ? 'SCHEDULED' : 'PUBLISHED',
    platforms: platforms || ['youtube', 'instagram'],
    dispatchedAt: new Date().toISOString()
  });
});

export default router;
