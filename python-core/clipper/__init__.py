"""
✂️ AI-AutoViral-Studio: YouTube Long-to-Shorts AI Clipper Module
Extracts high-retention viral moments from long podcasts/videos and auto-crops to 9:16 vertical shorts.
"""

from .yt_downloader import YouTubeDownloader
from .highlight_detector import ViralHighlightDetector
from .auto_cropper import AutoCropper

__all__ = ["YouTubeDownloader", "ViralHighlightDetector", "AutoCropper"]
