import { Router } from 'express';

const router = Router();

router.get('/list', (req, res) => {
  res.json({
    success: true,
    assets: [
      { id: 'asset-1', name: 'shahzada_hero.png', type: 'image', size: '1.4MB' },
      { id: 'asset-2', name: 'phonk_beat.mp3', type: 'audio', size: '3.2MB' },
      { id: 'asset-3', name: 'rendered_short.mp4', type: 'video', size: '14.8MB' }
    ]
  });
});

export default router;
