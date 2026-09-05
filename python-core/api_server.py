"""
🚀 AI-AutoViral-Studio: Unified Python AI Core Service
Exposes Modular AI Engines: Clipper, Dubbing, SFX, Thumbnail Studio, Voice & MoviePy Compositor
"""

import os
import sys
import asyncio
from typing import List, Dict, Any, Optional

if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
from fastapi import FastAPI, HTTPException, BackgroundTasks
from pydantic import BaseModel

# Import Modular Python Packages
from voice_engine import VoiceEngine
from video_compositor import VideoCompositor
from clipper import YouTubeDownloader, ViralHighlightDetector, AutoCropper
from dubbing import ScriptTranslator, DubbingPipeline
from sfx import SoundCatalog, SFXAudioMixer
from thumbnail import FaceCutoutRemover, NeonGlowThumbnailBuilder

app = FastAPI(
    title="AI-AutoViral-Studio Python AI Engine",
    description="Modular Enterprise Video AI: ShortGPT, Whisper, OpusClip, Multi-Language Dubbing, Sound FX & Thumbnail Studio",
    version="2.5.0"
)

# Initialize Engine Instances
voice_engine = VoiceEngine()
video_compositor = VideoCompositor()
yt_downloader = YouTubeDownloader()
highlight_detector = ViralHighlightDetector()
auto_cropper = AutoCropper()
translator = ScriptTranslator()
dubbing_pipeline = DubbingPipeline()
sfx_catalog = SoundCatalog()
sfx_mixer = SFXAudioMixer()
face_cutout = FaceCutoutRemover()
thumbnail_builder = NeonGlowThumbnailBuilder()

# ─── Data Schemas ─────────────────────────────────────────────
class VoiceRequest(BaseModel):
    text: str
    voice: str = "hi-IN-MadhurNeural"
    rate: str = "+0%"
    pitch: str = "+0Hz"

class ClipRequest(BaseModel):
    videoUrl: str

class DubRequest(BaseModel):
    text: str
    targetLanguages: List[str]

class SFXDetectRequest(BaseModel):
    scriptText: str

class ThumbnailRequest(BaseModel):
    prompt: str
    headlineText: str = "ये क्या हुआ?!"
    glowColor: str = "#ec4899"
    formatRatio: str = "9:16"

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

# ─── API Endpoints ───────────────────────────────────────────
@app.get("/api/py/health")
async def health_check():
    return {
        "status": "HEALTHY",
        "version": "2.5.0",
        "engine": "Python AI Video Engine (Modular)",
        "modules": {
            "clipper": "✅ OpusClip / OpenShorts Viral Highlighter",
            "dubbing": "✅ 10+ Multi-Language Neural Dubbing",
            "sfx": "✅ Dynamic Vine Boom & Whoosh Sound Engine",
            "thumbnail": "✅ Neon Glow & Face Cutout Studio",
            "whisper": "✅ Faster-Whisper Word Timestamping",
            "moviepy": "✅ 9:16 Vertical Video GPU Compositor"
        }
    }

# 1. ✂️ YouTube Long-to-Shorts Clipper
@app.post("/api/py/clipper/analyze")
async def analyze_youtube_video(req: ClipRequest):
    try:
        video_info = yt_downloader.download_video(req.videoUrl)
        highlights = highlight_detector.find_viral_highlights()
        return {
            "success": True,
            "videoInfo": video_info,
            "viralClips": highlights
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# 2. 🌐 Multi-Language AI Dubbing
@app.post("/api/py/dubbing/multi")
async def dub_multilingual(req: DubRequest):
    try:
        dubbed_tracks = await dubbing_pipeline.dub_story(req.text, req.targetLanguages)
        return {
            "success": True,
            "totalLanguages": len(dubbed_tracks),
            "tracks": dubbed_tracks
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# 3. 🔊 Dynamic Sound FX Detector & Mixer
@app.post("/api/py/sfx/detect")
async def detect_sound_triggers(req: SFXDetectRequest):
    try:
        triggers = sfx_catalog.detect_sfx_triggers(req.scriptText)
        return {
            "success": True,
            "detectedTriggers": triggers,
            "allAvailableSFX": sfx_catalog.get_all_sfx()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# 4. 🎨 AI Viral Thumbnail Generator
@app.post("/api/py/thumbnail/generate")
async def generate_thumbnail(req: ThumbnailRequest):
    try:
        result = thumbnail_builder.generate_viral_thumbnail(
            bg_prompt=req.prompt,
            character_image_url="",
            headline_text=req.headlineText,
            glow_color=req.glowColor,
            format_ratio=req.formatRatio
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# 5. 🎙️ Neural Voice & Whisper
@app.post("/api/py/voice/generate")
async def generate_voice(req: VoiceRequest):
    try:
        audio_path = await voice_engine.generate_speech(req.text, voice=req.voice, rate=req.rate, pitch=req.pitch)
        return {"success": True, "audioPath": audio_path}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# 6. 🎬 Full MoviePy Video Compositor
@app.post("/api/py/video/render")
async def render_video_job(req: RenderVideoRequest):
    try:
        audio_path = await voice_engine.generate_speech(req.voiceText, voice=req.voice)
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
            "videoPath": video_path,
            "filename": output_filename
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# 7. 🎬 Video Remix from URL (New Feature)
from video_remixer import VideoRemixer
video_remixer = VideoRemixer(output_dir="./storage/remixed")

class RemixRequest(BaseModel):
    videoUrl: str
    captionText: str = ""
    voiceText: str = ""
    voiceKey: str = "hindi_male"
    musicStyle: str = "lofi"
    musicVol: float = 0.25
    origVol: float = 0.0
    speed: float = 1.0
    outputName: str = "remixed_video"

@app.post("/api/py/video/remix")
async def remix_video_from_url(req: RemixRequest):
    """
    Downloads a video from any URL and remixes it:
    - Change audio/music
    - Add AI voice-over
    - Burn captions
    - Crop to 9:16 vertical
    - Export new MP4
    """
    try:
        # Download
        source_path = video_remixer.download_video(req.videoUrl)
        if not source_path:
            raise HTTPException(status_code=400, detail="Could not download video. Check URL or install yt-dlp.")

        # Remix
        result = video_remixer.remix(
            source_path=source_path,
            output_name=req.outputName,
            caption_text=req.captionText,
            voice_text=req.voiceText,
            voice_key=req.voiceKey,
            music_style=req.musicStyle,
            music_volume=req.musicVol,
            original_audio_volume=req.origVol,
            speed=req.speed,
            crop_916=True,
        )

        if not result.get("success"):
            raise HTTPException(status_code=500, detail=result.get("error", "Remix failed"))

        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":

    import uvicorn
    print("\n╔═════════════════════════════════════════════════════════════╗")
    print("║     🐍 AI-AutoViral-Studio Modular Python AI Core v2.5      ║")
    print("║     URL: http://127.0.0.1:8000                              ║")
    print("╚═════════════════════════════════════════════════════════════╝\n")
    uvicorn.run(app, host="0.0.0.0", port=8000)
