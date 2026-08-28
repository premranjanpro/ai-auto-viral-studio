/**
 * FFmpeg Assembly Service
 * Merges audio + video clips + captions + music into final MP4.
 * Uses fluent-ffmpeg for clean, readable pipeline definition.
 */

import ffmpeg from 'fluent-ffmpeg';
import path from 'path';
import fs from 'fs';

export interface AssemblyOptions {
  audioPath: string;           // TTS audio file
  videoPaths: string[];        // AI-generated video clips (in order)
  captionsPath?: string;       // .SRT caption file
  musicPath?: string;          // Background music file
  musicVolume?: number;        // 0-1 (0.2 = 20%)
  outputPath: string;
  format: '16:9' | '9:16' | '1:1';
  resolution?: { w: number; h: number };
}

const RESOLUTIONS = {
  '16:9': { w: 1920, h: 1080 },
  '9:16': { w: 1080, h: 1920 },
  '1:1':  { w: 1080, h: 1080 },
};

export class FFmpegService {

  /**
   * Assemble final video from all components.
   */
  static async assemble(opts: AssemblyOptions): Promise<string> {
    const res = opts.resolution || RESOLUTIONS[opts.format];
    fs.mkdirSync(path.dirname(opts.outputPath), { recursive: true });

    // 1. Concatenate video clips into one
    const concatPath = opts.outputPath.replace('.mp4', '_concat.mp4');
    await this.concatenateClips(opts.videoPaths, concatPath, res);

    // 2. Merge with TTS audio + background music
    const mergedPath = opts.outputPath.replace('.mp4', '_merged.mp4');
    await this.mergeAudio(concatPath, opts.audioPath, opts.musicPath, opts.musicVolume || 0.2, mergedPath);

    // 3. Burn in captions if provided
    if (opts.captionsPath && fs.existsSync(opts.captionsPath)) {
      await this.burnCaptions(mergedPath, opts.captionsPath, opts.outputPath);
    } else {
      fs.renameSync(mergedPath, opts.outputPath);
    }

    // Cleanup temp files
    [concatPath, mergedPath].forEach(f => { try { fs.unlinkSync(f); } catch {} });

    console.log(`[FFmpeg] Final video: ${opts.outputPath}`);
    return opts.outputPath;
  }

  private static concatenateClips(
    paths: string[],
    outputPath: string,
    res: { w: number; h: number }
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      // Create concat list file
      const listPath = outputPath + '.txt';
      fs.writeFileSync(listPath, paths.map(p => `file '${p}'`).join('\n'));

      ffmpeg()
        .input(listPath)
        .inputOptions(['-f concat', '-safe 0'])
        .videoFilter(`scale=${res.w}:${res.h}:force_original_aspect_ratio=decrease,pad=${res.w}:${res.h}:(ow-iw)/2:(oh-ih)/2`)
        .videoCodec('libx264')
        .addOptions(['-crf 23', '-preset fast'])
        .outputOptions(['-an']) // No audio in clip concat
        .output(outputPath)
        .on('end', () => { fs.unlinkSync(listPath); resolve(); })
        .on('error', reject)
        .run();
    });
  }

  private static mergeAudio(
    videoPath: string,
    audioPath: string,
    musicPath: string | undefined,
    musicVolume: number,
    outputPath: string
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      let cmd = ffmpeg().input(videoPath).input(audioPath);

      if (musicPath && fs.existsSync(musicPath)) {
        cmd = cmd
          .input(musicPath)
          .complexFilter([
            `[1:a]volume=1.0[tts]`,
            `[2:a]volume=${musicVolume}[music]`,
            `[tts][music]amix=inputs=2:duration=first[audio]`,
          ])
          .outputOption('-map 0:v')
          .outputOption('-map [audio]');
      } else {
        cmd = cmd.outputOption('-map 0:v').outputOption('-map 1:a');
      }

      cmd
        .videoCodec('copy')
        .audioCodec('aac')
        .output(outputPath)
        .on('end', resolve)
        .on('error', reject)
        .run();
    });
  }

  private static burnCaptions(
    videoPath: string,
    captionsPath: string,
    outputPath: string
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      ffmpeg(videoPath)
        .videoFilter(`subtitles='${captionsPath.replace(/\\/g, '/')}':force_style='FontName=Inter,FontSize=18,PrimaryColour=&Hffffff,OutlineColour=&H000000,Outline=2,Bold=1,Alignment=2'`)
        .videoCodec('libx264')
        .addOptions(['-crf 23', '-preset fast'])
        .audioCodec('copy')
        .output(outputPath)
        .on('end', resolve)
        .on('error', reject)
        .run();
    });
  }

  /**
   * Generate a thumbnail from video at a specific timestamp
   */
  static async generateThumbnail(videoPath: string, outputPath: string, timeSeconds = 5): Promise<string> {
    return new Promise((resolve, reject) => {
      ffmpeg(videoPath)
        .screenshots({
          count: 1,
          timemarks: [`${timeSeconds}`],
          filename: path.basename(outputPath),
          folder: path.dirname(outputPath),
          size: '1920x1080',
        })
        .on('end', () => resolve(outputPath))
        .on('error', reject);
    });
  }
}
