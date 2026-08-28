"""
AI Voice Emotion Switcher
=========================
Applies emotion modulation (Swagger, Suspense, Aggressive, Playful, Hype)
using Edge-TTS pitch, rate, and volume SSML modifications.
"""
import asyncio
import os
import edge_tts

class EmotionTTS:
    EMOTION_PRESETS = {
        "swagger": {
            "name": "👑 Heavy Deep Swagger",
            "pitch": "-15Hz",
            "rate": "-5%",
            "volume": "+10%",
            "voice": "hi-IN-MadhurNeural",
            "description": "Authoritative low-pitch masculine swagger for attitude & sigma reels."
        },
        "suspense": {
            "name": "🤫 Suspense Whispering",
            "pitch": "-5Hz",
            "rate": "-18%",
            "volume": "-15%",
            "voice": "hi-IN-SwaraNeural",
            "description": "Slow, quiet, tense cadence for mystery, crime & 3AM horror."
        },
        "aggressive": {
            "name": "😡 Aggressive Roast",
            "pitch": "+10Hz",
            "rate": "+20%",
            "volume": "+25%",
            "voice": "hi-IN-MadhurNeural",
            "description": "High volume, fast pace, sharp delivery for roasts & debates."
        },
        "playful": {
            "name": "😂 Playful Comedy",
            "pitch": "+20Hz",
            "rate": "+10%",
            "volume": "+5%",
            "voice": "hi-IN-MadhurNeural",
            "description": "Animated pitch swings and lively modulation for memes & comedy."
        },
        "hype": {
            "name": "⚡ High-Energy Hype",
            "pitch": "+15Hz",
            "rate": "+25%",
            "volume": "+20%",
            "voice": "en-US-ChristopherNeural",
            "description": "Fast-paced, urgent high energy for tech breakdowns & gaming."
        }
    }

    @classmethod
    async def synthesize(cls, text: str, emotion: str = "swagger", output_path: str = "output_emotion.mp3") -> dict:
        preset = cls.EMOTION_PRESETS.get(emotion.lower(), cls.EMOTION_PRESETS["swagger"])
        
        communicate = edge_tts.Communicate(
            text=text,
            voice=preset["voice"],
            rate=preset["rate"],
            pitch=preset["pitch"],
            volume=preset["volume"]
        )
        
        os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)
        await communicate.save(output_path)
        
        return {
            "success": True,
            "emotion": emotion,
            "preset": preset["name"],
            "outputPath": output_path
        }
