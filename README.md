# 🚀 AI AutoViral Studio

> **Enterprise Multi-Tenant AI Video Production & Automated Publishing Platform**  
> Generate high-retention 9:16 vertical Shorts, Reels, and TikToks at scale with autonomous AI agent workflows, custom channel identity training, and multi-channel publishing.

---

## 🌟 Core Features & Modules

### 1. 👑 Master Conductor & Agent Skills (`.agents/skills/`)
An autonomous 4-stage agent pipeline that takes an idea or trend and produces a fully finished, broadcast-ready 1080x1920 MP4 in under 30 seconds:
- **`viral-trend-hunter`**: Scans velocity and psychological hooks across YouTube, TikTok, Reels, and Google Trends.
- **`creative-remixer`**: Injects user custom scripts, photos, branding, or AI-generated 3D visuals.
- **`video-production-engine`**: MoviePy 9:16 rendering with Edge-TTS neural voices, Hormozi/MrBeast bouncy captions, and split-screen mode.
- **`social-autoposter`**: Schedules and publishes across YouTube Shorts, Instagram Reels, and TikTok with high-conversion auto-pinned comments.

### 2. 🪪 Identity Training Studio (`/identity`)
Train and deploy personal character models directly from your social footprint:
- **Channel AI Profiling**: Paste any YouTube or Instagram channel URL (e.g., family vlogs, comedy, tech reviews). AI analyzes voice frequency, speech cadence, and humor dynamics.
- **Personality Rigging**: Assign roles (Myself, Beti, Beta, Wife, Mother, Father) with neural voice allocation (`hi-IN-SwaraNeural`, `hi-IN-AaravNeural`, `hi-IN-MadhurNeural`) and personality traits.
- **Strict Multi-Tenant Isolation**: Each tenant organization only sees and uses their own trained character models.
- **1-Click Generation**: Use trained personas directly in Story Studio or generate instant comedy dialogue.

### 3. 🎭 AI Story & 2D Animation Studio (`/story`)
- **Brain-Rot Split-Screen**: Top 50% story visuals + Bottom 50% hypnotic loops (Subway Surfers, Minecraft, ASMR Slime) for 2x viewer retention.
- **300 Viral Story Presets**: Categorized library covering Family Comedy, Swag Attitude, Horror Mysteries, Business Motivation, and Tech.
- **Alex Hormozi Subtitles**: Real-time bouncy karaoke text with dynamic color highlights and emoji accents.
- **2D Sprite Animation**: Character avatars that react and animate in sync with dialogue pacing.

### 4. 🗄️ Media & SFX Library (`/media`)
- **Live Web Audio API Synthesis**: Authentic sound effects (Alarm Clock, Laugh Track, Sad Violin, Explosion Boom, Police Siren, Notification Ding, Victory Fanfare) synthesized in-browser.
- **BGM & Stock Loops**: 25+ viral background loops, royalty-free audio tracks, and transitions.
- **Asset Uploader**: Upload your own audio and video files directly into your workspace.

### 5. 🏢 Multi-Tenant SaaS & RBAC
- **Role-Based Access Control**: Super Admin (`admin@gindiahr.com`), Tenant Admin (Pro Creator), and Standard User (Free Tier).
- **Subscription Tiers**: Starter (10 videos/mo), Pro (100 videos/mo), Enterprise Unlimited (4K 60fps, unlimited renders).
- **Tenant Management**: Dynamic menu overrides, account status control, and monthly usage tracking.

### 6. ⚡ Commercial AI Pipeline (OpusClip & CapCut Caliber)
- **Step 1: Word-Level Bouncy Karaoke Captions (`karaoke_engine.py`)**: Sub-second speech alignment via Edge-TTS WordBoundary and faster-whisper. Active words bounce with dynamic glowing highlights on dark translucent pill backings.
- **Step 2: Smart 9:16 Speaker Auto-Reframe (`smart_reframe.py`)**: Real-time MediaPipe and OpenCV face tracking with Exponential Moving Average (EMA) trajectory smoothing to auto-center speakers from 16:9 widescreen into 9:16 Shorts/Reels.
- **Step 3: Photo-to-Talking Face Avatar (`talking_avatar.py`)**: Audio RMS envelope-driven mouth visemes (`A, E, O, closed`), natural eye blinking, and conversational head sway for personal channel identities.
- **Combined Talking Avatar + Karaoke Engine (`talking_karaoke_composite.py`)**: Seamless composite of talking avatar lip-sync at top/center with live active word bouncy karaoke subtitles at bottom/center.

