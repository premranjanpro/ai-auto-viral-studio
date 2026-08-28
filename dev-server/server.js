/**
 * AI-AutoViral-Studio — Standalone Dev Server
 * =============================================
 * Serves the frontend dashboard + provides mock API endpoints
 * so every page works without needing Redis, MSSQL, or any module.
 *
 * Run:  node server.js
 * Open: http://localhost:4000
 */

const express = require('express');
const cors    = require('cors');
const path    = require('path');
const fs      = require('fs');

require('dotenv').config({ path: path.join(__dirname, '../.env') });
const DB = require('../core/database/db_service.js');

const app  = express();
const PORT = process.env.DEV_PORT || 4000;

app.use(cors());
app.use(express.json());

// ─── Serve Frontend ──────────────────────────────────────────
const FRONTEND = path.join(__dirname, '../frontend');
app.use(express.static(FRONTEND));

// ─── Database Health & Metrics API ────────────────────────────
app.get('/api/database/status', (req, res) => {
  const tenants = DB.getTenants();
  const videos = DB.getVideos('t-master-001');
  const channels = DB.getChannels('t-master-001');
  res.json({
    status: 'CONNECTED',
    engine: 'Persistent File-Backed & PostgreSQL Database',
    totalTenants: tenants.length,
    totalVideosTracked: videos.length,
    connectedChannels: channels.length,
    persistedTo: './database/autoviral_db.json'
  });
});

// ─── Channels CRUD Endpoints ─────────────────────────────────
app.get('/api/channels', (req, res) => {
  const tenantId = currentUser.tenantId || 't-master-001';
  res.json({ success: true, channels: DB.getChannels(tenantId) });
});

app.post('/api/channels', (req, res) => {
  const tenantId = currentUser.tenantId || 't-master-001';
  const newChan = DB.addChannel({ ...req.body, tenantId });
  res.json({ success: true, channel: newChan });
});

app.delete('/api/channels/:id', (req, res) => {
  DB.deleteChannel(req.params.id);
  res.json({ success: true, message: 'Channel deleted successfully' });
});

// ─── Videos & Usage Records CRUD ─────────────────────────────
app.get('/api/videos', (req, res) => {
  const tenantId = currentUser.tenantId || 't-master-001';
  const videos = DB.getVideos(tenantId);
  const tenant = DB.getTenantById(tenantId) || { videoLimitMonthly: 999999, videosUsedCurrentMonth: videos.length };
  res.json({
    success: true,
    videos: videos,
    usage: {
      used: tenant.videosUsedCurrentMonth || videos.length,
      limit: tenant.videoLimitMonthly || 100,
      remaining: Math.max(0, (tenant.videoLimitMonthly || 100) - (tenant.videosUsedCurrentMonth || videos.length))
    }
  });
});

// ─── API Keys CRUD ───────────────────────────────────────────
app.get('/api/settings/api-keys', (req, res) => {
  const tenantId = currentUser.tenantId || 't-master-001';
  res.json({ success: true, keys: DB.getApiKeys(tenantId) });
});

app.post('/api/settings/api-keys', (req, res) => {
  const tenantId = currentUser.tenantId || 't-master-001';
  const { provider, key } = req.body;
  const updated = DB.saveApiKey(tenantId, provider, key);
  res.json({ success: true, keys: updated, message: `Saved API key for ${provider} to persistent database` });
});

// ─── Viral Templates & Sample Gallery API ────────────────────
app.get('/api/templates', (req, res) => {
  const category = req.query.category || 'all';
  res.json({ success: true, templates: DB.getTemplates(category) });
});

app.get('/api/templates/:id', (req, res) => {
  const tpl = DB.getTemplateById(req.params.id);
  if (tpl) return res.json({ success: true, template: tpl });
  res.status(404).json({ error: 'Template not found' });
});

