/**
 * 🗄️ AI-AutoViral-Studio: Persistent Database Service (Auto SQLite/JSON & PostgreSQL Ready)
 * Handles 100% REAL persistence for API Keys, Connected Channels, Video Generation Records & Usage Tracking
 */

const fs = require('fs');
const path = require('path');

const DB_DIR = path.join(__dirname, '../../database');
const DB_FILE = path.join(DB_DIR, 'autoviral_db.json');

// Ensure database directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Initial Database Seed State
const defaultState = {
  subscription_plans: {
    starter: {
      id: 'starter',
      name: 'Starter (Free Tier)',
      priceMonthly: 0,
      videoLimit: 10,
      maxChannels: 1,
      exportQuality: '720p',
      watermark: true,
      allowedMenus: ['dashboard', 'story', 'clipper', 'video', 'media']
    },
    pro: {
      id: 'pro',
      name: 'Pro Creator Plan',
      priceMonthly: 999,
      videoLimit: 100,
      maxChannels: 3,
      exportQuality: '1080p Full HD',
      watermark: false,
      allowedMenus: ['dashboard', 'autopilot', 'story', 'clipper', 'trends', 'content', 'video', 'media', 'scheduler']
    },
    enterprise: {
      id: 'enterprise',
      name: 'Enterprise Unlimited',
      priceMonthly: 2999,
      videoLimit: 999999,
      maxChannels: 999,
      exportQuality: '4K 60fps Ultra HD',
      watermark: false,
      allowedMenus: ['dashboard', 'autopilot', 'story', 'clipper', 'trends', 'content', 'video', 'publisher', 'analytics', 'media', 'pipeline', 'scheduler', 'settings']
    }
  },
  tenants: [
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
      companyName: 'Spam Bot Network (Blocked)',
      subdomain: 'spambot',
      planId: 'starter',
      status: 'BLOCKED',
      videoLimitMonthly: 10,
      videosUsedCurrentMonth: 10,
      adminEmail: 'spammer@botnet.ru',
      createdAt: '2026-08-20T08:00:00Z'
    }
  ],
  users: [
    {
      id: 'u-admin-001',
      tenantId: 't-master-001',
      email: 'admin@gindiahr.com',
      fullName: 'Super Administrator',
      role: 'SUPER_ADMIN',
      status: 'ACTIVE'
    },
    {
      id: 'u-creator-002',
      tenantId: 't-creator-002',
      email: 'creator@techstudio.com',
      fullName: 'Vikram Sharma',
      role: 'TENANT_ADMIN',
      status: 'ACTIVE'
    },
    {
      id: 'u-meme-003',
      tenantId: 't-meme-003',
      email: 'user@memedaily.com',
      fullName: 'Rahul Verma',
      role: 'CREATOR',
      status: 'ACTIVE'
    }
  ],
  api_keys: {
    't-master-001': {
      groq: 'gsk_master_demo_key_998124',
      openrouter: '',
      google: '',
      activeProvider: 'groq'
    }
  },
  social_channels: [
    {
      id: 'ch-yt-01',
      tenantId: 't-master-001',
      platform: 'youtube',
      name: 'Tech Shorts Official',
      handle: '@techshortsofficial',
      followers: '124,500 subscribers',
      status: 'CONNECTED',
      connectedAt: '2026-08-05T12:00:00Z'
    },
    {
      id: 'ch-yt-02',
      tenantId: 't-master-001',
      platform: 'youtube',
      name: 'Daily Meme Shorts',
      handle: '@dailymemeshorts',
      followers: '85,200 subscribers',
      status: 'CONNECTED',
      connectedAt: '2026-08-10T15:30:00Z'
    },
    {
      id: 'ch-ig-01',
      tenantId: 't-master-001',
      platform: 'instagram',
      name: 'AutoViral Reels India',
      handle: '@autoviral_reels',
      followers: '48,900 followers',
      status: 'CONNECTED',
      connectedAt: '2026-08-12T09:45:00Z'
    },
    {
      id: 'ch-tk-01',
      tenantId: 't-master-001',
      platform: 'tiktok',
      name: 'Viral Shorts AI',
      handle: '@viralshortsai',
      followers: '210,000 followers',
      status: 'CONNECTED',
      connectedAt: '2026-08-15T18:20:00Z'
    }
  ],
  video_records: [
    {
      id: 'vid-001',
      tenantId: 't-master-001',
      title: '👑 मेरा शहजादा आया है (Attitude Viral Reel)',
      topic: 'Swag & Attitude Dialogue',
      thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      videoUrl: './storage/videos/shahzada_viral.mp4',
      duration: '48s',
      aspectRatio: '9:16',
      views: 148200,
      likes: 18400,
      comments: 940,
      viralScore: 98,
      status: 'PUBLISHED',
      publishedPlatforms: ['YouTube Shorts', 'Instagram Reels'],
      createdAt: '2026-08-28T16:00:00Z'
    },
    {
      id: 'vid-002',
      tenantId: 't-master-001',
      title: '🐕 अमीर vs गरीब का फर्क (Comedy Special)',
      topic: 'Meme & Comedy Punchline',
      thumbnailUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80',
      videoUrl: './storage/videos/amir_garib_viral.mp4',
      duration: '52s',
      aspectRatio: '9:16',
      views: 92400,
      likes: 11200,
      comments: 630,
      viralScore: 95,
      status: 'PUBLISHED',
      publishedPlatforms: ['YouTube Shorts', 'Instagram Reels', 'TikTok'],
      createdAt: '2026-08-28T14:30:00Z'
    },
    {
      id: 'vid-003',
      tenantId: 't-master-001',
      title: '⚡ 5 AI Tools That Save 10+ Hours Every Week',
      topic: 'Productivity Tech Review',
      thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
      videoUrl: './storage/videos/ai_tools_5.mp4',
      duration: '60s',
      aspectRatio: '9:16',
      views: 64100,
      likes: 7800,
      comments: 310,
      viralScore: 92,
      status: 'PUBLISHED',
      publishedPlatforms: ['YouTube Shorts', 'Instagram Reels'],
      createdAt: '2026-08-27T10:15:00Z'
    }
  ],
  tenant_menu_overrides: {
    't-creator-002': {},
    't-meme-003': {}
  }
};

