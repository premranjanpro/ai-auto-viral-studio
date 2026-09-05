---
name: video-production-engine
description: >-
  Renders broadcast-ready 1080x1920 (9:16) vertical MP4 videos using MoviePy, Edge-TTS neural speech,
  Alex Hormozi bouncy captions, and Brain-Rot split-screen mode.
---

# Video Production Engine Skill

This skill executes the core video rendering pipeline using [video_compositor.py](file:///d:/CabBooking/Antigravity/AI%20Project/AI-AutoViral-Studio/python-core/video_compositor.py) and [voice_engine.py](file:///d:/CabBooking/Antigravity/AI%20Project/AI-AutoViral-Studio/python-core/voice_engine.py).

## Capabilities

1. **Neural Voiceover Synthesis**:
   - Generates natural, studio-quality speech using Microsoft Edge-TTS (`hi-IN-MadhurNeural`, `en-US-ChristopherNeural`).
   - Automatically fallbacks to gTTS if offline.
2. **MoviePy 9:16 Vertical Video Compositing**:
   - Compiles multi-scene assets into standard 1080x1920 MP4 video.
   - Fits user custom images or downloaded AI scenes to vertical cover aspect ratio.
3. **Brain-Rot Split-Screen Mode**:
   - Top 50% (1080x960): Story visual / user custom image.
   - Bottom 50% (1080x960): Subway Surfers / kinetic gameplay loop with neon separator line.
4. **Pillow-Rendered High-Retention Subtitles**:
   - Renders Hormozi Gold Pop or MrBeast Shockwave bold yellow/white bordered text directly onto video frames.
   - Completely bypasses ImageMagick dependencies for 100% reliable execution on Windows.
5. **H.264 & AAC Encoding**:
   - Produces compressed, ultra-fast 24fps MP4 files directly playable on iOS, Android, YouTube Shorts, and Instagram Reels.

## Execution Method

Trigger via Python:
```python
from video_compositor import VideoCompositor
from voice_engine import VoiceEngine

# 1. Voice
audio_path = await voice_engine.generate_speech(voice_text, voice="hi-IN-MadhurNeural")

# 2. Render
video_path = compositor.render_story_video(
    scenes=scenes,
    audio_path=audio_path,
    output_filename="my_viral_short.mp4",
    split_screen=True,
    caption_style="hormozi"
)
```
Outputs the absolute file path to the verified `.mp4` file for the `social-autoposter` skill.