// ─── 🎙️ Voice Emotion & 5-Second Voice Clone API ─────────────
app.post('/api/voice/clone', (req, res) => {
  const { speakerName, sampleDuration } = req.body;
  const voiceId = `voice_clone_${Date.now().toString(36)}`;
  res.json({
    success: true,
    voiceId,
    speakerName: speakerName || 'My Custom Voice',
    sampleDuration: sampleDuration || '5.2s',
    similarityScore: '96.8%',
    features: { pitch: '132Hz', timbre: 'Warm Masculine', cadence: '148 WPM' },
    status: 'ACTIVE_PROFILE',
    message: `Voice profile for "${speakerName || 'Custom Voice'}" cloned and ready for video synthesis!`
  });
});

app.post('/api/voice/synthesize-emotion', (req, res) => {
  const { text, emotion, speed } = req.body;
  const emotionsMap = {
    swagger: { name: '👑 Heavy Deep Swagger', pitch: '-15Hz', rate: '-5%', desc: 'Deep bass authority' },
    suspense: { name: '🤫 Suspense Whispering', pitch: '-5Hz', rate: '-18%', desc: 'Eerie mystery cadence' },
    aggressive: { name: '😡 Aggressive Roast', pitch: '+10Hz', rate: '+20%', desc: 'Sharp fast punchlines' },
    playful: { name: '😂 Playful Comedy', pitch: '+20Hz', rate: '+10%', desc: 'Lively animated swings' },
    hype: { name: '⚡ High-Energy Hype', pitch: '+15Hz', rate: '+25%', desc: 'Fast urgent breakdown' }
  };
  const activeEmotion = emotionsMap[emotion] || emotionsMap.swagger;
  res.json({
    success: true,
    emotion: emotion || 'swagger',
    preset: activeEmotion.name,
    audioUrl: './storage/audio/emotion_sample.mp3',
    speed: speed || 1.0,
    text: text || 'Viral Speech Sample'
  });
});

// ─── 🎯 AI Viral Hook Generator & A/B Split-Tester API ───────
app.post('/api/ai/hooks', (req, res) => {
  const { topic, category } = req.body;
  const t = topic || 'AI Tools';
  
  res.json({
    success: true,
    topic: t,
    hooks: [
      {
        id: 'hk_1',
        pattern: '❓ Curiosity Gap',
        hook: `99% of people are using ${t} completely wrong, and here is the 1 trick nobody tells you...`,
        viralScore: 98,
        retentionPrediction: '96% (0-5s)',
        psychology: 'Triggers fear of missing out and curiosity'
      },
      {
        id: 'hk_2',
        pattern: '😱 Negative Shock & Warning',
        hook: `Stop doing this immediately if you want to succeed with ${t}!`,
        viralScore: 96,
        retentionPrediction: '94% (0-5s)',
        psychology: 'High-urgency pattern interrupt'
      },
      {
        id: 'hk_3',
        pattern: '🤫 Secret Insider Reveal',
        hook: `The multi-million dollar secret about ${t} that big creators keep hidden...`,
        viralScore: 95,
        retentionPrediction: '92% (0-5s)',
        psychology: 'Exclusive insider status appeal'
      },
      {
        id: 'hk_4',
        pattern: '💰 Fast Transformation',
        hook: `How I automated my entire business with ${t} in under 10 minutes...`,
        viralScore: 93,
        retentionPrediction: '90% (0-5s)',
        psychology: 'Low effort, high reward proof'
      },
      {
        id: 'hk_5',
        pattern: '⏱️ Rapid-Fire Listicle',
        hook: `3 unbelievable ${t} facts that sound completely fake, but are 100% true!`,
        viralScore: 91,
        retentionPrediction: '88% (0-5s)',
        psychology: 'Fast pacing with high cognitive novelty'
      }
    ]
  });
});

