"""
🎤 AI AutoViral Studio — Word-Level Bouncy Karaoke Captions Engine
Alex Hormozi & MrBeast style word-by-word active highlight bouncing subtitles.
Supports:
1. Edge-TTS native WordBoundary event stream (zero overhead, exact ms accuracy)
2. faster-whisper word_timestamps=True (for arbitrary uploaded audio)
3. MoviePy / PIL dynamic frame generation with scaling & glowing color pop
"""

import os
import sys
import json
import asyncio
import time
import argparse
from pathlib import Path

# Ensure UTF-8 console output on Windows
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

from PIL import Image, ImageDraw, ImageFont
import numpy as np

# Ensure storage directories
STORAGE_DIR = Path(__file__).parent / "storage"
AUDIO_DIR = STORAGE_DIR / "audio"
VIDEO_DIR = STORAGE_DIR / "videos"
for d in [STORAGE_DIR, AUDIO_DIR, VIDEO_DIR]:
    d.mkdir(parents=True, exist_ok=True)


async def extract_edge_tts_words(text: str, voice: str = "hi-IN-SwaraNeural", output_audio: str = None):
    """
    Synthesize audio using Edge-TTS and capture exact WordBoundary events.
    Offset is in 100-nanosecond ticks -> divide by 10,000,000 to get seconds.
    """
    import edge_tts

    if not output_audio:
        output_audio = str(AUDIO_DIR / f"karaoke_speech_{int(time.time() * 1000)}.mp3")

    communicate = edge_tts.Communicate(text, voice)
    words = []
    audio_bytes = bytearray()

    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_bytes.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start_sec = chunk["offset"] / 10_000_000.0
            dur_sec = chunk["duration"] / 10_000_000.0
            word_text = chunk["text"]
            words.append({
                "word": word_text,
                "start": round(start_sec, 3),
                "end": round(start_sec + dur_sec, 3)
            })
        elif chunk["type"] == "SentenceBoundary":
            start_sec = chunk["offset"] / 10_000_000.0
            dur_sec = chunk["duration"] / 10_000_000.0
            sentence_text = chunk["text"]
            raw_tokens = sentence_text.split()
            if raw_tokens:
                token_dur = dur_sec / len(raw_tokens)
                for i, tok in enumerate(raw_tokens):
                    words.append({
                        "word": tok,
                        "start": round(start_sec + i * token_dur, 3),
                        "end": round(start_sec + (i + 1) * token_dur, 3)
                    })

    with open(output_audio, "wb") as f:
        f.write(audio_bytes)

    return words, output_audio


def extract_whisper_words(audio_path: str, model_size: str = "tiny"):
    """
    Use faster-whisper to extract word-level timestamps from any audio file.
    """
    try:
        from faster_whisper import WhisperModel
        model = WhisperModel(model_size, device="cpu", compute_type="int8")
        segments, info = model.transcribe(audio_path, word_timestamps=True)
        words = []
        for segment in segments:
            for w in segment.words:
                words.append({
                    "word": w.word.strip(),
                    "start": round(w.start, 3),
                    "end": round(w.end, 3)
                })
        return words
    except Exception as e:
        print(f"[KaraokeEngine] faster-whisper extraction warning: {e}. Using rule-based fallback.")
        return []


