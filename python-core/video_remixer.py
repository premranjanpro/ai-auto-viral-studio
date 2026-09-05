"""
🎬 AI-AutoViral-Studio: Video Remix Engine
Downloads a video from any URL (YouTube, Instagram, direct MP4),
then remixes it: change music, add AI captions, change speed & style.
Requires: yt-dlp, moviepy, edge-tts, Pillow
"""

import os
import sys
import time
import asyncio
import subprocess
import tempfile
from typing import Optional, Dict, Any
from io import BytesIO

# Safe console encoding for Windows
if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

try:
    from PIL import Image, ImageDraw, ImageFont
    import numpy as np
except ImportError:
    print("[Remixer] Pillow/numpy not found. Run: pip install Pillow numpy")

try:
    from moviepy.editor import (
        VideoFileClip, AudioFileClip, CompositeVideoClip,
        CompositeAudioClip, TextClip, ImageClip, afx, vfx, concatenate_videoclips
    )
    MOVIEPY_OK = True
except ImportError:
    print("[Remixer] moviepy not found. Run: pip install moviepy")
    MOVIEPY_OK = False

try:
    import edge_tts
    EDGE_TTS_OK = True
except ImportError:
    print("[Remixer] edge-tts not found. Run: pip install edge-tts")
    EDGE_TTS_OK = False