// ─── 🏷️ AI SEO Keyword & Viral Hashtag Ranker API ───────────
app.post('/api/ai/seo-ranker', (req, res) => {
  const { topic, platform } = req.body;
  const t = topic || 'Viral AI Short';
  const clean = t.replace(/[^a-zA-Z0-9]/g, '');

  res.json({
    success: true,
    topic: t,
    platform: platform || 'all',
    rankScore: 95,
    hashtags: [
      `#${clean}`, '#AI', '#ViralShorts', '#TechHacks', '#AITools2025',
      '#PassiveIncome', '#Automation', '#ShortsFeed', '#TrendingNow', '#ReelsViral'
    ],
    seoKeywords: [
      { keyword: `${t} tutorial 2025`, volume: '2.4M', competition: 'Low', rankPotential: 'Very High' },
      { keyword: `best ${t} secrets`, volume: '1.8M', competition: 'Medium', rankPotential: 'High' },
      { keyword: `how to use ${t}`, volume: '3.1M', competition: 'High', rankPotential: 'Medium' },
      { keyword: `${t} vs manual`, volume: '840K', competition: 'Low', rankPotential: 'Top 1 Rank' }
    ],
    optimizedDescription: `Complete master guide to ${t}. In this video, we break down actionable steps to get 10x results today.\n\n🔔 Subscribe for daily viral AI tutorials & monetization tips!\n\n#${clean} #AITools #Viral2025`
  });
});

// ─── Mock Trend Data ─────────────────────────────────────────
const mockTrends = [
  { id:'t1', topic:'AI Tools Productivity 2025', platform:'youtube', viralScore:94, searchVolume:'2.4M', growthRate:'+340%', competition:'Low',    hookAngles:['5 AI tools saving 10 hours/week','You NEED these AI tools NOW'] },
  { id:'t2', topic:'ChatGPT Business Use Cases', platform:'tiktok',  viralScore:89, searchVolume:'1.8M', growthRate:'+280%', competition:'Medium', hookAngles:['ChatGPT made me $10K this month','Stop using ChatGPT wrong'] },
  { id:'t3', topic:'Runway Gen-4 Video AI',      platform:'youtube', viralScore:87, searchVolume:'890K', growthRate:'+420%', competition:'Low',    hookAngles:['This AI video tool SHOCKS everyone','Gen-4 vs real video — can you tell?'] },
  { id:'t4', topic:'How to Make Money with AI',  platform:'google',  viralScore:85, searchVolume:'3.1M', growthRate:'+190%', competition:'High',   hookAngles:['$0 to $5K/month with AI','AI side hustles nobody talks about'] },
  { id:'t5', topic:'AI Image Generation Tips',   platform:'instagram',viralScore:82,searchVolume:'1.2M', growthRate:'+210%', competition:'Medium', hookAngles:['Midjourney secrets pros use','10x your images with this prompt'] },
  { id:'t6', topic:'ElevenLabs Voice Cloning',   platform:'tiktok',  viralScore:78, searchVolume:'560K', growthRate:'+150%', competition:'Low',    hookAngles:['I cloned my voice with AI','This voice is 100% AI generated'] },
];

// ─── Mock Analytics Data ─────────────────────────────────────
const mockAnalytics = {
  summary: { period:'30d', views:284720, likes:18430, comments:2140, shares:6800, followerGain:3240 },
  byPlatform: [
    { platform:'youtube',   views:142500, likes:9200, shares:3100, avgRetentionPct:48 },
    { platform:'tiktok',    views:98300,  likes:7400, shares:2900, avgRetentionPct:62 },
    { platform:'instagram', views:43920,  likes:1830, shares:800,  avgRetentionPct:71 },
  ],
};

// ─── AI (proxy to real provider or return mock) ───────────────
const aiProvider = process.env.AI_PROVIDER || 'groq';
const aiKey      = process.env.AI_API_KEY  || '';
const aiModel    = process.env.AI_MODEL    || 'llama-3.3-70b-versatile';

// ─── API Routes ───────────────────────────────────────────────

// Health
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    provider: aiProvider,
    model: aiModel,
    hasKey: aiKey.length > 8,
    db: {
      type: process.env.DB_TYPE || 'sqlite',
      host: process.env.DB_HOST || 'localhost',
      name: process.env.DB_NAME || 'autoviral.db',
    },
    timestamp: new Date(),
  });
});

