/**
 * Facebook Platform Publisher
 * Uses Meta Graph API — Pages Video Publishing
 * Requires: Facebook Page + Meta App with pages_manage_posts permission
 */

import axios from 'axios';
import fs from 'fs';
import { IPlatformPublisher, PublishPayload, PublishResult } from './index';

const GRAPH_URL = 'https://graph-video.facebook.com/v19.0';

export class FacebookPlatform implements IPlatformPublisher {
  platform = 'facebook';

  async publish(payload: PublishPayload): Promise<PublishResult> {
    const token   = await this.getToken(payload.accountId);
    const pageId  = process.env.FACEBOOK_PAGE_ID!;

    // Step 1: Initialize resumable video upload session
    const initRes = await axios.post(
      `${GRAPH_URL}/${pageId}/videos`,
      null,
      {
        params: {
          upload_phase: 'start',
          file_size:    fs.statSync(payload.videoPath).size,
          access_token: token,
        },
      }
    );

    const { upload_session_id, video_id, start_offset, end_offset } = initRes.data;

    // Step 2: Upload video chunks
    const videoBuffer = fs.readFileSync(payload.videoPath);
    const formData = new (require('form-data'))();
    formData.append('upload_phase', 'transfer');
    formData.append('upload_session_id', upload_session_id);
    formData.append('start_offset', '0');
    formData.append('video_file_chunk', videoBuffer, { filename: 'video.mp4' });

    await axios.post(
      `${GRAPH_URL}/${pageId}/videos`,
      formData,
      {
        params: { access_token: token },
        headers: formData.getHeaders(),
      }
    );

    // Step 3: Finish upload with metadata
    await axios.post(
      `${GRAPH_URL}/${pageId}/videos`,
      null,
      {
        params: {
          upload_phase:    'finish',
          upload_session_id,
          title:           payload.title.substring(0, 255),
          description:     `${payload.description}\n\n${payload.hashtags.join(' ')}`.substring(0, 63206),
          content_tags:    payload.hashtags.slice(0, 5).join(','),
          scheduled_publish_time: payload.scheduledAt
            ? Math.floor(payload.scheduledAt.getTime() / 1000)
            : undefined,
          published:       !payload.scheduledAt,
          access_token:    token,
        },
      }
    );

    const url = `https://www.facebook.com/watch/?v=${video_id}`;
    console.log(`[Facebook] Published: ${url}`);
    return { platform: 'facebook', postId: video_id, url, publishedAt: new Date() };
  }

  async refreshToken(accountId: string): Promise<void> {
    console.log(`[Facebook] Refreshing token for ${accountId}`);
    // Exchange short-lived → long-lived token via /oauth/access_token
  }

  async getMetrics(postId: string): Promise<Record<string, number>> {
    return { views: 0, minutes_viewed: 0, reactions: 0, comments: 0, shares: 0 };
  }

  private async getToken(accountId: string): Promise<string> {
    return process.env.META_DEV_TOKEN || '';
  }
}
