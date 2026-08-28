import { Router } from 'express';

const router = Router();

router.post('/render-job', async (req, res) => {
  const { title, scenes, voice } = req.body;
  res.json({
    success: true,
    jobId: `render-${Date.now()}`,
    title: title || 'Viral AI Video',
    status: 'COMPLETED',
    outputUrl: './storage/videos/rendered_short.mp4',
    format: '1080x1920_vertical'
  });
});

export default router;
