/**
 * Analytics Metrics Aggregation Service
 */
export class MetricsService {
  static calculateRetentionRate(views: number, completionCount: number): number {
    if (!views || views === 0) return 0;
    return Math.round((completionCount / views) * 100);
  }

  static calculateViralVelocity(initialViews: number, currentViews: number, hoursElapsed: number): number {
    if (hoursElapsed <= 0) return 0;
    return Math.round((currentViews - initialViews) / hoursElapsed);
  }
}
