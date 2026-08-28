/**
 * TypeORM Entities — All 10 database tables
 * Each entity corresponds to one DB table.
 * Works with: MSSQL, PostgreSQL, MySQL, SQLite
 */

import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index
} from 'typeorm';

// ─── 1. TrendEntity ──────────────────────────────────────────
@Entity('trends')
@Index(['viralScore'])
@Index(['scannedAt'])
export class TrendEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  topic: string;

  @Column('simple-array')
  keywords: string[];

  @Column('simple-array')
  platforms: string[];

  @Column('int')
  viralScore: number;

  @Column({ length: 20 })
  searchVolume: string;

  @Column({ length: 20 })
  growthRate: string;

  @Column({ type: 'varchar', length: 10 })
  competition: 'Low' | 'Medium' | 'High';

  @Column({ length: 20 })
  audienceAge: string;

  @Column('simple-array', { nullable: true })
  topCompetitorUrls: string[];

  @Column('simple-array', { nullable: true })
  hookAngles: string[];

  @Column({ length: 50 })
  bestPlatform: string;

  @Column()
  scannedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => ContentPackageEntity, c => c.trend)
  contentPackages: ContentPackageEntity[];
}

// ─── 2. ContentPackageEntity ──────────────────────────────────
@Entity('content_packages')
export class ContentPackageEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  trendId: string;

  @ManyToOne(() => TrendEntity, t => t.contentPackages)
  @JoinColumn({ name: 'trendId' })
  trend: TrendEntity;

  @Column({ length: 255 })
  topic: string;

  @Column({ length: 50 })
  platform: string;

  @Column('text')
  script: string;

  @Column('simple-array')
  titleVariants: string[];

  @Column('text')
  description: string;

  @Column('simple-array')
  hashtags: string[];

  @Column('text', { nullable: true })
  thumbnailBrief: string;

  @Column('text')
  voiceoverText: string;

  @Column('int')
  estimatedDuration: number;

  @Column('int')
  viralScorePrediction: number;

  @Column({ length: 30 })
  model: string;

  @CreateDateColumn()
  generatedAt: Date;

  @OneToMany(() => VideoJobEntity, v => v.contentPackage)
  videoJobs: VideoJobEntity[];
}

// ─── 3. VideoJobEntity ────────────────────────────────────────
@Entity('video_jobs')
@Index(['status'])
export class VideoJobEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  contentPackageId: string;

  @ManyToOne(() => ContentPackageEntity, c => c.videoJobs)
  @JoinColumn({ name: 'contentPackageId' })
  contentPackage: ContentPackageEntity;

  @Column({ length: 20 })
  style: string;

  @Column({ length: 20 })
  ttsEngine: string;

  @Column({ length: 100 })
  voiceId: string;

  @Column({ length: 200, nullable: true })
  musicTrack: string;

  @Column('int', { default: 20 })
  musicVolume: number;

  @Column('simple-array')
  exportFormats: string[];

  @Column({ length: 20, default: 'pending' })
  status: string;

  @Column('int', { default: 0 })
  progress: number;

  @Column('simple-array', { nullable: true })
  logs: string[];

  @Column({ nullable: true })
  startedAt: Date;

  @Column({ nullable: true })
  completedAt: Date;

  @Column('text', { nullable: true })
  error: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => VideoEntity, v => v.job)
  videos: VideoEntity[];
}

// ─── 4. VideoEntity ───────────────────────────────────────────
@Entity('videos')
export class VideoEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  jobId: string;

  @ManyToOne(() => VideoJobEntity, j => j.videos)
  @JoinColumn({ name: 'jobId' })
  job: VideoJobEntity;

  @Column()
  contentPackageId: string;

  @Column('simple-json', { nullable: true })
  files: Record<string, string>;           // { '9:16': '/path/to/file.mp4', ... }

  @Column({ length: 500, nullable: true })
  thumbnail: string;

  @Column({ length: 500, nullable: true })
  captions: string;

  @Column('float', { default: 0 })
  duration: number;

  @Column('bigint', { default: 0 })
  size: number;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => PublicationEntity, p => p.video)
  publications: PublicationEntity[];
}

