import { Router } from 'express';

const router = Router();

router.get('/summary', (req, res) => {
  res.json({
    success: true,
    views: 284720,
    likes: 18430,
    comments: 2140,
    shares: 6800,
    followerGain: 3240
  });
});

export default router;
