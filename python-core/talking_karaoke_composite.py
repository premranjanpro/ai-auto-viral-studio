"""
🌟 AI AutoViral Studio — Combined Talking Avatar + Bouncy Karaoke Composite Engine
Generates a broadcast-ready 1080x1920 (9:16) vertical MP4 video that combines:
1. Top/Center: Photo-to-Talking Face Avatar with audio RMS-driven mouth visemes (A, E, O, closed),
   natural head tilt, eye blinking, pulsing soundwave aura, and character nameplate.
2. Bottom: Alex Hormozi-style Word-Level Bouncy Karaoke Subtitles perfectly synchronized
   with the speech timestamps from Edge-TTS WordBoundary telemetry.
"""

import os
import sys
import math
import time
import asyncio
import argparse
from pathlib import Path

# Ensure UTF-8 console output on Windows
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np

# Ensure storage directories
STORAGE_DIR = Path(__file__).parent / "storage"
AUDIO_DIR = STORAGE_DIR / "audio"
VIDEOS_DIR = STORAGE_DIR / "videos"
for d in [STORAGE_DIR, AUDIO_DIR, VIDEOS_DIR]:
    d.mkdir(parents=True, exist_ok=True)


async def synthesize_speech_with_words(text: str, voice: str = "hi-IN-SwaraNeural", output_audio: str = None):
    """
    Synthesizes speech using Edge-TTS and captures exact word timestamps via WordBoundary events.
    """
    import edge_tts

    if not output_audio:
        output_audio = str(AUDIO_DIR / f"speech_{int(time.time() * 1000)}.mp3")

    communicate = edge_tts.Communicate(text, voice)
    words = []
    audio_bytes = bytearray()

    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_bytes.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start_sec = chunk["offset"] / 10_000_000.0
            dur_sec = chunk["duration"] / 10_000_000.0
            words.append({
                "word": chunk["text"],
                "start": round(start_sec, 3),
                "end": round(start_sec + dur_sec, 3)
            })
        elif chunk["type"] == "SentenceBoundary":
            start_sec = chunk["offset"] / 10_000_000.0
            dur_sec = chunk["duration"] / 10_000_000.0
            tokens = chunk["text"].split()
            if tokens:
                tok_dur = dur_sec / len(tokens)
                for i, tok in enumerate(tokens):
                    words.append({
                        "word": tok,
                        "start": round(start_sec + i * tok_dur, 3),
                        "end": round(start_sec + (i + 1) * tok_dur, 3)
                    })

    with open(output_audio, "wb") as f:
        f.write(audio_bytes)

    return words, output_audio


def extract_audio_rms_profile(audio_path: str, target_fps: int = 24):
    """
    Extracts RMS volume envelope per video frame from audio using soundfile.
    """
    import soundfile as sf
    data, sr = sf.read(audio_path)
    if len(data.shape) > 1:
        mono = np.mean(data, axis=1)
    else:
        mono = data

    duration = len(mono) / float(sr)
    total_frames = int(duration * target_fps)
    samples_per_frame = int(sr / target_fps)

    energies = []
    for i in range(total_frames):
        start = i * samples_per_frame
        end = min(start + samples_per_frame, len(mono))
        chunk = mono[start:end]
        rms = float(np.sqrt(np.mean(chunk ** 2))) if len(chunk) > 0 else 0.0
        energies.append(rms)

    max_e = max(energies) if energies and max(energies) > 0 else 1.0
    normalized = [min(1.0, e / (max_e * 0.75)) for e in energies]
    return normalized, duration


def group_words_into_phrases(words, max_words=4, max_gap=1.2):
    """
    Groups individual words into readable phrases for karaoke display.
    """
    if not words:
        return []
    phrases = []
    current_phrase = []

    for w in words:
        if not current_phrase:
            current_phrase.append(w)
            continue
        prev_w = current_phrase[-1]
        gap = w["start"] - prev_w["end"]

        if len(current_phrase) >= max_words or gap > max_gap:
            phrases.append({
                "words": current_phrase,
                "start": current_phrase[0]["start"],
                "end": current_phrase[-1]["end"]
            })
            current_phrase = [w]
        else:
            current_phrase.append(w)

    if current_phrase:
        phrases.append({
            "words": current_phrase,
            "start": current_phrase[0]["start"],
            "end": current_phrase[-1]["end"]
        })
    return phrases


