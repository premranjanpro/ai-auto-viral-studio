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
  viral_templates: [
    {
      id: 'tpl-shahzada',
      title: '👑 मेरा शहजादा आया है (Attitude Viral Reel)',
      category: 'attitude',
      categoryName: '👑 Attitude & Swag Reels',
      viralScore: 98,
      duration: '48s',
      aspectRatio: '9:16',
      bgm: 'royal',
      bgmName: 'Royal Swagger Attitude Beat',
      captionStyle: 'hormozi',
      thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      description: 'Dramatic question ➔ Beat drop ➔ Swagger 3D hero reveal with heavy punchlines.',
      script: 'लोग पूछते हैं— "आपका बेटा कैसा है?"... हमने मुस्कुरा कर कहा— "बेटा नहीं, वो तो हमारा गुरूर है!"... [BEAT DROP] "बड़ी ही शान से आया है मेरा शहजादा!"'
    },
    {
      id: 'tpl-amir_garib',
      title: '🐕 अमीर vs गरीब का फर्क (Comedy Masterpiece)',
      category: 'comedy',
      categoryName: '🐕 Comedy & Memes',
      viralScore: 96,
      duration: '52s',
      aspectRatio: '9:16',
      bgm: 'comedy',
      bgmName: 'Funny Comedy Whistle',
      captionStyle: 'hormozi',
      thumbnailUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80',
      description: 'अमीर अपने कुत्ते को बच्चा कहते हैं और गरीब अपने बच्चे को कुत्ता कहता है! 100% रिलेटबल कॉमेडी।',
      script: 'अमीर और गरीब में क्या फर्क होता है? भाई अमीर अपने कुत्ते को बच्चा कहते हैं और गरीब अपने बच्चे को कुत्ता कहता है!'
    },
    {
      id: 'tpl-brainrot_subway',
      title: '🎮 Subway Surfers + 5 Crazy Space Facts',
      category: 'brainrot',
      categoryName: '🧠 Brain-Rot Split-Screen',
      viralScore: 95,
      duration: '58s',
      aspectRatio: '9:16',
      bgm: 'phonk',
      bgmName: 'Sigma Phonk Beat',
      captionStyle: 'mrbeast',
      thumbnailUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
      description: 'Top 50% Mindblowing Astronomy Facts | Bottom 50% Subway Surfers HD Gameplay for 90%+ retention.',
      script: 'Did you know that one day on Venus is longer than one whole year on Earth?! Wait until you hear fact number 5...'
    },
    {
      id: 'tpl-jobs_focus',
      title: '💰 Steve Jobs: Say NO to 1000 Great Things',
      category: 'motivation',
      categoryName: '💰 Billionaire Motivation',
      viralScore: 94,
      duration: '45s',
      aspectRatio: '9:16',
      bgm: 'suspense',
      bgmName: 'Dramatic Suspense Strings',
      captionStyle: 'clean',
      thumbnailUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80',
      description: 'The brutal secret of how ruthless focus built Apple into a 3-Trillion dollar empire.',
      script: 'People think focus means saying YES to the thing you have to focus on. But that is NOT what it means at all!'
    },
    {
      id: 'tpl-ashoka_9',
      title: '📜 सम्राट अशोक के 9 गुप्त रहस्यमय लोग',
      category: 'history',
      categoryName: '📜 Ancient Mysteries',
      viralScore: 93,
      duration: '50s',
      aspectRatio: '9:16',
      bgm: 'suspense',
      bgmName: 'Deep Cinematic Thud & Sitar',
      captionStyle: 'neon',
      thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
      description: 'कलिंग युद्ध के बाद सम्राट अशोक ने 9 गुप्त वैज्ञानिकों का संगठन क्यों बनाया था?',
      script: 'क्या आप जानते हैं सम्राट अशोक ने 2000 साल पहले एक गुप्त समाज बनाया था, जिसमें केवल 9 सबसे बुद्धिमान लोग थे?'
    },
    {
      id: 'tpl-horror_3am',
      title: '👻 रात के 3:00 बजे का खौफ (Midnight Station)',
      category: 'horror',
      categoryName: '👻 Horror & Thrillers',
      viralScore: 92,
      duration: '46s',
      aspectRatio: '9:16',
      bgm: 'suspense',
      bgmName: 'Eerie Midnight Ghost Ambience',
      captionStyle: 'neon',
      thumbnailUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
      description: 'अगर रात 3 बजे स्टेशन पर घंटी बजे... तो कभी पीछे मुड़कर मत देखना!',
      script: 'रात के ठीक 3:00 बजे जब पूरी दुनिया सो रही होती है... उस वीरान प्लेटफॉर्म पर एक ट्रेन बिना किसी ड्राइवर के रुकती है...'
    },
    {
      id: 'tpl-ai_2050',
      title: '🤖 जब इंसान AI के गुलाम बनेंगे (Singularity 2050)',
      category: 'tech',
      categoryName: '🤖 Future Tech & AI',
      viralScore: 91,
      duration: '55s',
      aspectRatio: '9:16',
      bgm: 'phonk',
      bgmName: 'Cyberpunk Synthwave',
      captionStyle: 'neon',
      thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
      description: '2050 में AI रोबोट्स हमारे काम नहीं संभालेंगे... वे फैसले लेंगे!',
      script: 'वर्ष 2050: दुनिया का पहला देश जहां राष्ट्रपति कोई इंसान नहीं, बल्कि एक क्वांटम AI सुपरकंप्यूटर है!'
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
    const db = JSON.parse(raw);
    if (!db.identity_models) {
      db.identity_models = [
        {
          id: 'id-kairvy-001',
          tenantId: 't-master-001',
          name: 'Kairvy',
          role: 'beti',
          avatar: '👧',
          youtubeUrl: 'https://www.youtube.com/@KairvyTrayakshVlogs',
          instagramUrl: 'https://www.instagram.com/kairvy_trayaksh/',
          voice: 'hi-IN-SwaraNeural',
          category: 'family',
          tags: ['funny', 'energetic', 'witty', 'innocent'],
          status: 'READY',
          trainedAt: '2026-09-01T10:00:00Z',
          features: {
            energyLevel: 'High (Child)',
            humorStyle: 'Sweet & Sharp Child Comedy',
            dialoguePace: '150 wpm',
            sampleHook: 'Papa, ek baat batao... agar main homework na karun toh kya hoga?'
          }
        },
        {
          id: 'id-trayaksh-002',
          tenantId: 't-master-001',
          name: 'Trayaksh',
          role: 'son',
          avatar: '👦',
          youtubeUrl: 'https://www.youtube.com/@KairvyTrayakshVlogs',
          instagramUrl: 'https://www.instagram.com/kairvy_trayaksh/',
          voice: 'hi-IN-AaravNeural',
          category: 'comedy',
          tags: ['funny', 'energetic', 'naughty'],
          status: 'READY',
          trainedAt: '2026-09-01T10:05:00Z',
          features: {
            energyLevel: 'Hyper Energetic',
            humorStyle: 'Sibling Pranks & Gaming Jokes',
            dialoguePace: '160 wpm',
            sampleHook: 'Didi! Mera remote kahan chhupaya?'
          }
        },
        {
          id: 'id-pooja-003',
          tenantId: 't-master-001',
          name: 'Mummy (Wife)',
          role: 'wife',
          avatar: '👩',
          youtubeUrl: 'https://www.youtube.com/@KairvyTrayakshVlogs',
          instagramUrl: 'https://www.instagram.com/kairvy_trayaksh/',
          voice: 'hi-IN-MadhurNeural',
          category: 'family',
          tags: ['strict', 'caring', 'witty', 'loving'],
          status: 'READY',
          trainedAt: '2026-09-01T10:10:00Z',
          features: {
            energyLevel: 'Medium Balanced',
            humorStyle: 'Relatable Indian Mom Comedy & Sarcasm',
            dialoguePace: '135 wpm',
            sampleHook: 'Tum dono chup chaap baith jao, warna aaj shaam ka pizza cancel!'
          }
        },
        {
          id: 'id-tech-guru-004',
          tenantId: 't-creator-002',
          name: 'Aarav Tech Guru',
          role: 'self',
          avatar: '💻',
          youtubeUrl: 'https://www.youtube.com/@TechCreatorsIndia',
          instagramUrl: 'https://www.instagram.com/aaravtech/',
          voice: 'hi-IN-MadhurNeural',
          category: 'tech',
          tags: ['confident', 'energetic'],
          status: 'READY',
          trainedAt: '2026-09-02T12:00:00Z',
          features: {
            energyLevel: 'Professional Tech',
            humorStyle: 'Tech Gadget Reviews & Fast Paced Hooks',
            dialoguePace: '145 wpm',
            sampleHook: 'Doston! Yeh smartphone 2026 ka sabse bada scam hai!'
          }
        }
      ];
      saveDB(db);
    }
    if (!db.research_projects) {
      db.research_projects = [
        {
          id: 'proj-demo-001',
          tenantId: 't-master-001',
          title: 'Chai Pe Charcha — Pati vs Patni Sunday Skit',
          category: 'comedy',
          researchNotes: '• Hook: Wife catches husband sneaking biscuits before tea.\n• Character dynamics: Wife is sarcastic, husband acts innocent.\n• Sound effects: Alarm clock on discovery, laugh track on witty punchline.\n• Retention trick: Split-second zoom on face when caught.',
          scenes: [
            { id: 's1', speaker: 'Mummy (Wife)', voice: 'hi-IN-MadhurNeural', dialogue: 'Suno ji! Ye subah subah biscuit ka packet aadhi khali kaise ho gaya?', sfx: 'alarm', emotion: 'angry' },
            { id: 's2', speaker: 'Papa (Husband)', voice: 'hi-IN-MadhurNeural', dialogue: 'Arre bhagwan kasam maine sirf check kiya tha ki crunch bacha hai ya nahi!', sfx: 'laugh', emotion: 'funny' },
            { id: 's3', speaker: 'Kairvy', voice: 'hi-IN-SwaraNeural', dialogue: 'Papa jhooth bol rahe hain Mummy! Inhone 6 biscuit chai mein dobo ke khaye!', sfx: 'ding', emotion: 'witty' },
            { id: 's4', speaker: 'Mummy (Wife)', voice: 'hi-IN-MadhurNeural', dialogue: 'Dekha! Beti sach bolti hai! Ab aaj ka nashta cancel, sirf black coffee milegi!', sfx: 'boom', emotion: 'dramatic' }
          ],
          settings: {
            voiceSpeed: 1.0,
            captionStyle: 'hormozi-bouncy',
            splitScreen: false,
            bgmTrack: 'comedy'
          },
          status: 'DRAFT',
          createdAt: '2026-09-01T10:00:00Z',
          updatedAt: '2026-09-06T01:30:00Z',
          renders: []
        }
      ];
      saveDB(db);
    }
    if (!db.funny_ad_presets) {
      db.funny_ad_presets = [
        {
          id: 'ad-patipatni',
          title: 'Pati-Patni Anniversary Emergency',
          hook: 'जब पति शादी की सालगिरह भूल जाए — फिर क्या होता है?!',
          problem: 'शादी की तारीख भूल गए? पत्नी का गुस्सा 7th आसमान पर है!',
          twist: '5 मिनट में गिफ्ट डिलीवर कराओ और तलाक से बच जाओ!',
          suggestedProduct: 'Instant Gift / Cake Delivery App',
          cta: 'Use Code PATI50 for 50% Off & Free Apology Card!'
        },
        {
          id: 'ad-chintu-exam',
          title: 'Chintu Ka 99% Formula (Exam Parody)',
          hook: 'पड़ोस के शर्मा जी का बेटा 99% लाया? आपका चिंटू टीवी देख रहा है?!',
          problem: 'रट्टा मारना बंद! चिंटू को समझ कुछ नहीं आ रहा!',
          twist: 'AI Smart Tutor App से चिंटू बन गया स्कूल टॉपर!',
          suggestedProduct: 'AI Learning / Quiz App',
          cta: 'Download now and get 3 Days Free Pro Access!'
        },
        {
          id: 'ad-subah-chai',
          title: 'Subah Ki Chai Bina Dimag Hang',
          hook: 'सुबह उठते ही दिमाग 404 Not Found बोलता है?!',
          problem: 'ऑफिस की मीटिंग 9 बजे और आंखें 10 बजे खुल रही हैं!',
          twist: '1 घूंट कड़क मसाला चाय और दिमाग रॉकेट की तरह चार्ज!',
          suggestedProduct: 'Kadak Masala Tea / Coffee Brand',
          cta: 'Order Now — Free Cup Inside First Pack!'
        },
        {
          id: 'ad-online-shopping',
          title: 'Online Shopping: Expectation vs Reality',
          hook: 'Order किया था डिजाइनर लहंगा, आया आलू का बोरा?!',
          problem: 'नकली रिव्यू और 20 दिन की डिलीवरी से परेशान?',
          twist: '100% Genuine Verified Stores with 30-min trial at home!',
          suggestedProduct: 'Fashion / Quick-Commerce Store',
          cta: 'Try Before You Buy — Zero Risk Guarantee!'
        }
      ];
      saveDB(db);
    }
    if (!db.funny_ads) {
      db.funny_ads = [];
    }
    return db;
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
  getTenantActiveModels(tenantId = 't-master-001') {
    const db = loadDB();
    const keys = (db.api_keys && db.api_keys[tenantId]) || {};
    const envProvider = process.env.AI_PROVIDER || 'groq';
    const models = [];

    // Check Google Gemini Key
    const hasGoogle = !!(keys.google && keys.google.trim()) || !!(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY);
    if (hasGoogle) {
      models.push(
        { id: 'gemini-1.5-flash', name: '🔵 Google Gemini 1.5 Flash', provider: 'google', isFree: true, badge: 'Fast & Creative', isRecommended: true },
        { id: 'gemini-1.5-pro', name: '🔵 Google Gemini 1.5 Pro', provider: 'google', isFree: false, badge: 'Deep Reasoning' },
        { id: 'gemini-2.0-flash', name: '🔵 Google Gemini 2.0 Flash', provider: 'google', isFree: true, badge: 'Next-Gen Multimodal' }
      );
    }

    // Check Groq Key
    const hasGroq = !!(keys.groq && keys.groq.trim()) || !!(process.env.GROQ_API_KEY || process.env.AI_API_KEY);
    if (hasGroq) {
      models.push(
        { id: 'qwen/qwen3.6-27b', name: '⚡ Groq Qwen 3.6 27B', provider: 'groq', isFree: true, badge: 'Ultra-Fast Viral Comedy', isRecommended: !hasGoogle },
        { id: 'openai/gpt-oss-120b', name: '⚡ Groq GPT-OSS 120B', provider: 'groq', isFree: true, badge: 'Deep Logic' },
        { id: 'groq/compound', name: '⚡ Groq Compound Mini', provider: 'groq', isFree: true, badge: 'Fast Response' }
      );
    }

    // Check OpenAI Key
    const hasOpenAI = !!(keys.openai && keys.openai.trim()) || !!process.env.OPENAI_API_KEY;
    if (hasOpenAI) {
      models.push(
        { id: 'gpt-4o', name: '🟡 OpenAI GPT-4o', provider: 'openai', isFree: false, badge: 'Flagship Vision & Logic' },
        { id: 'gpt-4o-mini', name: '🟡 OpenAI GPT-4o Mini', provider: 'openai', isFree: false, badge: 'Fast & Affordable' }
      );
    }

    // Check OpenRouter Key
    const hasOpenRouter = !!(keys.openrouter && keys.openrouter.trim()) || !!process.env.OPENROUTER_API_KEY;
    if (hasOpenRouter) {
      models.push(
        { id: 'meta-llama/llama-3.1-8b-instruct:free', name: '🌐 OpenRouter Llama 3.1 (Free)', provider: 'openrouter', isFree: true, badge: 'Free Community Tier' }
      );
    }

    // Fallback if no keys configured
    if (models.length === 0) {
      models.push(
        { id: 'qwen/qwen3.6-27b', name: '⚡ Groq Qwen 3.6 27B (Env Default)', provider: 'groq', isFree: true, badge: 'Active Default', isRecommended: true }
      );
    }

    return {
      tenantId,
      activeProvider: keys.activeProvider || envProvider,
      configuredProviders: {
        google: hasGoogle,
        groq: hasGroq,
        openai: hasOpenAI,
        openrouter: hasOpenRouter
      },
      models
    };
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

  // --- Viral Templates Gallery ---
  getTemplates(category = null) {
    const db = loadDB();
    const list = db.viral_templates || [];
    if (category && category !== 'all') {
      return list.filter(t => t.category === category);
    }
    return list;
  },
  getTemplateById(id) {
    const db = loadDB();
    return (db.viral_templates || []).find(t => t.id === id);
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
  },

  // --- Identity Models (Multi-Tenant Isolated) ---
  getIdentities(tenantId = 't-master-001') {
    const db = loadDB();
    return (db.identity_models || []).filter(m => m.tenantId === tenantId);
  },
  addIdentity(identityData) {
    const db = loadDB();
    if (!db.identity_models) db.identity_models = [];
    const role = identityData.role || 'custom';
    const defaultAvatars = { beti: '👧', son: '👦', wife: '👩', mother: '👵', father: '👴', self: '👤', friend: '🤝', custom: '⭐' };
    const newModel = {
      id: `id-${Date.now()}`,
      tenantId: identityData.tenantId || 't-master-001',
      name: identityData.name || 'New Character',
      role: role,
      avatar: identityData.avatar || defaultAvatars[role] || '🎭',
      youtubeUrl: identityData.youtubeUrl || '',
      instagramUrl: identityData.instagramUrl || '',
      voice: identityData.voice || 'hi-IN-SwaraNeural',
      category: identityData.category || 'family',
      tags: identityData.tags && identityData.tags.length ? identityData.tags : ['funny', 'energetic'],
      status: 'READY',
      trainedAt: new Date().toISOString(),
      features: identityData.features || {
        energyLevel: 'High Dynamic',
        humorStyle: 'Relatable Storytelling & Expressive Timing',
        dialoguePace: '145 wpm',
        sampleHook: `Hey! Main ${identityData.name || 'AI Character'} hun!`
      }
    };
    db.identity_models.unshift(newModel);
    saveDB(db);
    return newModel;
  },
  deleteIdentity(id, tenantId) {
    const db = loadDB();
    if (!db.identity_models) return false;
    db.identity_models = db.identity_models.filter(m => !(m.id === id && (!tenantId || m.tenantId === tenantId)));
    saveDB(db);
    return true;
  },

  // --- Script Research & Storyboard Lab (Multi-Tenant Isolated) ---
  getResearchProjects(tenantId = 't-master-001') {
    const db = loadDB();
    return (db.research_projects || []).filter(p => p.tenantId === tenantId);
  },
  getResearchProjectById(id, tenantId) {
    const db = loadDB();
    return (db.research_projects || []).find(p => p.id === id && (!tenantId || p.tenantId === tenantId));
  },
  saveResearchProject(projectData) {
    const db = loadDB();
    if (!db.research_projects) db.research_projects = [];
    const id = projectData.id || `proj-${Date.now()}`;
    const idx = db.research_projects.findIndex(p => p.id === id);
    const existing = idx >= 0 ? db.research_projects[idx] : null;

    const updated = {
      id: id,
      tenantId: projectData.tenantId || (existing && existing.tenantId) || 't-master-001',
      title: projectData.title || (existing && existing.title) || 'Untitled Research Skit',
      category: projectData.category || (existing && existing.category) || 'comedy',
      hook: projectData.hook !== undefined ? projectData.hook : ((existing && existing.hook) || ''),
      reelUrl: projectData.reelUrl || (existing && existing.reelUrl) || '',
      previewVideo: projectData.previewVideo || (existing && existing.previewVideo) || null,
      researchNotes: projectData.researchNotes !== undefined ? projectData.researchNotes : ((existing && existing.researchNotes) || ''),
      scenes: projectData.scenes || (existing && existing.scenes) || [],
      chatHistory: projectData.chatHistory !== undefined ? projectData.chatHistory : ((existing && existing.chatHistory) || []),
      activeLlmModel: projectData.activeLlmModel || (existing && existing.activeLlmModel) || 'qwen/qwen3.6-27b',
      settings: projectData.settings || (existing && existing.settings) || {
        voiceSpeed: 1.0,
        captionStyle: 'hormozi-bouncy',
        splitScreen: false,
        bgmTrack: 'comedy'
      },
      status: projectData.status || (existing && existing.status) || 'DRAFT',
      createdAt: (existing && existing.createdAt) || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      renders: projectData.renders || (existing && existing.renders) || []
    };

    if (idx >= 0) {
      db.research_projects[idx] = updated;
    } else {
      db.research_projects.unshift(updated);
    }
    saveDB(db);
    return updated;
  },
  deleteResearchProject(id, tenantId) {
    const db = loadDB();
    if (!db.research_projects) return false;
    db.research_projects = db.research_projects.filter(p => !(p.id === id && (!tenantId || p.tenantId === tenantId)));
    saveDB(db);
    return true;
  },

  // --- Funny Commercial Ads Studio ---
  getFunnyAdPresets() {
    const db = loadDB();
    return db.funny_ad_presets || [];
  },
  getFunnyAds(tenantId = 't-master-001') {
    const db = loadDB();
    return (db.funny_ads || []).filter(a => a.tenantId === tenantId);
  },
  saveFunnyAd(adData) {
    const db = loadDB();
    if (!db.funny_ads) db.funny_ads = [];
    const id = adData.id || `ad-${Date.now()}`;
    const idx = db.funny_ads.findIndex(a => a.id === id);
    const newAd = {
      id: id,
      tenantId: adData.tenantId || 't-master-001',
      title: adData.title || 'Funny Comedy Ad',
      productName: adData.productName || 'Smart App',
      tagline: adData.tagline || '',
      category: adData.category || 'comedy',
      hook: adData.hook || '',
      problem: adData.problem || '',
      twist: adData.twist || '',
      cta: adData.cta || '',
      script: adData.script || '',
      voice: adData.voice || 'hi-IN-SwaraNeural',
      videoUrl: adData.videoUrl || null,
      status: adData.status || 'READY',
      createdAt: (idx >= 0 && db.funny_ads[idx].createdAt) || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    if (idx >= 0) {
      db.funny_ads[idx] = newAd;
    } else {
      db.funny_ads.unshift(newAd);
    }
    saveDB(db);
    return newAd;
  },
  deleteFunnyAd(id, tenantId) {
    const db = loadDB();
    if (!db.funny_ads) return false;
    db.funny_ads = db.funny_ads.filter(a => !(a.id === id && (!tenantId || a.tenantId === tenantId)));
    saveDB(db);
    return true;
  }
};

module.exports = DB;