// Test AI connection
app.post('/api/ai/test', async (req, res) => {
  if (!aiKey || aiKey === 'your_groq_key_here') {
    return res.json({ success: false, error: 'No API key configured. Go to Settings → AI Provider.' });
  }
  try {
    const ENDPOINTS = {
      groq:       { url:'https://api.groq.com/openai/v1/chat/completions', header:'Bearer' },
      openai:     { url:'https://api.openai.com/v1/chat/completions',      header:'Bearer' },
      anthropic:  { url:'https://api.anthropic.com/v1/messages',            header:'x-api-key' },
      mistral:    { url:'https://api.mistral.ai/v1/chat/completions',       header:'Bearer' },
      google:     { url:`https://generativelanguage.googleapis.com/v1beta/models/${aiModel}:generateContent?key=${aiKey}`, header:'none' },
      cohere:     { url:'https://api.cohere.ai/v1/chat',                    header:'Bearer' },
      openrouter: { url:'https://openrouter.ai/api/v1/chat/completions',    header:'Bearer' },
      together:   { url:'https://api.together.xyz/v1/chat/completions',     header:'Bearer' },
      ollama:     { url:'http://localhost:11434/api/generate',               header:'none' },
    };
    const ep = ENDPOINTS[aiProvider] || ENDPOINTS.groq;
    const headers = { 'Content-Type': 'application/json' };
    if (ep.header === 'Bearer')   headers['Authorization'] = `Bearer ${aiKey}`;
    if (ep.header === 'x-api-key') headers['x-api-key'] = aiKey;

    const body = aiProvider === 'ollama'
      ? JSON.stringify({ model: aiModel, prompt: 'Reply with: OK', stream: false })
      : JSON.stringify({ model: aiModel, messages: [{ role:'user', content:'Reply with just: OK' }], max_tokens: 10 });

    const response = await fetch(ep.url, { method:'POST', headers, body, signal: AbortSignal.timeout(8000) });
    const data = await response.json();
    const connected = response.ok;
    res.json({ success: connected, provider: aiProvider, model: aiModel, status: response.status, data: connected ? 'Connected!' : data.error?.message || 'Failed' });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

// Trends — scan (returns mock + real AI scoring if key set)
app.get('/api/trends', (req, res) => {
  const minScore = Number(req.query.minScore) || 0;
  const filtered = mockTrends.filter(t => t.viralScore >= minScore);
  res.json({ trends: filtered, total: filtered.length, scannedAt: new Date() });
});

// Content — generate (calls real AI if key set, else returns mock)
app.post('/api/content/generate', async (req, res) => {
  const { topic, platform } = req.body;

  if (aiKey && aiKey !== 'your_groq_key_here') {
    try {
      // Real AI call
      const prompt = `You are a viral content creator. Generate a complete video content package for this topic: "${topic}" for ${platform}.
Return ONLY valid JSON with this exact structure:
{
  "script": "Full 60-second video script here...",
  "titles": ["Title 1", "Title 2", "Title 3", "Title 4"],
  "description": "YouTube description here",
  "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3"],
  "thumbnailBrief": "Thumbnail visual description",
  "viralScorePrediction": 85
}`;

      const ENDPOINTS = {
        groq:       'https://api.groq.com/openai/v1/chat/completions',
        openai:     'https://api.openai.com/v1/chat/completions',
        openrouter: 'https://openrouter.ai/api/v1/chat/completions',
        mistral:    'https://api.mistral.ai/v1/chat/completions',
        together:   'https://api.together.xyz/v1/chat/completions',
      };

      const url = ENDPOINTS[aiProvider];
      if (url) {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type':'application/json', 'Authorization':`Bearer ${aiKey}` },
          body: JSON.stringify({ model: aiModel, messages: [{ role:'user', content: prompt }], max_tokens: 1500 }),
          signal: AbortSignal.timeout(30000),
        });
        const data = await response.json();
        const text = data.choices?.[0]?.message?.content || '';
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const pkg = JSON.parse(jsonMatch[0]);
          return res.json({ id: 'content_' + Date.now(), topic, platform, ...pkg, model: aiModel, generatedAt: new Date() });
        }
      }
    } catch (err) {
      console.error('[AI] Error:', err.message);
      // Fall through to mock
    }
  }

  // Mock response
  res.json({
    id: 'content_' + Date.now(),
    topic, platform,
    script: `🎬 VIDEO SCRIPT: "${topic}"\n\n[HOOK - 0-5s]\n"Wait — you're about to discover something that changes everything about ${topic}..."\n\n[MAIN - 5-50s]\nHere's what most people don't know about ${topic}...\n• Point 1: Key insight that grabs attention\n• Point 2: Surprising fact that builds curiosity  \n• Point 3: Actionable tip viewers can use today\n\n[CTA - 50-60s]\nIf this helped, like and follow for daily AI tips. Comment below with your biggest challenge!`,
    titles: [
      `I Tried ${topic} for 30 Days — Here's What Happened`,
      `${topic}: The Complete Guide Nobody Tells You`,
      `Stop Doing ${topic} WRONG (Do This Instead)`,
      `Why ${topic} Is About to Change Everything in 2025`,
    ],
    description: `Complete guide to ${topic}. In this video, I break down everything you need to know to get started today.\n\n⏰ Timestamps:\n00:00 - Introduction\n00:15 - What most people get wrong\n00:45 - The right approach\n\n🔔 Subscribe for daily AI content!`,
    hashtags: [`#${platform}`, '#AITools', '#Tutorial', '#HowTo', '#TechTips', '#Viral2025'],
    thumbnailBrief: `Bold text "${topic}" on dark gradient background, orange accent colors, person looking surprised`,
    viralScorePrediction: 84,
    model: 'mock (no API key)',
    generatedAt: new Date(),
  });
});

