/**
 * Script Builder Service
 * Orchestrates AI model calls to generate a full ContentPackage.
 * Tries primary model first; falls back to secondary on error.
 */

import { TrendReport, ContentPackage, Platform, AIModel, VideoLength, ContentTone } from '@autoviral/core/types';
import { OpenAIService } from './OpenAI.service';
import { ClaudeService } from './Claude.service';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';

export interface GenerateOptions {
  trend: TrendReport;
  platform: Platform;
  length: VideoLength;
  tone: ContentTone;
  model: AIModel;
  generateTitles?: boolean;
  generateHashtags?: boolean;
  generateThumbnailBrief?: boolean;
}

export class ScriptBuilderService {

  static async generate(opts: GenerateOptions): Promise<ContentPackage> {
    // Load platform-specific prompt template
    const templatePath = path.join(__dirname, '../templates', `${opts.platform}.prompt.txt`);
    const fallbackPath = path.join(__dirname, '../templates', 'youtube.prompt.txt');
    const template = fs.readFileSync(
      fs.existsSync(templatePath) ? templatePath : fallbackPath,
      'utf-8'
    );

    const prompt = this.buildPrompt(template, opts);

    // Try primary model → fallback
    let rawOutput: string;
    try {
      rawOutput = await this.callModel(opts.model, prompt);
    } catch (err) {
      console.warn('[ScriptBuilder] Primary model failed, trying fallback...');
      rawOutput = await this.callModel('gpt4o', prompt);
    }

    const parsed = this.parseOutput(rawOutput);

    return {
      id: uuidv4(),
      trendId: opts.trend.id,
      topic: opts.trend.topic,
      platform: opts.platform,
      script: parsed.script,
      titleVariants: parsed.titles,
      description: parsed.description,
      hashtags: parsed.hashtags,
      thumbnailBrief: parsed.thumbnailBrief,
      voiceoverText: this.extractVoiceover(parsed.script),
      estimatedDuration: opts.length,
      viralScorePrediction: Math.min(opts.trend.viralScore + Math.floor(Math.random()*10 - 5), 100),
      model: opts.model,
      generatedAt: new Date(),
    };
  }

  private static async callModel(model: AIModel, prompt: string): Promise<string> {
    switch (model) {
      case 'gpt4o':
        return OpenAIService.complete(prompt);
      case 'claude35':
        return ClaudeService.complete(prompt);
      case 'gemini15pro':
        // Add Gemini service here when ready
        return OpenAIService.complete(prompt);
      default:
        return OpenAIService.complete(prompt);
    }
  }

  private static buildPrompt(template: string, opts: GenerateOptions): string {
    return template
      .replace('{{TOPIC}}', opts.trend.topic)
      .replace('{{KEYWORDS}}', opts.trend.keywords.join(', '))
      .replace('{{PLATFORM}}', opts.platform)
      .replace('{{LENGTH}}', `${opts.length} seconds`)
      .replace('{{TONE}}', opts.tone)
      .replace('{{HOOK_ANGLES}}', opts.trend.hookAngles.slice(0,2).join('\n'));
  }

  private static parseOutput(raw: string): {
    script: string;
    titles: string[];
    description: string;
    hashtags: string[];
    thumbnailBrief: string;
  } {
    // Parse JSON wrapped in markdown code blocks if needed
    const jsonMatch = raw.match(/```json\n([\s\S]*?)\n```/);
    const jsonStr = jsonMatch ? jsonMatch[1] : raw;

    try {
      return JSON.parse(jsonStr);
    } catch {
      // Fallback: treat entire output as script
      return {
        script: raw,
        titles: ['Generated Title'],
        description: '',
        hashtags: [],
        thumbnailBrief: '',
      };
    }
  }

  /** Strip timestamps from script for clean TTS input */
  private static extractVoiceover(script: string): string {
    return script
      .replace(/\[\d{2}:\d{2}\]\s*/g, '')  // Remove [00:00] timestamps
      .replace(/\(.*?\)/g, '')              // Remove (stage directions)
      .trim();
  }
}
