@echo off
title AI-AutoViral-Studio Python AI Engine Setup
echo ========================================================
echo   🐍 Installing Python AI Engine Dependencies...
echo   (FastAPI, Edge-TTS, Faster-Whisper, MoviePy, FFmpeg)
echo ========================================================

python -m pip install --upgrade pip
pip install -r requirements.txt

echo.
echo ========================================================
echo   ✅ Setup Complete! You can now start the Python Core
echo   Run: start_engine.bat
echo ========================================================
pause
