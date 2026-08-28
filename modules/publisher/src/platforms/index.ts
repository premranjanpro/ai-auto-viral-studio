/**
 * Publisher Module — Platform abstraction
 * Each platform implements the same interface → swap in/out easily
 */

// ─── IPlatformPublisher Interface ─────────────────────────────
export interface PublishPayload {
  videoPath: string;           // Path to MP4 (platform-appropriate aspect ratio)
  title: string;
  description: string;
  hashtags: string[];
  thumbnailPath?: string;
  scheduledAt?: Date;          // null = now
  accountId: string;           // SocialAccount.id from DB
}

export interface PublishResult {
  platform: string;
  postId: string;
  url: string;
  publishedAt: Date;
}

export interface IPlatformPublisher {
  platform: string;
  publish(payload: PublishPayload): Promise<PublishResult>;
  refreshToken(accountId: string): Promise<void>;
  getMetrics(postId: string): Promise<Record<string, number>>;
}

// ─── Platform Registry (add new platforms here) ───────────────
import { YouTubePlatform }   from './YouTube.platform';
import { TikTokPlatform }    from './TikTok.platform';
import { InstagramPlatform } from './Instagram.platform';
import { FacebookPlatform }  from './Facebook.platform';

export const PlatformRegistry: Record<string, IPlatformPublisher> = {
  youtube:   new YouTubePlatform(),
  tiktok:    new TikTokPlatform(),
  instagram: new InstagramPlatform(),
  facebook:  new FacebookPlatform(),
};
