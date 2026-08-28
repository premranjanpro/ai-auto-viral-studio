/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║         BULLMQ EVENT QUEUE — Module Communication           ║
 * ║                                                             ║
 * ║  Flow:                                                      ║
 * ║  viral-analyzer → [trend.found] → content-generator        ║
 * ║  content-generator → [content.ready] → video-generator     ║
 * ║  video-generator → [video.ready] → publisher               ║
 * ║  publisher → [published] → analytics-tracker               ║
 * ║  analytics-tracker → [analytics.done] → viral-analyzer     ║
 * ║                         (feedback loop)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

import { Queue, Worker, Job, QueueEvents } from 'bullmq';
import IORedis from 'ioredis';

// ─── Redis Connection ─────────────────────────────────────────
const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null,   // Required for BullMQ
});

// ─── Queue Names ──────────────────────────────────────────────
export const QUEUES = {
  TREND_FOUND:     'trend.found',
  CONTENT_READY:   'content.ready',
  VIDEO_READY:     'video.ready',
  PUBLISH_REQUEST: 'publish.request',
  PUBLISHED:       'published',
  ANALYTICS_SYNC:  'analytics.sync',
  PIPELINE_EVENT:  'pipeline.event',
} as const;

// ─── Queue Instances ──────────────────────────────────────────
export const Queues = {
  trendFound:     new Queue(QUEUES.TREND_FOUND,     { connection }),
  contentReady:   new Queue(QUEUES.CONTENT_READY,   { connection }),
  videoReady:     new Queue(QUEUES.VIDEO_READY,     { connection }),
  publishRequest: new Queue(QUEUES.PUBLISH_REQUEST, { connection }),
  published:      new Queue(QUEUES.PUBLISHED,       { connection }),
  analyticsSync:  new Queue(QUEUES.ANALYTICS_SYNC,  { connection }),
  pipelineEvent:  new Queue(QUEUES.PIPELINE_EVENT,  { connection }),
};

// ─── Default Job Options ──────────────────────────────────────
export const defaultJobOptions = {
  attempts:   3,
  backoff:    { type: 'exponential' as const, delay: 5000 },
  removeOnComplete: { count: 100 },  // Keep last 100 completed
  removeOnFail:     { count: 200 },  // Keep last 200 failed for debugging
};

// ─── Factory: create a worker with logging + error handling ────
export function createWorker<T = any>(
  queueName: string,
  handler: (job: Job<T>) => Promise<unknown>,
  opts?: { concurrency?: number }
) {
  const worker = new Worker<T>(
    queueName,
    async (job) => {
      console.log(`[${queueName}] Processing job ${job.id} (attempt ${job.attemptsMade + 1})`);
      const result = await handler(job);
      console.log(`[${queueName}] Job ${job.id} completed`);
      return result;
    },
    {
      connection,
      concurrency: opts?.concurrency || 1,
    }
  );

  worker.on('failed', (job, err) => {
    console.error(`[${queueName}] Job ${job?.id} FAILED:`, err.message);
    // In production: send to error tracking (Sentry, etc.)
  });

  worker.on('stalled', (jobId) => {
    console.warn(`[${queueName}] Job ${jobId} stalled — will retry`);
  });

  return worker;
}

// ─── Queue Events (for WebSocket notifications) ───────────────
export function createQueueEvents(queueName: string) {
  return new QueueEvents(queueName, { connection });
}

// ─── Emit pipeline stage event ───────────────────────────────
export async function emitPipelineEvent(
  pipelineRunId: string,
  stage: string,
  status: 'started' | 'done' | 'error',
  data?: Record<string, unknown>
) {
  await Queues.pipelineEvent.add(
    `${stage}.${status}`,
    { pipelineRunId, stage, status, data, timestamp: new Date() },
    defaultJobOptions
  );
}

export { connection as redisConnection };
