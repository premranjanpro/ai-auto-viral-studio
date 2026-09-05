"""
🚀 AI-AutoViral-Studio: End-to-End Real Video Generation Test
Generates a real 1080x1920 (9:16) MP4 video with real Edge-TTS Hindi neural voiceover and captions.
"""

import os
import sys
import asyncio
import time

if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

from voice_engine import VoiceEngine
from video_compositor import VideoCompositor

async def run_test():
    print("\n=======================================================")
    print("   AI-AutoViral-Studio: Real MP4 Video Render Test")
    print("=======================================================\n")

    # Step 1: Synthesize Real Neural Voice
    voice_engine = VoiceEngine(output_dir="./storage/audio")
    script_text = "नमस्ते दोस्तों! यह एक 100% असली AI वीडियो है, जो सीधे MoviePy और Edge-TTS से रेंडर हो रहा है!"
    
    print("[1/2] Generating Real Neural Hindi Voiceover...")
    audio_file = await voice_engine.generate_speech(
        text=script_text,
        voice="hi-IN-MadhurNeural",
        output_filename="test_viral_speech.mp3"
    )
    print(f"       Audio File Created: {audio_file} ({os.path.getsize(audio_file)} bytes)\n")

    # Step 2: Define Storyboard Scenes
    scenes = [
        {
            "title": "🔥 STOP SCROLLING!",
            "prompt": "funny shocked robot looking at futuristic smartphone 3d render vibrant colors",
        },
        {
            "title": "💡 100% REAL AI VIDEO",
            "prompt": "futuristic neon cyberspace with glowing holographic screens 3d",
        },
        {
            "title": "🚀 FOLLOW FOR DAILY AI HACKS",
            "prompt": "happy friendly cartoon astronaut celebrating in space 3d render",
        }
    ]

    # Step 3: Composite and Render Video
    print("[2/2] Compositing 1080x1920 (9:16) Vertical Video with MoviePy...")
    compositor = VideoCompositor(output_dir="./storage/videos")
    
    output_mp4 = compositor.render_story_video(
        scenes=scenes,
        audio_path=audio_file,
        output_filename="test_rendered_viral_short.mp4",
        split_screen=True,
        caption_style="hormozi",
        marquee_text="🔴 AI AUTO-VIRAL STUDIO · LIVE REAL RENDER"
    )

    print("\n=======================================================")
    print(f"  VERIFICATION SUCCESSFUL! REAL VIDEO GENERATED:")
    print(f"  File: {os.path.abspath(output_mp4)}")
    print(f"  Size: {os.path.getsize(output_mp4):,} bytes")
    print("=======================================================\n")

if __name__ == "__main__":
    asyncio.run(run_test())
