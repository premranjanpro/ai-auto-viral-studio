/**
 * Viral Scorer Service
 * Combines signals from multiple platforms and produces a 0-100 viral score.
 */

import { TrendReport, Platform } from '@autoviral/core/types';

export interface RawTrendSignal {
  keyword: string;
  platform: Platform;
  searchVolume: number;
  growthRate: number;          // e.g. 3.4 = +340%
  competitorCount: number;
  recencyHours: number;        // hours since trend started
  engagementRate?: number;     // avg engagement of top posts
}

export class ViralScorerService {

  /**
   * Calculate a viral score (0-100) from raw signals.
   * Weights are tuned from historical performance data.
   */
  static score(signal: RawTrendSignal): number {
    const weights = {
      growth:      0.35,   // Growth rate is the strongest signal
      volume:      0.25,   // Absolute volume shows demand
      competition: 0.20,   // Lower competition = better opportunity
      recency:     0.12,   // Fresh trends score higher
      engagement:  0.08,   // Engagement rate of top posts
    };

    // Normalize each signal to 0-100
    const growthScore      = Math.min(signal.growthRate * 20, 100);
    const volumeScore      = Math.min(Math.log10(signal.searchVolume + 1) * 15, 100);
    const competitionScore = Math.max(100 - signal.competitorCount * 5, 0);
    const recencyScore     = Math.max(100 - signal.recencyHours * 2, 0);
    const engagementScore  = Math.min((signal.engagementRate || 5) * 10, 100);

    const raw =
      growthScore      * weights.growth +
      volumeScore      * weights.volume +
      competitionScore * weights.competition +
      recencyScore     * weights.recency +
      engagementScore  * weights.engagement;

    return Math.round(Math.min(Math.max(raw, 0), 100));
  }

  /**
   * Determine competition level from competitor count
   */
  static competitionLevel(count: number): 'Low' | 'Medium' | 'High' {
    if (count < 5)  return 'Low';
    if (count < 15) return 'Medium';
    return 'High';
  }

  /**
   * Generate hook angles for a trend keyword using pattern templates
   */
  static generateHookAngles(keyword: string): string[] {
    return [
      `"Most people don't know this about ${keyword}..."`,
      `"I tested every ${keyword} tool — here's the truth"`,
      `"${keyword} changed my life in 30 days. Here's exactly how"`,
      `"The ${keyword} secret nobody is talking about"`,
      `"Stop doing ${keyword} wrong — do this instead"`,
    ];
  }

  /**
   * Convert raw signals array → ranked TrendReport array
   */
  static rankSignals(signals: RawTrendSignal[]): Partial<TrendReport>[] {
    return signals
      .map(s => ({
        topic: s.keyword,
        platforms: [s.platform],
        viralScore: this.score(s),
        competition: this.competitionLevel(s.competitorCount),
        hookAngles: this.generateHookAngles(s.keyword),
        bestPlatform: s.platform,
        scannedAt: new Date(),
      }))
      .sort((a, b) => (b.viralScore || 0) - (a.viralScore || 0));
  }
}
