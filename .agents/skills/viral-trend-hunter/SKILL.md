---
name: viral-trend-hunter
description: >-
  Scans and identifies high-velocity viral content trends, hook angles, and retention patterns
  across YouTube Shorts, Instagram Reels, TikTok, and Google Trends for short-form video creation.
---

# Viral Trend Hunter Skill

This skill discovers high-retention viral topics, analyzes viewer psychology, and outputs structured trend briefs ready for creative remixing and video generation.

## Capabilities

1. **Trend Scanning**: Queries trending feeds across YouTube Shorts, TikTok, Instagram Reels, and Google Trends.
2. **Viral Scoring (0-100)**: Evaluates competition level, search volume, growth velocity, and viewer curiosity gap.
3. **Psychological Hook Extraction**: Generates 5 high-converting hook formulas:
   - *Curiosity Gap*: "99% of people are using X wrong..."
   - *Negative Shock & Warning*: "Stop doing this immediately if you want..."
   - *Secret Insider Reveal*: "The secret big creators keep hidden..."
   - *Fast Transformation*: "How I automated everything in 10 minutes..."
   - *Rapid-Fire Listicle*: "3 unbelievable facts that sound completely fake..."

## Workflow

When asked to find viral topics:
1. Identify the niche or target category (e.g., Tech, Comedy, Motivation, Ancient Mystery, Horror, Finance).
2. Scan active trend velocity and extract the primary search volume and growth rate.
3. Output a structured JSON trend brief:
   ```json
   {
     "topic": "AI Productivity Tools 2025",
     "category": "tech",
     "viralScore": 96,
     "searchVolume": "2.4M",
     "growthRate": "+340%",
     "hooks": [
       "Stop scrolling! This 1 AI tool replaces 5 employees...",
       "The secret AI website nobody is talking about..."
     ],
     "suggestedStyle": "split-screen-subway"
   }
   ```
4. Pass the brief to the `creative-remixer` skill.
