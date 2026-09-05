---
name: social-autoposter
description: >-
  Packages, schedules, and publishes rendered MP4 videos across YouTube Shorts, Instagram Reels,
  and TikTok with high-conversion pinned comments, viral hashtags, and instant notification alerts.
---

# Social Auto-Poster Skill

This skill takes the final rendered MP4 video from `video-production-engine` and handles publishing, SEO optimization, and audience engagement automation.

## Capabilities

1. **SEO Optimization & Hashtag Ranker**:
   - Generates 10-15 high-velocity hashtags (`#ViralShorts`, `#AIHacks`, `#TrendingNow`).
   - Produces click-worthy A/B titles and SEO-rich YouTube descriptions with timestamps.
2. **High-Conversion Pinned Comment**:
   - Automatically drafts and pins a high-converting comment:
     - *"👇 Comment 'FREE' to get the complete list of tools sent directly to your DM!"*
3. **Multi-Channel Social Queue**:
   - Queues video dispatch to connected social channels:
     - YouTube Shorts API
     - Instagram Reels Graph API
     - TikTok Content Posting API
4. **Instant Admin Alerts**:
   - Dispatches webhook notifications to Telegram channel and WhatsApp number when publishing completes.

## Output Metadata Format

```json
{
  "status": "PUBLISHED",
  "videoPath": "storage/videos/my_viral_short.mp4",
  "publishedChannels": ["YouTube Shorts", "Instagram Reels"],
  "pinnedComment": "👇 Comment 'AI' below and follow for daily viral hacks!",
  "hashtags": ["#AI", "#ViralShorts", "#TechHacks", "#ReelsViral"],
  "notificationSent": {
    "telegram": true,
    "whatsapp": true
  }
}
```