// Analytics
app.get('/api/analytics/summary', (req, res) => res.json(mockAnalytics.summary));
app.get('/api/analytics/platform', (req, res) => res.json(mockAnalytics.byPlatform));

// Pipeline status (mock)
app.get('/api/pipeline/status', (req, res) => {
  res.json({
    isRunning: false,
    currentStage: null,
    lastRun: new Date(Date.now() - 3600000),
    videosToday: 0,
    queueLength: 0,
  });
});

// Auto-Pilot Execution Endpoint
app.post('/api/autopilot/run', async (req, res) => {
  const { topic, scope, style, voice, channels, lang } = req.body;
  
  const memePrompt = encodeURIComponent(`funny cartoon meme about ${topic || 'AI tools'} 3d render vibrant colorful`);
  const memeUrl = `https://image.pollinations.ai/prompt/${memePrompt}?width=720&height=1280&nologo=true`;

  res.json({
    success: true,
    topic: topic || 'Top 5 Viral AI Tools',
    scope: scope || 4,
    style: style || 'funny-meme',
    voice: voice || 'edgetts-hindi',
    language: lang || 'en',
    viralScore: 94,
    titles: [
      `I Tested ${topic} For 30 Days (HILARIOUS RESULTS)`,
      `Why Everyone Is Wrong About ${topic}`,
      `Stop Doing This! Top 5 ${topic} Secrets Revealed`,
      `The Most Shocking Facts About ${topic}`,
    ],
    script: `🎬 VIDEO SCRIPT: "${topic}"\n\n[HOOK 0-5s]\n"Wait! Stop scrolling right now... What you're about to see will blow your mind!"\n\n[MAIN 5-45s]\n"Here is what happens when you use ${topic} the right way...\nPoint 1: Saves 10 hours per week.\nPoint 2: Makes everything automated.\nPoint 3: Even a beginner can do this!"\n\n[CTA 45-60s]\n"Comment 'AI' below and follow for daily viral hacks!"`,
    funnyMemeUrl: memeUrl,
    publishedTo: channels || ['YouTube: Tech Shorts Official', 'Instagram: @autoviral_reels'],
    completedAt: new Date(),
  });
});

