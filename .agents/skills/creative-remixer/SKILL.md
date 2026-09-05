---
name: creative-remixer
description: >-
  Transforms viral trends or custom ideas into complete video storyboards. Supports injecting
  custom user text, user photos/images, pre-built templates, or automatically generating AI visuals.
---

# Creative Remixer Skill

This skill crafts high-retention 60-second video storyboards. It flexibly handles **custom user inputs (text, voiceover, images)** or **fully autonomous AI visual generation**.

## Capabilities

1. **User Custom Text & Script Injection**:
   - If the user provides their own text or script lines, use their exact words for voiceover and subtitles.
   - If no text is provided, generate a viral 3-5 scene script with hook (0-3s), build-up (3-45s), and CTA loop (45-60s).
2. **User Custom Image & Asset Handling**:
   - If the user provides image file paths (e.g. `assets/my_image.png` or pre-built template assets), prioritize these for the visual scenes.
   - If no image is provided, construct high-contrast 3D prompts for Pollinations AI (e.g. `funny shocked robot looking at phone 3d render vibrant`).
3. **Meme Reaction Cam Cues**:
   - Injects timed reaction popups on punchlines: Akshay Kumar laugh, Puneet Superstar scream, CarryMinati ThugLife, Gigachad.
4. **Breaking News Marquee Banner**:
   - Creates high-urgency ticker text: `"🔴 BREAKING: STOP SCROLLING NOW"`.

## Output Format

Produces a structured storyboard for the `video-production-engine`:
```json
{
  "title": "5 Secret AI Tools",
  "voiceText": "Wait! Stop scrolling right now... This 1 AI website changes everything!",
  "voice": "hi-IN-MadhurNeural",
  "splitScreen": true,
  "captionStyle": "hormozi",
  "marqueeText": "🔴 BREAKING NEWS: AI DISRUPTION 2025",
  "scenes": [
    {
      "title": "STOP SCROLLING!",
      "prompt": "funny shocked robot looking at futuristic smartphone 3d render vibrant",
      "customImage": "optional/path/or/null"
    },
    {
      "title": "TOOL #1 AUTOMATES EVERYTHING",
      "prompt": "futuristic neon cyberspace glowing holographic screens 3d",
      "customImage": "optional/path/or/null"
    }
  ]
}
```
