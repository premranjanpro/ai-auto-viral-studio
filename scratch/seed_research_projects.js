const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../database/autoviral_db.json');
const db = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));

const seededProjects = [
  {
    id: 'proj-reel-001',
    tenantId: 't-master-001',
    title: 'Papa vs Kairvy: 99% Marks & School Bag Reality Check',
    category: 'emotional-banter',
    reelUrl: 'https://www.facebook.com/share/r/1GQ9rWEkqH/',
    status: 'GENERATED',
    hook: 'Papa! Agar main exam mein 99% laaun, toh aap mujhe naya phone dilaoge?',
    researchNotes: '• Hook Angle: Witty negotiation between Gen-Z daughter and clever Indian dad.\n• Retention Pattern: Fast comedic volley (150 wpm), sudden micro-silence before dad gives counter-argument.\n• B-Roll Insertion: 2s kinetic sand cutting clip right after daughter makes the demand to sustain 100% visual retention.\n• Sound design: Urgent alarm chime on phone demand, record scratch on dad\'s response, laugh track at punchline.',
    scenes: [
      { id: 's1', type: 'dialogue', speaker: 'Kairvy', voice: 'hi-IN-SwaraNeural', dialogue: 'Papa! Ek baat batao, agar main exam mein 99 percent laaun, toh aap mujhe naya phone dilaoge?', sfx: 'alarm', emotion: 'excited', duration: 3.5 },
      { id: 's2', type: 'b-roll', speaker: 'Viral B-Roll (Satisfying ASMR)', voice: 'none', dialogue: '[Viral Split B-Roll: ASMR kinetic sand slicing with subtle whoosh audio]', sfx: 'none', emotion: 'chill', duration: 2.0 },
      { id: 's3', type: 'dialogue', speaker: 'Papa (Husband)', voice: 'hi-IN-MadhurNeural', dialogue: 'Beti, pehle apna school ka bhari bag toh khud uthana seekh lo!', sfx: 'scratch', emotion: 'sarcastic', duration: 3.0 },
      { id: 's4', type: 'dialogue', speaker: 'Kairvy', voice: 'hi-IN-SwaraNeural', dialogue: 'Theek hai Papa, par phone dila diya toh bag school aap hi le jaana!', sfx: 'laugh', emotion: 'witty', duration: 3.5 }
    ],
    settings: {
      normal: {
        aspectRatio: '9:16',
        audioSource: 'tts',
        voice: 'hi-IN-SwaraNeural',
        captionStyle: 'hormozi-bouncy',
        captionColor: '#FFE600',
        bgmTrack: 'comedy',
        bgmVolume: 35,
        voiceSpeed: 1.0,
        ducking: true
      },
      advanced: {
        fps: 24,
        resolution: '1080x1920',
        visemeSensitivity: 1.2,
        faceSmoothingEMA: 0.75,
        exportBitrate: '6.5 Mbps',
        codec: 'libx264'
      }
    },
    previewVideo: '/sample_output/1_kairvy_papa_emotional_banter.mp4',
    createdAt: '2026-09-04T11:00:00Z',
    updatedAt: '2026-09-06T01:45:00Z',
    renders: [
      { videoUrl: '/sample_output/1_kairvy_papa_emotional_banter.mp4', renderedAt: '2026-09-06T02:00:00Z', sceneCount: 4, title: 'Papa vs Kairvy: 99% Marks' }
    ]
  },
  {
    id: 'proj-reel-002',
    tenantId: 't-master-001',
    title: 'Pati-Patni Chai Pe Charcha: Biwi Ke 3 Roop',
    category: 'husband-wife-comedy',
    reelUrl: 'https://www.facebook.com/share/r/1HKqEzgc2V/',
    status: 'GENERATED',
    hook: 'Suno ji! Shaadi ke baad biwi ke teen roop hote hain — pehla, chai se pehle Jhansi ki Rani!',
    researchNotes: '• Hook Angle: Universally viral husband-wife dynamic with 12L+ organic reach formula.\n• Character Dynamic: Mummy is authoritative yet hilarious; Papa has comedic poker-face terror.\n• Retention Trigger: 3-stage enumeration (Roop 1, Roop 2, Roop 3) keeps viewers hooked until the end for the climax.\n• Sound design: Dramatic brass hit on Roop 1, siren on Roop 2, Bollywood heavenly harp on Roop 3.',
    scenes: [
      { id: 's1', type: 'dialogue', speaker: 'Mummy (Wife)', voice: 'hi-IN-MadhurNeural', dialogue: 'Suno ji! Shaadi ke baad biwi ke teen roop hote hain!', sfx: 'boom', emotion: 'dramatic', duration: 2.8 },
      { id: 's2', type: 'dialogue', speaker: 'Mummy (Wife)', voice: 'hi-IN-MadhurNeural', dialogue: 'Pehla: Chai se pehle Jhansi ki Rani! Doosra: Shopping mall mein CID!', sfx: 'alarm', emotion: 'sarcastic', duration: 3.8 },
      { id: 's3', type: 'dialogue', speaker: 'Papa (Husband)', voice: 'hi-IN-MadhurNeural', dialogue: 'Aur teesra roop kab dekhne ko milta hai bhagyawan?', sfx: 'ding', emotion: 'innocent', duration: 2.5 },
      { id: 's4', type: 'dialogue', speaker: 'Mummy (Wife)', voice: 'hi-IN-MadhurNeural', dialogue: 'Aur teesra: Salary aate hi hum bante hain saakshaat Laxmi Devi!', sfx: 'laugh', emotion: 'funny', duration: 3.5 }
    ],
    settings: {
      normal: {
        aspectRatio: '9:16',
        audioSource: 'tts',
        voice: 'hi-IN-MadhurNeural',
        captionStyle: 'hormozi-bouncy',
        captionColor: '#00FFCC',
        bgmTrack: 'comedy',
        bgmVolume: 40,
        voiceSpeed: 1.05,
        ducking: true
      },
      advanced: {
        fps: 24,
        resolution: '1080x1920',
        visemeSensitivity: 1.15,
        faceSmoothingEMA: 0.8,
        exportBitrate: '6.0 Mbps',
        codec: 'libx264'
      }
    },
    previewVideo: '/sample_output/2_pati_patni_chai_roop.mp4',
    createdAt: '2026-09-04T12:15:00Z',
    updatedAt: '2026-09-06T01:50:00Z',
    renders: [
      { videoUrl: '/sample_output/2_pati_patni_chai_roop.mp4', renderedAt: '2026-09-06T02:05:00Z', sceneCount: 4, title: 'Biwi Ke 3 Roop' }
    ]
  },
  {
    id: 'proj-reel-003',
    tenantId: 't-master-001',
    title: 'Yeh Toh Main Bhi Kar Sakta Hoon! Sibling Prank Drama',
    category: 'sibling-prank',
    reelUrl: 'https://www.facebook.com/share/r/19VsSBaz56/',
    status: 'GENERATED',
    hook: 'Didi bolti hai ye drawing sirf wahi bana sakti hai... Maine bola: Yeh toh main bhi kar sakta hoon!',
    researchNotes: '• Hook Angle: 56 Lakh views psychological hook: "Yeh toh main bhi kar sakta hoon" overconfidence trope.\n• Dynamic: Younger brother Trayaksh acts overconfident, pulls a naughty scapegoat prank on elder sister Kairvy.\n• Retention Element: Fast scene cuts, Subway Surfers gameplay snippet in middle to lock young demographic eyes.\n• Audio punch: Cartoony "whack" SFX, sibling arguing banter, loud laughter.',
    scenes: [
      { id: 's1', type: 'dialogue', speaker: 'Trayaksh', voice: 'hi-IN-AaravNeural', dialogue: 'Didi bolti hai ye drawing sirf wahi bana sakti hai! Maine bola: Yeh toh main bhi kar sakta hoon!', sfx: 'ding', emotion: 'excited', duration: 3.5 },
      { id: 's2', type: 'b-roll', speaker: 'Viral B-Roll (Subway Surfers)', voice: 'none', dialogue: '[Viral Split B-Roll: High-speed Subway Surfers obstacle dodge run]', sfx: 'none', emotion: 'hype', duration: 2.0 },
      { id: 's3', type: 'dialogue', speaker: 'Kairvy', voice: 'hi-IN-SwaraNeural', dialogue: 'Bana ke dikha na bhai, sirf baatein mat bana!', sfx: 'scratch', emotion: 'sarcastic', duration: 2.2 },
      { id: 's4', type: 'dialogue', speaker: 'Trayaksh', voice: 'hi-IN-AaravNeural', dialogue: 'Phir jab Mummy aayi toh maine bol diya: Mummy, ye deewar par Didi ne kiya hai!', sfx: 'laugh', emotion: 'funny', duration: 3.8 }
    ],
    settings: {
      normal: {
        aspectRatio: '9:16',
        audioSource: 'tts',
        voice: 'hi-IN-AaravNeural',
        captionStyle: 'hormozi-bouncy',
        captionColor: '#FF3366',
        bgmTrack: 'upbeat',
        bgmVolume: 35,
        voiceSpeed: 1.1,
        ducking: true
      },
      advanced: {
        fps: 24,
        resolution: '1080x1920',
        visemeSensitivity: 1.3,
        faceSmoothingEMA: 0.7,
        exportBitrate: '6.0 Mbps',
        codec: 'libx264'
      }
    },
    previewVideo: '/sample_output/3_trayaksh_kairvy_sibling_prank.mp4',
    createdAt: '2026-09-05T09:00:00Z',
    updatedAt: '2026-09-06T01:55:00Z',
    renders: [
      { videoUrl: '/sample_output/3_trayaksh_kairvy_sibling_prank.mp4', renderedAt: '2026-09-06T02:08:00Z', sceneCount: 4, title: 'Sibling Drawing Prank' }
    ]
  },
  {
    id: 'proj-reel-004',
    tenantId: 't-master-001',
    title: 'ChatGPT vs Mummy: Grocery List AI Disaster',
    category: 'tech-comedy',
    reelUrl: 'https://www.facebook.com/share/r/18Wjsc9eH4/',
    status: 'READY',
    hook: 'Papa ne ChatGPT se mummy ki sabzi list banwayi — phir sabziwale bhaiya ne jo bola sunke dhang reh jaoge!',
    researchNotes: '• Hook Angle: Artificial Intelligence versus traditional Indian homemaker bargaining.\n• Retention: AI technical jargon contrast with dhaniya-mirchi free demands.\n• Pacing: Fast escalation from polite AI prompt to confused grocery store scene.',
    scenes: [
      { id: 's1', type: 'dialogue', speaker: 'Papa (Husband)', voice: 'hi-IN-MadhurNeural', dialogue: 'Maine AI se 100% optimized healthy grocery list banwai hai Mummy ji!', sfx: 'ding', emotion: 'excited', duration: 3.2 },
      { id: 's2', type: 'dialogue', speaker: 'Mummy (Wife)', voice: 'hi-IN-MadhurNeural', dialogue: 'Isme 250 gram Kale aur Zucchini likha hai, dhaniya free mein mangne ka option kahan hai?', sfx: 'alarm', emotion: 'sarcastic', duration: 3.5 },
      { id: 's3', type: 'dialogue', speaker: 'Kairvy', voice: 'hi-IN-SwaraNeural', dialogue: 'ChatGPT bolega: Sorry ma\'am, dhaniya free algorithm Indian sabzi market mein train nahi hua!', sfx: 'laugh', emotion: 'funny', duration: 4.0 }
    ],
    settings: {
      normal: {
        aspectRatio: '9:16',
        audioSource: 'tts',
        voice: 'hi-IN-SwaraNeural',
        captionStyle: 'hormozi-bouncy',
        captionColor: '#FFE600',
        bgmTrack: 'comedy',
        bgmVolume: 35,
        voiceSpeed: 1.0,
        ducking: true
      },
      advanced: {
        fps: 24,
        resolution: '1080x1920',
        visemeSensitivity: 1.2,
        faceSmoothingEMA: 0.75,
        exportBitrate: '6.0 Mbps',
        codec: 'libx264'
      }
    },
    previewVideo: null,
    createdAt: '2026-09-05T14:20:00Z',
    updatedAt: '2026-09-06T01:20:00Z',
    renders: []
  },
  {
    id: 'proj-reel-005',
    tenantId: 't-master-001',
    title: 'WAG GUY 2D Cartoon Punchline: Phone Zabt Battle',
    category: 'viral-animation',
    reelUrl: 'https://www.facebook.com/share/r/1DZjnRLpVj/',
    status: 'DRAFT',
    hook: 'Jab Mummy achanak room mein aati hain aur dono bhai-behn ek doosre ko blame karte hain!',
    researchNotes: '• Hook Angle: 1.2 Crore views WAG GUY animation style — sudden freeze frames and comedic body language.\n• Character Dynamic: Trayaksh and Kairvy unite against common peril then immediately snitch.\n• Visual Style: Stylized cartoon expressions, exaggerated sound cues.',
    scenes: [
      { id: 's1', type: 'dialogue', speaker: 'Mummy (Wife)', voice: 'hi-IN-MadhurNeural', dialogue: 'Maine kaha tha 1 ghanta padhai karni hai, ye TV pe game kaun khel raha tha?', sfx: 'boom', emotion: 'angry', duration: 3.5 },
      { id: 's2', type: 'dialogue', speaker: 'Trayaksh', voice: 'hi-IN-AaravNeural', dialogue: 'Mummy, Didi ne remote pakdaya tha!', sfx: 'scratch', emotion: 'innocent', duration: 2.2 },
      { id: 's3', type: 'dialogue', speaker: 'Kairvy', voice: 'hi-IN-SwaraNeural', dialogue: 'Jhootha kahin ka! TV tune hi on kiya tha!', sfx: 'alarm', emotion: 'angry', duration: 2.5 },
      { id: 's4', type: 'dialogue', speaker: 'Mummy (Wife)', voice: 'hi-IN-MadhurNeural', dialogue: 'Chalo dono ka phone agle ek hafte ke liye mere locker mein!', sfx: 'laugh', emotion: 'dramatic', duration: 3.2 }
    ],
    settings: {
      normal: {
        aspectRatio: '9:16',
        audioSource: 'tts',
        voice: 'hi-IN-MadhurNeural',
        captionStyle: 'clean-minimal',
        captionColor: '#00E5FF',
        bgmTrack: 'comedy',
        bgmVolume: 35,
        voiceSpeed: 1.05,
        ducking: true
      },
      advanced: {
        fps: 24,
        resolution: '1080x1920',
        visemeSensitivity: 1.1,
        faceSmoothingEMA: 0.8,
        exportBitrate: '6.0 Mbps',
        codec: 'libx264'
      }
    },
    previewVideo: null,
    createdAt: '2026-09-05T18:00:00Z',
    updatedAt: '2026-09-06T01:30:00Z',
    renders: []
  },
  {
    id: 'proj-creator-001',
    tenantId: 't-creator-002',
    title: 'Top 3 AI Tools That Will Replace Your Editor in 2026',
    category: 'tech-review',
    reelUrl: 'https://www.facebook.com/share/r/18Wjsc9eH4/',
    status: 'READY',
    hook: 'Stop paying thousands for video editing! These 3 AI tools do it in 5 seconds for free.',
    researchNotes: '• Tech Creator Angle: Rapid fire review, high retention tech hooks, visual overlays.',
    scenes: [
      { id: 's1', type: 'dialogue', speaker: 'Aarav Tech Guru', voice: 'hi-IN-MadhurNeural', dialogue: 'Stop paying thousands to editors! These 3 AI tools will automate 90% of your video edits.', sfx: 'ding', emotion: 'hype', duration: 3.5 },
      { id: 's2', type: 'b-roll', speaker: 'Viral B-Roll (Tech Screen)', voice: 'none', dialogue: '[Fast UI screencast showing one-click captions]', sfx: 'none', emotion: 'chill', duration: 2.0 },
      { id: 's3', type: 'dialogue', speaker: 'Aarav Tech Guru', voice: 'hi-IN-MadhurNeural', dialogue: 'Save this reel right now before your competitor finds out!', sfx: 'boom', emotion: 'excited', duration: 2.5 }
    ],
    settings: {
      normal: {
        aspectRatio: '9:16',
        audioSource: 'tts',
        voice: 'hi-IN-MadhurNeural',
        captionStyle: 'hormozi-bouncy',
        captionColor: '#FFE600',
        bgmTrack: 'upbeat',
        bgmVolume: 30,
        voiceSpeed: 1.1,
        ducking: true
      },
      advanced: {
        fps: 30,
        resolution: '1080x1920',
        visemeSensitivity: 1.2,
        faceSmoothingEMA: 0.8,
        exportBitrate: '7.0 Mbps',
        codec: 'libx264'
      }
    },
    previewVideo: null,
    createdAt: '2026-09-05T10:00:00Z',
    updatedAt: '2026-09-05T10:00:00Z',
    renders: []
  }
];

db.research_projects = seededProjects;
fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
console.log('✅ Successfully seeded research_projects into autoviral_db.json!');
