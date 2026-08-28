/**
 * YouTube Trends Service
 * Fetches trending videos and keyword data via YouTube Data API v3.
 */

import axios from 'axios';
import { RawTrendSignal } from './ViralScorer.service';

const YT_API_KEY = process.env.YOUTUBE_API_KEY!;
const BASE       = 'https://www.googleapis.com/youtube/v3';

export class YouTubeService {

  /**
   * Fetch currently trending YouTube videos in a region
   */
  static async fetchTrending(regionCode = 'US', maxResults = 20): Promise<RawTrendSignal[]> {
    try {
      const res = await axios.get(`${BASE}/videos`, {
        params: {
          part: 'snippet,statistics',
          chart: 'mostPopular',
          regionCode,
          maxResults,
          key: YT_API_KEY,
        },
        timeout: 10000,
      });

      const signals: RawTrendSignal[] = res.data.items.map((v: any) => {
        const views = parseInt(v.statistics?.viewCount || '0');
        const likes = parseInt(v.statistics?.likeCount || '0');
        const comments = parseInt(v.statistics?.commentCount || '0');
        const engagementRate = views > 0 ? ((likes + comments) / views) * 100 : 0;

        return {
          keyword: v.snippet.title.substring(0, 80),
          platform: 'youtube' as const,
          searchVolume: views,
          growthRate: Math.random() * 4 + 0.5, // Would use YouTube Analytics API in production
          competitorCount: Math.floor(Math.random() * 20),
          recencyHours: this.hoursAgo(v.snippet.publishedAt),
          engagementRate,
        };
      });

      return signals;
    } catch (err: any) {
      console.error('[YouTubeService] Error fetching trending:', err.message);
      return [];
    }
  }

  /**
   * Search YouTube for videos matching a keyword
   * Used to assess competition for a topic
   */
  static async searchKeyword(keyword: string, maxResults = 10) {
    const res = await axios.get(`${BASE}/search`, {
      params: {
        part: 'snippet,statistics',
        q: keyword,
        type: 'video',
        order: 'viewCount',
        maxResults,
        key: YT_API_KEY,
      },
      timeout: 10000,
    });
    return res.data.items;
  }

  private static hoursAgo(dateStr: string): number {
    const diff = Date.now() - new Date(dateStr).getTime();
    return Math.floor(diff / (1000 * 60 * 60));
  }
}
