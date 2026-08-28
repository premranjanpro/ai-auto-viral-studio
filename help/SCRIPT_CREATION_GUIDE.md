# 🎬 Complete Viral Script Creation Guide & Best Practices
### How to Format Scripts for AI-AutoViral-Studio to Generate Million-View Shorts & Reels

This guide explains the exact format, AI prompts, visual keywords, and audio triggers required to produce high-retention viral videos in **AI-AutoViral-Studio**.

---

## 🏗️ 1. The 4-Part Anatomical Formula of a Viral Video

Every high-retention 9:16 vertical short (30s to 60s) follows this strict structure:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 0-3s   | ⚡ THE HOOK        | Pattern interrupt + shocking visual + sound FX │
│ 3-25s  | 📈 THE BUILD-UP    | Fast-paced insight / 3 bullet points / mystery │
│ 25-45s | 🔥 THE CLIMAX      | Punchline / Beat drop / Truth reveal           │
│ 45-60s | 🔁 THE LOOP CTA    | Pinned comment prompt + seamless video loop    │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 🤖 2. Recommended AI Models for Script Generation

| Use Case | Recommended Model | Provider in Settings | Cost / Speed |
|---|---|---|---|
| **Zero-Cost & Blazing Fast** | `llama-3.3-70b-versatile` | **Groq** | **100% Free** (< 0.5s response) |
| **Best Hindi & Hinglish Nuance** | `gemini-2.5-flash` | **Google Gemini** | **Free Tier Available** |
| **Best Punchy Humor & Comedy** | `claude-3.5-sonnet` | **OpenRouter** | Ultra-High Quality |
| **Fast Multilingual Translation** | `gpt-4o-mini` | **OpenRouter / OpenAI** | Fast & Accurate |

---

## 📝 3. Standard JSON Schema for Multi-Scene Scripts

When feeding custom scripts into the studio (or using AI to generate them), use this structured format:

```json
{
  "title": "Title of the Video",
  "topic": "Niche or Topic",
  "category": "attitude | comedy | brainrot | motivation | history | horror | tech",
  "aspectRatio": "9:16",
  "voiceSettings": {
    "voice": "hi-IN-MadhurNeural",
    "emotion": "swagger | suspense | aggressive | playful | hype",
    "speed": 1.0
  },
  "music": {
    "bgm": "royal | phonk | suspense | comedy",
    "autoDuckingDb": -18
  },
  "scenes": [
    {
      "sceneNumber": 1,
      "durationSeconds": 10,
      "voiceText": "Opening hook dialogue spoken by the voiceover.",
      "imagePrompt": "Detailed visual description for 3D/realistic image generator, cinematic lighting, 9:16 vertical",
      "sfx": "whoosh | vine_boom | cash_register | dramatic_thud | laugh_track",
      "caption": "Highlighted words appearing on screen"
    }
  ]
}
```

---

## 🎨 4. Golden Rules for Visual Image Prompts

For the best high-definition 9:16 vertical images:
- Always append: `vertical 9:16, 8k resolution, cinematic lighting, high octane render, unreal engine 5, masterpiece, no watermarks`.
- For Indian cultural / cinematic themes: `3d vibrant character, rich color palette, dramatic shadow contrast`.
- For Brain-Rot split-screen: Top half is visual, bottom half automatically mounts `Subway Surfers HD` or `GTA 5 Ramp`.