// ─── 5. PublicationEntity ─────────────────────────────────────
@Entity('publications')
@Index(['status'])
export class PublicationEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  videoId: string;

  @ManyToOne(() => VideoEntity, v => v.publications)
  @JoinColumn({ name: 'videoId' })
  video: VideoEntity;

  @Column('simple-array')
  platforms: string[];

  @Column('simple-json', { nullable: true })
  titleOverrides: Record<string, string>;

  @Column({ nullable: true })
  scheduledAt: Date;

  @Column({ default: true })
  requiresApproval: boolean;

  @Column({ length: 20, default: 'queued' })
  status: string;

  @Column('simple-json', { nullable: true })
  results: Record<string, { postId: string; url: string; publishedAt: Date }>;

  @Column('text', { nullable: true })
  error: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

// ─── 6. SocialAccountEntity ───────────────────────────────────
@Entity('social_accounts')
@Index(['platform'])
export class SocialAccountEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  platform: string;

  @Column({ length: 200 })
  accountName: string;

  @Column({ length: 200 })
  accountId: string;

  @Column('text')
  accessToken: string;                     // Encrypted

  @Column('text', { nullable: true })
  refreshToken: string;                    // Encrypted

  @Column({ nullable: true })
  tokenExpiresAt: Date;

  @Column('int', { default: 0 })
  followers: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

// ─── 7. AnalyticsSnapshotEntity ───────────────────────────────
@Entity('analytics_snapshots')
@Index(['videoId', 'platform'])
@Index(['snapshotAt'])
export class AnalyticsSnapshotEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  videoId: string;

  @Column({ length: 50 })
  platform: string;

  @Column('int', { default: 0 })
  views: number;

  @Column('int', { default: 0 })
  watchTimeSeconds: number;

  @Column('float', { default: 0 })
  avgRetentionPct: number;

  @Column('int', { default: 0 })
  likes: number;

  @Column('int', { default: 0 })
  comments: number;

  @Column('int', { default: 0 })
  shares: number;

  @Column('int', { default: 0 })
  saves: number;

  @Column('float', { default: 0 })
  clickThroughRate: number;

  @Column('int', { default: 0 })
  followerGain: number;

  @Column()
  snapshotAt: Date;

  @CreateDateColumn()
  createdAt: Date;
}

// ─── 8. ScheduledJobEntity ────────────────────────────────────
@Entity('scheduled_jobs')
@Index(['nextRunAt'])
export class ScheduledJobEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 100 })
  cronExpression: string;

  @Column({ length: 50 })
  type: string;                           // 'pipeline' | 'analytics' | 'publish'

  @Column('simple-json', { nullable: true })
  config: Record<string, unknown>;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  lastRunAt: Date;

  @Column({ nullable: true })
  nextRunAt: Date;

  @Column({ length: 20, default: 'idle' })
  lastStatus: string;

  @Column('int', { default: 0 })
  runCount: number;

  @CreateDateColumn()
  createdAt: Date;
}

// ─── 9. MediaAssetEntity ──────────────────────────────────────
@Entity('media_assets')
@Index(['type'])
export class MediaAssetEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 20 })
  type: string;                            // 'video' | 'audio' | 'image' | 'script'

  @Column('text')
  filePath: string;

  @Column('bigint', { default: 0 })
  sizeBytes: number;

  @Column({ length: 100, nullable: true })
  mimeType: string;

  @Column({ length: 50, nullable: true })
  platform: string;

  @Column({ nullable: true })
  linkedContentId: string;

  @Column('simple-json', { nullable: true })
  metadata: Record<string, unknown>;      // duration, resolution, etc.

  @CreateDateColumn()
  createdAt: Date;
}

// ─── 10. PipelineRunEntity ────────────────────────────────────
@Entity('pipeline_runs')
@Index(['status'])
@Index(['startedAt'])
export class PipelineRunEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('int')
  runNumber: number;

  @Column('int', { default: 80 })
  minViralScore: number;

  @Column('simple-array')
  platforms: string[];

  @Column({ default: true })
  requiresApproval: boolean;

  @Column({ length: 50, nullable: true })
  currentStage: string;

  @Column({ length: 20, default: 'running' })
  status: string;

  @Column('int', { default: 0 })
  trendsFound: number;

  @Column('int', { default: 0 })
  videosGenerated: number;

  @Column('int', { default: 0 })
  videosPublished: number;

  @Column()
  startedAt: Date;

  @Column({ nullable: true })
  completedAt: Date;

  @Column('text', { nullable: true })
  error: string;

  @CreateDateColumn()
  createdAt: Date;
}