### 7. 🔬 Script Research & Storyboard Lab (`/research`)
- **Persistent Comedic Storyboards**: Draft multi-scene comedy scripts with persistent database storage.
- **Incremental Multi-Day Workflow**: Draft 4 scenes today, come back days later to add scenes, tweak character voices, emotions, and SFX without losing progress.
- **Multi-Scene Video Production**: 1-Click render stitching all storyboard scenes into a finished 9:16 short with previous cut history.

### 8. 😂 Funny Commercial Ads Studio (`/funny-ads`)
- **High-Velocity Viral Comedy Ad Formulas**: Pre-built Indian commercial angles (Pati-Patni Anniversary Emergency, Chintu Ka 99% Formula, Subah Ki Chai Energy, Online Shopping Reality vs Expectation).
- **1-Click AI Script Generator**: Generates punchy 4-act funny commercial scripts (Hook ➔ Relatable Problem ➔ Product Hero Twist ➔ Promo Code CTA).
- **Instant 9:16 Ad Render**: Direct production with character voiceovers and Hormozi bouncy subtitles.

---

## 🏗️ Architecture

```
AI AutoViral Studio
├── frontend/                     # Modern Vanilla SPA (Dashboard, Story, Identity, Media, Editor)
│   ├── js/                       # Router, Conductor bridge, Media library, Family studio
│   └── css/                      # Responsive modern design system
├── dev-server/                   # Express.js multi-tenant API & development server
│   └── server.js                 # API endpoints, auth simulation, database routes
├── core/database/                # Persistent JSON/SQLite/PostgreSQL database service
│   └── db_service.js             # Tenant-isolated records, models, channels & usage
├── python-core/                  # High-performance video compositor & AI engines
│   ├── conductor_pipeline.py     # Master Conductor orchestrator (CLI & Web API)
│   ├── video_compositor.py       # MoviePy 9:16 vertical video renderer
│   ├── voice_engine.py           # Edge-TTS neural speech synthesizer
│   └── video_remixer.py          # Long-to-short URL remixer
└── .agents/skills/               # Antigravity multi-agent skill definitions
```

---

## ⚡ Quick Start

### Prerequisites
- **Node.js**: v18.0 or higher
- **Python**: v3.10 or higher
- **FFmpeg**: Installed and available on your system `PATH`

### 1. Installation

```bash
# Clone the repository
git clone https://github.com/premranjanpro/ai-auto-viral-studio.git
cd ai-auto-viral-studio

# Install Node.js dependencies
npm install

# Install Python dependencies
pip install -r python-core/requirements.txt
```

### 2. Configure Environment

Create a `.env` file in the root directory:

```env
DEV_PORT=4000
AI_PROVIDER=groq                     # groq | openrouter | openai | gemini
GROQ_API_KEY=your_groq_api_key_here
```

### 3. Start the Application

```bash
# Start the Web Application & API Server
node dev-server/server.js
```

Open **`http://localhost:4000`** in your browser.

---

## 🎬 CLI Conductor Usage

Render a complete viral video directly from the terminal:

```bash
cd python-core

# Autonomous generation (AI selects trending topic & renders)
python conductor_pipeline.py

# Custom script/text injection
python conductor_pipeline.py --custom-text "नमस्ते दोस्तों! यह AI ऑटो-वायरल स्टूडियो का टेस्ट वीडियो है।"

# Custom topic with split-screen mode
python conductor_pipeline.py --topic "Space Mysteries" --split-screen
```

Rendered outputs are saved to `python-core/storage/videos/`.

---

## 📄 License
Released under the [MIT License](LICENSE).
