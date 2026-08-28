/**
 * Scheduler Module
 * Port: 3006
 *
 * Manages all cron jobs for the studio:
 *   - Main pipeline (scan → content → video → publish)
 *   - Analytics sync
 *   - Token refresh for social accounts
 *   - Media cleanup
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cron, { ScheduledTask } from 'node-cron';
import axios from 'axios';
import { initDatabase } from '@autoviral/core/config/database';
import { AppDataSource } from '@autoviral/core/config/database';
import { ScheduledJobEntity } from '@autoviral/core/dal/entities';
import { Queues, defaultJobOptions } from '@autoviral/core/queue';

dotenv.config();

const app  = express();
const PORT = Number(process.env.PORT) || 3006;
const GW   = process.env.GATEWAY_URL || 'http://localhost:3000';

app.use(cors());
app.use(express.json());

// ─── Active cron registry ─────────────────────────────────────
const activeCrons = new Map<string, ScheduledTask>();

app.get('/health', (_, res) => res.json({ module: 'scheduler', status: 'ok', jobs: activeCrons.size, timestamp: new Date() }));

// ─── Routes ──────────────────────────────────────────────────

/** List all scheduled jobs */
app.get('/schedule', async (req, res) => {
  try {
    const repo = AppDataSource.getRepository(ScheduledJobEntity);
    const jobs = await repo.find({ order: { nextRunAt: 'ASC' } });
    res.json(jobs.map(j => ({
      ...j,
      isRunning: activeCrons.has(j.id),
    })));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

/** Enable or disable a scheduled job */
app.patch('/schedule/:id/toggle', async (req, res) => {
  try {
    const repo = AppDataSource.getRepository(ScheduledJobEntity);
    const job = await repo.findOneOrFail({ where: { id: req.params.id } });

    job.isActive = !job.isActive;
    await repo.save(job);

    if (job.isActive) {
      registerCron(job);
    } else {
      activeCrons.get(job.id)?.stop();
      activeCrons.delete(job.id);
    }

    res.json({ id: job.id, isActive: job.isActive });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

/** Trigger a job immediately (manual run) */
app.post('/schedule/:id/run', async (req, res) => {
  try {
    const repo = AppDataSource.getRepository(ScheduledJobEntity);
    const job  = await repo.findOneOrFail({ where: { id: req.params.id } });
    await executeJob(job);
    res.json({ success: true, message: `Job "${job.name}" triggered` });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

/** Trigger the full pipeline manually */
app.post('/schedule/pipeline/trigger', async (req, res) => {
  try {
    const config = {
      platforms:       req.body.platforms || ['youtube', 'tiktok'],
      minViralScore:   req.body.minViralScore || 80,
      maxVideos:       req.body.maxVideos || 3,
      requireApproval: req.body.requireApproval ?? true,
    };

    // Ask viral-analyzer to scan and push to queue
    await axios.post(`${GW}/trends/scan`, config, { timeout: 10000 });
    res.json({ success: true, message: 'Pipeline triggered — check Pipeline Monitor' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Job Executor ─────────────────────────────────────────────
async function executeJob(job: ScheduledJobEntity) {
  const repo = AppDataSource.getRepository(ScheduledJobEntity);
  job.lastRunAt  = new Date();
  job.lastStatus = 'running';
  job.runCount   = (job.runCount || 0) + 1;
  await repo.save(job);

  try {
    switch (job.type) {
      case 'pipeline':
        await axios.post(`${GW}/trends/scan`, job.config || {}, { timeout: 10000 });
        break;
      case 'analytics':
        await axios.post(`${GW}/analytics/sync/all`, {}, { timeout: 30000 });
        break;
      case 'token-refresh':
        await axios.post(`${GW}/publish/accounts/refresh`, {}, { timeout: 30000 });
        break;
      case 'media-cleanup':
        await axios.post(`${GW}/media/cleanup`, {}, { timeout: 60000 });
        break;
      default:
        console.warn(`[Scheduler] Unknown job type: ${job.type}`);
    }

    job.lastStatus = 'success';
    job.nextRunAt  = getNextRunDate(job.cronExpression);
    console.log(`[Scheduler] Job "${job.name}" completed`);
  } catch (err: any) {
    job.lastStatus = 'failed';
    console.error(`[Scheduler] Job "${job.name}" failed:`, err.message);
  }

  await repo.save(job);
}

// ─── Cron Registration ────────────────────────────────────────
function registerCron(job: ScheduledJobEntity) {
  // Remove existing if any
  activeCrons.get(job.id)?.stop();

  const task = cron.schedule(job.cronExpression, async () => {
    await executeJob(job);
  }, { timezone: 'UTC' });

  activeCrons.set(job.id, task);
  console.log(`[Scheduler] Registered: "${job.name}" → ${job.cronExpression}`);
}

function getNextRunDate(cronExpr: string): Date {
  // Simple estimate: add 6 hours (replace with proper cron parser)
  return new Date(Date.now() + 6 * 60 * 60 * 1000);
}

// ─── Seed default jobs on first run ──────────────────────────
async function seedDefaultJobs() {
  const repo = AppDataSource.getRepository(ScheduledJobEntity);
  const existing = await repo.count();
  if (existing > 0) return;

  const defaults: Partial<ScheduledJobEntity>[] = [
    {
      name:           'Main Pipeline — Every 6 Hours',
      cronExpression: '0 */6 * * *',
      type:           'pipeline',
      isActive:       false,     // Off by default — user enables in Settings
      config:         { platforms: ['youtube'], minViralScore: 80, maxVideos: 3, requireApproval: true },
      runCount:       0,
      lastStatus:     'idle',
    },
    {
      name:           'Analytics Sync — Daily 9AM',
      cronExpression: '0 9 * * *',
      type:           'analytics',
      isActive:       true,
      config:         {},
      runCount:       0,
      lastStatus:     'idle',
    },
    {
      name:           'Token Refresh — Weekly',
      cronExpression: '0 3 * * 0',
      type:           'token-refresh',
      isActive:       true,
      config:         {},
      runCount:       0,
      lastStatus:     'idle',
    },
  ];

  for (const d of defaults) {
    const job = repo.create({ ...d, startedAt: new Date() } as any);
    await repo.save(job);
    if (job.isActive) registerCron(job);
  }
  console.log('[Scheduler] Seeded 3 default jobs');
}

// ─── Load and start all active jobs from DB ───────────────────
async function loadJobs() {
  const repo    = AppDataSource.getRepository(ScheduledJobEntity);
  const active  = await repo.find({ where: { isActive: true } });
  active.forEach(registerCron);
  console.log(`[Scheduler] Loaded ${active.length} active jobs from DB`);
}

// ─── Start ────────────────────────────────────────────────────
(async () => {
  await initDatabase();
  await seedDefaultJobs();
  await loadJobs();
  app.listen(PORT, () => console.log(`[scheduler] Running on http://localhost:${PORT}`));
})();

export default app;
