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

// Settings — save (echo back)
app.post('/api/settings/save', (req, res) => {
  res.json({ success: true, message: 'Settings saved. Restart server to apply .env changes.' });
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
