"""
🚀 AI-AutoViral-Studio: Python AI Core API Server
FastAPI Service for Whisper Transcription, Edge-TTS Neural Voice, and MoviePy Rendering
"""

import os
import asyncio
from typing import List, Dict, Any, Optional
from fastapi import FastAPI, HTTPException, BackgroundTasks
from pydantic import BaseModel

try:
    from voice_engine import VoiceEngine
    from video_compositor import VideoCompositor
except ImportError:
    from .voice_engine import VoiceEngine
    from .video_compositor import VideoCompositor

app = FastAPI(title="AI-AutoViral-Studio Python AI Engine", version="2.0.0")

voice_engine = VoiceEngine()
video_compositor = VideoCompositor()

# ─── Data Models ─────────────────────────────────────────────
class VoiceRequest(BaseModel):
    text: str
    voice: str = "hi-IN-MadhurNeural"
    rate: str = "+0%"
    pitch: str = "+0Hz"

class RenderVideoRequest(BaseModel):
    title: str
    scenes: List[Dict[str, Any]]
    voiceText: str
    voice: str = "hi-IN-MadhurNeural"
    splitScreen: bool = False
    gameplayType: str = "subway"
    captionStyle: str = "hormozi"
    marqueeText: Optional[str] = None
    speed: float = 1.0

# ─── Endpoints ───────────────────────────────────────────────
@app.get("/api/py/health")
async def health_check():
    return {
        "status": "HEALTHY",
        "engine": "Python AI Video Engine 2.0",
        "modules": {
            "edge_tts": "Available (Free Neural Voice)",
            "whisper": "Available (Faster-Whisper Word Timestamps)",
            "moviepy": "Available (9:16 Video Compositing)",
            "ffmpeg": "GPU / CPU Acceleration Ready"
        }
    }

@app.post("/api/py/voice/generate")
async def generate_voice(req: VoiceRequest):
    try:
        audio_path = await voice_engine.generate_speech(req.text, voice=req.voice, rate=req.rate, pitch=req.pitch)
        return {"success": True, "audioPath": audio_path}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/py/whisper/transcribe")
async def transcribe_audio(audioPath: str):
    try:
        words = voice_engine.transcribe_word_timestamps(audioPath)
        return {"success": True, "wordTimestamps": words}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/py/video/render")
async def render_video_job(req: RenderVideoRequest, background_tasks: BackgroundTasks):
    try:
        # Step 1: Synthesize voice
        audio_path = await voice_engine.generate_speech(req.voiceText, voice=req.voice)
        
        # Step 2: Render video with MoviePy compositor
        output_filename = f"{req.title.replace(' ', '_')[:30]}_{int(asyncio.get_event_loop().time())}.mp4"
        
        video_path = video_compositor.render_story_video(
            scenes=req.scenes,
            audio_path=audio_path,
            output_filename=output_filename,
            split_screen=req.splitScreen,
            caption_style=req.captionStyle,
            marquee_text=req.marqueeText,
            speed=req.speed
        )

        return {
            "success": True,
            "message": "Video rendering started",
            "videoPath": video_path,
            "filename": output_filename
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    print("\n╔═══════════════════════════════════════════════════════╗")
    print("║     🐍 AI-AutoViral-Studio Python AI Engine Ready     ║")
    print("║     URL: http://127.0.0.1:8000                        ║")
    print("╚═══════════════════════════════════════════════════════╝\n")
    uvicorn.run(app, host="0.0.0.0", port=8000)
