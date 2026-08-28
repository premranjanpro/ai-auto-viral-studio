/**
 * ElevenLabs TTS Service
 * Converts script text to natural-sounding audio.
 */

import axios from 'axios';
import fs from 'fs';
import path from 'path';

const API_KEY  = process.env.ELEVENLABS_API_KEY!;
const BASE_URL = 'https://api.elevenlabs.io/v1';

export class ElevenLabsService {

  /**
   * Available voice IDs (preconfigured — user can add more in Settings)
   */
  static readonly VOICES = {
    adam:   '21m00Tcm4TlvDq8ikWAM',  // Deep male
    rachel: '21m00Tcm4TlvDq8ikWAM',  // Clear female
    josh:   'TxGEqnHWrfWFTfGW9XjX',  // Young male
    bella:  'EXAVITQu4vr4xnSDxMaL',  // Warm female
  };

  /**
   * Generate audio from text. Returns path to saved .mp3 file.
   */
  static async synthesize(
    text: string,
    voiceId: string,
    outputPath: string,
    options: { stability?: number; similarity?: number; speed?: number } = {}
  ): Promise<{ path: string; durationSeconds: number; sizeBytes: number }> {

    const response = await axios.post(
      `${BASE_URL}/text-to-speech/${voiceId}`,
      {
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability:        options.stability    ?? 0.5,
          similarity_boost: options.similarity   ?? 0.8,
          speed:            options.speed        ?? 1.0,
        },
      },
      {
        headers: {
          'xi-api-key': API_KEY,
          'Content-Type': 'application/json',
          'Accept': 'audio/mpeg',
        },
        responseType: 'arraybuffer',
        timeout: 60000,
      }
    );

    // Ensure output directory exists
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, Buffer.from(response.data));

    const stats = fs.statSync(outputPath);
    // Estimate duration: ~150 words/min average, 16kbps mp3
    const wordCount = text.split(/\s+/).length;
    const estimatedDuration = Math.ceil((wordCount / 150) * 60);

    console.log(`[ElevenLabs] TTS complete: ${outputPath} (${stats.size} bytes, ~${estimatedDuration}s)`);

    return {
      path: outputPath,
      durationSeconds: estimatedDuration,
      sizeBytes: stats.size,
    };
  }

  /**
   * Fetch available voices from ElevenLabs account
   */
  static async getVoices() {
    const res = await axios.get(`${BASE_URL}/voices`, {
      headers: { 'xi-api-key': API_KEY },
    });
    return res.data.voices;
  }
}
