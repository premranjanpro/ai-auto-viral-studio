/**
 * Pipeline Orchestrator Worker
 * Listens to all queue events and orchestrates the full pipeline.
 * Lives in viral-analyzer but coordinates the whole flow.
 *
 * Flow:
 * 1. Scan trends → emit trend.found jobs
 * 2. Worker hears trend.found → calls content-generator API
 * 3. content.ready → calls video-generator API
 * 4. video.ready → calls publisher API (if approval not needed)
 * 5. published → calls analytics-tracker API
 */

import { Queues, createWorker, defaultJobOptions, emitPipelineEvent } from '@autoviral/core/queue';
import axios from 'axios';

// Gateway base URL for module-to-module calls
const GW = process.env.GATEWAY_URL || 'http://localhost:3000';

// ─── Worker: Handle trend.found ──────────────────────────────
export function startContentGenWorker() {
  return createWorker(
    'trend.found',
    async (job) => {
      const { trend, pipelineRunId, platform, tone, model, length } = job.data;
      await emitPipelineEvent(pipelineRunId, 'content-gen', 'started', { trendId: trend.id });

      // Call content-generator module
      const res = await axios.post(`${GW}/content/generate`, {
        trend, platform, tone: tone || 'engaging',
        model: model || process.env.AI_MODEL || 'llama-3.3-70b-versatile',
        length: length || 60,
      }, { timeout: 90000 });

      const contentPackage = res.data;
      console.log(`[Pipeline] Content ready: ${contentPackage.id}`);

      // Push to next queue
      await Queues.contentReady.add(
        `content.${contentPackage.id}`,
        { contentPackage, pipelineRunId },
        defaultJobOptions
      );

      await emitPipelineEvent(pipelineRunId, 'content-gen', 'done', { contentId: contentPackage.id });
    },
    { concurrency: 2 }
  );
}

// ─── Worker: Handle content.ready ────────────────────────────
export function startVideoGenWorker() {
  return createWorker(
    'content.ready',
    async (job) => {
      const { contentPackage, pipelineRunId } = job.data;
      await emitPipelineEvent(pipelineRunId, 'video-gen', 'started', { contentId: contentPackage.id });

      const res = await axios.post(`${GW}/video/generate`, {
        contentPackageId: contentPackage.id,
        style:      'cinematic',
        ttsEngine:  'elevenlabs',
        voiceId:    'adam',
        musicTrack: 'upbeat-corporate',
        musicVolume: 20,
        exportFormats: ['9:16', '16:9'],
      }, { timeout: 600000 }); // 10 min timeout for video gen

      const video = res.data;
      console.log(`[Pipeline] Video ready: ${video.id}`);

      await Queues.videoReady.add(
        `video.${video.id}`,
        { video, contentPackage, pipelineRunId },
        defaultJobOptions
      );

      await emitPipelineEvent(pipelineRunId, 'video-gen', 'done', { videoId: video.id });
    },
    { concurrency: 1 } // Video gen is resource-intensive
  );
}

// ─── Worker: Handle video.ready ──────────────────────────────
export function startPublishWorker() {
  return createWorker(
    'video.ready',
    async (job) => {
      const { video, contentPackage, pipelineRunId } = job.data;
      const requiresApproval = process.env.REQUIRE_APPROVAL !== 'false';

      if (requiresApproval) {
        // Create a pending approval entry — dashboard shows it for review
        await axios.post(`${GW}/publish/approval/create`, {
          videoId: video.id, contentPackage, pipelineRunId,
        });
        console.log(`[Pipeline] Awaiting approval for video ${video.id}`);
        await emitPipelineEvent(pipelineRunId, 'approval', 'started', { videoId: video.id });
      } else {
        // Auto-publish immediately
        await axios.post(`${GW}/publish/now`, {
          videoId:   video.id,
          platforms: (process.env.PUBLISH_PLATFORMS || 'youtube').split(','),
          pipelineRunId,
        });
        await emitPipelineEvent(pipelineRunId, 'publish', 'done', { videoId: video.id });
      }
    },
    { concurrency: 2 }
  );
}

// ─── Worker: Handle published ─────────────────────────────────
export function startAnalyticsWorker() {
  return createWorker(
    'published',
    async (job) => {
      const { publishJob, pipelineRunId } = job.data;
      await emitPipelineEvent(pipelineRunId, 'analytics', 'started', {});

      // Trigger analytics sync (runs immediately, then scheduled hourly)
      await axios.post(`${GW}/analytics/sync`, {
        videoId: publishJob.videoId,
        platforms: publishJob.platforms,
      });

      await emitPipelineEvent(pipelineRunId, 'analytics', 'done', {});
    },
    { concurrency: 3 }
  );
}

// ─── Start all workers ────────────────────────────────────────
export class PipelineWorker {
  static start() {
    const w1 = startContentGenWorker();
    const w2 = startVideoGenWorker();
    const w3 = startPublishWorker();
    const w4 = startAnalyticsWorker();
    console.log('[Pipeline] All 4 workers running');
    return [w1, w2, w3, w4];
  }
}
