/**
 * Core Type Definitions
 * Shared across all modules — import from '@autoviral/core'
 */

// ─── Trend Types ──────────────────────────────────────────────
export type Platform = 'youtube' | 'tiktok' | 'instagram' | 'facebook' | 'twitter' | 'reddit' | 'google';
export type CompetitionLevel = 'Low' | 'Medium' | 'High';

export interface TrendReport {
  id: string;
  topic: string;
  keywords: string[];
  platforms: Platform[];
  viralScore: number;          // 0-100
  searchVolume: string;        // "2.4M"
  growthRate: string;          // "+340%"
  competition: CompetitionLevel;
  audienceAge: string;         // "18-34"
  topCompetitorUrls: string[];
  hookAngles: string[];        // 3-5 suggested angles
  bestPlatform: Platform;
  scannedAt: Date;
}

// ─── Content Types ────────────────────────────────────────────
export type VideoLength = 30 | 60 | 90 | 180;
export type ContentTone = 'engaging' | 'funny' | 'professional' | 'storytelling';
export type AIModel = 'gpt4o' | 'claude35' | 'gemini15pro';

export interface ContentPackage {
  id: string;
  trendId: string;
  topic: string;
  platform: Platform;
  script: string;              // Full narration script with timestamps
  titleVariants: string[];     // A/B/C/D title options
  description: string;
  hashtags: string[];
  thumbnailBrief: string;      // Text description for image generation
  voiceoverText: string;       // Clean text for TTS
  estimatedDuration: number;   // seconds
  viralScorePrediction: number;
  model: AIModel;
  generatedAt: Date;
}

// ─── Video Types ──────────────────────────────────────────────
export type VideoStyle = 'cinematic' | 'motion' | 'avatar' | 'stock';
export type TTSEngine = 'elevenlabs' | 'azure' | 'openai';
export type VideoJobStatus = 'pending' | 'tts' | 'visuals' | 'captions' | 'music' | 'rendering' | 'done' | 'error';
export type ExportFormat = '16:9' | '9:16' | '1:1';

export interface VideoJob {
  id: string;
  contentPackageId: string;
  style: VideoStyle;
  ttsEngine: TTSEngine;
  voiceId: string;
  musicTrack: string;
  musicVolume: number;         // 0-100
  exportFormats: ExportFormat[];
  status: VideoJobStatus;
  progress: number;            // 0-100
  logs: string[];
  startedAt?: Date;
  completedAt?: Date;
  error?: string;
}

export interface GeneratedVideo {
  id: string;
  jobId: string;
  contentPackageId: string;
  files: {
    [format in ExportFormat]?: string; // file paths
  };
  thumbnail: string;           // PNG path
  captions: string;            // SRT file path
  duration: number;            // seconds
  size: number;                // bytes
  createdAt: Date;
}

// ─── Publisher Types ──────────────────────────────────────────
export type PublishStatus = 'queued' | 'approved' | 'rejected' | 'publishing' | 'live' | 'failed';

export interface PublishJob {
  id: string;
  videoId: string;
  platforms: Platform[];
  titleOverrides: Partial<Record<Platform, string>>;
  scheduledAt?: Date;          // null = publish immediately
  requiresApproval: boolean;
  status: PublishStatus;
  results: Partial<Record<Platform, {
    postId: string;
    url: string;
    publishedAt: Date;
  }>>;
  error?: string;
}

export interface SocialAccount {
  id: string;
  platform: Platform;
  accountName: string;
  accountId: string;
  accessToken: string;         // Encrypted in DB
  refreshToken?: string;       // Encrypted in DB
  tokenExpiresAt?: Date;
  followers: number;
  isActive: boolean;
}

// ─── Analytics Types ──────────────────────────────────────────
export interface VideoMetrics {
  videoId: string;
  platform: Platform;
  views: number;
  watchTimeSeconds: number;
  avgRetentionPct: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  clickThroughRate: number;    // %
  followerGain: number;
  snapshotAt: Date;
}

export interface AIInsight {
  type: 'opportunity' | 'warning' | 'tip';
  title: string;
  body: string;
  confidence: number;          // 0-1
  generatedAt: Date;
}

// ─── Pipeline Types ───────────────────────────────────────────
export type PipelineStage = 'trend-scan' | 'content-gen' | 'video-gen' | 'publish' | 'analytics';
export type PipelineStatus = 'running' | 'paused' | 'done' | 'error';

export interface PipelineRun {
  id: string;
  runNumber: number;
  minViralScore: number;
  platforms: Platform[];
  requiresApproval: boolean;
  currentStage?: PipelineStage;
  status: PipelineStatus;
  trendsFound: number;
  videosGenerated: number;
  videosPublished: number;
  startedAt: Date;
  completedAt?: Date;
  error?: string;
}

// ─── Queue Message Types ──────────────────────────────────────
export interface TrendFoundMessage {
  type: 'TREND_FOUND';
  trend: TrendReport;
  pipelineRunId: string;
}

export interface ContentReadyMessage {
  type: 'CONTENT_READY';
  contentPackage: ContentPackage;
  pipelineRunId: string;
}

export interface VideoReadyMessage {
  type: 'VIDEO_READY';
  video: GeneratedVideo;
  pipelineRunId: string;
}

export interface PublishedMessage {
  type: 'PUBLISHED';
  publishJob: PublishJob;
  pipelineRunId: string;
}

export type QueueMessage =
  | TrendFoundMessage
  | ContentReadyMessage
  | VideoReadyMessage
  | PublishedMessage;
