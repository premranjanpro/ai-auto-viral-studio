export class RenderWorker {
  static async processJob(jobData: any): Promise<{ success: boolean; outputPath: string }> {
    return {
      success: true,
      outputPath: './storage/videos/rendered_short.mp4'
    };
  }
}