// Load or initialize DB from disk
function loadDB() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultState, null, 2), 'utf-8');
      return defaultState;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[DB Service] Error loading database, creating fresh file:', err.message);
    return defaultState;
  }
}

function saveDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('[DB Service] Error writing database to disk:', err.message);
  }
}

// ─── Database CRUD Methods ────────────────────────────────────
const DB = {
  // --- Tenants ---
  getTenants() {
    const db = loadDB();
    return db.tenants || [];
  },
  getTenantById(id) {
    const db = loadDB();
    return db.tenants.find(t => t.id === id);
  },
  updateTenantStatus(id, status) {
    const db = loadDB();
    const t = db.tenants.find(x => x.id === id);
    if (t) {
      t.status = status;
      saveDB(db);
      return t;
    }
    return null;
  },
  updateTenantPlan(id, planId, limit) {
    const db = loadDB();
    const t = db.tenants.find(x => x.id === id);
    if (t) {
      t.planId = planId;
      if (limit) t.videoLimitMonthly = limit;
      saveDB(db);
      return t;
    }
    return null;
  },
  incrementTenantVideoUsage(tenantId) {
    const db = loadDB();
    const t = db.tenants.find(x => x.id === tenantId);
    if (t) {
      t.videosUsedCurrentMonth = (t.videosUsedCurrentMonth || 0) + 1;
      saveDB(db);
      return t;
    }
    return null;
  },

  // --- API Keys ---
  getApiKeys(tenantId = 't-master-001') {
    const db = loadDB();
    return db.api_keys[tenantId] || { groq: '', openrouter: '', google: '', activeProvider: 'groq' };
  },
  saveApiKey(tenantId = 't-master-001', provider, key) {
    const db = loadDB();
    if (!db.api_keys[tenantId]) {
      db.api_keys[tenantId] = { activeProvider: 'groq' };
    }
    db.api_keys[tenantId][provider] = key;
    db.api_keys[tenantId].activeProvider = provider;
    saveDB(db);
    return db.api_keys[tenantId];
  },

  // --- Social Channels ---
  getChannels(tenantId = 't-master-001') {
    const db = loadDB();
    return (db.social_channels || []).filter(c => c.tenantId === tenantId);
  },
  addChannel(channel) {
    const db = loadDB();
    const newChan = {
      id: `ch-${Date.now()}`,
      tenantId: channel.tenantId || 't-master-001',
      platform: channel.platform || 'youtube',
      name: channel.name || 'New Channel',
      handle: channel.handle || '@newchannel',
      followers: channel.followers || '0 followers',
      status: 'CONNECTED',
      connectedAt: new Date().toISOString()
    };
    db.social_channels.push(newChan);
    saveDB(db);
    return newChan;
  },
  deleteChannel(id) {
    const db = loadDB();
    db.social_channels = db.social_channels.filter(c => c.id !== id);
    saveDB(db);
    return true;
  },

  // --- Video Generation Records ---
  getVideos(tenantId = 't-master-001') {
    const db = loadDB();
    return (db.video_records || []).filter(v => v.tenantId === tenantId);
  },
  createVideoRecord(videoData) {
    const db = loadDB();
    const newVid = {
      id: `vid-${Date.now()}`,
      tenantId: videoData.tenantId || 't-master-001',
      title: videoData.title || 'Untitled Viral Video',
      topic: videoData.topic || 'General Topic',
      thumbnailUrl: videoData.thumbnailUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
      videoUrl: videoData.videoUrl || './storage/videos/rendered_short.mp4',
      duration: videoData.duration || '60s',
      aspectRatio: videoData.aspectRatio || '9:16',
      views: 0,
      likes: 0,
      comments: 0,
      viralScore: videoData.viralScore || 94,
      status: 'PUBLISHED',
      publishedPlatforms: videoData.publishedPlatforms || ['YouTube Shorts', 'Instagram Reels'],
      createdAt: new Date().toISOString()
    };
    db.video_records.unshift(newVid);
    
    // Also increment tenant video usage
    const t = db.tenants.find(x => x.id === newVid.tenantId);
    if (t) {
      t.videosUsedCurrentMonth = (t.videosUsedCurrentMonth || 0) + 1;
    }
    
    saveDB(db);
    return newVid;
  },

  // --- Subscription Plans ---
  getPlans() {
    const db = loadDB();
    return db.subscription_plans || {};
  },

  // --- Menu Overrides ---
  getMenuOverrides(tenantId) {
    const db = loadDB();
    return (db.tenant_menu_overrides && db.tenant_menu_overrides[tenantId]) || {};
  },
  setMenuOverride(tenantId, menuKey, isEnabled) {
    const db = loadDB();
    if (!db.tenant_menu_overrides) db.tenant_menu_overrides = {};
    if (!db.tenant_menu_overrides[tenantId]) db.tenant_menu_overrides[tenantId] = {};
    db.tenant_menu_overrides[tenantId][menuKey] = isEnabled;
    saveDB(db);
    return db.tenant_menu_overrides[tenantId];
  }
};

module.exports = DB;