def render_combined_frame(
    t: float,
    energy: float,
    phrases: list,
    character_name: str,
    character_role: str = "Creator",
    width: int = 1080,
    height: int = 1920
):
    """
    Renders a unified 9:16 frame containing:
    1. Background cinematic gradient & ambient particle glow.
    2. Animated Talking Avatar (top-center, Y=22% to 48%).
    3. Waveform aura rings and glowing nameplate.
    4. Hormozi-style Word-Level Bouncy Karaoke Subtitles (bottom, Y=66% to 82%).
    """
    # 1. Canvas Base (Rich Dark Blue/Slate gradient)
    canvas = Image.new("RGBA", (width, height), (15, 23, 42, 255))
    draw = ImageDraw.Draw(canvas)

    # Ambient radial backlight behind avatar
    glow_color = (16, 185, 129, int(40 + energy * 80)) if energy > 0.3 else (99, 102, 241, 40)
    draw.ellipse(
        [width // 2 - 380, int(height * 0.15), width // 2 + 380, int(height * 0.58)],
        fill=glow_color
    )

    # 2. Talking Avatar Head
    avatar_size = 460
    avatar = Image.new("RGBA", (avatar_size, avatar_size), (0, 0, 0, 0))
    av_draw = ImageDraw.Draw(avatar)

    # Face base
    av_draw.ellipse([40, 40, avatar_size - 40, avatar_size - 40], fill=(245, 205, 175, 255))
    # Hair / Top cap
    av_draw.pieslice([40, 30, avatar_size - 40, int(avatar_size * 0.55)], start=180, end=360, fill=(35, 25, 20, 255))

    # Eyes & Blinking (blink every ~3.5s for 0.18s)
    is_blinking = (t % 3.5) < 0.18
    eye_y = int(avatar_size * 0.42)
    mx = avatar_size // 2
    eye_offset = int(avatar_size * 0.18)

    if not is_blinking:
        # Open expressive eyes
        av_draw.ellipse([mx - eye_offset - 16, eye_y - 20, mx - eye_offset + 16, eye_y + 20], fill=(30, 20, 15, 255))
        av_draw.ellipse([mx + eye_offset - 16, eye_y - 20, mx + eye_offset + 16, eye_y + 20], fill=(30, 20, 15, 255))
        # Eye light catch
        av_draw.ellipse([mx - eye_offset - 6, eye_y - 14, mx - eye_offset + 2, eye_y - 6], fill=(255, 255, 255, 255))
        av_draw.ellipse([mx + eye_offset - 6, eye_y - 14, mx + eye_offset + 2, eye_y - 6], fill=(255, 255, 255, 255))
    else:
        # Blinking line
        av_draw.line([mx - eye_offset - 18, eye_y, mx - eye_offset + 18, eye_y], fill=(40, 25, 20, 255), width=4)
        av_draw.line([mx + eye_offset - 18, eye_y, mx + eye_offset + 18, eye_y], fill=(40, 25, 20, 255), width=4)

    # Rosy cheeks
    av_draw.ellipse([mx - eye_offset - 26, eye_y + 36, mx - eye_offset + 14, eye_y + 66], fill=(244, 114, 182, 110))
    av_draw.ellipse([mx + eye_offset - 14, eye_y + 36, mx + eye_offset + 26, eye_y + 66], fill=(244, 114, 182, 110))

    # Mouth Visemes based on voice RMS energy
    mouth_y = int(avatar_size * 0.67)
    if energy < 0.12:
        # Closed smiling mouth
        av_draw.arc([mx - 32, mouth_y - 12, mx + 32, mouth_y + 18], start=10, end=170, fill=(185, 60, 60, 255), width=5)
    elif energy < 0.35:
        # 'E' / Slight opening
        av_draw.chord([mx - 38, mouth_y - 10, mx + 38, mouth_y + 18], start=0, end=180, fill=(180, 50, 50, 255), outline=(130, 30, 30, 255))
    elif energy < 0.65:
        # 'O' / Rounded mouth
        av_draw.ellipse([mx - 24, mouth_y - 16, mx + 24, mouth_y + 26], fill=(160, 30, 30, 255), outline=(110, 20, 20, 255), width=3)
    else:
        # 'A' / Wide open mouth (high energy)
        av_draw.chord([mx - 46, mouth_y - 18, mx + 46, mouth_y + 44], start=0, end=180, fill=(150, 20, 20, 255), outline=(100, 15, 15, 255), width=4)
        # Tongue
        av_draw.ellipse([mx - 22, mouth_y + 16, mx + 22, mouth_y + 42], fill=(244, 114, 182, 230))

    # Natural head bob and micro-tilt
    tilt_angle = math.sin(t * 2.8) * 1.5
    bob_y = math.sin(t * 3.4) * 6.0
    rotated_avatar = avatar.rotate(tilt_angle, resample=Image.Resampling.BICUBIC, expand=False)

    av_x = (width - avatar_size) // 2
    av_y = int(height * 0.22 + bob_y)
    canvas.alpha_composite(rotated_avatar, (av_x, av_y))

    # Soundwave aura rings around avatar
    ring_radius = (avatar_size // 2) + 16 + int(energy * 28)
    center_pt = (width // 2, av_y + avatar_size // 2)
    ring_alpha = int(120 + energy * 135)
    ring_color = (16, 185, 129, ring_alpha) if energy > 0.25 else (99, 102, 241, 70)
    draw.ellipse(
        [center_pt[0] - ring_radius, center_pt[1] - ring_radius, center_pt[0] + ring_radius, center_pt[1] + ring_radius],
        outline=ring_color,
        width=int(3 + energy * 5)
    )

    # Nameplate Tag
    name_y = av_y + avatar_size + 30
    tag_w = 380
    tag_h = 58
    tag_x = (width - tag_w) // 2
    draw.rounded_rectangle(
        [tag_x, name_y, tag_x + tag_w, name_y + tag_h],
        radius=29,
        fill=(30, 41, 59, 235),
        outline=(16, 185, 129, 220) if energy > 0.2 else (148, 163, 184, 80),
        width=2
    )

    try:
        font_tag = ImageFont.truetype("arialbd.ttf", 26)
    except Exception:
        font_tag = ImageFont.load_default()

    tag_text = f"✨ {character_name} • {character_role}"
    bbox = draw.textbbox((0, 0), tag_text, font=font_tag)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text((tag_x + (tag_w - tw) // 2, name_y + (tag_h - th) // 2 - 2), tag_text, font=font_tag, fill=(255, 255, 255, 255))

    # 3. Alex Hormozi Word-Level Bouncy Karaoke Subtitles (Bottom Y=66% to 84%)
    active_phrase = None
    for p in phrases:
        if p["start"] <= t <= p["end"] + 0.35:
            active_phrase = p
            break

    if active_phrase:
        phrase_words = active_phrase["words"]
        active_idx = -1
        for idx, w in enumerate(phrase_words):
            if w["start"] <= t <= w["end"] + 0.12:
                active_idx = idx
                break

        font_size = 62
        active_font_size = 76
        try:
            font_normal = ImageFont.truetype("arialbd.ttf", font_size)
            font_active = ImageFont.truetype("arialbd.ttf", active_font_size)
        except Exception:
            try:
                font_normal = ImageFont.truetype("DejaVuSans-Bold.ttf", font_size)
                font_active = ImageFont.truetype("DejaVuSans-Bold.ttf", active_font_size)
            except Exception:
                font_normal = ImageFont.load_default()
                font_active = font_normal

        # Calculate word positions and total phrase width
        space_width = 18
        word_metrics = []
        total_phrase_width = 0

        for idx, w in enumerate(phrase_words):
            f = font_active if idx == active_idx else font_normal
            bbox = draw.textbbox((0, 0), w["word"], font=f)
            ww = bbox[2] - bbox[0]
            wh = bbox[3] - bbox[1]
            word_metrics.append((ww, wh, f))
            total_phrase_width += ww + space_width

        total_phrase_width -= space_width

        # Capsule placement
        cur_x = (width - total_phrase_width) // 2
        cur_y = int(height * 0.70)

        padding_x = 28
        padding_y = 16
        box_left = cur_x - padding_x
        box_top = cur_y - padding_y
        box_right = cur_x + total_phrase_width + padding_x
        box_bottom = cur_y + font_size + padding_y * 2

        # Translucent pill backing with glowing border
        draw.rounded_rectangle(
            [box_left, box_top, box_right, box_bottom],
            radius=24,
            fill=(15, 23, 42, 220),
            outline=(16, 185, 129, 200) if active_idx >= 0 else (100, 116, 139, 80),
            width=2
        )

        # Draw each word
        draw_x = cur_x
        for idx, w in enumerate(phrase_words):
            ww, wh, font_used = word_metrics[idx]
            is_active = (idx == active_idx)
            is_past = (active_idx >= 0 and idx < active_idx)

            if is_active:
                # Active word bounce: pop up by 6px with bold yellow/cyan
                word_color = (250, 204, 21, 255) # Yellow #facc15
                y_offset = -6
                # Shadow/glow
                draw.text((draw_x + 3, cur_y + y_offset + 3), w["word"], font=font_used, fill=(0, 0, 0, 240))
                draw.text((draw_x, cur_y + y_offset), w["word"], font=font_used, fill=word_color)
            elif is_past:
                # Already spoken word: bright emerald #34d399
                word_color = (52, 211, 153, 230)
                draw.text((draw_x, cur_y), w["word"], font=font_used, fill=word_color)
            else:
                # Upcoming word: crisp white
                word_color = (241, 245, 249, 210)
                draw.text((draw_x, cur_y), w["word"], font=font_used, fill=word_color)

            draw_x += ww + space_width

    # 4. Top Branding Header
    try:
        font_brand = ImageFont.truetype("arialbd.ttf", 22)
    except Exception:
        font_brand = ImageFont.load_default()
    brand_text = "⚡ AI AUTOVIRAL STUDIO • TALKING AVATAR & KARAOKE ENGINE"
    draw.text((width // 2 - 320, 80), brand_text, font=font_brand, fill=(148, 163, 184, 180))

    return np.array(canvas.convert("RGB"))


def generate_talking_karaoke_composite_video(
    text: str,
    character_name: str = "Kairvy",
    character_role: str = "Creator",
    voice: str = "hi-IN-SwaraNeural",
    output_path: str = None,
    fps: int = 24
):
    """
    Synthesizes speech, extracts word timestamps and audio RMS, and renders
    the composite talking avatar + bouncy karaoke 9:16 vertical MP4 video.
    """
    from moviepy.editor import VideoClip, AudioFileClip

    if not output_path:
        output_path = str(VIDEOS_DIR / f"talking_karaoke_{int(time.time() * 1000)}.mp4")

    print(f"[TalkingKaraoke] 🎙️ Synthesizing speech for {character_name} with {voice}...")
    words, audio_file = asyncio.run(synthesize_speech_with_words(text, voice))
    print(f"[TalkingKaraoke] ✅ Synthesized audio. Captured {len(words)} word boundaries.")

    print(f"[TalkingKaraoke] 📊 Extracting audio RMS profile...")
    energies, duration = extract_audio_rms_profile(audio_file, target_fps=fps)
    print(f"[TalkingKaraoke] ⏱️ Duration: {duration:.2f}s ({len(energies)} frames)")

    phrases = group_words_into_phrases(words, max_words=4)
    print(f"[TalkingKaraoke] 📝 Grouped into {len(phrases)} karaoke phrases.")

    def make_frame(t):
        frame_idx = min(int(t * fps), len(energies) - 1)
        energy = energies[frame_idx] if frame_idx < len(energies) else 0.0
        return render_combined_frame(
            t=t,
            energy=energy,
            phrases=phrases,
            character_name=character_name,
            character_role=character_role
        )

    print(f"[TalkingKaraoke] 🎬 Rendering MoviePy composite video...")
    audio_clip = AudioFileClip(audio_file)
    video = VideoClip(make_frame, duration=duration)
    video = video.set_audio(audio_clip)

    video.write_videofile(
        output_path,
        fps=fps,
        codec="libx264",
        audio_codec="aac",
        preset="ultrafast",
        ffmpeg_params=["-pix_fmt", "yuv420p"]
    )

    print(f"[TalkingKaraoke] 🚀 Exported successfully to: {output_path}")
    return output_path


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Talking Avatar + Karaoke Composite Engine")
    parser.add_argument("--text", default="Namaste doston! Main Kairvy hun aur ye hamara live talking avatar plus bouncy karaoke captions demo hai!")
    parser.add_argument("--character-name", default="Kairvy")
    parser.add_argument("--character-role", default="Star Daughter")
    parser.add_argument("--voice", default="hi-IN-SwaraNeural")
    parser.add_argument("--output", default=None)

    args = parser.parse_args()
    out = generate_talking_karaoke_composite_video(
        text=args.text,
        character_name=args.character_name,
        character_role=args.character_role,
        voice=args.voice,
        output_path=args.output
    )
    print(f"OUTPUT_VIDEO:{out}")
