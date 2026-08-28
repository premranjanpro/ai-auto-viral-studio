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

const app  = express();
const PORT = process.env.DEV_PORT || 4000;

app.use(cors());
app.use(express.json());

// ─── Serve Frontend ──────────────────────────────────────────
const FRONTEND = path.join(__dirname, '../frontend');
app.use(express.static(FRONTEND));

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
      return res.json({ success: true, engine: 'python-core-fastapi', ...data });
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
    videoPath: './storage/videos/rendered_short.mp4',
    format: '1080x1920_vertical',
    splitScreen: Boolean(splitScreen),
    captionStyle: captionStyle || 'hormozi',
    completedAt: new Date().toISOString()
  });
});

// ─── Multi-Tenant SaaS & RBAC Backend Engine ─────────────────
let tenants = [
  {
    id: 't-master-001',
    companyName: 'GIndiaHR Global Master (HQ)',
    subdomain: 'master',
    planId: 'enterprise',
    status: 'ACTIVE',
    videoLimitMonthly: 999999,
    videosUsedCurrentMonth: 14,
    adminEmail: 'admin@gindiahr.com',
    createdAt: '2026-08-01T00:00:00Z'
  },
  {
    id: 't-creator-002',
    companyName: 'Tech Creators Studio India',
    subdomain: 'techcreators',
    planId: 'pro',
    status: 'ACTIVE',
    videoLimitMonthly: 100,
    videosUsedCurrentMonth: 42,
    adminEmail: 'creator@techstudio.com',
    createdAt: '2026-08-10T10:30:00Z'
  },
  {
    id: 't-meme-003',
    companyName: 'Meme Shorts Daily Agency',
    subdomain: 'memedaily',
    planId: 'starter',
    status: 'ACTIVE',
    videoLimitMonthly: 10,
    videosUsedCurrentMonth: 8,
    adminEmail: 'user@memedaily.com',
    createdAt: '2026-08-18T14:15:00Z'
  },
  {
    id: 't-spam-004',
    companyName: 'Spam Bot Network (Flagged)',
    subdomain: 'spambot',
    planId: 'starter',
    status: 'BLOCKED',
    videoLimitMonthly: 10,
    videosUsedCurrentMonth: 10,
    adminEmail: 'bot@spamnetwork.xyz',
    createdAt: '2026-08-20T09:00:00Z'
  }
];

let subscriptionPlans = {
  starter: {
    id: 'starter',
    name: 'Starter (Free Tier)',
    priceMonthly: 0,
    videoLimit: 10,
    maxChannels: 1,
    exportQuality: '720p HD (Watermarked)',
    allowedMenus: ['dashboard', 'story', 'video', 'media'],
    features: ['10 Videos / month', 'Standard Edge-TTS Voices', 'Single Channel Publish', 'Basic Story Studio']
  },
  pro: {
    id: 'pro',
    name: 'Pro Creator Plan',
    priceMonthly: 999,
    videoLimit: 100,
    maxChannels: 3,
    exportQuality: '1080p Full HD (No Watermark)',
    allowedMenus: ['dashboard', 'autopilot', 'story', 'trends', 'content', 'video', 'media', 'scheduler'],
    features: ['100 Videos / month', 'Full AI Auto-Pilot Level 1-3', 'Live Voice Recording', 'Viral Trend Analyzer', '3 Social Channels']
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise Unlimited',
    priceMonthly: 2999,
    videoLimit: 999999,
    maxChannels: 999,
    exportQuality: '4K 60fps Ultra HD',
    allowedMenus: ['dashboard', 'autopilot', 'story', 'trends', 'content', 'video', 'publisher', 'analytics', 'media', 'pipeline', 'scheduler', 'settings'],
    features: ['Unlimited Videos', 'Full Auto-Pilot to Multi-Channels', 'Priority AI Cloud Rendering', 'Custom API Keys', 'Multi-Tenant Management']
  }
};

let tenantMenuOverrides = {
  't-creator-002': {
    'publisher': true // Super admin granted custom publisher access override to techcreators
  }
};

let currentUser = {
  id: 'u-super-001',
  email: 'admin@gindiahr.com',
  fullName: 'Super Administrator',
  role: 'SUPER_ADMIN',
  tenantId: 't-master-001',
  tenantName: 'GIndiaHR Global Master (HQ)',
  planId: 'enterprise'
};

// Current Session Info
app.get('/api/auth/current-user', (req, res) => {
  const t = tenants.find(x => x.id === currentUser.tenantId) || tenants[0];
  const p = subscriptionPlans[t.planId] || subscriptionPlans.enterprise;
  const overrides = tenantMenuOverrides[t.id] || {};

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

// Admin: List all tenants (Protected: admin@gindiahr.com only)
app.get('/api/admin/tenants', (req, res) => {
  if (currentUser.email !== 'admin@gindiahr.com') {
    return res.status(403).json({ error: 'Access Denied: Super Admin only' });
  }

  const enriched = tenants.map(t => ({
    ...t,
    planDetails: subscriptionPlans[t.planId] || subscriptionPlans.starter,
    overrides: tenantMenuOverrides[t.id] || {}
  }));

  res.json({ tenants: enriched });
});

// Admin: Block / Unblock Tenant
app.post('/api/admin/tenants/block', (req, res) => {
  if (currentUser.email !== 'admin@gindiahr.com') {
    return res.status(403).json({ error: 'Access Denied: Super Admin only' });
  }
  const { tenantId, status } = req.body;
  const t = tenants.find(x => x.id === tenantId);
  if (t) {
    t.status = status;
    return res.json({ success: true, tenant: t });
  }
  res.status(404).json({ error: 'Tenant not found' });
});

// Admin: Update Tenant Subscription Plan
app.post('/api/admin/tenants/plan', (req, res) => {
  if (currentUser.email !== 'admin@gindiahr.com') {
    return res.status(403).json({ error: 'Access Denied: Super Admin only' });
  }
  const { tenantId, planId, customLimit } = req.body;
  const t = tenants.find(x => x.id === tenantId);
  if (t && subscriptionPlans[planId]) {
    t.planId = planId;
    t.videoLimitMonthly = customLimit || subscriptionPlans[planId].videoLimit;
    return res.json({ success: true, tenant: t });
  }
  res.status(404).json({ error: 'Tenant or Plan not found' });
});

// Admin: Custom Menu Permission Override
app.post('/api/admin/tenants/override-menu', (req, res) => {
  if (currentUser.email !== 'admin@gindiahr.com') {
    return res.status(403).json({ error: 'Access Denied: Super Admin only' });
  }
  const { tenantId, menuKey, isEnabled } = req.body;
  if (!tenantMenuOverrides[tenantId]) {
    tenantMenuOverrides[tenantId] = {};
  }
  tenantMenuOverrides[tenantId][menuKey] = isEnabled;
  res.json({ success: true, overrides: tenantMenuOverrides[tenantId] });
});

// Admin: Get / Update Plans
app.get('/api/admin/plans', (req, res) => {
  res.json({ plans: subscriptionPlans });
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