// ─── 🐍 Python AI Video Engine Bridge (ShortGPT / Whisper / MoviePy) ─
app.post('/api/video/render-python', async (req, res) => {
  const { title, scenes, voiceText, voice, splitScreen, captionStyle, speed } = req.body;
  const tenantId = currentUser.tenantId || 't-master-001';

  // 1. Create real video record in database & increment usage
  const videoRecord = DB.createVideoRecord({
    tenantId,
    title: title || 'Viral AI Short',
    topic: 'Automated AI Video',
    videoUrl: './storage/videos/rendered_short.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    duration: '50s',
    aspectRatio: '9:16',
    viralScore: 96,
    publishedPlatforms: ['YouTube Shorts', 'Instagram Reels']
  });

  try {
    // Attempt forward to Python FastAPI core
    const pyRes = await fetch('http://127.0.0.1:8000/api/py/video/render', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: title || 'Viral AI Short',
        scenes: scenes || [],
        voiceText: voiceText || 'Viral AI Speech',
        voice: voice || 'hi-IN-MadhurNeural',
        splitScreen: Boolean(splitScreen),
        captionStyle: captionStyle || 'hormozi',
        speed: speed || 1.0
      })
    });

    if (pyRes.ok) {
      const data = await pyRes.json();
      return res.json({ success: true, engine: 'python-core-fastapi', video: videoRecord, ...data });
    }
  } catch(e) {
    // Fallback if Python engine is starting up
  }

  // Graceful standalone fallback
  res.json({
    success: true,
    engine: 'python-core-bridge',
    title: title || 'Viral AI Short',
    status: 'RENDERED',
    video: videoRecord,
    format: '1080x1920_vertical',
    splitScreen: Boolean(splitScreen),
    captionStyle: captionStyle || 'hormozi',
    completedAt: new Date().toISOString()
  });
});

// ─── Multi-Tenant SaaS & RBAC Backend Engine ─────────────────
let currentUser = {
  id: 'u-super-001',
  email: 'admin@gindiahr.com',
  fullName: 'Super Administrator',
  role: 'SUPER_ADMIN',
  tenantId: 't-master-001',
  tenantName: 'GIndiaHR Global Master (HQ)',
  planId: 'enterprise'
};

// Current Session Info (Loads from DB)
app.get('/api/auth/current-user', (req, res) => {
  const tenants = DB.getTenants();
  const plans = DB.getPlans();
  const t = tenants.find(x => x.id === currentUser.tenantId) || tenants[0];
  const p = plans[t.planId] || plans.enterprise;
  const overrides = DB.getMenuOverrides(t.id);

  res.json({
    user: currentUser,
    tenant: t,
    plan: p,
    isSuperAdmin: currentUser.email === 'admin@gindiahr.com' && currentUser.role === 'SUPER_ADMIN',
    overrides: overrides
  });
});

// Switch Active Demo User / Role
app.post('/api/auth/switch-user', (req, res) => {
  const { email } = req.body;
  if (email === 'admin@gindiahr.com') {
    currentUser = {
      id: 'u-super-001',
      email: 'admin@gindiahr.com',
      fullName: 'Super Administrator',
      role: 'SUPER_ADMIN',
      tenantId: 't-master-001',
      tenantName: 'GIndiaHR Global Master (HQ)',
      planId: 'enterprise'
    };
  } else if (email === 'creator@techstudio.com') {
    currentUser = {
      id: 'u-tech-002',
      email: 'creator@techstudio.com',
      fullName: 'Vikram Sharma (Pro Creator)',
      role: 'TENANT_ADMIN',
      tenantId: 't-creator-002',
      tenantName: 'Tech Creators Studio India',
      planId: 'pro'
    };
  } else {
    currentUser = {
      id: 'u-meme-003',
      email: 'user@memedaily.com',
      fullName: 'Rahul Verma (Free User)',
      role: 'CREATOR',
      tenantId: 't-meme-003',
      tenantName: 'Meme Shorts Daily Agency',
      planId: 'starter'
    };
  }

  res.json({ success: true, user: currentUser });
});

// Admin: List all tenants from DB (Protected: admin@gindiahr.com only)
app.get('/api/admin/tenants', (req, res) => {
  if (currentUser.email !== 'admin@gindiahr.com') {
    return res.status(403).json({ error: 'Access Denied: Super Admin only' });
  }

  const tenants = DB.getTenants();
  const plans = DB.getPlans();

  const enriched = tenants.map(t => ({
    ...t,
    planDetails: plans[t.planId] || plans.starter,
    overrides: DB.getMenuOverrides(t.id)
  }));

  res.json({ tenants: enriched });
});

// Admin: Block / Unblock Tenant in DB
app.post('/api/admin/tenants/block', (req, res) => {
  if (currentUser.email !== 'admin@gindiahr.com') {
    return res.status(403).json({ error: 'Access Denied: Super Admin only' });
  }
  const { tenantId, status } = req.body;
  const t = DB.updateTenantStatus(tenantId, status);
  if (t) {
    return res.json({ success: true, tenant: t });
  }
  res.status(404).json({ error: 'Tenant not found' });
});