class VideoRemixer:
    """
    Full pipeline:
      1. Download video from URL (yt-dlp or direct HTTP)
      2. Extract audio track
      3. Replace/mix audio with AI voice or new music
      4. Apply visual filters (speed, brightness, crop to 9:16)
      5. Burn animated captions on top
      6. Export final remixed MP4
    """

    MUSIC_TRACKS = {
        "lofi":       [262, 330, 392, 523],
        "upbeat":     [392, 494, 587, 698],
        "dramatic":   [220, 277, 330, 415],
        "bollywood":  [294, 370, 440, 587],
        "comedy":     [440, 554, 659, 880],
        "horror":     [110, 130, 155, 185],
    }

    VOICES = {
        "hindi_male":    "hi-IN-MadhurNeural",
        "hindi_female":  "hi-IN-SwaraNeural",
        "english_male":  "en-US-GuyNeural",
        "english_female":"en-US-JennyNeural",
        "punjabi":       "pa-IN-OjasNeural",
    }

    def __init__(self, output_dir: str = "./storage/remixed"):
        self.output_dir = output_dir
        os.makedirs(output_dir, exist_ok=True)
        self.temp_dir = os.path.join(output_dir, "temp")
        os.makedirs(self.temp_dir, exist_ok=True)

    # ─── STEP 1: Download Video ──────────────────────────────────
    def download_video(self, url: str) -> Optional[str]:
        """Download video using yt-dlp (YouTube, Instagram, TikTok, direct URL)."""
        out_path = os.path.join(self.temp_dir, f"source_{int(time.time())}.mp4")

        # Try yt-dlp first (handles YouTube, Instagram, TikTok, etc.)
        try:
            print(f"[Remixer] Downloading video from: {url[:60]}...")
            result = subprocess.run(
                ["yt-dlp", "-f", "bestvideo[ext=mp4]+bestaudio[ext=m4a]/mp4",
                 "--merge-output-format", "mp4",
                 "--no-playlist",
                 "-o", out_path, url],
                capture_output=True, text=True, timeout=120
            )
            if result.returncode == 0 and os.path.exists(out_path):
                print(f"[Remixer] Downloaded via yt-dlp: {os.path.getsize(out_path)//1024}KB")
                return out_path
            else:
                print(f"[Remixer] yt-dlp error: {result.stderr[:200]}")
        except FileNotFoundError:
            print("[Remixer] yt-dlp not installed. Run: pip install yt-dlp")
        except subprocess.TimeoutExpired:
            print("[Remixer] Download timed out (>2 min)")
        except Exception as e:
            print(f"[Remixer] yt-dlp failed: {e}")

        # Fallback: direct HTTP download for .mp4 links
        if url.lower().endswith(".mp4") or "googlevideo" in url or "fbcdn" in url:
            try:
                import requests
                print(f"[Remixer] Trying direct HTTP download...")
                r = requests.get(url, timeout=60, stream=True)
                if r.status_code == 200:
                    with open(out_path, "wb") as f:
                        for chunk in r.iter_content(chunk_size=8192):
                            f.write(chunk)
                    print(f"[Remixer] Direct download: {os.path.getsize(out_path)//1024}KB")
                    return out_path
            except Exception as e:
                print(f"[Remixer] Direct download failed: {e}")

        return None

    # ─── STEP 2: Generate AI Voice-Over ──────────────────────────
    async def _gen_voice(self, text: str, voice_key: str, out_path: str):
        """Generate AI voice using Edge-TTS (free, no API key needed)."""
        voice = self.VOICES.get(voice_key, self.VOICES["hindi_male"])
        communicate = edge_tts.Communicate(text, voice)
        await communicate.save(out_path)

    def generate_voiceover(self, text: str, voice_key: str = "hindi_male") -> Optional[str]:
        """Sync wrapper for Edge-TTS voice generation."""
        if not EDGE_TTS_OK:
            print("[Remixer] edge-tts not available")
            return None
        audio_path = os.path.join(self.temp_dir, f"voice_{int(time.time())}.mp3")
        try:
            asyncio.run(self._gen_voice(text, voice_key, audio_path))
            if os.path.exists(audio_path):
                print(f"[Remixer] Voice generated: {os.path.getsize(audio_path)//1024}KB")
                return audio_path
        except Exception as e:
            print(f"[Remixer] Voice gen error: {e}")
        return None

    # ─── STEP 3: Generate Synthetic Music Track ───────────────────
    def generate_music(self, style: str = "lofi", duration: float = 60.0) -> Optional[str]:
        """Generate synthetic background music using numpy sine waves."""
        try:
            import numpy as np
            from pydub import AudioSegment
            sample_rate = 44100
            t = np.linspace(0, duration, int(sample_rate * duration), False)
            freqs = self.MUSIC_TRACKS.get(style, self.MUSIC_TRACKS["lofi"])

            # Mix chord tones with gentle amplitude envelope
            wave = np.zeros_like(t)
            for i, freq in enumerate(freqs):
                amp = 0.15 / (i + 1)
                wave += amp * np.sin(2 * np.pi * freq * t)

            # Gentle fade in/out
            fade_samples = int(sample_rate * 2)
            wave[:fade_samples] *= np.linspace(0, 1, fade_samples)
            wave[-fade_samples:] *= np.linspace(1, 0, fade_samples)

            # Normalize to 16-bit
            wave = (wave * 32767 / max(np.max(np.abs(wave)), 0.001)).astype(np.int16)
            stereo = np.column_stack([wave, wave])

            audio_seg = AudioSegment(
                stereo.tobytes(), frame_rate=sample_rate,
                sample_width=2, channels=2
            )
            out_path = os.path.join(self.temp_dir, f"music_{style}_{int(time.time())}.mp3")
            audio_seg.export(out_path, format="mp3", bitrate="128k")
            print(f"[Remixer] Music generated ({style}): {os.path.getsize(out_path)//1024}KB")
            return out_path
        except Exception as e:
            print(f"[Remixer] Music gen error (install pydub + numpy): {e}")
            return None

    # ─── STEP 4: Add Animated Caption Overlay ────────────────────
    def _add_caption_frame(self, frame: np.ndarray, text: str, color=(255, 220, 0)) -> np.ndarray:
        """Burn animated caption text onto a video frame (NumPy array)."""
        try:
            img = Image.fromarray(frame)
            draw = ImageDraw.Draw(img)
            w, h = img.size

            # Font
            font_candidates = [
                "C:\\Windows\\Fonts\\impact.ttf",
                "C:\\Windows\\Fonts\\arialbd.ttf",
                "C:\\Windows\\Fonts\\segoeuib.ttf",
            ]
            font = None
            for fc in font_candidates:
                if os.path.exists(fc):
                    try:
                        font = ImageFont.truetype(fc, max(36, h // 18))
                        break
                    except Exception:
                        continue
            if font is None:
                font = ImageFont.load_default()

            # Word wrap
            words = text.split()
            lines = []
            line = ""
            for word in words:
                test = line + (" " if line else "") + word
                bbox = draw.textbbox((0, 0), test, font=font)
                if bbox[2] > w * 0.85 and line:
                    lines.append(line)
                    line = word
                else:
                    line = test
            if line:
                lines.append(line)

            # Draw each line with black outline
            total_text_h = len(lines) * (draw.textbbox((0,0), "A", font=font)[3] + 8)
            y = h - total_text_h - int(h * 0.08)

            for ln in lines:
                bbox = draw.textbbox((0, 0), ln, font=font)
                lw = bbox[2] - bbox[0]
                x = (w - lw) // 2

                # Black stroke
                for dx in [-2, 0, 2]:
                    for dy in [-2, 0, 2]:
                        draw.text((x + dx, y + dy), ln, font=font, fill=(0, 0, 0))
                # Main color
                draw.text((x, y), ln, font=font, fill=color)
                y += bbox[3] + 8

            return np.array(img)
        except Exception as e:
            print(f"[Caption] Frame annotation error: {e}")
            return frame

    # ─── STEP 5: Master Remix Function ───────────────────────────
    def remix(
        self,
        source_path: str,
        output_name: str = "remixed_video",
        caption_text: str = "",
        voice_text: str = "",
        voice_key: str = "hindi_male",
        music_style: str = "lofi",
        music_volume: float = 0.25,
        original_audio_volume: float = 0.0,  # 0.0 = mute original, 1.0 = keep full
        speed: float = 1.0,
        crop_916: bool = True,
        brightness: float = 1.05,
    ) -> Dict[str, Any]:
        """
        Main remix function:
        - Loads source video
        - Optionally mutes/reduces original audio
        - Adds AI voice overlay
        - Adds background music
        - Burns captions
        - Crops to 9:16 vertical
        - Exports final MP4
        """
        if not MOVIEPY_OK:
            return {"success": False, "error": "moviepy not installed. Run: pip install moviepy"}

        print("\n" + "═" * 60)
        print(" [REMIXER] Starting Video Remix Pipeline")
        print("═" * 60)

        try:
            # Load source video
            print(f"[Remixer] Loading source: {source_path}")
            clip = VideoFileClip(source_path)
            duration = clip.duration
            print(f"[Remixer] Source: {clip.w}x{clip.h}, {duration:.1f}s")

            # Speed adjustment
            if speed != 1.0:
                clip = clip.fx(vfx.speedx, speed)
                duration = clip.duration
                print(f"[Remixer] Speed {speed}x applied → new duration: {duration:.1f}s")

            # Crop to 9:16 vertical if requested
            if crop_916:
                target_w = clip.w
                target_h = int(clip.w * 16 / 9)
                if target_h > clip.h:
                    # pillarbox: video is already taller
                    target_h = clip.h
                    target_w = int(clip.h * 9 / 16)
                x1 = (clip.w - target_w) // 2
                y1 = (clip.h - target_h) // 2
                clip = clip.crop(x1=x1, y1=y1, x2=x1+target_w, y2=y1+target_h)
                clip = clip.resize((1080, 1920))
                print(f"[Remixer] Cropped to 9:16 (1080x1920)")

            # Brightness boost
            if brightness != 1.0:
                clip = clip.fx(vfx.colorx, brightness)

            # Burn caption overlay on every frame
            if caption_text:
                print(f"[Remixer] Burning caption: '{caption_text[:40]}...'")
                words = caption_text.split()
                chunk_size = 6
                chunks = [" ".join(words[i:i+chunk_size]) for i in range(0, len(words), chunk_size)]
                chunk_dur = duration / max(len(chunks), 1)

                def caption_frame(get_frame, t):
                    frame = get_frame(t)
                    chunk_idx = min(int(t / chunk_dur), len(chunks) - 1)
                    return self._add_caption_frame(frame, chunks[chunk_idx])

                clip = clip.fl(caption_frame, apply_to=["mask"])
                # Use fl_image for simpler application
                def make_captioned(t):
                    frame = clip.get_frame(t)
                    chunk_idx = min(int(t / chunk_dur), len(chunks) - 1)
                    return self._add_caption_frame(frame, chunks[chunk_idx])

                clip = clip.fl(lambda gf, t: self._add_caption_frame(gf(t), chunks[min(int(t / chunk_dur), len(chunks) - 1)]))

            # Reduce/mute original audio
            if clip.audio and original_audio_volume < 1.0:
                if original_audio_volume <= 0.0:
                    clip = clip.without_audio()
                    print("[Remixer] Original audio muted")
                else:
                    clip = clip.set_audio(clip.audio.fx(afx.volumex, original_audio_volume))
                    print(f"[Remixer] Original audio reduced to {int(original_audio_volume*100)}%")

            # Build audio layers
            audio_layers = []
            if clip.audio:
                audio_layers.append(clip.audio)

            # AI Voice-Over
            if voice_text and EDGE_TTS_OK:
                voice_path = self.generate_voiceover(voice_text, voice_key)
                if voice_path and os.path.exists(voice_path):
                    try:
                        voice_clip = AudioFileClip(voice_path).subclip(0, min(duration, AudioFileClip(voice_path).duration))
                        voice_clip = voice_clip.fx(afx.volumex, 1.0)
                        audio_layers.append(voice_clip)
                        print("[Remixer] AI voice-over added")
                    except Exception as e:
                        print(f"[Remixer] Voice overlay error: {e}")

            # Background Music
            if music_style and music_volume > 0:
                music_path = self.generate_music(music_style, duration + 2)
                if music_path and os.path.exists(music_path):
                    try:
                        music_clip = AudioFileClip(music_path).subclip(0, duration)
                        music_clip = music_clip.fx(afx.volumex, music_volume)
                        audio_layers.append(music_clip)
                        print(f"[Remixer] Background music added ({music_style}, vol={music_volume})")
                    except Exception as e:
                        print(f"[Remixer] Music overlay error: {e}")

            # Combine audio layers
            if len(audio_layers) > 1:
                final_audio = CompositeAudioClip(audio_layers)
                clip = clip.set_audio(final_audio)
            elif len(audio_layers) == 1:
                clip = clip.set_audio(audio_layers[0])

            # Export
            ts = int(time.time())
            out_filename = f"{output_name}_{ts}.mp4"
            out_path = os.path.join(self.output_dir, out_filename)

            print(f"[Remixer] Exporting to: {out_path}")
            clip.write_videofile(
                out_path,
                codec="libx264",
                audio_codec="aac",
                fps=30,
                preset="fast",
                logger=None,
            )
            clip.close()

            size_mb = os.path.getsize(out_path) / (1024 * 1024)
            print(f"\n[Remixer] SUCCESS! Remixed video: {out_path}")
            print(f"[Remixer] File size: {size_mb:.1f} MB")

            return {
                "success": True,
                "output_path": out_path,
                "output_filename": out_filename,
                "size_mb": round(size_mb, 2),
                "duration": round(duration, 1),
                "resolution": "1080x1920",
                "format": "mp4",
                "changes": {
                    "audio_changed": len(audio_layers) > 0,
                    "voice_added": bool(voice_text),
                    "music_style": music_style,
                    "caption_burned": bool(caption_text),
                    "speed": speed,
                    "cropped_916": crop_916,
                }
            }

        except Exception as e:
            print(f"[Remixer] Fatal error: {e}")
            return {"success": False, "error": str(e)}


# ─── CLI Entry Point ──────────────────────────────────────────────
if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="AI Video Remixer")
    parser.add_argument("--url",     required=True,  help="Source video URL (YouTube, Instagram, direct MP4)")
    parser.add_argument("--caption", default="",     help="Caption text to burn on video")
    parser.add_argument("--voice",   default="",     help="AI voice-over script text")
    parser.add_argument("--voice-key", default="hindi_male", help="Voice: hindi_male, hindi_female, english_male, english_female")
    parser.add_argument("--music",   default="lofi", help="Music style: lofi, upbeat, dramatic, bollywood, comedy, horror")
    parser.add_argument("--music-vol", type=float, default=0.25, help="Music volume 0.0-1.0")
    parser.add_argument("--orig-vol",  type=float, default=0.0,  help="Original audio volume 0.0=mute, 1.0=keep")
    parser.add_argument("--speed",   type=float, default=1.0,    help="Speed multiplier (e.g. 1.2 = 20% faster)")
    parser.add_argument("--no-crop", action="store_true",        help="Skip 9:16 crop")
    parser.add_argument("--name",    default="remixed_video",    help="Output filename prefix")
    parser.add_argument("--output",  default="./storage/remixed", help="Output directory")
    args = parser.parse_args()

    remixer = VideoRemixer(output_dir=args.output)

    # Step 1: Download
    source = remixer.download_video(args.url)
    if not source:
        print("\n[ERROR] Could not download video. Check URL or install yt-dlp: pip install yt-dlp")
        sys.exit(1)

    # Step 2: Remix
    result = remixer.remix(
        source_path=source,
        output_name=args.name,
        caption_text=args.caption,
        voice_text=args.voice,
        voice_key=args.voice_key,
        music_style=args.music,
        music_volume=args.music_vol,
        original_audio_volume=args.orig_vol,
        speed=args.speed,
        crop_916=not args.no_crop,
    )

    if result["success"]:
        print(f"\n✅ DONE! Video saved to: {result['output_path']}")
        print(f"   Size: {result['size_mb']} MB | Duration: {result['duration']}s")
    else:
        print(f"\n❌ FAILED: {result.get('error')}")
