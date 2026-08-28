/**
 * TikTok Platform Publisher
 * Uses TikTok Content Posting API v2
 * NOTE: Requires app approval from TikTok (takes 1-4 weeks)
 * Docs: https://developers.tiktok.com/doc/content-posting-api-get-started
 */

import axios from 'axios';
import fs from 'fs';
import { IPlatformPublisher, PublishPayload, PublishResult } from './index';

const CLIENT_KEY    = process.env.TIKTOK_CLIENT_KEY!;
const CLIENT_SECRET = process.env.TIKTOK_CLIENT_SECRET!;
const REDIRECT_URI  = process.env.TIKTOK_REDIRECT_URI!;

export class TikTokPlatform implements IPlatformPublisher {
  platform = 'tiktok';

  async publish(payload: PublishPayload): Promise<PublishResult> {
    // Step 1: Get access token for this account from DB
    const token = await this.getToken(payload.accountId);

    const fileSize = fs.statSync(payload.videoPath).size;

    // Step 2: Initialize upload
    const initRes = await axios.post(
      'https://open.tiktokapis.com/v2/post/publish/video/init/',
      {
        post_info: {
          title:               payload.title.substring(0, 150),
          privacy_level:       'PUBLIC_TO_EVERYONE',
          disable_duet:        false,
          disable_comment:     false,
          disable_stitch:      false,
          video_cover_timestamp_ms: 1000,
        },
        source_info: {
          source:          'FILE_UPLOAD',
          video_size:      fileSize,
          chunk_size:      fileSize,
          total_chunk_count: 1,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }
    );

    const { publish_id, upload_url } = initRes.data.data;

    // Step 3: Upload video binary
    const videoBuffer = fs.readFileSync(payload.videoPath);
    await axios.put(upload_url, videoBuffer, {
      headers: {
        'Content-Range': `bytes 0-${fileSize - 1}/${fileSize}`,
        'Content-Type':  'video/mp4',
      },
    });

    // Step 4: Poll for completion (TikTok processes async)
    let postId = '';
    for (let i = 0; i < 20; i++) {
      await new Promise(r => setTimeout(r, 5000));
      const statusRes = await axios.post(
        'https://open.tiktokapis.com/v2/post/publish/status/fetch/',
        { publish_id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const { status, publicaly_available_post_id } = statusRes.data.data;
      if (status === 'PUBLISH_COMPLETE') {
        postId = publicaly_available_post_id?.[0] || publish_id;
        break;
      }
      if (status === 'FAILED') throw new Error('TikTok upload failed');
    }

    const url = `https://www.tiktok.com/@${payload.accountId}/video/${postId}`;
    console.log(`[TikTok] Published: ${url}`);
    return { platform: 'tiktok', postId, url, publishedAt: new Date() };
  }

  async refreshToken(accountId: string): Promise<void> {
    // OAuth refresh flow
    console.log(`[TikTok] Refreshing token for account ${accountId}`);
    // Implementation: fetch refresh token from DB, call TikTok OAuth endpoint
  }

  async getMetrics(postId: string): Promise<Record<string, number>> {
    // TikTok Research API for video metrics
    return { views: 0, likes: 0, comments: 0, shares: 0 };
  }

  private async getToken(accountId: string): Promise<string> {
    // TODO: Fetch from DB (SocialAccountEntity)
    return process.env.TIKTOK_DEV_TOKEN || '';
  }
}
