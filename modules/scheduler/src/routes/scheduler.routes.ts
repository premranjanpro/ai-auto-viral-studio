import { Router } from 'express';

const router = Router();

router.get('/jobs', (req, res) => {
  res.json({
    success: true,
    scheduledJobs: [
      { id: 'job-1', task: 'Daily Trend Scan', cron: '0 8 * * *', nextRun: 'Tomorrow at 08:00 AM' },
      { id: 'job-2', task: 'Auto-Pilot Evening Reel', cron: '0 18 * * *', nextRun: 'Today at 06:00 PM' }
    ]
  });
});

export default router;