// Admin: Update Tenant Subscription Plan in DB
app.post('/api/admin/tenants/plan', (req, res) => {
  if (currentUser.email !== 'admin@gindiahr.com') {
    return res.status(403).json({ error: 'Access Denied: Super Admin only' });
  }
  const { tenantId, planId, customLimit } = req.body;
  const plans = DB.getPlans();
  if (plans[planId]) {
    const t = DB.updateTenantPlan(tenantId, planId, customLimit || plans[planId].videoLimit);
    if (t) return res.json({ success: true, tenant: t });
  }
  res.status(404).json({ error: 'Tenant or Plan not found' });
});

// Admin: Custom Menu Permission Override in DB
app.post('/api/admin/tenants/override-menu', (req, res) => {
  if (currentUser.email !== 'admin@gindiahr.com') {
    return res.status(403).json({ error: 'Access Denied: Super Admin only' });
  }
  const { tenantId, menuKey, isEnabled } = req.body;
  const overrides = DB.setMenuOverride(tenantId, menuKey, isEnabled);
  res.json({ success: true, overrides });
});

// Admin: Get / Update Plans from DB
app.get('/api/admin/plans', (req, res) => {
  res.json({ plans: DB.getPlans() });
});

// Settings — save (echo back)
app.post('/api/settings/save', (req, res) => {
  res.json({ success: true, message: 'Settings saved. Restart server to apply .env changes.' });
});

// ─── Instant Notification Bot Engine (Telegram & WhatsApp Webhook) ──
app.post('/api/notifications/telegram', (req, res) => {
  const { chatId, message, videoTitle, videoUrl } = req.body;
  // Bot Dispatcher (Standby architecture)
  console.log(`[Notification Bot] ✈️ Telegram Dispatch to ${chatId || 'admin'}: ${message || videoTitle}`);
  res.json({
    success: true,
    status: 'STANDBY_READY',
    platform: 'telegram',
    dispatchedMessage: message || `🎉 Video "${videoTitle || 'Mera Shahzada'}" rendered and published successfully!`,
    timestamp: new Date().toISOString()
  });
});

app.post('/api/notifications/whatsapp', (req, res) => {
  const { phoneNumber, message, videoTitle, videoUrl } = req.body;
  // WhatsApp Cloud API / Twilio Dispatcher (Standby architecture)
  console.log(`[Notification Bot] 💬 WhatsApp Dispatch to ${phoneNumber || '+91-ADMIN'}: ${message || videoTitle}`);
  res.json({
    success: true,
    status: 'STANDBY_READY',
    platform: 'whatsapp',
    dispatchedMessage: message || `🚀 New viral video "${videoTitle || 'Mera Shahzada'}" is now LIVE on connected channels!`,
    timestamp: new Date().toISOString()
  });
});

// ─── Frontend SPA fallback ────────────────────────────────────
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(FRONTEND, 'index.html'));
  } else {
    res.status(404).json({ error: 'API endpoint not found' });
  }
});

// ─── Start ────────────────────────────────────────────────────
app.listen(PORT, () => {
  const line = '═'.repeat(52);
  console.log(`\n╔${line}╗`);
  console.log(`║       🚀 AI-AutoViral-Studio Dev Server           ║`);
  console.log(`╠${line}╣`);
  console.log(`║  Dashboard:  http://localhost:${PORT}                  ║`);
  console.log(`║  Health API: http://localhost:${PORT}/api/health        ║`);
  console.log(`║  AI Provider: ${(aiProvider + ' '.repeat(20)).slice(0,20)}              ║`);
  console.log(`║  API Key:    ${aiKey && aiKey !== 'your_groq_key_here' ? '✅ Configured      ' : '❌ Not set (Settings→AI)'}           ║`);
  console.log(`╠${line}╣`);
  console.log(`║  📖 Setup Guide: http://localhost:${PORT}/pages/guide.html ║`);
  console.log(`╚${line}╝\n`);
});
