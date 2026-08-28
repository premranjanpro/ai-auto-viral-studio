/**
 * YouTube Platform Publisher
 * Uses YouTube Data API v3 with OAuth 2.0
 */

import { google } from 'googleapis';
import fs from 'fs';
import { IPlatformPublisher, PublishPayload, PublishResult } from './index';
import AppDataSource from '@autoviral/core/config/database';
import { SocialAccountEntity } from '@autoviral/core/dal/entities/SocialAccount.entity';

export class YouTubePlatform implements IPlatformPublisher {
  platform = 'youtube';

  private getOAuth2Client(tokens: { access_token: string; refresh_token?: string }) {
    const oauth2 = new google.auth.OAuth2(
      process.env.YOUTUBE_CLIENT_ID,
      process.env.YOUTUBE_CLIENT_SECRET,
      process.env.YOUTUBE_REDIRECT_URI,
    );
    oauth2.setCredentials(tokens);
    return oauth2;
  }

  async publish(payload: PublishPayload): Promise<PublishResult> {
    // Fetch OAuth tokens from DB
    const repo = AppDataSource.getRepository(SocialAccountEntity);
    const account = await repo.findOneOrFail({ where: { id: payload.accountId } });

    // Auto-refresh if expired
    if (account.tokenExpiresAt && account.tokenExpiresAt < new Date()) {
      await this.refreshToken(payload.accountId);
    }

    const auth = this.getOAuth2Client({
      access_token:  account.accessToken,
      refresh_token: account.refreshToken,
    });

    const youtube = google.youtube({ version: 'v3', auth });

    // Upload video
    const res = await youtube.videos.insert({
      part: ['snippet', 'status'],
      requestBody: {
        snippet: {
          title:       payload.title.substring(0, 100),
          description: payload.description,
          tags:        payload.hashtags.map(h => h.replace('#', '')).slice(0, 30),
          categoryId:  '28', // Science & Technology
          defaultLanguage: 'en',
        },
        status: {
          privacyStatus:    payload.scheduledAt ? 'private' : 'public',
          publishAt:        payload.scheduledAt?.toISOString(),
          selfDeclaredMadeForKids: false,
        },
      },
      media: {
        body: fs.createReadStream(payload.videoPath),
      },
    }, {
      onUploadProgress: (evt) => {
        const pct = Math.round((evt.bytesRead / (fs.statSync(payload.videoPath).size)) * 100);
        console.log(`[YouTube] Upload: ${pct}%`);
      }
    });

    const videoId = res.data.id!;

    // Upload thumbnail if provided
    if (payload.thumbnailPath && fs.existsSync(payload.thumbnailPath)) {
      await youtube.thumbnails.set({
        videoId,
        media: { body: fs.createReadStream(payload.thumbnailPath) },
      });
    }

    const url = `https://www.youtube.com/shorts/${videoId}`;
    console.log(`[YouTube] Published: ${url}`);

    return { platform: 'youtube', postId: videoId, url, publishedAt: new Date() };
  }

  async refreshToken(accountId: string): Promise<void> {
    const repo = AppDataSource.getRepository(SocialAccountEntity);
    const account = await repo.findOneOrFail({ where: { id: accountId } });

    const auth = this.getOAuth2Client({ refresh_token: account.refreshToken });
    const { credentials } = await auth.refreshAccessToken();

    await repo.update(accountId, {
      accessToken: credentials.access_token!,
      tokenExpiresAt: new Date(credentials.expiry_date!),
    });
  }

  async getMetrics(postId: string): Promise<Record<string, number>> {
    // Placeholder — implement with YouTube Analytics API
    return { views: 0, likes: 0, comments: 0, shares: 0 };
  }
}
