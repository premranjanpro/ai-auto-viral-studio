/**
 * Instagram Platform Publisher
 * Uses Meta Graph API — Instagram Content Publishing
 * Requires: Instagram Professional Account + Facebook Page + Meta App
 * Docs: https://developers.facebook.com/docs/instagram-api/guides/content-publishing
 */

import axios from 'axios';
import fs from 'fs';
import FormData from 'form-data';
import { IPlatformPublisher, PublishPayload, PublishResult } from './index';

const GRAPH_URL = 'https://graph.facebook.com/v19.0';
const APP_ID     = process.env.META_APP_ID!;
const APP_SECRET = process.env.META_APP_SECRET!;

export class InstagramPlatform implements IPlatformPublisher {
  platform = 'instagram';

  async publish(payload: PublishPayload): Promise<PublishResult> {
    const token = await this.getToken(payload.accountId);
    const igUserId = await this.getIgUserId(token);

    // Step 1: Create a Reels container
    //   - video_url must be publicly accessible
    //   - In production, upload to CDN (Azure/S3) first
    const videoPublicUrl = await this.uploadToCdn(payload.videoPath);

    const containerRes = await axios.post(
      `${GRAPH_URL}/${igUserId}/media`,
      null,
      {
        params: {
          media_type:  'REELS',
          video_url:   videoPublicUrl,
          caption:     `${payload.title}\n\n${payload.description}\n\n${payload.hashtags.join(' ')}`.substring(0, 2200),
          share_to_feed: true,
          access_token: token,
        },
      }
    );

    const containerId = containerRes.data.id;

    // Step 2: Wait for video to finish processing (poll status)
    await this.waitForContainer(containerId, token);

    // Step 3: Publish the container
    const publishRes = await axios.post(
      `${GRAPH_URL}/${igUserId}/media_publish`,
      null,
      { params: { creation_id: containerId, access_token: token } }
    );

    const postId = publishRes.data.id;
    const url = `https://www.instagram.com/reel/${postId}/`;
    console.log(`[Instagram] Published Reel: ${url}`);
    return { platform: 'instagram', postId, url, publishedAt: new Date() };
  }

  private async waitForContainer(containerId: string, token: string): Promise<void> {
    for (let i = 0; i < 30; i++) {
      await new Promise(r => setTimeout(r, 5000));
      const res = await axios.get(`${GRAPH_URL}/${containerId}`, {
        params: { fields: 'status_code,status', access_token: token },
      });
      if (res.data.status_code === 'FINISHED') return;
      if (res.data.status_code === 'ERROR') throw new Error(`IG container error: ${res.data.status}`);
    }
    throw new Error('Instagram video processing timed out');
  }

  private async getIgUserId(token: string): Promise<string> {
    const res = await axios.get(`${GRAPH_URL}/me`, {
      params: { fields: 'id,instagram_business_account', access_token: token },
    });
    return res.data.instagram_business_account?.id;
  }

  /** Upload video to CDN and return public URL */
  private async uploadToCdn(filePath: string): Promise<string> {
    // In production: upload to Azure Blob or S3, return public URL
    // For local dev, return a placeholder
    console.log(`[Instagram] CDN upload for: ${filePath}`);
    return `https://yourdomain.com/media/${require('path').basename(filePath)}`;
  }

  async refreshToken(accountId: string): Promise<void> {
    // Long-lived token refresh
    console.log(`[Instagram] Refreshing token for ${accountId}`);
  }

  async getMetrics(postId: string): Promise<Record<string, number>> {
    return { views: 0, plays: 0, likes: 0, comments: 0, shares: 0, saves: 0 };
  }

  private async getToken(accountId: string): Promise<string> {
    return process.env.META_DEV_TOKEN || '';
  }
}
