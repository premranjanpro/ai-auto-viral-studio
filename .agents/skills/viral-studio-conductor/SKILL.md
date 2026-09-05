---
name: viral-studio-conductor
description: >-
  Master Conductor Agent that orchestrates viral trend hunting, creative remixing with custom user text/images,
  real MoviePy 9:16 vertical video rendering, and multi-channel social auto-publishing.
---

# Viral Studio Conductor Skill (Master Orchestrator)

The **Viral Studio Conductor** is the central brain of **AI-AutoViral-Studio**. It orchestrates the entire video creation lifecycle by chaining 4 specialized sub-skills together into a single, cohesive workflow:

```
[User Input / Topic]
        ↓
1. viral-trend-hunter    → Scans trends, viral score & retention hooks
        ↓
2. creative-remixer      → Injects custom user text / images OR prompts AI
        ↓
3. video-production      → MoviePy 1080x1920 MP4 + Edge-TTS + Hormozi Captions
        ↓
4. social-autoposter     → Publishes to YouTube/IG/TikTok + Pinned Comment
```

## Operation Modes

### Mode A: 100% Autonomous (Auto-Pilot)
The conductor scans top trending topics, picks the highest-velocity angle, generates 3D visuals, renders the 9:16 vertical video, and schedules publication without needing any user intervention.

### Mode B: Hybrid Custom Creator Mode
The user can specify any or all of the following parameters:
- `--topic`: Explicit topic or niche (e.g. "Space Mystery", "Comedy Roasts").
- `--custom-text`: Exact voiceover script / lines spoken by the neural voice.
- `--custom-images`: Paths to user photos, brand logos, or pre-built template assets.
- `--split-screen`: Enable or disable 50/50 dual layer Brain-Rot mode.
- `--publish`: Automatically publish or only save locally.

## CLI Execution Command

The conductor is backed by the executable script [python-core/conductor_pipeline.py](file:///d:/CabBooking/Antigravity/AI%20Project/AI-AutoViral-Studio/python-core/conductor_pipeline.py):

```powershell
# Autonomous Mode
python python-core/conductor_pipeline.py --autonomous

# Custom Text & Custom Image Mode
python python-core/conductor_pipeline.py --topic "Viral AI" --custom-text "Your custom script here" --custom-images "assets/img1.png" --publish
```

## REST API Integration

The conductor can also be triggered via the Dev Server endpoint:
```http
POST /api/conductor/run
Content-Type: application/json

{
  "topic": "5 AI Tools",
  "customText": "Wait! Stop scrolling right now...",
  "customImages": [],
  "splitScreen": true,
  "autoPublish": true
}
```
