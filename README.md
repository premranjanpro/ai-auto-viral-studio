# 🚀 AI-AutoViral-Studio (Hybrid AI Video Engine)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0%2B-blue.svg)](https://www.typescriptlang.org/)
[![Database](https://img.shields.io/badge/Database-MSSQL%20%7C%20PostgreSQL%20%7C%20MySQL%20%7C%20SQLite-indigo.svg)](https://github.com/premranjanpro/ai-auto-viral-studio)
[![Theme](https://img.shields.io/badge/Theme-White%20SaaS%20%2B%20Dark%20Mode-violet.svg)](https://github.com/premranjanpro/ai-auto-viral-studio)

> **AI-AutoViral-Studio** is an open-source, hybrid AI video generation and multi-channel automated publishing studio. Combining the automated editing and captioning intelligence of **ShortGPT** with the zero-cost voice, B-roll, and compositing pipelines of **MoneyPrinterTurbo**, it creates 9:16 vertical short videos and schedules them across **YouTube Shorts, Instagram Reels, TikTok, and Facebook**.

---

## 🌟 Key Highlights & Core Features

### 1. 🤖 4-Level AI Auto-Pilot Studio (`/autopilot`)
Choose your automation scope from a single click:
- **Level 1 (Only Trend Analysis):** Scans viral trends, competitor hooks, and viral prediction scores.
- **Level 2 (Analyze + Content Script):** Writes viral 60-second scripts with high-retention hooks, 4 clickable A/B titles, and top hashtags.
- **Level 3 (Generate Full Video):** Generates funny meme visuals, neural voiceover, karaoke captions, and mixes background music into an export-ready MP4.
- **Level 4 (Full Auto-Pilot):** End-to-end autonomous pipeline — Ideation ➔ Script ➔ Video Render ➔ Multi-Channel Auto-Post.

### 2. 🎭 100% Free Funny Meme & Visual Generator
- **Pollinations AI Integration:** Generates 3D animated memes, cartoon illustrations, and comic scenes in real-time with **zero API key requirement**.
- **Pexels / Runway Integration:** Stock video and AI motion clips fallback.

### 3. 🎙️ 100% Free Neural Voice Engine (Microsoft Edge-TTS)
- **Zero-Cost & Unlimited:** No subscription or API key required.
- **Natural Voices:**
  - 🇮🇳 **Hindi:** `hi-IN-MadhurNeural` (Male Narrator), `hi-IN-SwaraNeural` (Female)
  - 🇺🇸 **English:** `en-US-ChristopherNeural`, `en-US-JennyNeural`
- Paid alternative support for **ElevenLabs** & **OpenAI TTS**.

### 4. 📱 Multi-Channel Social Platform Routing
- Connect **multiple accounts per platform** (e.g., *YouTube Tech Shorts*, *YouTube Comedy Memes*, *Instagram @autoviral_reels*).
- Select target channels with checkboxes during video generation.
- Manage OAuth 2.0 Client Keys, Refresh Tokens, and Instagram Long-Lived Access Tokens.

### 5. 🗄️ Pluggable Multi-Database Architecture
Switch between **MSSQL (SQL Server)**, **PostgreSQL**, **MySQL**, or **SQLite** by changing a single line in `.env`:
```env
DB_TYPE=mssql       # Switch to: postgres, mysql, sqlite
DB_HOST=localhost
DB_PORT=1433        # 5432 for Postgres, 3306 for MySQL
DB_NAME=autoviral_db
DB_USER=sa
DB_PASS=YourStrongPasswordHere
```

---

## 🏗️ System Architecture

```
AI-AutoViral-Studio/
├── frontend/                  ← Responsive Light/Dark SPA Dashboard
│   ├── css/main.css           ← Clean White SaaS Theme + Dark Mode
│   ├── js/app.js              ← Router, Auto-Pilot Engine, Modals, WebAudio
│   └── index.html             ← Semantic HTML5 Templates (AutoPilot, Publisher, etc.)
├── dev-server/                ← Interactive Development Server & API Hub (Port 4000)
│   └── server.js              ← Express API, AI Proxies, SPA Routing
├── core/                      ← Shared DAL, DB Connection Pool (MSSQL/PG/SQLite)
├── modules/                   ← Standalone Reusable Microservices
│   ├── viral-analyzer/        ← Trend scrapers (YouTube, Reddit, Google Trends)
│   ├── content-generator/     ← LLM Script & Metadata Prompts (Groq, Gemini, OpenAI)
│   ├── video-generator/       ← FFmpeg, Edge-TTS, Word-level Whisper Captions
│   ├── publisher/             ← YouTube Data API v3 & Meta Graph API Dispatchers
│   ├── scheduler/             ← BullMQ Cron Pipeline Automator
│   └── analytics-tracker/     ← Video views & engagement sync
└── database/                  ← Migrations & Seeds for MSSQL, Postgres, SQLite
```

---

## ⚡ Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- [Git](https://git-scm.com/)
- (Optional) [FFmpeg](https://ffmpeg.org/) for local video rendering

### 1. Clone the Repository
```bash
git clone https://github.com/premranjanpro/ai-auto-viral-studio.git
cd ai-auto-viral-studio
```

### 2. Configure Environment Variables
```bash
cp .env.example .env
```
Edit `.env` with your preferred database and AI keys:
```env
# AI Model (Free Groq or Gemini recommended)
AI_PROVIDER=groq
GROQ_API_KEY=gsk_your_free_key_from_console_groq_com

# Database (MSSQL default, easily switch to postgres or sqlite)
DB_TYPE=mssql
DB_HOST=localhost
DB_PORT=1433
DB_NAME=autoviral_db
DB_USER=sa
DB_PASS=YourStrongPassword
```

### 3. Launch Development Server & Studio UI
```bash
cd dev-server
npm install
node server.js
```
Open **[http://localhost:4000](http://localhost:4000)** in your browser!

---

## 🖥️ Studio Routes & Pages

| Route | Page | Description |
| :--- | :--- | :--- |
| `/dashboard` | **Pipeline Dashboard** | Real-time overview of active jobs, viral predictions, and platform reach. |
| `/autopilot` | **AI Auto-Pilot Studio** | 1-Click video creation from idea to multi-channel publishing. |
| `/trends` | **Viral Analyzer** | Discovers breakout hooks, hashtags, and engagement velocity. |
| `/content` | **Content Generator** | AI-generated scripts, 4 viral A/B title variants, and tags. |
| `/video` | **Video Generator** | Visual style selector, Edge-TTS voices, live BGM player, and 4K preview. |
| `/publisher` | **Publisher & Queue** | 9:16 video cards, live preview player, and multi-channel dispatcher. |
| `/settings` | **Settings & Connections** | Multi-channel social accounts, API keys, and database config. |

---

## 🔐 Social Media Platform API Setup

### YouTube Shorts
1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Enable **YouTube Data API v3**.
3. Create **OAuth 2.0 Client ID** and copy `Client ID` and `Client Secret`.
4. Paste into **Settings ➔ API & Connections ➔ Add Channel**.

### Instagram Reels & Facebook Pages
1. Go to [Meta for Developers](https://developers.facebook.com/).
2. Create an App and select **Instagram Graph API**.
3. Generate a **Long-Lived User Access Token** via Graph API Explorer.
4. Paste into **Settings ➔ Add Channel**.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

**Built with ❤️ for creators and AI developers.**
