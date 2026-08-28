# 🚀 AI-AutoViral-Studio (Enterprise Multi-Tenant AI Video SaaS)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0%2B-blue.svg)](https://www.typescriptlang.org/)
[![Database](https://img.shields.io/badge/Database-PostgreSQL%20%7C%20MSSQL%20%7C%20MySQL%20%7C%20SQLite-indigo.svg)](https://github.com/premranjanpro/ai-auto-viral-studio)
[![Theme](https://img.shields.io/badge/Theme-White%20SaaS%20%2B%20Dark%20Mode-violet.svg)](https://github.com/premranjanpro/ai-auto-viral-studio)
[![Multi-Tenant](https://img.shields.io/badge/Multi--Tenant-RBAC%20SaaS%20Enabled-success.svg)](https://github.com/premranjanpro/ai-auto-viral-studio)

> **AI-AutoViral-Studio** is an open-source, enterprise-grade **Multi-Tenant AI Video SaaS & Automated Publishing Platform**. It merges the script-to-video automation of **ShortGPT** with the zero-cost voice & visual generation of **MoneyPrinterTurbo**, enabling creators and agencies to generate viral 9:16 Shorts, Reels, and TikToks at massive scale.

---

## 📸 Product Screenshots & Visual Showcase

### 1. 📊 Real-Time Analytics & Dashboard (Light & Dark SaaS Theme)
![Dashboard Overview](./assets/screenshots/dashboard_preview.png)

### 2. 🎭 AI Story & 2D Animation Shorts Studio (Multi-Scene & 2D Character Sprites)
![AI Story Studio](./assets/screenshots/story_studio_preview.png)

### 3. 🎬 9:16 Large Vertical Video Player with Live Playback & Karaoke Captions
![Video Player Preview](./assets/screenshots/video_player_preview.png)

### 4. 🤖 4-Level Autonomous AI Auto-Pilot Studio
![AI Auto-Pilot](./assets/screenshots/autopilot_preview.png)

---

## 🌟 Key Highlights & Core Features

### 1. 🏢 Multi-Tenant SaaS Architecture & Super Admin Control Plane
- **Master Super Administrator:**
  - **Email:** `admin@gindiahr.com`
  - **Password:** `Kairvy@1810`
  - **Super Admin Exclusive Portal (`/tenants`, `/plans`):** Only `admin@gindiahr.com` can access global SaaS controls.
- **Organization Management & User Blocking:** Instantly activate, suspend, or block any tenant organization with 1 click.
- **Dynamic Menu Permission Overrides:** Super Admin can grant or revoke specific sidebar modules for any tenant, overriding their plan defaults.
- **3-Tier Subscription Plans:**
  - 🥉 **Starter Free Plan (₹0):** 10 Videos/month, 720p HD with Watermark, Basic Story & Video Studio.
  - 🥈 **Pro Creator Plan (₹999/mo):** 100 Videos/month, 1080p Full HD, No Watermark, Auto-Pilot Level 1-3, 3 Channels per platform.
  - 🥇 **Enterprise Unlimited (₹2,999/mo):** Unlimited Videos, 4K 60fps Ultra HD, Full Auto-Pilot to Multi-Channels, Priority Queue, Multi-Tenant Management.

---

### 2. 🎭 AI Story & 2D Animation Studio (`/story`)
- **Ready-Made Viral Presets (1-Click Load Script & Prompts):**
  - 🐕 **अमीर vs गरीब का फर्क (Viral Comedy Masterpiece):** *"अमीर अपने कुत्ते को बच्चा कहते हैं और गरीब अपने बच्चे को कुत्ता कहता है!"* (4 dynamic AI scenes with funny 3D meme visuals & sound fx).
  - 👻 **Horror Mystery:** *"रात के 3:00 बजे का खौफ (The Haunted Station)"*
  - 👑 **Ancient Legends:** *"सम्राट अशोक के 9 गुप्त लोग (Emperor Ashoka's Secret 9)"*
  - 🤖 **Future 2050:** *"जब इंसान AI के गुलाम बनेंगे (Singularity 2050)"*
  - 💎 **Life Motivation:** *"गरीब चाय वाले से 100 करोड़ का साम्राज्य (Rags to Riches)"*
- **2D Character Narrator Sprites (Pulse & Bounce on Voice):**
  - 🧙‍♂️ *Mystic Guru* | 🕵️‍♂️ *Detective Aryan* | 👦 *Anime Hero* | 🤖 *Cyber Bot* | 😹 *Meme Cat*
- **Breaking News Marquee Ticker (Running Text):** Red news ticker banner at the bottom of the video for urgent hooks and viral CTAs.

---

### 3. 🎙️ Triple Voice Input Suite (Manual + AI)
- **Mode A — Microsoft Edge-TTS (100% Free & Unlimited):**
  - 🇮🇳 **Hindi Neural:** `hi-IN-MadhurNeural` (Male), `hi-IN-SwaraNeural` (Female)
  - 🇺🇸 **English Neural:** `en-US-ChristopherNeural`, `en-US-JennyNeural`
- **Mode B — Live Microphone Recording:** Record your own voice directly in the browser with waveform pulse visualizer and instant synchronization.
- **Mode C — Upload Audio:** Attach pre-recorded MP3 / WAV audio tracks.

---

### 4. 🗄️ Pluggable Multi-Database Architecture (Default: PostgreSQL)
Configured with **PostgreSQL** by default with complete DDL migrations in `database/migrations/001_multi_tenant_schema.sql`.

Easily switch database engines in `.env`:
```env
DB_TYPE=postgres      # Switch to: postgres, mssql, mysql, sqlite
DB_HOST=localhost
DB_PORT=5432        # 5432 for Postgres, 1433 for MSSQL, 3306 for MySQL
DB_NAME=autoviral_db
DB_USER=postgres
DB_PASS=YourStrongPasswordHere
```

---

## ⚡ Quick Start & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/premranjanpro/ai-auto-viral-studio.git
cd ai-auto-viral-studio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
Create `.env` based on `.env.example`:
```env
DEV_PORT=4000
DB_TYPE=postgres
AI_PROVIDER=groq
AI_API_KEY=your_free_groq_key_here
```

### 4. Start the Development Server
```bash
cd dev-server
node server.js
```
Open **[http://localhost:4000](http://localhost:4000)** in your browser.

---

## 🧭 Application Sitemap & Routes

| Route | Module | Description |
| :--- | :--- | :--- |
| `/dashboard` | **Pipeline Dashboard** | High-level viral metrics, top trending topics, quick actions |
| `/autopilot` | **AI Auto-Pilot Studio** | 4-level autonomous end-to-end video creation pipeline |
| `/story` | **AI Story & 2D Animation** | Multi-scene storyboard with 2D character sprites, live mic & marquee |
| `/trends` | **Viral Analyzer** | Real-time multi-platform trend scanner & hook generator |
| `/content` | **Content Generator** | AI scriptwriter with timestamps, A/B titles & descriptions |
| `/video` | **Video Generator** | Video rendering, WebAudio music switcher & 9:16 player |
| `/publisher` | **Multi-Channel Publisher** | Scheduled calendar, 9:16 video cards & social queue |
| `/tenants` | **Multi-Tenant SaaS (Admin)** | Organization manager, tenant blocking & custom menu overrides |
| `/plans` | **Subscription Plans** | 3-tier limits, pricing matrix & module access control |
| `/settings` | **Settings & API Hub** | AI keys, Edge-TTS voices, OAuth connections & DB config |

---

## 📄 License & Attribution

Distributed under the **MIT License**. Free for personal and commercial use.

- **ShortGPT:** Open-source video automation framework.
- **MoneyPrinterTurbo:** Free AI video generation pipeline.
- **Microsoft Edge-TTS:** High-quality neural voice synthesis.
- **Pollinations AI:** Free generative meme & image API.