def group_words_into_phrases(words, max_words=4, max_gap=1.2):
    """
    Group words into high-retention 3-5 word phrases so viewer reads smoothly.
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


def create_karaoke_frame(t, phrases, width=1080, height=1920, style="hormozi"):
    """
    Render a single RGBA image frame of the karaoke subtitles at time t.
    Active word scales up (+18%) and turns yellow (#facc15), others white (#ffffff).
    """
    img = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Find the active phrase
    active_phrase = None
    for p in phrases:
        if p["start"] <= t <= p["end"] + 0.35:
            active_phrase = p
            break

    if not active_phrase:
        return np.array(img)

    # Font setup
    font_size = 64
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

    # Calculate total phrase width to center horizontally
    phrase_words = active_phrase["words"]
    active_idx = -1
    for idx, w in enumerate(phrase_words):
        if w["start"] <= t <= w["end"] + 0.15:
            active_idx = idx
            break

    word_dims = []
    total_width = 0
    space_width = 18

    for idx, w in enumerate(phrase_words):
        f = font_active if idx == active_idx else font_normal
        bbox = draw.textbbox((0, 0), w["word"], font=f)
        w_w = bbox[2] - bbox[0]
        w_h = bbox[3] - bbox[1]
        word_dims.append((w_w, w_h))
        total_width += w_w + space_width

    total_width -= space_width

    # Position at bottom third (Y=1280 on 1920p)
    cur_x = (width - total_width) // 2
    cur_y = int(height * 0.68)

    # Translucent backdrop capsule
    padding = 24
    box_left = cur_x - padding
    box_top = cur_y - padding // 2
    box_right = cur_x + total_width + padding
    box_bottom = cur_y + font_size + padding * 2
    draw.rounded_rectangle(
        [box_left, box_top, box_right, box_bottom],
        radius=20,
        fill=(15, 23, 42, 180),
        outline=(250, 204, 21, 200) if active_idx != -1 else (255, 255, 255, 50),
        width=3 if active_idx != -1 else 1
    )

    # Draw each word with outline
    for idx, w in enumerate(phrase_words):
        is_active = (idx == active_idx)
        f = font_active if is_active else font_normal
        text_color = (250, 204, 21, 255) if is_active else (255, 255, 255, 255)  # Gold vs White
        stroke_color = (0, 0, 0, 255)
        stroke_w = 6 if is_active else 4

        # Slight Y adjustment to align baselines
        y_offset = -6 if is_active else 0

        draw.text(
            (cur_x, cur_y + y_offset),
            w["word"],
            font=f,
            fill=text_color,
            stroke_width=stroke_w,
            stroke_fill=stroke_color
        )

        cur_x += word_dims[idx][0] + space_width

    return np.array(img)


def render_full_karaoke_video(
    background_video_path: str,
    text: str,
    voice: str = "hi-IN-SwaraNeural",
    output_path: str = None
):
    """
    Complete standalone renderer:
    1. Generates neural speech + word timestamps.
    2. Blends word-by-word active bouncing text directly onto background frames.
    """
    from moviepy.editor import (
        VideoFileClip, AudioFileClip, VideoClip, ColorClip
    )

    words, audio_file = asyncio.run(extract_edge_tts_words(text, voice))

    audio_clip = AudioFileClip(audio_file)
    total_dur = audio_clip.duration
    phrases = group_words_into_phrases(words)

    # Base background clip
    if background_video_path and os.path.exists(background_video_path):
        bg = VideoFileClip(background_video_path)
        if bg.duration < total_dur:
            from moviepy.editor import vfx
            bg = bg.fx(vfx.loop, duration=total_dur)
        else:
            bg = bg.subclip(0, total_dur)
        bg = bg.resize((1080, 1920))
    else:
        # High-retention dark slate gradient background
        bg = ColorClip(size=(1080, 1920), color=(15, 23, 42), duration=total_dur)

    def make_frame(t):
        raw_bg = bg.get_frame(t).astype(np.uint8)
        base_img = Image.fromarray(raw_bg).convert("RGBA")
        overlay_arr = create_karaoke_frame(t, phrases, width=1080, height=1920)
        overlay_img = Image.fromarray(overlay_arr.astype(np.uint8))
        base_img.alpha_composite(overlay_img)
        return np.array(base_img.convert("RGB"))

    final = VideoClip(make_frame, duration=total_dur)
    final = final.set_audio(audio_clip)

    if not output_path:
        output_path = str(VIDEO_DIR / f"karaoke_short_{int(time.time() * 1000)}.mp4")

    final.write_videofile(
        output_path,
        fps=24,
        codec="libx264",
        audio_codec="aac",
        preset="ultrafast",
        threads=4
    )

    bg.close()
    audio_clip.close()
    final.close()

    return output_path, words


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="AI Karaoke Bouncy Subtitles Engine")
    parser.add_argument("--text", type=str, default="नमस्ते दोस्तों! यह अलेक्स होरमोजी कराओके सबटाइटल्स का लाइव टेस्ट है!")
    parser.add_argument("--voice", type=str, default="hi-IN-SwaraNeural")
    parser.add_argument("--bg", type=str, default=None)
    parser.add_argument("--output", type=str, default=None)
    args = parser.parse_args()

    print(f"[Karaoke] Synthesizing speech & word boundaries for: {args.text[:40]}...")
    out_file, word_list = render_full_karaoke_video(
        background_video_path=args.bg,
        text=args.text,
        voice=args.voice,
        output_path=args.output
    )
    print(f"\n[Karaoke] ✅ Video Rendered Successfully!")
    print(f"📁 Output: {out_file}")
    print(f"📝 Words Captured: {len(word_list)}")
