/**
 * Analytics Tracker Module
 * Port: 3005
 * Syncs performance metrics from YouTube, TikTok, Instagram, Facebook.
 * Stores snapshots in DB and generates AI insights via the configured AI provider.
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cron from 'node-cron';
import { initDatabase } from '@autoviral/core/config/database';
import { aiService } from '@autoviral/core/config/ai-provider';
import { AppDataSource } from '@autoviral/core/config/database';
import { AnalyticsSnapshotEntity } from '@autoviral/core/dal/entities';
import { PublicationEntity }        from '@autoviral/core/dal/entities';
import axios from 'axios';

dotenv.config();

const app  = express();
const PORT = Number(process.env.PORT) || 3005;

app.use(cors());
app.use(express.json());

app.get('/health', (_, res) => res.json({ module: 'analytics-tracker', status: 'ok', timestamp: new Date() }));

// ─── Routes ──────────────────────────────────────────────────

/** Trigger an immediate analytics sync for a specific video */
app.post('/analytics/sync', async (req, res) => {
  try {
    const { videoId, platforms } = req.body;
    const snapshots = await syncVideoAnalytics(videoId, platforms);
    res.json({ success: true, snapshots: snapshots.length });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

/** Get all snapshots for a video */
app.get('/analytics/video/:videoId', async (req, res) => {
  try {
    const repo = AppDataSource.getRepository(AnalyticsSnapshotEntity);
    const snapshots = await repo.find({
      where: { videoId: req.params.videoId },
      order: { snapshotAt: 'DESC' },
      take:  30,
    });
    res.json(snapshots);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

/** Get AI-generated insights for a video */
app.post('/analytics/insights', async (req, res) => {
  try {
    const { videoId } = req.body;
    const repo = AppDataSource.getRepository(AnalyticsSnapshotEntity);
    const snapshots = await repo.find({
      where: { videoId },
      order: { snapshotAt: 'DESC' },
      take: 5,
    });

    if (!snapshots.length) {
      return res.json({ insights: [] });
    }

    const prompt = `
Analyze this video's performance data and give 3 actionable insights:
${JSON.stringify(snapshots, null, 2)}

Return a JSON array of exactly 3 insights:
[
  { "type": "opportunity|warning|tip", "title": "short title", "body": "explanation", "confidence": 0.85 },
  ...
]`;

    const rawInsights = await aiService.complete(prompt, 'You are a social media analytics expert.');
    const jsonMatch = rawInsights.match(/\[[\s\S]*\]/);
    const insights = jsonMatch ? JSON.parse(jsonMatch[0]) : [];

    res.json({ insights });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

/** Dashboard summary stats */
app.get('/analytics/summary', async (req, res) => {
  try {
    const repo = AppDataSource.getRepository(AnalyticsSnapshotEntity);

    // Aggregate totals across all videos last 30 days
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const snapshots = await repo
      .createQueryBuilder('s')
      .where('s.snapshotAt >= :date', { date: thirtyDaysAgo })
      .orderBy('s.snapshotAt', 'DESC')
      .getMany();

    const totals = snapshots.reduce((acc, s) => ({
      views:       acc.views       + s.views,
      likes:       acc.likes       + s.likes,
      comments:    acc.comments    + s.comments,
      shares:      acc.shares      + s.shares,
      followerGain: acc.followerGain + s.followerGain,
    }), { views: 0, likes: 0, comments: 0, shares: 0, followerGain: 0 });

    res.json({ period: '30d', ...totals, snapshotCount: snapshots.length });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Analytics Sync Logic ─────────────────────────────────────

async function syncVideoAnalytics(videoId: string, platforms: string[]) {
  const repo = AppDataSource.getRepository(AnalyticsSnapshotEntity);
  const snapshots: AnalyticsSnapshotEntity[] = [];

  for (const platform of platforms) {
    try {
      const metrics = await fetchPlatformMetrics(videoId, platform);
      const snap = repo.create({
        videoId,
        platform,
        ...metrics,
        snapshotAt: new Date(),
      });
      await repo.save(snap);
      snapshots.push(snap);
      console.log(`[Analytics] Synced ${platform} for video ${videoId}: ${metrics.views} views`);
    } catch (err: any) {
      console.error(`[Analytics] Failed syncing ${platform}:`, err.message);
    }
  }

  return snapshots;
}

async function fetchPlatformMetrics(videoId: string, platform: string) {
  // In production: call each platform's analytics API
  // For now: return mock metrics (replace with real API calls)
  return {
    views:            Math.floor(Math.random() * 10000),
    watchTimeSeconds: Math.floor(Math.random() * 50000),
    avgRetentionPct:  Math.floor(Math.random() * 60) + 30,
    likes:            Math.floor(Math.random() * 500),
    comments:         Math.floor(Math.random() * 50),
    shares:           Math.floor(Math.random() * 100),
    saves:            Math.floor(Math.random() * 200),
    clickThroughRate: Math.random() * 10,
    followerGain:     Math.floor(Math.random() * 50),
  };
}

// ─── Cron: Sync all active publications every hour ────────────
async function scheduleAnalyticsSync() {
  cron.schedule('0 * * * *', async () => {
    console.log('[Analytics] Hourly sync started');
    try {
      const pubRepo = AppDataSource.getRepository(PublicationEntity);
      const livePubs = await pubRepo.find({ where: { status: 'live' } });

      for (const pub of livePubs) {
        await syncVideoAnalytics(pub.videoId, pub.platforms);
      }
      console.log(`[Analytics] Synced ${livePubs.length} publications`);
    } catch (err: any) {
      console.error('[Analytics] Cron error:', err.message);
    }
  });
  console.log('[Analytics] Hourly sync cron scheduled');
}

// ─── Start ────────────────────────────────────────────────────
(async () => {
  await initDatabase();
  await scheduleAnalyticsSync();
  app.listen(PORT, () => console.log(`[analytics-tracker] Running on http://localhost:${PORT}`));
})();

export default app;
