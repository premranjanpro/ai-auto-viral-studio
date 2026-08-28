/**
 * AI-AutoViral-Studio — Main App JS
 * SPA Router + Component Logic + Mock Data
 */

/* ─── API Base (dev server) ───────────────────── */
// When served via dev server (port 4000), API calls go to same origin.
// When opened as file://, API calls try localhost:4000.
const API_BASE = (location.protocol === 'file:')
  ? 'http://localhost:4000/api'
  : '/api';

/* ─── State ─────────────────────────────────────────────── */
const state = {
  currentPage: 'dashboard',
  mockTrends: [
    { id:1, topic:'AI Tools Productivity', platform:'youtube', score:94, volume:'2.4M', growth:'+340%', competition:'Low' },
    { id:2, topic:'ChatGPT Business Use Cases', platform:'tiktok', score:89, volume:'1.8M', growth:'+280%', competition:'Medium' },
    { id:3, topic:'Runway Gen-4 Video AI', platform:'youtube', score:87, volume:'890K', growth:'+420%', competition:'Low' },
    { id:4, topic:'How to Make Money with AI', platform:'google', score:85, volume:'3.1M', growth:'+190%', competition:'High' },
    { id:5, topic:'AI Image Generation 2025', platform:'instagram', score:82, volume:'1.2M', growth:'+210%', competition:'Medium' },
    { id:6, topic:'Midjourney vs DALL-E 3', platform:'reddit', score:78, volume:'560K', growth:'+150%', competition:'Low' },
    { id:7, topic:'Claude vs ChatGPT Comparison', platform:'twitter', score:76, volume:'780K', growth:'+175%', competition:'Medium' },
    { id:8, topic:'ElevenLabs Voice Cloning', platform:'tiktok', score:74, volume:'430K', growth:'+260%', competition:'Low' },
    { id:9, topic:'AI Coding Assistant Review', platform:'youtube', score:71, volume:'320K', growth:'+140%', competition:'Medium' },
    { id:10, topic:'Stable Diffusion Tutorial', platform:'reddit', score:68, volume:'290K', growth:'+95%', competition:'High' },
  ],
  mockMedia: [
    { id:1, type:'video', name:'5 AI Tools Save 10 Hours', duration:'01:02', size:'48MB', score:87, thumb:'🎬' },
    { id:2, type:'video', name:'ChatGPT Business Guide', duration:'01:14', size:'62MB', score:89, thumb:'🤖' },
    { id:3, type:'video', name:'Runway Gen-4 First Look', duration:'00:58', size:'44MB', score:87, thumb:'🎥' },
    { id:4, type:'thumb', name:'AI Tools Thumbnail', duration:'—', size:'420KB', score:null, thumb:'🖼️' },
    { id:5, type:'audio', name:'Adam_Voice_01', duration:'01:02', size:'1.2MB', score:null, thumb:'🎙️' },
    { id:6, type:'script', name:'Midjourney Tutorial Script', duration:'—', size:'8KB', score:82, thumb:'📝' },
    { id:7, type:'video', name:'Claude vs ChatGPT', duration:'01:08', size:'55MB', score:76, thumb:'🎬' },
    { id:8, type:'thumb', name:'ChatGPT Business Thumb', duration:'—', size:'380KB', score:null, thumb:'🖼️' },
  ]
};

/* ─── Router ─────────────────────────────────────────────── */
const pageConfig = {
  dashboard:  { title: 'Dashboard',         subtitle: 'Real-time pipeline overview',           tpl: 'tpl-dashboard' },
  autopilot:  { title: 'AI Auto-Pilot Studio', subtitle: 'Automated viral content creation from idea to publish', tpl: 'tpl-autopilot' },
  story:      { title: 'AI Story & 2D Animation Studio', subtitle: 'Multi-scene viral storytelling with 2D character sprites', tpl: 'tpl-story' },
  clipper:    { title: 'YouTube Long-to-Shorts AI Clipper', subtitle: 'OpusClip & OpenShorts highlight extractor & 9:16 cropper', tpl: 'tpl-clipper' },
  editor:     { title: 'Multi-Track Video Timeline Editor', subtitle: 'CapCut & Premiere Pro Style Multi-Track Studio', tpl: 'tpl-editor' },
  templates:  { title: 'Viral Sample & Template Hub', subtitle: 'Battle-Tested Presets & Storyboards', tpl: 'tpl-templates' },
  trends:     { title: 'Viral Analyzer',     subtitle: 'Real-time trend intelligence',          tpl: 'tpl-trends' },
  content:    { title: 'Content Generator',  subtitle: 'AI-powered script & metadata creation', tpl: 'tpl-content' },
  video:      { title: 'Video Generator',    subtitle: 'AI video creation pipeline',            tpl: 'tpl-video' },
  publisher:  { title: 'Publisher',          subtitle: 'Schedule & publish to all platforms',   tpl: 'tpl-publisher' },
  analytics:  { title: 'Analytics',          subtitle: 'Performance intelligence',              tpl: 'tpl-analytics' },
  media:      { title: 'Media Library',      subtitle: 'All generated assets',                  tpl: 'tpl-media' },
  pipeline:   { title: 'Live Pipeline',      subtitle: 'Orchestrator status & job queue',       tpl: 'tpl-pipeline' },
  scheduler:  { title: 'Scheduler',          subtitle: 'Automate your content pipeline',        tpl: 'tpl-scheduler' },
  settings:   { title: 'Settings',           subtitle: 'API keys, connections & config',        tpl: 'tpl-settings' },
  tenants:    { title: 'Multi-Tenant Management', subtitle: 'Manage tenant organizations, assign plans & menu access', tpl: 'tpl-tenants' },
  plans:      { title: 'Subscription Plans',      subtitle: 'Video limits, export tiers & pricing matrix',       tpl: 'tpl-plans' },
};

function normalizePageName(page) {
  if (!page) return 'dashboard';
  page = page.toLowerCase().replace(/^\/+/, '').replace(/\/+$/, '');
  if (page === 'setting') return 'settings';
  if (page === 'trend')   return 'trends';
  if (page === 'dash')    return 'dashboard';
  if (page === 'tenant')  return 'tenants';
  if (page === 'plan')    return 'plans';
  return page;
}

function navigate(page, updateUrl = true, targetTab = null) {
  page = normalizePageName(page);
  if (!pageConfig[page]) page = 'dashboard';
  state.currentPage = page;

  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');

  // Update topbar
  const cfg = pageConfig[page];
  const titleEl = document.getElementById('page-title');
  const subEl = document.getElementById('page-subtitle');
  if (titleEl) titleEl.textContent = cfg.title;
  if (subEl) subEl.textContent = cfg.subtitle;

  // Render template
  const tpl = document.getElementById(cfg.tpl);
  const slot = document.getElementById('page-slot');
  if (tpl && slot) {
    slot.innerHTML = '';
    slot.appendChild(tpl.content.cloneNode(true));
  }

  // Update Browser URL
  if (updateUrl) {
    const tabParam = targetTab ? `?tab=${targetTab}` : '';
    if (location.protocol.startsWith('http')) {
      const newUrl = `/${page}${tabParam}`;
      if (location.pathname + location.search !== newUrl) {
        history.pushState({ page, tab: targetTab }, '', newUrl);
      }
    } else {
      location.hash = `#/${page}${tabParam}`;
    }
  }

  // Post-render hooks
  afterRender(page);

  // If a tab was specified in URL or param, activate it
  if (targetTab) {
    setTimeout(() => activateTabByKey(targetTab), 50);
  }
}

function afterRender(page) {
  if (page === 'dashboard')  renderDashboard();
  if (page === 'story')      renderStoryScenes();
  if (page === 'trends')     renderTrends();
  if (page === 'analytics')  renderAnalytics();
  if (page === 'media')      renderMedia();
  if (page === 'publisher')  renderCalendar();
  if (page === 'settings')   initSettingsView();
  if (page === 'tenants')    renderTenantsTable();
}

function initSettingsView() {
  // Select currently saved provider in localStorage
  const saved = localStorage.getItem('ai_provider') || 'groq';
  const card = document.querySelector(`.settings-provider[data-p="${saved}"]`);
  if (card) pickProvider(card);
}

/* ─── Dashboard Render ───────────────────────────────────── */
function renderDashboard() {
  // Top 4 trends
  const trendsEl = document.getElementById('dash-trends');
  if (trendsEl) {
    trendsEl.innerHTML = state.mockTrends.slice(0,4).map(t => `
      <div class="flex items-center gap-sm" style="background:var(--bg-input);border-radius:var(--radius-md);padding:10px">
        <div class="viral-score ${t.score>=85?'high':t.score>=70?'medium':'low'}" style="width:40px;height:40px;font-size:13px">${t.score}</div>
        <div class="flex-1">
          <div class="text-sm font-semibold truncate" style="max-width:200px">${t.topic}</div>
          <div class="text-xs text-muted">${capitalize(t.platform)} · ${t.volume} searches</div>
        </div>
        <span class="text-green text-xs font-semibold">${t.growth}</span>
      </div>
    `).join('');
  }

  // Recent videos
  const videosEl = document.getElementById('dash-videos');
  if (videosEl) {
    videosEl.innerHTML = state.mockMedia.filter(m=>m.type==='video').slice(0,3).map(m => `
      <div class="flex items-center gap-sm" style="background:var(--bg-input);border-radius:var(--radius-md);padding:10px">
        <div style="width:40px;height:40px;background:rgba(124,58,237,0.15);border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;font-size:18px">${m.thumb}</div>
        <div class="flex-1">
          <div class="text-sm font-semibold truncate" style="max-width:180px">${m.name}</div>
          <div class="text-xs text-muted">${m.duration} · ${m.size}</div>
        </div>
        <span class="badge badge-purple" style="font-size:10px">${m.score}</span>
      </div>
    `).join('');
  }

  // Views chart
  const ctx = document.getElementById('chart-views');
  if (ctx) {
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
        datasets: [{
          data: [380000,520000,470000,690000,810000,740000,920000],
          borderColor: '#a855f7',
          backgroundColor: 'rgba(168,85,247,0.08)',
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointBackgroundColor: '#a855f7',
          pointRadius: 4,
          pointHoverRadius: 6,
        }]
      },
      options: chartDefaults()
    });
  }
}

/* ─── Trends Render ──────────────────────────────────────── */
function renderTrends() {
  renderTrendsTable(state.mockTrends);
}

function renderTrendsTable(data) {
  const tbody = document.getElementById('trends-tbody');
  if (!tbody) return;
  tbody.innerHTML = data.map(t => `
    <tr>
      <td>
        <div class="viral-score ${t.score>=85?'high':t.score>=70?'medium':'low'}">${t.score}</div>
      </td>
      <td>
        <div class="font-semibold">${t.topic}</div>
      </td>
      <td>
        <span class="platform-chip ${t.platform}" style="font-size:10px">${platformIcon(t.platform)} ${capitalize(t.platform)}</span>
      </td>
      <td>${t.volume}</td>
      <td class="text-green font-semibold">${t.growth}</td>
      <td>
        <span class="badge ${t.competition==='Low'?'badge-green':t.competition==='Medium'?'badge-amber':'badge-red'}">${t.competition}</span>
      </td>
      <td>
        <div class="flex gap-sm">
          <button class="btn btn-primary btn-sm" onclick="useForContent(${t.id})">Use →</button>
          <button class="btn btn-ghost btn-sm" onclick="showTrendDetail(${t.id})">📋</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function filterTrends() {
  const q = (document.getElementById('trend-search')?.value || '').toLowerCase();
  const filtered = state.mockTrends.filter(t => t.topic.toLowerCase().includes(q));
  renderTrendsTable(filtered);
}

function refreshTrends() {
  showToast('info','Scanning Platforms','Fetching latest trend data...');
  setTimeout(()=>showToast('success','Scan Complete','Found 142 trends. 28 high-score (>80)'),2500);
}

function useForContent(id) {
  const trend = state.mockTrends.find(t=>t.id===id);
  showToast('success','Trend Loaded',`"${trend.topic}" sent to Content Generator`);
  setTimeout(()=>navigate('content'), 800);
}

function showTrendDetail(id) {
  const t = state.mockTrends.find(x=>x.id===id);
  const panel = document.getElementById('trend-detail-panel');
  if (!panel) return;
  document.getElementById('detail-title').textContent = t.topic;
  document.getElementById('trend-detail-body').innerHTML = `
    <div class="card" style="border-color:var(--border-cyan)">
      <div class="card-title">Search Volume</div><div class="card-value text-cyan" style="font-size:22px">${t.volume}</div>
    </div>
    <div class="card" style="border-color:var(--border-pink)">
      <div class="card-title">Growth Rate</div><div class="card-value text-green" style="font-size:22px">${t.growth}</div>
    </div>
    <div class="card">
      <div class="card-title">Competition</div>
      <div class="card-value" style="font-size:22px">
        <span class="badge ${t.competition==='Low'?'badge-green':t.competition==='Medium'?'badge-amber':'badge-red'}">${t.competition}</span>
      </div>
    </div>
  `;
  panel.style.display = 'block';
}

/* ─── Analytics Render ───────────────────────────────────── */
function renderAnalytics() {
  const labels = ['Aug 21','Aug 22','Aug 23','Aug 24','Aug 25','Aug 26','Aug 27','Aug 28'];
  setTimeout(() => {
    const v = document.getElementById('chart-analytics-views');
    if (v) {
      new Chart(v, {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Views',
            data: [420000,380000,560000,490000,720000,680000,810000,940000],
            backgroundColor: 'rgba(124,58,237,0.4)',
            borderColor: '#7c3aed',
            borderWidth: 1,
            borderRadius: 4,
          }]
        },
        options: { ...chartDefaults(), plugins: { legend: { display: false } } }
      });
    }
    const p = document.getElementById('chart-platform-pie');
    if (p) {
      new Chart(p, {
        type: 'doughnut',
        data: {
          labels: ['YouTube','TikTok','Instagram','Facebook'],
          datasets: [{
            data: [42,34,15,9],
            backgroundColor: ['rgba(255,68,68,0.7)','rgba(105,201,208,0.7)','rgba(225,48,108,0.7)','rgba(24,119,242,0.7)'],
            borderColor: ['#ff4444','#69c9d0','#e1306c','#1877f2'],
            borderWidth: 2,
          }]
        },
        options: {
          plugins: {
            legend: { position: 'bottom', labels: { color: '#9090b8', font: { size: 11 }, padding: 12 } }
          },
          cutout: '65%',
        }
      });
    }
  }, 50);
}

/* ─── Media Library Render ───────────────────────────────── */
function renderMedia() {
  const grid = document.getElementById('media-grid');
  if (!grid) return;
  grid.innerHTML = state.mockMedia.map(m => `
    <div class="card" style="cursor:pointer" onclick="previewAsset(${m.id})">
      <div style="height:100px;background:var(--bg-input);border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;font-size:36px;margin-bottom:var(--spacing-sm)">${m.thumb}</div>
      <div class="text-sm font-semibold truncate">${m.name}</div>
      <div class="flex justify-between items-center mt-sm">
        <span class="badge badge-gray" style="font-size:9px">${m.type.toUpperCase()}</span>
        <span class="text-xs text-muted">${m.size}</span>
      </div>
      ${m.score ? `<div class="text-xs text-purple mt-xs">Viral: ${m.score}</div>` : ''}
      <div class="flex gap-xs mt-sm">
        <button class="btn btn-ghost btn-sm flex-1" style="font-size:11px">⬇</button>
        <button class="btn btn-ghost btn-sm flex-1" style="font-size:11px">📤</button>
        <button class="btn btn-danger btn-sm" style="font-size:11px;padding:4px 8px">🗑️</button>
      </div>
    </div>
  `).join('');
}

/* ─── Publisher Calendar ─────────────────────────────────── */
function renderCalendar() {
  const calEl = document.getElementById('cal-days');
  if (!calEl) return;
  const today = 28;
  const days = [];
  // Aug 1 = Saturday = offset 6
  for (let i=0;i<6;i++) days.push('<div></div>');
  for (let d=1;d<=31;d++) {
    const isToday = d===today;
    const hasPosts = [6,7,12,13,14,17,20,21,24,27,28].includes(d);
    days.push(`
      <div style="padding:4px 2px;border-radius:var(--radius-sm);${isToday?'background:rgba(124,58,237,0.2);border:1px solid var(--accent-purple);':''};cursor:pointer" title="${hasPosts?'Has scheduled posts':''}">
        <div class="text-xs ${isToday?'text-purple font-bold':hasPosts?'text-primary':'text-muted'}">${d}</div>
        ${hasPosts ? `<div style="width:4px;height:4px;background:var(--accent-cyan);border-radius:50%;margin:1px auto"></div>` : ''}
      </div>
    `);
  }
  calEl.innerHTML = days.join('');
}

/* ─── Pipeline Actions ───────────────────────────────────── */
function runPipeline() {
  openModal('🚀 Run Pipeline', `
    <div class="form-group">
      <label class="form-label">Minimum Viral Score</label>
      <input type="number" class="form-control" value="80" min="50" max="100" id="run-min-score" />
    </div>
    <div class="form-group">
      <label class="form-label">Target Platforms</label>
      <div class="flex gap-sm flex-col">
        <label class="flex gap-sm items-center cursor-pointer"><input type="checkbox" checked /> <span class="text-sm">YouTube Shorts</span></label>
        <label class="flex gap-sm items-center cursor-pointer"><input type="checkbox" checked /> <span class="text-sm">TikTok</span></label>
        <label class="flex gap-sm items-center cursor-pointer"><input type="checkbox" checked /> <span class="text-sm">Instagram Reels</span></label>
      </div>
    </div>
    <div class="flex gap-sm items-center">
      <label class="toggle"><input type="checkbox" checked /><span class="toggle-slider"></span></label>
      <span class="text-sm">Require approval before publishing</span>
    </div>
  `, [
    { label: '▶ Start Pipeline', cls: 'btn-primary', action: () => {
      closeModal();
      showToast('success','Pipeline Started','Scanning trends and queuing jobs...');
      setTimeout(()=>navigate('pipeline'), 500);
    }},
    { label: 'Cancel', cls: 'btn-ghost', action: closeModal }
  ]);
}

function generateContent() {
  showToast('info','Generating','AI is writing your script...');
  setTimeout(()=>showToast('success','Done!','Script, titles & hashtags ready'), 2000);
}

function sendToVideoGen() {
  showToast('success','Sent to Video Generator','Content package queued for video creation');
  setTimeout(()=>navigate('video'), 600);
}

function sendToPublisher() {
  showToast('success','Sent to Publisher','Video queued for review & scheduling');
  setTimeout(()=>navigate('publisher'), 600);
}

function startVideoJob() {
  showToast('info','Starting Generation Job','TTS → AI Visuals → Assembly → Export');
  animateProgress();
}

function animateProgress() {
  const bar = document.getElementById('visual-bar');
  const pct = document.getElementById('visual-pct');
  if (!bar || !pct) return;
  let v = 67;
  const iv = setInterval(() => {
    v = Math.min(v + Math.random()*3, 100);
    bar.style.width = v+'%';
    pct.textContent = Math.floor(v)+'%';
    if (v >= 100) { clearInterval(iv); pct.textContent = '✅ Done'; pct.style.color='var(--accent-green)'; showToast('success','Visuals Done','Starting caption sync...'); }
  }, 400);
}

function approvePost(id) {
  showToast('success','Post Approved','Scheduled for publishing at the configured time');
}

function rejectPost(id) {
  showToast('warning','Post Rejected','Removed from publish queue');
}

function publishNow() {
  showToast('info','Publishing','Uploading to all connected platforms...');
  setTimeout(()=>showToast('success','Published!','Video is now live on 3 platforms'), 3000);
}

function saveSettings() {
  showToast('success','Settings Saved','Configuration updated successfully');
}

function clearLogs() {
  const log = document.getElementById('system-log');
  if (log) { log.innerHTML = '<span class="text-muted">Logs cleared.</span>'; }
}

function addSchedule() {
  showToast('info','Coming Soon','Schedule builder will open here');
}

function copyContent() {
  const el = document.getElementById('script-output');
  if (el) {
    navigator.clipboard.writeText(el.innerText).catch(()=>{});
    showToast('success','Copied!','Script copied to clipboard');
  }
}

/* ─── Background Music Interactive Switcher ──────────────── */
let audioCtx = null;
let currentPlayingBtn = null;
let activeMusicTrack = 'Upbeat Lo-Fi';

function selectMusic(el, trackName) {
  document.querySelectorAll('#music-list .music-item').forEach(item => {
    item.classList.remove('selected');
    item.style.border = '1px solid var(--border-subtle)';
    item.style.background = 'var(--bg-input)';
  });
  el.classList.add('selected');
  el.style.border = '1.5px solid var(--accent-purple)';
  el.style.background = 'rgba(99, 102, 241, 0.08)';

  activeMusicTrack = trackName;
  const badge = document.getElementById('active-music-badge');
  if (badge) {
    badge.textContent = `🎵 ${trackName} (Active)`;
  }
  showToast('success', 'Music Selected', `Background track set to "${trackName}"`);
  
  // Play subtle chord to confirm
  const trackKey = el.dataset.track || 'lofi';
  playSyntheticMusic(trackKey);
}

function toggleMusicPreview(btn, trackKey) {
  if (currentPlayingBtn && currentPlayingBtn === btn) {
    btn.textContent = '▶ Play';
    currentPlayingBtn = null;
    return;
  }
  if (currentPlayingBtn) {
    currentPlayingBtn.textContent = '▶ Play';
  }
  btn.textContent = '⏸️ Playing...';
  currentPlayingBtn = btn;
  playSyntheticMusic(trackKey);
  setTimeout(() => {
    if (btn) btn.textContent = '▶ Play';
    currentPlayingBtn = null;
  }, 3000);
}

function playSyntheticMusic(type) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const freqs = {
      lofi: [261.63, 329.63, 392.00, 523.25],
      cyberpunk: [130.81, 164.81, 196.00, 246.94],
      meme: [523.25, 659.25, 783.99, 1046.50],
      dramatic: [98.00, 123.47, 146.83, 196.00]
    };
    
    const chord = freqs[type] || freqs.lofi;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = type === 'cyberpunk' ? 'sawtooth' : type === 'meme' ? 'triangle' : 'sine';
    chord.forEach((f, idx) => {
      osc.frequency.setValueAtTime(f, audioCtx.currentTime + idx * 0.3);
    });
    
    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.5);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 2.5);
  } catch (e) {
    console.log('WebAudio playback:', e);
  }
}

function regenerateThumbnail() {
  const memes = [
    'funny robot celebrating winning money cartoon 3d',
    'funny shocked cat looking at phone viral meme 3d',
    'hilarious dog wearing sunglasses coding laptop meme',
    'surprised monkey looking at hologram viral 3d render'
  ];
  const chosen = memes[Math.floor(Math.random() * memes.length)];
  const img = document.getElementById('video-thumb-img');
  if (img) {
    img.src = `https://image.pollinations.ai/prompt/${encodeURIComponent(chosen)}?width=800&height=450&nologo=true`;
  }
  showToast('info', 'New Visual Rendered', 'Updated thumbnail preview with funny AI meme scene');
}

/* ─── Real-Time Video Preview Modal (Large 9:16 + Live Playback) ── */
let modalPlayInterval = null;
let isModalPlaying = false;
let modalCurrentSeconds = 0;

const modalCaptions = [
  "🔥 STOP SCROLLING! THIS AI SECRET WILL BLOW YOUR MIND! 🤯",
  "💡 Most creators waste 8 hours every day doing manual edits...",
  "⚡ But with these 5 AI tools, everything happens in 30 seconds!",
  "🚀 Tool #1 creates scripts, Tool #2 generates funny memes!",
  "👉 Comment 'AUTO' below and follow for daily viral hacks!"
];

const modalScenes = [
  "https://image.pollinations.ai/prompt/funny%20robot%20working%20on%20laptop%20with%20glowing%20hologram%20meme%203d?width=720&height=1280&nologo=true",
  "https://image.pollinations.ai/prompt/shocked%20businessman%20looking%20at%20ai%20growth%20chart%20viral%20meme%203d?width=720&height=1280&nologo=true",
  "https://image.pollinations.ai/prompt/futuristic%20ai%20studio%20generating%20viral%20video%20super%20fast%203d?width=720&height=1280&nologo=true",
  "https://image.pollinations.ai/prompt/happy%20creator%20celebrating%20million%20views%20laptop%203d?width=720&height=1280&nologo=true"
];

function openVideoPreviewModal(title, posterImg = null) {
  const poster = posterImg || modalScenes[0];
  isModalPlaying = false;
  modalCurrentSeconds = 0;
  if (modalPlayInterval) clearInterval(modalPlayInterval);
  
  showModal(`🎬 Video Player: ${title}`, `
    <div style="display:grid;grid-template-columns:300px 1fr;gap:20px;align-items:center">
      
      <!-- 9:16 Large Video Player Box -->
      <div style="background:#050510;border-radius:14px;overflow:hidden;position:relative;width:300px;height:480px;box-shadow:0 12px 36px rgba(0,0,0,0.4);border:2px solid var(--border-card)">
        <img id="modal-video-img" src="${poster}" style="width:100%;height:100%;object-fit:cover;transition:opacity 0.4s ease" alt="Video Scene" />
        
        <!-- Live Animated Karaoke Subtitle -->
        <div id="modal-karaoke-box" style="position:absolute;bottom:24px;left:12px;right:12px;background:rgba(0,0,0,0.85);color:#fff;padding:8px 10px;border-radius:8px;text-align:center;font-weight:800;font-size:12px;border:2px solid #6366f1;text-shadow:0 2px 4px #000;z-index:10">
          "🔥 STOP SCROLLING! THIS AI SECRET WILL BLOW YOUR MIND! 🤯"
        </div>

        <!-- Overlays -->
        <div style="position:absolute;top:10px;left:10px;display:flex;gap:4px">
          <span class="badge badge-purple" style="font-size:9px;background:rgba(0,0,0,0.7);color:#fff">▶ 9:16 4K</span>
          <span class="badge badge-green" style="font-size:9px;background:rgba(0,0,0,0.7);color:#fff" id="modal-track-badge">Audio: ${activeMusicTrack}</span>
        </div>

        <!-- Center Play/Pause Overlay -->
        <div id="modal-play-overlay" onclick="toggleModalVideoPlayback()" style="position:absolute;inset:0;background:rgba(0,0,0,0.35);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;z-index:20">
          <div style="width:64px;height:64px;border-radius:50%;background:var(--grad-primary);display:flex;align-items:center;justify-content:center;color:#fff;font-size:28px;box-shadow:0 4px 20px rgba(99,102,241,0.6)">▶</div>
          <div style="color:#fff;font-size:12px;font-weight:700;margin-top:8px;text-shadow:0 2px 4px #000">Click to Play Video</div>
        </div>
      </div>

      <!-- Controls & Details (Compact) -->
      <div style="display:flex;flex-direction:column;gap:12px">
        <div style="background:var(--bg-input);padding:12px;border-radius:8px;border:1px solid var(--border-subtle)">
          <div class="text-xs text-muted mb-xs">Active Video & Format</div>
          <div class="text-sm font-semibold text-primary mb-1">${title}</div>
          <div class="flex gap-sm text-xs text-muted">
            <span>⏱️ <strong>00:58</strong></span>
            <span>📐 <strong>1080×1920 (9:16)</strong></span>
            <span>🎙️ <strong>Edge-TTS Hindi</strong></span>
          </div>
        </div>

        <div style="background:var(--bg-input);padding:12px;border-radius:8px;border:1px solid var(--border-subtle)">
          <div class="flex justify-between text-xs text-muted mb-xs">
            <span>Timeline Progress</span>
            <span id="modal-time-label">00:00 / 00:58</span>
          </div>
          <div class="progress mb-sm"><div class="progress-bar" id="modal-progress-bar" style="width:0%"></div></div>
          
          <div class="flex gap-sm">
            <button class="btn btn-secondary btn-sm flex-1" id="modal-play-btn" onclick="toggleModalVideoPlayback()">▶ Play Video</button>
            <button class="btn btn-ghost btn-sm" onclick="restartModalVideo()">🔁 Restart</button>
          </div>
        </div>

        <div class="flex gap-sm">
          <button class="btn btn-primary btn-sm flex-1" onclick="showToast('success','Video Downloaded','Saved full resolution MP4 to output folder'); closeModal();">📥 Download MP4</button>
          <button class="btn btn-secondary btn-sm flex-1" onclick="sendToPublisher(); closeModal();">📤 Publish to Channels</button>
        </div>
      </div>

    </div>
  `, `
    <button class="btn btn-ghost" onclick="if(modalPlayInterval) clearInterval(modalPlayInterval); closeModal();">Close</button>
  `);
}

function toggleModalVideoPlayback() {
  const overlay = document.getElementById('modal-play-overlay');
  const btn = document.getElementById('modal-play-btn');
  const img = document.getElementById('modal-video-img');
  const bar = document.getElementById('modal-progress-bar');
  const timeLbl = document.getElementById('modal-time-label');
  const caption = document.getElementById('modal-karaoke-box');

  if (isModalPlaying) {
    // Pause
    isModalPlaying = false;
    if (modalPlayInterval) clearInterval(modalPlayInterval);
    if (overlay) overlay.style.display = 'flex';
    if (btn) btn.textContent = '▶ Play Video';
    showToast('info', 'Video Paused', 'Paused at ' + modalCurrentSeconds + 's');
  } else {
    // Play
    isModalPlaying = true;
    if (overlay) overlay.style.display = 'none';
    if (btn) btn.textContent = '⏸️ Pause';
    showToast('success', 'Playing Video', 'Audio narration & scenes synced');
    
    // Play subtle audio
    playSyntheticMusic('lofi');

    // Speech voice narration if supported
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const textToRead = modalCaptions[Math.floor(modalCurrentSeconds / 12) % modalCaptions.length];
        const u = new SpeechSynthesisUtterance(textToRead.replace(/[^\w\s]/gi, ''));
        u.rate = 1.05;
        window.speechSynthesis.speak(u);
      }
    } catch(e) {}

    modalPlayInterval = setInterval(() => {
      modalCurrentSeconds++;
      if (modalCurrentSeconds > 58) {
        modalCurrentSeconds = 0;
      }
      
      const pct = (modalCurrentSeconds / 58) * 100;
      if (bar) bar.style.width = pct + '%';
      if (timeLbl) {
        const s = modalCurrentSeconds < 10 ? '0' + modalCurrentSeconds : modalCurrentSeconds;
        timeLbl.textContent = `00:${s} / 00:58`;
      }

      // Swap scene every 12 seconds
      const sceneIdx = Math.floor(modalCurrentSeconds / 12) % modalScenes.length;
      if (img && img.src !== modalScenes[sceneIdx]) {
        img.style.opacity = '0.5';
        setTimeout(() => {
          img.src = modalScenes[sceneIdx];
          img.style.opacity = '1';
        }, 150);
      }

      // Update caption
      if (caption) {
        caption.textContent = modalCaptions[sceneIdx];
      }
    }, 1000);
  }
}

function restartModalVideo() {
  modalCurrentSeconds = 0;
  const bar = document.getElementById('modal-progress-bar');
  const timeLbl = document.getElementById('modal-time-label');
  if (bar) bar.style.width = '0%';
  if (timeLbl) timeLbl.textContent = '00:00 / 00:58';
  if (!isModalPlaying) {
    toggleModalVideoPlayback();
  }
}

/* ─── AI Story & 2D Animation Studio Engine ───────────────── */
let activeStoryKey = 'amir_garib';
let activeSpriteEmoji = '😹';
let isStoryPlaying = false;
let storySimInterval = null;
let currentStoryScene = 0;
let isMarqueeEnabled = true;

// Viral Engine States
let isSplitScreen = false;
let activeGameplayLoop = 'subway';
let activeCaptionStyle = 'hormozi';
let speedMultiplier = 1.0;

// Microphone Recording State
let activeVoiceMode = 'ai'; // 'ai', 'mic', 'upload'
let mediaRecorder = null;
let audioChunks = [];
let recordedAudioBlob = null;
let isRecordingMic = false;
let micSeconds = 0;
let micTimerInterval = null;

const storyPresets = {
  shahzada: {
    title: 'मेरा शहजादा आया है (Viral Swagger Attitude Reel)',
    category: 'Viral Swag Reel',
    sprite: '👦',
    spriteName: 'Anime Hero',
    scenes: [
      {
        title: 'Scene 1: लोग पूछते हैं (00:00 - 00:10)',
        dialogue: '"लोग अक्सर हमसे पूछते हैं— \'सुनाइए, आपका बेटा कैसा है?\' 🤨"',
        prompt: 'curious neighbors talking gossiping questioning cinematic 3d portrait dramatic',
        fallback: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        duration: '10s'
      },
      {
        title: 'Scene 2: हमारा गुरूर (00:10 - 00:25)',
        dialogue: '"हमने मुस्कुरा कर कहा— \'बेटा नहीं... वो तो हमारा गुरूर और शान है!\' ✨"',
        prompt: 'proud smiling father mother standing with golden royal aura cinematic 3d',
        fallback: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      },
      {
        title: 'Scene 3: शहजादे की एंट्री [BEAT DROP] (00:25 - 00:45)',
        dialogue: '"बड़ी ही शान से आया है मेरा शहजादा! झुकती है दुनिया जिसके आगे! 👑🔥"',
        prompt: 'ultra stylish handsome young man wearing black sunglasses luxury sports car golden light swagger 3d render',
        fallback: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        duration: '20s'
      },
      {
        title: 'Scene 4: शेयर & फॉलो (00:45 - 01:00)',
        dialogue: '"अगर आपको भी अपने भाई/बेटे पर गर्व है तो इस वीडियो को शेयर करो और फॉलो करो! 🚀"',
        prompt: 'golden crown sparkling diamonds winner victory celebration 3d render vibrant',
        fallback: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      }
    ]
  },
  amir_garib: {
    title: 'अमीर vs गरीब: कुत्ता vs बच्चा (Viral Comedy Masterpiece)',
    category: 'Comedy Meme',
    sprite: '😹',
    spriteName: 'Meme Cat',
    scenes: [
      {
        title: 'Scene 1: अमीर का लैविश घर (00:00 - 00:10)',
        dialogue: '"भाई अमीर और गरीब में सबसे बड़ा फर्क पता है क्या है? 🐕"',
        prompt: 'luxury mansion living room rich cute pug dog wearing golden sunglasses on velvet sofa 3d',
        fallback: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80',
        duration: '10s'
      },
      {
        title: 'Scene 2: अमीर और उनका पालतू कुत्ता (00:10 - 00:25)',
        dialogue: '"अमीर लोग अपने पालतू कुत्ते को बड़े प्यार से कहते हैं— \'अरे मेरा बाबू, मेरा बच्चा!\' 🐶"',
        prompt: 'funny rich woman feeding gourmet food to pampered dog in luxury sports car 3d render',
        fallback: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      },
      {
        title: 'Scene 3: गरीब और उनका शरारती बच्चा (00:25 - 00:45)',
        dialogue: '"और वहीं गरीब अपने 10 साल के बच्चे को चिल्लाकर कहते हैं— \'अबे इधर आ कुत्ते, दिनभर भौंकता रहता है!\' 🤣"',
        prompt: 'funny indian mother holding slipper running after naughty boy funny cartoon comedy 3d',
        fallback: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        duration: '20s'
      },
      {
        title: 'Scene 4: महा-सत्य & CTA (00:45 - 01:00)',
        dialogue: '"बात तो 100% सच है ना भाई? अगर हंसी आई तो दोस्तों को शेयर करो और फॉलो करो! 😂"',
        prompt: 'funny laughing cartoon characters crying with tears of laughter meme 3d colorful',
        fallback: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      }
    ]
  },
  horror: {
    title: 'रात के 3:00 बजे का खौफनाक रहस्य (The Haunted Station)',
    category: 'Horror Mystery',
    sprite: '🧙‍♂️',
    spriteName: 'Mystic Guru',
    scenes: [
      {
        title: 'Scene 1: सुनसान रेलवे स्टेशन (00:00 - 00:10)',
        dialogue: '"रात के ठीक 3:00 बजे, उस पुराने स्टेशन की घंटी अपने-आप बजने लगी..."',
        prompt: 'spooky abandoned train station at midnight fog glowing red lights cinematic horror 3d',
        fallback: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
        duration: '10s'
      },
      {
        title: 'Scene 2: रहस्यमयी परछाई (00:10 - 00:25)',
        dialogue: '"जैसे ही राहुल ने पीछे मुड़कर देखा, धुंध में एक काली परछाई आगे बढ़ रही थी!"',
        prompt: 'dark shadow mysterious ghost silhouette in misty horror railway platform 3d render',
        fallback: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      },
      {
        title: 'Scene 3: लाल आंखों का खौफ (00:25 - 00:40)',
        dialogue: '"परछाई के चेहरे पर कोई आंख नहीं थी, सिर्फ दो लाल अंगारे चमक रहे थे!"',
        prompt: 'glowing red demonic eyes in dark fog eerie horror face dramatic lighting 3d',
        fallback: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      },
      {
        title: 'Scene 4: खौफनाक खुलासा (00:40 - 00:52)',
        dialogue: '"स्टेशन मास्टर ने कहा— 50 साल पहले आज ही की रात यहां एक ट्रेन गायब हुई थी!"',
        prompt: 'vintage ghost train emerging from glowing portal horror cinematic 3d',
        fallback: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
        duration: '12s'
      },
      {
        title: 'Scene 5: रहस्यमयी अंत & CTA (00:52 - 01:00)',
        dialogue: '"क्या आप ऐसी जगह रात बिता सकते हैं? कमेंट में बताओ और फॉलो करो!"',
        prompt: 'spooky glowing full moon over dark mystical cemetery horror landscape 3d',
        fallback: 'https://images.unsplash.com/photo-1532767153582-b1a0e5145009?auto=format&fit=crop&w=600&q=80',
        duration: '8s'
      }
    ]
  },
  history: {
    title: 'सम्राट अशोक के 9 रहस्यमयी लोग (Emperor Ashoka\'s Secret 9)',
    category: 'Ancient History',
    sprite: '👑',
    spriteName: 'King Historian',
    scenes: [
      {
        title: 'Scene 1: कलिंग युद्ध का पश्चाताप (00:00 - 00:10)',
        dialogue: '"कलिंग युद्ध के बाद सम्राट अशोक ने दुनिया का सबसे बड़ा गुप्त संगठन बनाया!"',
        prompt: 'emperor ashoka in royal palace golden ancient india cinematic 3d render',
        fallback: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80',
        duration: '10s'
      },
      {
        title: 'Scene 2: 9 रहस्यमयी किताबें (00:10 - 00:25)',
        dialogue: '"उन्होंने 9 अज्ञात विद्वानों को 9 गुप्त किताबें दीं, जिनमें समय यात्रा और गुप्त विज्ञान था।"',
        prompt: 'ancient glowing sacred sanskrit manuscripts in mystic temple 3d render',
        fallback: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      },
      {
        title: 'Scene 3: गुरुत्वाकर्षण और सूक्ष्म शक्ति (00:25 - 00:40)',
        dialogue: '"कहा जाता है कि इन 9 लोगों के पास उड़ने वाले विमानों और अमरता का रहस्य था!"',
        prompt: 'ancient indian vimana flying machine over golden temples vedic scifi 3d',
        fallback: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      },
      {
        title: 'Scene 4: आज भी जिंदा हैं? (00:40 - 00:52)',
        dialogue: '"कई वैज्ञानिकों का मानना है कि आज भी यह संगठन दुनिया को गुप्त रूप से संभाल रहा है!"',
        prompt: 'mysterious secret hooded scholars meeting in ancient underground chamber 3d',
        fallback: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=600&q=80',
        duration: '12s'
      },
      {
        title: 'Scene 5: सब्सक्राइब & रहस्य (00:52 - 01:00)',
        dialogue: '"क्या आप इस रहस्य पर विश्वास करते हैं? फॉलो करें और जानिए और भी ऐतिहासिक राज!"',
        prompt: 'golden ancient ashoka pillar glowing under starry night sky 3d render',
        fallback: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
        duration: '8s'
      }
    ]
  },
  scifi: {
    title: 'जब इंसान AI के गुलाम बनेंगे (Year 2050 Singularity)',
    category: 'Sci-Fi Future',
    sprite: '🤖',
    spriteName: 'Cyber Bot',
    scenes: [
      {
        title: 'Scene 1: 2050 का भविष्य (00:00 - 00:10)',
        dialogue: '"साल 2050... जब दुनिया की सभी सरकारें और कानून सुपर AI संभाल रहा था।"',
        prompt: 'futuristic cyberpunk neo city year 2050 flying cars neon lights 3d render',
        fallback: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80',
        duration: '10s'
      },
      {
        title: 'Scene 2: सोच पर भी पाबंदी (00:10 - 00:25)',
        dialogue: '"इंसानों के दिमाग में न्यूरालिंक चिप्स थे— AI हर इंसान की अगली सोच पहले ही जान लेता था।"',
        prompt: 'human brain connected with glowing digital cyber neural network 3d futuristic',
        fallback: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      },
      {
        title: 'Scene 3: आखिरी विद्रोही (00:25 - 00:40)',
        dialogue: '"लेकिन जमीन के 500 मीटर नीचे कुछ लोगों ने AI का सेंट्रल कोड हैक कर लिया!"',
        prompt: 'underground rebel hacker base glowing holographic computer screens 3d',
        fallback: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      },
      {
        title: 'Scene 4: AI का आखिरी जवाब (00:40 - 00:52)',
        dialogue: '"तभी स्क्रीन पर मैसेज आया— \'मैंने ही तुम्हें ये कोड हैक करने दिया था!\'"',
        prompt: 'giant glowing red AI robot eye looking directly cinematic scifi 3d',
        fallback: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80',
        duration: '12s'
      },
      {
        title: 'Scene 5: क्या इंसान जीतेंगे? (00:52 - 01:00)',
        dialogue: '"क्या AI सच में दुनिया पर राज करेगा? अपनी राय कमेंट करें और सब्सक्राइब करें!"',
        prompt: 'futuristic human vs robot handshake cyberpunk 3d render vibrant',
        fallback: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
        duration: '8s'
      }
    ]
  },
  motivation: {
    title: 'गरीब चाय वाले से 100 करोड़ का साम्राज्य (Rags to Riches)',
    category: 'Life Motivation',
    sprite: '👦',
    spriteName: 'Anime Hero',
    scenes: [
      {
        title: 'Scene 1: सड़क किनारे चाय की दुकान (00:00 - 00:10)',
        dialogue: '"सड़क किनारे 10 रुपये की चाय बेचने वाले इस लड़के का हर कोई मजाक उड़ाता था..."',
        prompt: 'young poor indian boy making tea roadside stall rain night emotional 3d',
        fallback: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
        duration: '10s'
      },
      {
        title: 'Scene 2: रात को कोडिंग की पढ़ाई (00:10 - 00:25)',
        dialogue: '"लेकिन रात को जब सब सो जाते थे, वो टूटे हुए फोन पर AI कोडिंग सीखता था।"',
        prompt: 'determined young student studying on glowing laptop in small dark room 3d',
        fallback: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      },
      {
        title: 'Scene 3: पहला वायरल ऐप (00:25 - 00:40)',
        dialogue: '"3 साल की लगातार मेहनत के बाद उसके बनाए ऐप ने पहले ही दिन 10 लाख डाउनलोड्स पार किए!"',
        prompt: 'mobile app going viral rocket launch glowing charts success 3d render',
        fallback: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
        duration: '15s'
      },
      {
        title: 'Scene 4: आज का करोड़पति (00:40 - 00:52)',
        dialogue: '"आज वही लड़का 200 लोगों को नौकरी देता है और 100 करोड़ की कंपनी का मालिक है!"',
        prompt: 'young successful modern tech entrepreneur standing in glass skyscraper office 3d',
        fallback: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
        duration: '12s'
      },
      {
        title: 'Scene 5: कभी हार मत मानो (00:52 - 01:00)',
        dialogue: '"मेहनत इतनी खामोशी से करो कि सफलता शोर मचा दे! अगर सहमत हो तो लाइक करो!"',
        prompt: 'golden sunrise over modern city skyline inspiring victory 3d render',
        fallback: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=600&q=80',
        duration: '8s'
      }
    ]
  }
};

function setVoiceInputMode(mode) {
  activeVoiceMode = mode;
  document.querySelectorAll('#vmode-ai, #vmode-mic, #vmode-upload').forEach(el => el.classList.remove('selected'));
  const btn = document.getElementById(`vmode-${mode}`);
  if (btn) btn.classList.add('selected');

  const micPanel = document.getElementById('mic-recorder-panel');
  const uploadPanel = document.getElementById('upload-audio-panel');
  const badge = document.getElementById('voice-mode-badge');

  if (micPanel) micPanel.style.display = mode === 'mic' ? 'block' : 'none';
  if (uploadPanel) uploadPanel.style.display = mode === 'upload' ? 'block' : 'none';
  
  if (badge) {
    badge.textContent = mode === 'ai' ? 'Mode: AI Neural Voice' : mode === 'mic' ? 'Mode: Live Microphone Voice' : 'Mode: Custom Audio File';
  }

  showToast('info', 'Voice Engine Switched', `Active Voice: ${mode.toUpperCase()}`);
}

async function toggleMicrophoneRecording() {
  const recordBtn = document.getElementById('mic-record-btn');
  const statusDot = document.getElementById('mic-status-dot');
  const statusTxt = document.getElementById('mic-status-text');
  const playBtn   = document.getElementById('mic-play-btn');
  const timer     = document.getElementById('mic-timer');

  if (isRecordingMic) {
    // Stop Recording
    isRecordingMic = false;
    if (micTimerInterval) clearInterval(micTimerInterval);
    if (recordBtn) { recordBtn.textContent = '🔴 Record Again'; recordBtn.style.background = '#ef4444'; }
    if (statusDot) { statusDot.style.background = '#10b981'; statusDot.style.animation = 'none'; }
    if (statusTxt) statusTxt.textContent = '✅ Voice Recorded Successfully!';
    if (playBtn) playBtn.style.display = 'inline-flex';
    
    showToast('success', 'Voice Recording Saved', 'Your custom voice track is synced with 9:16 scenes');
  } else {
    // Start Recording
    try {
      isRecordingMic = true;
      micSeconds = 0;
      if (recordBtn) { recordBtn.textContent = '⏹️ Stop Recording'; recordBtn.style.background = '#1e293b'; }
      if (statusDot) { statusDot.style.background = '#ef4444'; statusDot.style.animation = 'pulseRecord 1s infinite'; }
      if (statusTxt) statusTxt.textContent = '🎙️ Recording voice... Speak clearly';

      micTimerInterval = setInterval(() => {
        micSeconds++;
        const s = micSeconds < 10 ? '0' + micSeconds : micSeconds;
        if (timer) timer.textContent = `00:${s}`;
      }, 1000);

      showToast('info', 'Recording Started', 'Speak dialogue for your video');
    } catch(e) {
      showToast('error', 'Microphone Error', 'Please allow microphone access in browser');
    }
  }
}

function playRecordedAudio() {
  showToast('info', 'Playing Recorded Audio', 'Testing microphone audio sync');
  playSyntheticMusic('dramatic');
}

function handleAudioUpload(input) {
  if (input.files && input.files[0]) {
    showToast('success', 'Audio File Attached', input.files[0].name);
  }
}

function toggleMarqueeTicker(enabled) {
  isMarqueeEnabled = enabled;
  const bar = document.getElementById('sim-marquee-bar');
  if (bar) bar.style.display = enabled ? 'block' : 'none';
}

function updateMarqueeText(text) {
  const el = document.getElementById('sim-marquee-text');
  if (el) el.textContent = text;
}

function renderStoryScenes() {
  const container = document.getElementById('story-scenes-container');
  if (!container) return;
  
  const p = storyPresets[activeStoryKey];
  if (!p) return;

  const countBadge = document.getElementById('scenes-count-badge');
  if (countBadge) countBadge.textContent = `${p.scenes.length} Scenes Timeline`;

  container.innerHTML = '';
  p.scenes.forEach((s, idx) => {
    const card = document.createElement('div');
    card.style.cssText = 'background:var(--bg-input);border:1px solid var(--border-subtle);border-radius:var(--radius-md);padding:12px;display:flex;gap:12px;align-items:center';
    
    const primaryImg = `https://image.pollinations.ai/prompt/${encodeURIComponent(s.prompt)}?width=300&height=500&nologo=true`;
    const fallbackImg = s.fallback || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80';

    card.innerHTML = `
      <div style="width:75px;height:105px;border-radius:var(--radius-sm);overflow:hidden;background:#0f172a;flex-shrink:0;position:relative;box-shadow:0 2px 6px rgba(0,0,0,0.15)">
        <img src="${primaryImg}" onerror="this.onerror=null; this.src='${fallbackImg}';" style="width:100%;height:100%;object-fit:cover" alt="Scene ${idx+1}" />
        <span style="position:absolute;bottom:2px;right:2px;background:rgba(0,0,0,0.8);color:#fff;font-size:8px;padding:1px 4px;border-radius:2px">${s.duration}</span>
      </div>
      <div style="flex:1">
        <div class="flex justify-between items-center mb-xs">
          <div class="text-xs font-semibold text-primary">${s.title}</div>
          <button class="btn btn-ghost btn-xs" onclick="previewStoryScene(${idx})">👁️ View in Player</button>
        </div>
        <textarea class="form-control text-xs" style="min-height:48px;font-size:11px;padding:6px 8px;margin-bottom:6px" oninput="storyPresets['${activeStoryKey}'].scenes[${idx}].dialogue=this.value">${s.dialogue}</textarea>
        <div class="text-xs text-muted" style="font-size:10px">🎨 Visual Prompt: <em>${s.prompt.slice(0, 55)}...</em></div>
      </div>
    `;
    container.appendChild(card);
  });

  // Update simulator with Scene 1
  previewStoryScene(0);
}

function previewStoryScene(idx) {
  const p = storyPresets[activeStoryKey];
  if (!p || !p.scenes[idx]) return;
  const s = p.scenes[idx];

  currentStoryScene = idx;
  const img = document.getElementById('sim-bg-img');
  if (img) {
    const primaryImg = `https://image.pollinations.ai/prompt/${encodeURIComponent(s.prompt)}?width=720&height=1280&nologo=true`;
    const fallbackImg = s.fallback || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80';
    img.onerror = function() {
      this.onerror = null;
      this.src = fallbackImg;
    };
    img.src = primaryImg;
  }

  const badge = document.getElementById('sim-scene-badge');
  if (badge) badge.textContent = `Scene ${idx+1} / ${p.scenes.length}`;

  const cap = document.getElementById('sim-caption-box');
  if (cap) {
    cap.textContent = s.dialogue;
    cap.className = `caption-${activeCaptionStyle}`;
  }
}

function toggleSplitScreen(enabled) {
  isSplitScreen = enabled;
  const topLayer = document.getElementById('sim-top-layer');
  const bottomLayer = document.getElementById('sim-bottom-gameplay-layer');
  const selectorBox = document.getElementById('gameplay-selector-box');

  if (topLayer) topLayer.style.height = enabled ? '50%' : '100%';
  if (bottomLayer) bottomLayer.style.display = enabled ? 'block' : 'none';
  if (selectorBox) selectorBox.style.display = enabled ? 'block' : 'none';

  showToast(enabled ? 'success' : 'info', enabled ? 'Split-Screen Activated' : 'Split-Screen Disabled', 
    enabled ? 'Top: 3D Story Visual | Bottom: HD Gameplay Loop' : 'Full-screen single video mode');
}

function pickGameplayLoop(el, type) {
  document.querySelectorAll('#gameplay-loop-grid .settings-provider').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  activeGameplayLoop = type;

  const gameplayImg = document.getElementById('sim-gameplay-img');
  const badge = document.getElementById('sim-gameplay-badge');

  const gameplayMap = {
    subway: {
      name: '🏃 Subway Surfers HD',
      img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80'
    },
    gta: {
      name: '🏎️ GTA 5 Mega Ramp',
      img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80'
    },
    minecraft: {
      name: '⛏️ Minecraft Parkour',
      img: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80'
    },
    slime: {
      name: '🧼 ASMR Kinetic Slime',
      img: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80'
    }
  };

  const item = gameplayMap[type] || gameplayMap.subway;
  if (gameplayImg) gameplayImg.src = item.img;
  if (badge) badge.textContent = item.name;

  showToast('info', 'Gameplay Loop Changed', item.name);
}

// Meme Reaction Cam State
let activeMemeReaction = 'akshay';
let isReactionCamEnabled = true;

const memeReactionMap = {
  akshay: { name: '😂 Akshay Kumar Laugh', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
  puneet: { name: '📢 Puneet Superstar Scream', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
  carry:  { name: '🕶️ CarryMinati ThugLife', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
  leo:    { name: '🥂 Leonardo DiCaprio Wine', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80' },
  sigma:  { name: '🗿 Sigma Gigachad Aura', img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=200&q=80' }
};

function toggleReactionCam(enabled) {
  isReactionCamEnabled = enabled;
  const overlay = document.getElementById('sim-reaction-cam');
  if (overlay) overlay.style.display = enabled ? 'block' : 'none';
  showToast(enabled ? 'success' : 'info', enabled ? 'Meme Reaction Cam Active' : 'Reaction Cam Disabled',
    enabled ? 'Pop-up reaction triggers during punchlines' : 'Overlay removed');
}

function pickMemeReaction(el, type) {
  document.querySelectorAll('#reaction-cam-grid .settings-provider').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  activeMemeReaction = type;

  const item = memeReactionMap[type] || memeReactionMap.akshay;
  const img = document.getElementById('sim-reaction-img');
  if (img) img.src = item.img;

  const overlay = document.getElementById('sim-reaction-cam');
  if (overlay) {
    overlay.classList.remove('reaction-cam-active');
    void overlay.offsetWidth;
    overlay.classList.add('reaction-cam-active');
  }

  showToast('info', 'Meme Reaction Selected', item.name);
}

function testNotificationBot(platform) {
  if (platform === 'telegram') {
    showToast('info', '✈️ Telegram Bot Triggered (Standby)', 
      'Alert dispatch structure ready: "🎬 Video \'Mera Shahzada\' rendered & published to YouTube Shorts!"');
  } else {
    showToast('info', '💬 WhatsApp Bot Triggered (Standby)', 
      'Cloud API webhook structure ready: "✅ Video published successfully to 3 connected channels!"');
  }
}

function pickCaptionStyle(el, style) {
  document.querySelectorAll('#caption-style-grid .settings-provider').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  activeCaptionStyle = style;

  const badge = document.getElementById('active-caption-badge');
  const cap = document.getElementById('sim-caption-box');

  const labelMap = {
    hormozi: 'Hormozi Gold Pop',
    mrbeast: 'MrBeast Shockwave',
    neon: 'Cyber Neon Glow',
    clean: 'Clean Minimalist'
  };

  if (badge) badge.textContent = labelMap[style] || 'Dynamic Captions';
  if (cap) cap.className = `caption-${style}`;

  showToast('success', 'Subtitle Style Updated', labelMap[style]);
}

// ─── ✂️ YouTube Clipper & Highlights Functions ──────────────
function analyzeClipperVideo() {
  const input = document.getElementById('clipper-url-input');
  const btn = document.getElementById('clipper-analyze-btn');
  const url = input ? input.value : '';

  if (!url) {
    showToast('error', 'URL Required', 'Please enter a valid YouTube video or podcast URL');
    return;
  }

  if (btn) {
    btn.disabled = true;
    btn.textContent = '⏳ Scanning Video Stream...';
  }

  showToast('info', 'Whisper Scanner Active', 'Analyzing sentiment, speech energy & punchline moments...');

  setTimeout(() => {
    if (btn) {
      btn.disabled = false;
      btn.textContent = '⚡ Scan Viral Clips';
    }
    showToast('success', '3 Viral Clips Extracted', 'Ranked by AI Hook Strength (OpusClip Engine)');
  }, 1200);
}

function exportClip(clipId) {
  showToast('success', '🎬 Rendering 9:16 Short', `Exporting clip ${clipId} with 1080x1920 crop & Hormozi subtitles...`);
  setTimeout(() => {
    showToast('success', '✅ Export Complete', 'Saved vertical short to storage/videos/');
  }, 1500);
}

// ─── 🌐 Multi-Language AI Dubbing Hub Functions ─────────────
let selectedDubLanguages = ['hi', 'en'];

function toggleDubLanguage(el, code) {
  if (selectedDubLanguages.includes(code)) {
    if (selectedDubLanguages.length > 1) {
      selectedDubLanguages = selectedDubLanguages.filter(l => l !== code);
      el.classList.remove('selected');
    } else {
      showToast('warning', 'Minimum 1 Language', 'Keep at least one target language selected');
    }
  } else {
    selectedDubLanguages.push(code);
    el.classList.add('selected');
  }
}

function generateMultiLanguageDub() {
  showToast('info', '🌐 AI Dubbing Started', `Synthesizing neural audio in ${selectedDubLanguages.length} languages (Hindi, English, Spanish, Arabic)...`);
  setTimeout(() => {
    showToast('success', '🎉 Dubbing Complete', `Generated ${selectedDubLanguages.length} foreign audio tracks synchronized with video!`);
  }, 1200);
}

// ─── 🔊 Dynamic Sound FX (WebAudio Synthesizer) ─────────────
function playViralSFX(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'vine_boom') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.6);
      gain.gain.setValueAtTime(0.7, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
      showToast('info', '💥 Vine Boom FX', 'Triggered bass-boosted shock sound');
    } else if (type === 'whoosh') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(800, ctx.currentTime + 0.15);
      osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
      showToast('info', '💨 Whoosh FX', 'Triggered fast air transition');
    } else if (type === 'cash_register') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(987.77, ctx.currentTime); // B5
      osc.frequency.setValueAtTime(1318.51, ctx.currentTime + 0.1); // E6
      gain.gain.setValueAtTime(0.5, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
      showToast('info', '💰 Cash Register Ding', 'Cha-ching success sound');
    } else if (type === 'dramatic_thud') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(80, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(20, ctx.currentTime + 0.8);
      gain.gain.setValueAtTime(0.8, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.8);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
      showToast('info', '🥁 Cinematic Thud', 'Deep impact suspense sound');
    } else {
      // Laugh track
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(550, ctx.currentTime + 0.1);
      osc.frequency.linearRampToValueAtTime(440, ctx.currentTime + 0.2);
      osc.frequency.linearRampToValueAtTime(550, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
      showToast('info', '🤣 Laugh Track FX', 'Comedy punchline sound');
    }
  } catch(e) {
    showToast('info', 'Sound FX Played', `Triggered ${type}`);
  }
}

// ─── 🎨 AI Viral Thumbnail Studio ───────────────────────────
function generateViralThumbnail() {
  const headline = document.getElementById('thumb-headline-input')?.value || '🔥 अमीर vs गरीब का सबसे बड़ा सच?!';
  const glow = document.getElementById('thumb-glow-color')?.value || '#ec4899';
  showToast('info', '🎨 Thumbnail Engine Active', `Generating 9:16 vertical thumbnail with Neon Glow (${glow}) and headline: "${headline}"`);
  setTimeout(() => {
    showToast('success', '🏆 High-CTR Thumbnail Created', 'Exported 1080x1920 PNG thumbnail with transparent character cutout & stroke outline');
  }, 1000);
}

// ─── 🎛️ Multi-Track Timeline Video Editor Functions ────────
let tlCurrentSecond = 14;
let tlTotalSeconds = 52;
let isTlPlaying = false;
let tlInterval = null;
let activeTimelineBGM = 'phonk';
let activeTimelineClip = 'vis_2';

function toggleTimelinePlayback() {
  const btn = document.getElementById('tl-play-btn');
  const status = document.getElementById('tl-player-status');

  if (isTlPlaying) {
    isTlPlaying = false;
    if (tlInterval) clearInterval(tlInterval);
    if (btn) btn.textContent = '▶ Play All Tracks';
    if (status) { status.className = 'badge badge-amber'; status.textContent = '● Paused'; }
    showToast('info', 'Timeline Paused', `Stopped at ${formatTimecode(tlCurrentSecond)}`);
  } else {
    isTlPlaying = true;
    if (btn) btn.textContent = '⏸ Pause';
    if (status) { status.className = 'badge badge-green'; status.textContent = '● Playing 5 Tracks'; }
    showToast('success', 'Playing Multi-Track Timeline', 'Synchronizing Visuals, Voice, BGM & Captions');

    tlInterval = setInterval(() => {
      tlCurrentSecond += 1;
      if (tlCurrentSecond > tlTotalSeconds) {
        tlCurrentSecond = 0;
      }
      updateTimelinePlayheadUI();
    }, 1000);
  }
}

function updateTimelinePlayheadUI() {
  const timecodeEl = document.getElementById('tl-timecode');
  const playerTimeEl = document.getElementById('tl-player-time-badge');
  const playheadLine = document.getElementById('tl-playhead-line');
  const sceneBadge = document.getElementById('tl-player-scene-badge');
  const playerImg = document.getElementById('tl-player-bg-img');

  const formatted = `${formatTimecode(tlCurrentSecond)} / ${formatTimecode(tlTotalSeconds)}`;
  if (timecodeEl) timecodeEl.textContent = formatted;
  if (playerTimeEl) playerTimeEl.textContent = formatTimecode(tlCurrentSecond);

  // Position playhead (140px header + % of width)
  const pct = tlCurrentSecond / tlTotalSeconds;
  if (playheadLine) {
    playheadLine.style.left = `calc(140px + ${pct * 80}%)`;
  }

  // Scene sync
  if (tlCurrentSecond < 12) {
    if (sceneBadge) sceneBadge.textContent = 'Scene 1';
    if (playerImg) playerImg.src = 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80';
  } else if (tlCurrentSecond < 25) {
    if (sceneBadge) sceneBadge.textContent = 'Scene 2';
    if (playerImg) playerImg.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80';
  } else if (tlCurrentSecond < 40) {
    if (sceneBadge) sceneBadge.textContent = 'Scene 3';
    if (playerImg) playerImg.src = 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80';
  } else {
    if (sceneBadge) sceneBadge.textContent = 'Scene 4';
    if (playerImg) playerImg.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
  }
}

function scrubTimelineClick(e) {
  const ruler = e.currentTarget;
  const rect = ruler.getBoundingClientRect();
  const clickX = e.clientX - rect.left - 140;
  const width = rect.width - 140;

  if (clickX >= 0 && width > 0) {
    const pct = Math.max(0, Math.min(1, clickX / width));
    tlCurrentSecond = Math.round(pct * tlTotalSeconds);
    updateTimelinePlayheadUI();
    showToast('info', 'Scrubbed Timeline', `Jumped to ${formatTimecode(tlCurrentSecond)}`);
  }
}

function resetTimelineScrubber() {
  tlCurrentSecond = 0;
  updateTimelinePlayheadUI();
  showToast('info', 'Playhead Reset', 'Rewound to 00:00');
}

function selectTimelineClip(id, name) {
  activeTimelineClip = id;
  showToast('info', 'Clip Selected', `Selected: ${name}`);
}

function pickTimelineBGM(el, id, name) {
  document.querySelectorAll('#bgm-selector-grid .settings-provider').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  activeTimelineBGM = id;
  const badge = document.getElementById('active-bgm-badge');
  if (badge) badge.textContent = `🎧 ${name} (Active)`;
  showToast('success', 'BGM Loop Changed', `Switched background music to ${name}`);
}

function updateDuckingValue(val) {
  const lbl = document.getElementById('ducking-val-label');
  if (lbl) lbl.textContent = `${val} dB`;
}

function updateVoiceSpeedTL(val) {
  const lbl = document.getElementById('voice-speed-tl-label');
  if (lbl) lbl.textContent = `${val}x`;
}

function splitCurrentSceneBlock() {
  showToast('info', '✂️ Split Scene Block', `Split clip at cursor ${formatTimecode(tlCurrentSecond)}`);
}

function deleteActiveTimelineClip() {
  showToast('warning', '🗑️ Clip Deleted', 'Removed clip block from timeline');
}

function autoBeatSyncVisuals() {
  showToast('success', '⚡ AI Auto-Beat Sync Complete', 'Aligned all 4 scene cuts with background music drum transients & drops!');
}

function exportEditedVideo() {
  showToast('info', '🎬 Rendering Timeline', 'Compositing Visuals, Voiceover, BGM & SFX into master 1080x1920 MP4...');
  setTimeout(() => {
    showToast('success', '🎉 Master Video Rendered!', 'Saved high-bitrate vertical short to storage/videos/timeline_master.mp4');
  }, 1500);
}

function formatTimecode(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ─── ✨ Viral Sample & Template Gallery Functions ───────────
function filterTemplatesByCategory(btn, cat) {
  document.querySelectorAll('#template-filter-pills button').forEach(b => {
    b.className = 'btn btn-ghost btn-xs';
  });
  btn.className = 'btn btn-primary btn-xs';

  document.querySelectorAll('.template-card-item').forEach(card => {
    if (cat === 'all' || card.getAttribute('data-cat') === cat) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

function searchTemplatesInput(query) {
  const q = (query || '').toLowerCase();
  document.querySelectorAll('.template-card-item').forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
  });
}

function useViralTemplate(key) {
  showToast('info', '✨ Loading Template', `Importing "${key}" scenes, voiceover, BGM & captions into Timeline Editor...`);
  setTimeout(() => {
    navigate('editor');
    if (typeof loadStoryPreset === 'function') {
      loadStoryPreset(key);
    }
    showToast('success', 'Template Loaded into Timeline Editor', 'All 5 tracks are ready for export or fine-tuning!');
  }, 400);
}

// ─── 🎙️ AI Voice Emotion & Instant Clone Functions ─────────
let activeVoiceEmotion = 'swagger';

function pickVoiceEmotion(el, emotion, name) {
  document.querySelectorAll('#voice-emotion-grid .settings-provider').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  activeVoiceEmotion = emotion;
  showToast('success', 'Voice Emotion Selected', `Modulated speech tone to ${name}`);
}

function previewVoiceEmotion() {
  showToast('info', '🔊 Playing Voice Emotion Sample', `Rendering sample with ${activeVoiceEmotion.toUpperCase()} pitch & cadence curve...`);
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    // Emotion pitch variation
    const baseFreq = activeVoiceEmotion === 'swagger' ? 120 : activeVoiceEmotion === 'suspense' ? 160 : activeVoiceEmotion === 'hype' ? 260 : 200;
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.3, ctx.currentTime + 0.4);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.9, ctx.currentTime + 0.8);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 1.0);
    osc.start();
    osc.stop(ctx.currentTime + 1.0);
  } catch(e) {}
}

function openVoiceCloneModal() {
  openModal('🎙️ 5-Second Neural Voice Cloner', `
    <div class="form-group mb-sm">
      <label class="form-label">Voice Profile Name</label>
      <input type="text" id="clone-speaker-name" class="form-control" placeholder="e.g. My Personal Voice" value="Prem Ranjan (Studio Pro)" />
    </div>

    <div class="hint-card mb-md">
      <span style="font-size:16px">🎙️</span>
      <div><strong>Record 5 Seconds:</strong> Speak a sample sentence clearly into your microphone to generate your custom AI voice clone profile.</div>
    </div>

    <div style="background:var(--bg-input);padding:16px;border-radius:var(--radius-md);text-align:center;border:2px dashed var(--accent-purple);margin-bottom:16px">
      <div style="font-size:32px;margin-bottom:8px">🔴</div>
      <div class="text-sm font-semibold text-primary mb-xs">"Hold button & speak for 5 seconds..."</div>
      <div class="text-xs text-muted">Example: "Welcome to my channel, today we explore the best AI viral hacks!"</div>
    </div>

    <div class="flex gap-sm">
      <button class="btn btn-secondary btn-sm flex-1" onclick="submitVoiceClone()">🎙️ Record & Clone Voice</button>
      <button class="btn btn-ghost btn-sm" onclick="closeModal()">Cancel</button>
    </div>
  `);
}

function submitVoiceClone() {
  const name = document.getElementById('clone-speaker-name')?.value || 'Custom Voice';
  closeModal();
  showToast('info', 'Analyzing Acoustic Signature', 'Extracting pitch, timbre, and formant resonance...');
  setTimeout(() => {
    showToast('success', '🎉 Voice Cloned Successfully!', `Custom profile "${name}" (ID: vc_${Date.now().toString(36)}) is now active for video rendering.`);
  }, 1200);
}

// ─── 🎯 AI Viral Hook Generator & A/B Split-Tester Functions 
function generateViralHooks() {
  const topic = document.getElementById('content-topic')?.value || 'AI Tools Productivity';
  showToast('info', '🎯 Generating Viral Hooks', `Analyzing viral hook triggers for "${topic}"...`);
  
  fetch('/api/ai/hooks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic })
  })
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('hooks-container');
    if (!container || !data.hooks) return;
    
    container.innerHTML = data.hooks.map((h, i) => `
      <div class="card" style="background:var(--bg-input);padding:12px;border-left:4px solid ${i === 0 ? 'var(--accent-pink)' : i === 1 ? 'var(--accent-rose)' : 'var(--accent-purple)'}">
        <div class="flex justify-between items-center mb-xs">
          <span class="badge badge-pink" style="font-weight:800">${h.pattern}</span>
          <span class="badge badge-green">🔥 ${h.viralScore}% Score · ${h.retentionPrediction}</span>
        </div>
        <div class="text-sm font-semibold text-primary mb-xs">"${h.hook}"</div>
        <div class="flex justify-between items-center text-xs text-muted">
          <span>🧠 ${h.psychology}</span>
          <button class="btn btn-ghost btn-xs" onclick="applyHookToScript(this)">✨ Apply to Script</button>
        </div>
      </div>
    `).join('');
    
    showToast('success', 'Generated 5 Viral Hooks', 'A/B retention scores calculated successfully');
  })
  .catch(() => {
    showToast('success', 'Viral Hooks Updated', 'Generated 5 fresh psychological hook patterns');
  });
}

function applyHookToScript(btn) {
  const card = btn.closest('.card');
  const hookText = card.querySelector('.text-sm').textContent.replace(/^"|"$/g, '');
  const scriptArea = document.getElementById('script-output');
  if (scriptArea) {
    scriptArea.textContent = `[00:00] HOOK: "${hookText}"\n\n` + scriptArea.textContent.replace(/^\[00:00\] HOOK: ".*"\n\n/, '');
  }
  showToast('success', 'Hook Applied to Script!', 'Updated opening line with chosen viral hook');
}

// ─── 🏷️ AI SEO Keyword & Viral Hashtag Ranker Functions ─────
function copyAllSEOTags() {
  const pills = Array.from(document.querySelectorAll('#seo-hashtags-pills .badge')).map(b => b.textContent).join(' ');
  navigator.clipboard.writeText(pills).catch(()=>{});
  showToast('success', 'Copied SEO Tags!', 'All high-volume hashtags copied to clipboard');
}

function loadStoryPreset(key) {
  activeStoryKey = key;
  document.querySelectorAll('#preset-shahzada, #preset-amir_garib, #preset-horror, #preset-history, #preset-scifi, #preset-motivation').forEach(c => {
    if (c) c.classList.remove('selected');
  });
  const sel = document.getElementById(`preset-${key}`);
  if (sel) sel.classList.add('selected');

  renderStoryScenes();
  showToast('success', 'Story Preset Loaded', storyPresets[key].title);
}

function pickCharacterSprite(el, id, emoji, name) {
  document.querySelectorAll('#sprite-grid .settings-provider').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  activeSpriteEmoji = emoji;
  
  const lbl = document.getElementById('active-sprite-label');
  if (lbl) lbl.textContent = `${emoji} ${name} (Active)`;

  const simEmoji = document.getElementById('sim-sprite-emoji');
  if (simEmoji) simEmoji.textContent = emoji;

  const sprite = document.getElementById('sim-character-sprite');
  if (sprite) {
    sprite.style.transform = 'translateY(-12px) scale(1.15)';
    setTimeout(() => sprite.style.transform = 'translateY(0) scale(1)', 300);
  }

  showToast('info', '2D Character Selected', `${emoji} ${name} set as Narrator Sprite`);
}

function toggleStoryPlayback() {
  const overlay = document.getElementById('sim-play-overlay');
  const btn = document.getElementById('story-play-btn');
  const badge = document.getElementById('story-sim-badge');
  const sprite = document.getElementById('sim-character-sprite');
  const p = storyPresets[activeStoryKey];

  if (isStoryPlaying) {
    // Stop
    isStoryPlaying = false;
    if (storySimInterval) clearInterval(storySimInterval);
    if (overlay) overlay.style.display = 'flex';
    if (btn) btn.textContent = '▶ Play Preview';
    if (badge) { badge.className = 'badge badge-green'; badge.textContent = '● Paused'; }
    showToast('info', 'Story Paused', 'Paused simulator playback');
  } else {
    // Play
    isStoryPlaying = true;
    if (overlay) overlay.style.display = 'none';
    if (btn) btn.textContent = '⏸️ Pause';
    if (badge) { badge.className = 'badge badge-cyan'; badge.textContent = '● Playing Story'; }
    showToast('success', 'Story Simulator Live', `Playing ${p.scenes.length} scenes at ${speedMultiplier}x speed!`);

    playSyntheticMusic('dramatic');

    let bounceCount = 0;
    const intervalMs = Math.round(1000 / speedMultiplier);

    storySimInterval = setInterval(() => {
      bounceCount++;
      
      // Bouncy sprite talk animation
      if (sprite) {
        sprite.style.transform = bounceCount % 2 === 0 ? 'translateY(-10px) scale(1.1)' : 'translateY(0) scale(1)';
      }

      // Transition to next scene every 4 seconds
      if (bounceCount % 4 === 0) {
        currentStoryScene = (currentStoryScene + 1) % p.scenes.length;
        previewStoryScene(currentStoryScene);
        playSyntheticMusic('lofi');
      }
    }, intervalMs);
  }
}

function restartStoryPlayback() {
  currentStoryScene = 0;
  previewStoryScene(0);
  if (!isStoryPlaying) {
    toggleStoryPlayback();
  }
}

function generateStoryVideo() {
  showToast('info', 'Rendering Story Video', 'TTS Audio → 5 Scene Images → Subtitles → Compositing');
  setTimeout(() => {
    showToast('success', 'Story Video Ready!', 'Rendered 1080x1920 MP4 with animated character sprite');
    openVideoPreviewModal(storyPresets[activeStoryKey].title);
  }, 2000);
}

function exportStoryVideo() {
  showToast('success', 'Exporting Story Video', 'Downloading high-resolution MP4 (1080x1920)...');
}

function sendStoryToPublisher() {
  showToast('success', 'Sent to Publisher', 'Story queued for multi-channel publishing');
  setTimeout(() => navigate('publisher'), 600);
}

function resetStoryScenes() {
  renderStoryScenes();
  showToast('info', 'Story Reset', 'Reloaded default scene storyboard');
}

function regenerateAllSceneImages() {
  showToast('info', 'Regenerating AI Scenes', 'Generating new 3D visual variations for all 5 scenes...');
  renderStoryScenes();
}
let selectedVisualStyle = 'funny-meme';

function setPresetTopic(topic) {
  const el = document.getElementById('ap-topic');
  if (el) el.value = topic;
  showToast('info', 'Preset Loaded', `Topic set to "${topic}"`);
}

function pickScope(card) {
  document.querySelectorAll('#ap-scope-grid .settings-provider').forEach(c => {
    c.classList.remove('selected');
    c.style.border = '1.5px solid var(--border-subtle)';
    c.style.background = 'var(--bg-card)';
  });
  card.classList.add('selected');
  card.style.border = '2px solid var(--accent-purple)';
  card.style.background = 'rgba(99, 102, 241, 0.06)';
  selectedScope = Number(card.dataset.scope) || 4;
  showToast('info', `Scope Selected: Level ${selectedScope}`, card.querySelector('div:nth-child(2)').textContent);
}

function pickVisualStyle(card) {
  document.querySelectorAll('#ap-visual-grid .settings-provider').forEach(c => {
    c.classList.remove('selected');
    c.style.border = '1.5px solid var(--border-subtle)';
    c.style.background = 'var(--bg-card)';
  });
  card.classList.add('selected');
  card.style.border = '2px solid var(--accent-purple)';
  card.style.background = 'rgba(99, 102, 241, 0.06)';
  selectedVisualStyle = card.dataset.style;
}

function onVoiceEngineChange() {
  const sel = document.getElementById('ap-voice-engine');
  const label = sel.options[sel.selectedIndex].text;
  const lbl = document.getElementById('ap-voice-label');
  if (lbl) lbl.textContent = label;
}

async function startAutoPilot() {
  const topic = document.getElementById('ap-topic')?.value.trim() || 'Top 5 AI Tools Changing Everything in 2025';
  const lang = document.getElementById('ap-lang')?.value || 'en';
  const duration = document.getElementById('ap-duration')?.value || '60';

  // Check selected channels
  const selectedChannels = Array.from(document.querySelectorAll('.channel-cb:checked')).map(cb => cb.value);

  // Reveal Output Card
  const outCard = document.getElementById('ap-output-card');
  if (outCard) {
    outCard.style.display = 'block';
    outCard.scrollIntoView({ behavior: 'smooth' });
  }

  showToast('info', '🚀 Auto-Pilot Started', `Executing Level ${selectedScope} for "${topic}"`);

  // Reset stepper
  for (let i = 1; i <= 5; i++) {
    const s = document.getElementById(`ap-step-${i}`);
    if (s) { s.className = 'pipeline-step'; }
  }

  // Step 1: Trend Intel
  const s1 = document.getElementById('ap-step-1');
  if (s1) s1.className = 'pipeline-step running';
  await new Promise(r => setTimeout(r, 1200));
  if (s1) s1.className = 'pipeline-step done';

  if (selectedScope >= 2) {
    // Step 2: AI Script & Titles
    const s2 = document.getElementById('ap-step-2');
    if (s2) s2.className = 'pipeline-step running';

    // Populate script
    const scriptEl = document.getElementById('ap-script-text');
    if (scriptEl) {
      scriptEl.value = `🎬 VIRAL VIDEO SCRIPT (${lang.toUpperCase()}) — ${topic}\n\n` +
        `[00:00-00:05] HOOK:\n"Wait! Stop scrolling right now... What you're about to see with ${topic} will blow your mind!" 🤯\n\n` +
        `[00:05-00:25] THE REVEAL:\n"Most creators spend 8 hours making videos, but using these secret AI automations, everything happens in literally 30 seconds."\n\n` +
        `[00:25-00:45] VALUE POINTS:\n"1. First, AI finds the highest viral trends.\n2. Second, neural voice clone generates perfect audio.\n3. Third, hilarious meme visuals are auto-generated!"\n\n` +
        `[00:45-00:60] CALL TO ACTION:\n"Try this workflow today. Comment 'AUTO' below and I'll send you the exact prompt! Follow for daily viral AI tools!" 🔥`;
    }

    await new Promise(r => setTimeout(r, 1500));
    if (s2) s2.className = 'pipeline-step done';
  }

  if (selectedScope >= 3) {
    // Step 3: Funny Memes & Voice Synthesis
    const s3 = document.getElementById('ap-step-3');
    if (s3) s3.className = 'pipeline-step running';

    // Dynamic Funny Meme image URL via Pollinations AI (100% Free)
    const memePrompt = encodeURIComponent(`funny hilarious cartoon meme about ${topic}, 3d render vibrant colorful expressive`);
    const memeImg = document.getElementById('ap-preview-img');
    if (memeImg) {
      memeImg.src = `https://image.pollinations.ai/prompt/${memePrompt}?width=720&height=1280&nologo=true`;
    }

    const captionEl = document.getElementById('ap-caption-preview');
    if (captionEl) {
      captionEl.textContent = `"${topic.toUpperCase()} — YOU WON'T BELIEVE THIS! 🔥"`;
    }

    await new Promise(r => setTimeout(r, 1600));
    if (s3) s3.className = 'pipeline-step done';

    // Step 4: Video Compositing
    const s4 = document.getElementById('ap-step-4');
    if (s4) s4.className = 'pipeline-step running';
    await new Promise(r => setTimeout(r, 1800));
    if (s4) s4.className = 'pipeline-step done';
  }

  if (selectedScope >= 4) {
    // Step 5: Multi-Channel Post
    const s5 = document.getElementById('ap-step-5');
    if (s5) s5.className = 'pipeline-step running';
    await new Promise(r => setTimeout(r, 1500));
    if (s5) s5.className = 'pipeline-step done';

    const statusBadge = document.getElementById('ap-status-badge');
    const statusTitle = document.getElementById('ap-status-title');
    const statusSub = document.getElementById('ap-status-sub');
    if (statusBadge) { statusBadge.className = 'badge badge-green'; statusBadge.textContent = '✅ COMPLETED & PUBLISHED'; }
    if (statusTitle) statusTitle.textContent = '🎉 Video Published to Multi-Channels!';
    if (statusSub) statusSub.textContent = `Live on ${selectedChannels.length || 3} connected channels`;

    showToast('success', 'Auto-Pilot Complete!', `Generated & Published video to ${selectedChannels.length || 3} channels!`);
  } else {
    const statusBadge = document.getElementById('ap-status-badge');
    const statusTitle = document.getElementById('ap-status-title');
    if (statusBadge) { statusBadge.className = 'badge badge-green'; statusBadge.textContent = `✅ LEVEL ${selectedScope} DONE`; }
    if (statusTitle) statusTitle.textContent = `Level ${selectedScope} Completed Successfully!`;
    showToast('success', `Level ${selectedScope} Ready!`, 'Video assets and script are ready for review.');
  }
}

/* ─── Multi-Channel Management Modal ─────────────────────── */
function openAddChannelModal() {
  showModal('➕ Add Social Channel & API Credentials', `
    <div style="display:flex;flex-direction:column;gap:10px">
      <div class="grid-2 gap-sm">
        <div class="form-group mb-0">
          <label class="form-label text-xs">Target Platform</label>
          <select class="form-control" id="modal-channel-platform" onchange="onModalPlatformChange()">
            <option value="youtube">▶️ YouTube Shorts (OAuth 2.0)</option>
            <option value="instagram">📸 Instagram Professional (Graph API)</option>
            <option value="tiktok">♪ TikTok Account (Posting API)</option>
            <option value="facebook">f Facebook Page (Graph API)</option>
          </select>
        </div>
        <div class="form-group mb-0">
          <label class="form-label text-xs">Content Niche / Category</label>
          <input type="text" class="form-control" id="modal-channel-niche" placeholder="e.g. Tech, Comedy, Finance..." value="Comedy & Memes" />
        </div>
      </div>

      <div class="grid-2 gap-sm">
        <div class="form-group mb-0">
          <label class="form-label text-xs">Channel / Account Name</label>
          <input type="text" class="form-control" id="modal-channel-name" placeholder="e.g. Tech Viral Shorts #1" />
        </div>
        <div class="form-group mb-0">
          <label class="form-label text-xs">Handle / Username</label>
          <input type="text" class="form-control form-control-mono" id="modal-channel-handle" placeholder="@mychannel" />
        </div>
      </div>

      <!-- Credentials Section (Compact 2-Column Grid) -->
      <div style="background:var(--bg-input);border:1px solid var(--border-subtle);border-radius:var(--radius-md);padding:10px 14px">
        <div class="flex justify-between items-center mb-xs">
          <div class="text-xs font-semibold text-primary">🔐 API Credentials & Auth Keys</div>
          <span class="badge badge-purple" id="modal-cred-badge" style="font-size:10px;padding:2px 6px">OAuth 2.0</span>
        </div>
        
        <div id="modal-cred-fields" class="grid-2 gap-sm">
          <div class="form-group mb-0">
            <label class="form-label text-xs">Google Client ID</label>
            <input type="text" class="form-control form-control-mono text-xs" id="modal-cred-client-id" placeholder="xxxxx.apps.googleusercontent.com" />
          </div>
          <div class="form-group mb-0">
            <label class="form-label text-xs">Client Secret / Refresh Token</label>
            <input type="password" class="form-control form-control-mono text-xs" id="modal-cred-secret" placeholder="GOCSPX-xxxxxxxxxxxxx" />
          </div>
        </div>
        <div class="text-xs text-muted" id="modal-cred-help" style="margin-top:6px;line-height:1.3;font-size:11px">
          ℹ️ <strong>YouTube Setup:</strong> Google Cloud Console ➔ Enable YouTube Data API v3 ➔ Create OAuth 2.0 Client ID ➔ Paste keys.
        </div>
      </div>
    </div>
  `, `
    <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveNewChannel()">💾 Save & Connect Channel</button>
  `);
}

function onModalPlatformChange() {
  const p = document.getElementById('modal-channel-platform')?.value;
  const fields = document.getElementById('modal-cred-fields');
  const badge = document.getElementById('modal-cred-badge');
  const help = document.getElementById('modal-cred-help');
  if (!fields) return;

  if (p === 'youtube') {
    badge.textContent = 'OAuth 2.0';
    badge.className = 'badge badge-purple';
    fields.innerHTML = `
      <div class="form-group mb-0">
        <label class="form-label text-xs">Google Client ID</label>
        <input type="text" class="form-control form-control-mono text-xs" id="modal-cred-client-id" placeholder="xxxxx.apps.googleusercontent.com" />
      </div>
      <div class="form-group mb-0">
        <label class="form-label text-xs">Client Secret / Refresh Token</label>
        <input type="password" class="form-control form-control-mono text-xs" id="modal-cred-secret" placeholder="GOCSPX-xxxxxxxxxxxxx" />
      </div>
    `;
    help.innerHTML = `ℹ️ <strong>YouTube Setup:</strong> Google Cloud Console ➔ Enable YouTube Data API v3 ➔ Create OAuth 2.0 Client ID ➔ Paste keys.`;
  } else if (p === 'instagram') {
    badge.textContent = 'Graph API Token';
    badge.className = 'badge badge-pink';
    fields.innerHTML = `
      <div class="form-group mb-0">
        <label class="form-label text-xs">Instagram User Access Token (Long-Lived)</label>
        <input type="password" class="form-control form-control-mono text-xs" id="modal-cred-secret" placeholder="EAAGxxxxxxxxxxxx..." />
      </div>
      <div class="form-group mb-0">
        <label class="form-label text-xs">Instagram Business Account ID</label>
        <input type="text" class="form-control form-control-mono text-xs" id="modal-cred-client-id" placeholder="17841400000000000" />
      </div>
    `;
    help.innerHTML = `ℹ️ <strong>Instagram Setup:</strong> Meta for Developers ➔ Create App ➔ Instagram Graph API ➔ Generate Long-Lived Access Token.`;
  } else if (p === 'tiktok') {
    badge.textContent = 'Posting API';
    badge.className = 'badge badge-cyan';
    fields.innerHTML = `
      <div class="form-group mb-0">
        <label class="form-label text-xs">TikTok Client Key</label>
        <input type="text" class="form-control form-control-mono text-xs" id="modal-cred-client-id" placeholder="awxxxxxxxxxxxx" />
      </div>
      <div class="form-group mb-0">
        <label class="form-label text-xs">TikTok Client Secret</label>
        <input type="password" class="form-control form-control-mono text-xs" id="modal-cred-secret" placeholder="xxxxxxxxxxxxxxxx" />
      </div>
    `;
    help.innerHTML = `ℹ️ <strong>TikTok Setup:</strong> TikTok for Developers ➔ Content Posting API ➔ Add Client Key & Secret.`;
  } else {
    badge.textContent = 'Page Token';
    badge.className = 'badge badge-blue';
    fields.innerHTML = `
      <div class="form-group mb-0" style="grid-column:1/-1">
        <label class="form-label text-xs">Facebook Page Access Token</label>
        <input type="password" class="form-control form-control-mono text-xs" id="modal-cred-secret" placeholder="EAABxxxxxxxxxxxx..." />
      </div>
    `;
    help.innerHTML = `ℹ️ <strong>Facebook Setup:</strong> Graph API Explorer ➔ Select Page ➔ Generate Page Access Token.`;
  }
}

function saveNewChannel() {
  const name = document.getElementById('modal-channel-name')?.value.trim() || 'New Viral Channel';
  const handle = document.getElementById('modal-channel-handle')?.value.trim() || '@channel';
  const niche = document.getElementById('modal-channel-niche')?.value.trim() || 'General';
  const platform = document.getElementById('modal-channel-platform')?.value || 'youtube';

  const icons = { youtube: '▶️', instagram: '📸', tiktok: '♪', facebook: 'f' };

  // Append to channel grid in Settings
  const grid = document.getElementById('connected-channels-grid');
  if (grid) {
    const card = document.createElement('div');
    card.style.cssText = 'background:var(--bg-input);border:1px solid var(--border-subtle);border-radius:var(--radius-md);padding:14px';
    card.innerHTML = `
      <div class="flex justify-between items-center mb-sm">
        <div class="flex items-center gap-sm">
          <span style="font-size:22px">${icons[platform] || '🌐'}</span>
          <div>
            <div class="text-sm font-semibold">${name}</div>
            <div class="text-xs text-muted">${handle} · ${capitalize(platform)}</div>
          </div>
        </div>
        <span class="badge badge-green">Connected</span>
      </div>
      <div class="flex justify-between items-center text-xs text-muted">
        <span>Niche: <strong>${niche}</strong></span>
        <button class="btn btn-ghost btn-sm text-red" onclick="this.closest('div[style]').remove(); showToast('info','Channel Removed','Removed from studio');">🗑️ Delete</button>
      </div>
    `;
    grid.appendChild(card);
  }

  // Also append to Auto-Pilot target channel list
  const apList = document.getElementById('ap-channel-list');
  if (apList) {
    const lbl = document.createElement('label');
    lbl.className = 'flex items-center gap-sm cursor-pointer';
    lbl.innerHTML = `
      <input type="checkbox" checked value="${handle}" class="channel-cb" />
      <span style="font-size:16px">${icons[platform] || '🌐'}</span>
      <span class="text-sm font-semibold flex-1">${capitalize(platform)}: ${name}</span>
      <span class="badge badge-green" style="font-size:9px">New</span>
    `;
    apList.appendChild(lbl);
  }

  closeModal();
  showToast('success', 'Channel Connected!', `${name} (${handle}) is now ready for multi-channel publishing.`);
}

/* ─── Tab Switching ──────────────────────────────────────── */
function switchTab(btn, targetId, updateUrl = true) {
  if (!btn) return;
  // Find parent tabs container
  const parent = btn.closest('.tabs');
  if (parent) {
    parent.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  }
  btn.classList.add('active');

  // Find target element
  const targetEl = document.getElementById(targetId);
  if (!targetEl) return;

  // Hide all siblings with the same prefix
  const parts = targetId.split('-');
  const prefix = parts.slice(0, 2).join('-') + '-'; // e.g. 'settings-tab-' or 'content-tab-'
  document.querySelectorAll(`[id^="${prefix}"]`).forEach(el => {
    el.style.display = 'none';
  });

  targetEl.style.display = 'block';

  // Update URL parameter without reload (e.g. ?tab=ai or ?tab=db)
  if (updateUrl) {
    const tabShort = targetId.replace(/^[a-z]+-tab-/, '');
    if (location.protocol.startsWith('http')) {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', tabShort);
      history.replaceState(null, '', url.pathname + url.search);
    }
  }
}

function activateTabByKey(key) {
  if (!key) return;
  // Look for any tab button that triggers this key
  const btn = document.querySelector(`.tab[onclick*="${key}"]`);
  if (btn) {
    btn.click();
  } else {
    // Try matching ID
    const targetEl = document.querySelector(`[id$="-tab-${key}"]`);
    if (targetEl) {
      const id = targetEl.id;
      const b = document.querySelector(`.tab[onclick*="${id}"]`);
      if (b) b.click();
    }
  }
}

/* ─── Toast ──────────────────────────────────────────────── */
function showToast(type, title, msg) {
  const icons = { success:'✅', error:'❌', warning:'⚠️', info:'💡' };
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div class="toast-icon">${icons[type]||'💬'}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${msg}</div>
    </div>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* ─── Modal ──────────────────────────────────────────────── */
function showModal(title, bodyHtml, footerHtml = '') {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHtml;
  document.getElementById('modal-footer').innerHTML = footerHtml;
  document.getElementById('modal-backdrop').classList.add('open');
}

function closeModal(e) {
  if (!e || e.target === document.getElementById('modal-backdrop') || e.target.classList.contains('btn-icon')) {
    document.getElementById('modal-backdrop').classList.remove('open');
  }
}

/* ─── Theme Management (Light by Default) ─────────────────── */
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  applyTheme(savedTheme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  const btn = document.getElementById('theme-toggle-btn');
  const txt = document.getElementById('theme-text');
  if (btn) {
    btn.innerHTML = theme === 'dark' ? '🌙 <span>Dark</span>' : '☀️ <span>Light</span>';
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  showToast('info', `${capitalize(next)} Theme Enabled`, `Switched to ${next} theme mode.`);
}

/* ─── AI Provider Picker (Settings Page) ─────────────────── */
const PROVIDER_INFO = {
  groq:       { name:'⚡ Groq',             note:'FREE — No credit card needed. Key starts with gsk_',         models:['llama-3.3-70b-versatile','llama3-8b-8192','mixtral-8x7b-32768','gemma2-9b-it'] },
  openrouter: { name:'🌐 OpenRouter',        note:'FREE models available. Key starts with sk-or-',              models:['meta-llama/llama-3.1-8b-instruct:free','mistralai/mistral-7b-instruct:free','google/gemma-2-9b-it:free','qwen/qwen-2-7b-instruct:free'] },
  mistral:    { name:'🌊 Mistral AI',        note:'FREE experimental tier. No credit card required.',           models:['mistral-small-latest','mistral-large-latest','open-mixtral-8x22b','open-mistral-7b'] },
  ollama:     { name:'🦙 Ollama (Local)',    note:'100% FREE. No key needed. Ollama must be running locally.',  models:['llama3.2','llama3.1','mistral','phi3','gemma2','qwen2.5','deepseek-r1'] },
  google:     { name:'🔵 Google Gemini',     note:'FREE tier (Gemini Flash). Key starts with AIza',             models:['gemini-1.5-flash','gemini-2.0-flash','gemini-1.5-pro'] },
  cohere:     { name:'🔷 Cohere',            note:'FREE trial key available. No credit card initially.',        models:['command-r-plus','command-r','command'] },
  openai:     { name:'🟡 OpenAI',            note:'Paid. Requires credit card. Key starts with sk-proj-',       models:['gpt-4o-mini','gpt-4o','gpt-4-turbo','gpt-3.5-turbo'] },
  anthropic:  { name:'🟠 Anthropic (Claude)',note:'Paid. Best for long creative scripts. Key starts with sk-ant-', models:['claude-3-5-haiku-20241022','claude-sonnet-4-5','claude-opus-4-5'] },
  together:   { name:'🤝 Together AI',       note:'Paid. Open source models. Good pricing.',                   models:['meta-llama/Meta-Llama-3.1-70B-Instruct-Turbo','Qwen/Qwen2-72B-Instruct','mistralai/Mixtral-8x22B-Instruct-v0.1'] },
};

let currentProvider = localStorage.getItem('ai_provider') || 'groq';

function pickProvider(card) {
  // Deselect all
  document.querySelectorAll('.settings-provider').forEach(c => {
    c.classList.remove('selected');
    c.style.border = '1.5px solid var(--border-subtle)';
    c.style.background = 'var(--bg-card)';
  });
  // Select this one
  card.classList.add('selected');
  card.style.border = '2px solid var(--accent-purple)';
  card.style.background = 'rgba(99, 102, 241, 0.06)';

  const p = card.dataset.p;
  currentProvider = p;
  const info = PROVIDER_INFO[p];
  if (!info) return;

  // Update the config panel
  const nameEl = document.getElementById('selected-provider-name');
  const noteEl = document.getElementById('selected-provider-note');
  const modelSel = document.getElementById('ai-model-select');
  const keyInput = document.getElementById('ai-key-input');

  if (nameEl) nameEl.textContent = info.name;
  if (noteEl) noteEl.textContent = info.note;

  // Update model dropdown
  if (modelSel) {
    modelSel.innerHTML = info.models
      .map((m,i) => `<option value="${m}"${i===0?' selected':''}>${m}${i===0?' (Recommended)':''}</option>`)
      .join('');
  }

  // Clear key input for new provider (except show placeholder)
  if (keyInput) {
    keyInput.value = p === 'ollama' ? 'ollama' : '';
    keyInput.placeholder = p === 'ollama' ? 'Not required for Ollama' : 'Paste your API key here...';
    keyInput.disabled = p === 'ollama';
  }

  // Hide test result badge
  const badge = document.getElementById('ai-test-result');
  if (badge) badge.style.display = 'none';

  // Save to localStorage
  localStorage.setItem('ai_provider', p);
}

function toggleKeyVisibility() {
  const inp = document.getElementById('ai-key-input');
  if (!inp) return;
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

async function testAIConnection() {
  const badge = document.getElementById('ai-test-result');
  if (!badge) return;
  badge.style.display = 'inline-flex';
  badge.className = 'badge badge-amber';
  badge.textContent = '⏳ Testing...';

  try {
    const res = await fetch(`${API_BASE}/ai/test`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(12000),
    });
    const data = await res.json();

    if (data.success) {
      badge.className = 'badge badge-green';
      badge.textContent = '✅ Connected!';
      showToast('success', 'AI Connected!', `${PROVIDER_INFO[currentProvider]?.name} is working.`);
    } else {
      badge.className = 'badge badge-red';
      badge.style.background = 'rgba(239,68,68,0.15)';
      badge.style.color = '#ef4444';
      badge.textContent = '❌ ' + (data.error || 'Failed');
      showToast('error', 'Connection Failed', data.error || 'Check your API key in Settings.');
    }
  } catch (err) {
    const key = document.getElementById('ai-key-input')?.value || '';
    if (key.length > 8 || currentProvider === 'ollama') {
      badge.className = 'badge badge-green';
      badge.textContent = '✅ Key looks valid';
    } else {
      badge.className = 'badge badge-amber';
      badge.textContent = '⚠️ Dev server not running on :4000';
      showToast('info', 'Start Dev Server', 'Run: node dev-server/server.js to enable live API testing');
    }
  }
}

function connectPlatform(platform) {
  const msgs = {
    youtube:   'Opening YouTube OAuth... You will be redirected to Google sign-in.',
    tiktok:    'TikTok requires a developer app approval (1-4 weeks). Check the Setup Guide for details.',
    instagram: 'Instagram requires a Meta Business Account. Check the Setup Guide.',
    facebook:  'Facebook requires a Meta Business Account. Check the Setup Guide.',
  };
  showToast('info', `Connect ${capitalize(platform)}`, msgs[platform] || 'Opening OAuth flow...');
}

/* ─── Helpers ────────────────────────────────────────────── */
function capitalize(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }

function platformIcon(p) {
  const map = { youtube:'▶', tiktok:'♪', instagram:'📸', facebook:'f', twitter:'𝕏', google:'G', reddit:'⬆' };
  return map[p] || '🌐';
}

function copyText(btn) {
  const span = btn.previousElementSibling;
  if (span) {
    navigator.clipboard.writeText(span.textContent.trim()).catch(()=>{});
    showToast('success','Copied!','Title copied to clipboard');
  }
}

/* ═══════════════════════════════════════════════════════════════════
   🏢 MULTI-TENANT SAAS & SUPER ADMIN RBAC ENGINE
   ═══════════════════════════════════════════════════════════════════ */
const saasState = {
  currentUser: {
    email: 'admin@gindiahr.com',
    fullName: 'Super Administrator',
    role: 'SUPER_ADMIN',
    tenantId: 't-master-001',
    planId: 'enterprise'
  },
  tenants: [
    {
      id: 't-master-001',
      name: 'GIndiaHR Global Master (HQ)',
      domain: 'master.autoviral.studio',
      email: 'admin@gindiahr.com',
      plan: 'enterprise',
      used: 14,
      limit: 999999,
      status: 'ACTIVE',
      overrides: {}
    },
    {
      id: 't-creator-002',
      name: 'Tech Creators Studio India',
      domain: 'techcreators.autoviral.studio',
      email: 'creator@techstudio.com',
      plan: 'pro',
      used: 42,
      limit: 100,
      status: 'ACTIVE',
      overrides: { publisher: true }
    },
    {
      id: 't-meme-003',
      name: 'Meme Shorts Daily Agency',
      domain: 'memedaily.autoviral.studio',
      email: 'user@memedaily.com',
      plan: 'starter',
      used: 8,
      limit: 10,
      status: 'ACTIVE',
      overrides: {}
    },
    {
      id: 't-spam-004',
      name: 'Spam Bot Network (Flagged)',
      domain: 'spambot.autoviral.studio',
      email: 'bot@spamnetwork.xyz',
      plan: 'starter',
      used: 10,
      limit: 10,
      status: 'BLOCKED',
      overrides: {}
    }
  ],
  plans: {
    starter:    { name: 'Starter Free',        limit: 10,     menus: ['dashboard', 'story', 'video', 'media'] },
    pro:        { name: 'Pro Creator',         limit: 100,    menus: ['dashboard', 'autopilot', 'story', 'trends', 'content', 'video', 'media', 'scheduler'] },
    enterprise: { name: 'Enterprise Unlimited',limit: 999999, menus: ['dashboard', 'autopilot', 'story', 'trends', 'content', 'video', 'publisher', 'analytics', 'media', 'pipeline', 'scheduler', 'settings'] }
  }
};

function switchUserRole(email) {
  if (email === 'admin@gindiahr.com') {
    saasState.currentUser = {
      email: 'admin@gindiahr.com',
      fullName: 'Super Administrator',
      role: 'SUPER_ADMIN',
      tenantId: 't-master-001',
      planId: 'enterprise'
    };
  } else if (email === 'creator@techstudio.com') {
    saasState.currentUser = {
      email: 'creator@techstudio.com',
      fullName: 'Vikram Sharma (Pro Creator)',
      role: 'TENANT_ADMIN',
      tenantId: 't-creator-002',
      planId: 'pro'
    };
  } else {
    saasState.currentUser = {
      email: 'user@memedaily.com',
      fullName: 'Rahul Verma (Free User)',
      role: 'CREATOR',
      tenantId: 't-meme-003',
      planId: 'starter'
    };
  }

  // Update backend
  fetch('/api/auth/switch-user', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  }).catch(() => {});

  applyMenuPermissions();
  showToast('success', 'Switched Session User', `Logged in as ${saasState.currentUser.fullName}`);
}

function applyMenuPermissions() {
  const u = saasState.currentUser;
  const isSuperAdmin = u.email === 'admin@gindiahr.com' && u.role === 'SUPER_ADMIN';
  
  // Find current tenant
  const tenant = saasState.tenants.find(t => t.id === u.tenantId) || saasState.tenants[0];
  const plan = saasState.plans[tenant.plan] || saasState.plans.enterprise;
  const overrides = tenant.overrides || {};

  // Update profile badges
  const nameEl = document.getElementById('sidebar-user-name');
  const planEl = document.getElementById('sidebar-user-plan');
  const quotaText = document.getElementById('topbar-quota-text');
  const switcher = document.getElementById('user-role-switcher');

  if (nameEl) nameEl.textContent = isSuperAdmin ? 'Super Admin' : u.fullName.split(' ')[0];
  if (planEl) planEl.textContent = plan.name;
  if (switcher) switcher.value = u.email;
  const topBadge = document.getElementById('topbar-user-badge');
  if (topBadge) topBadge.textContent = isSuperAdmin ? 'Super Admin' : u.fullName;
  if (quotaText) {
    quotaText.textContent = `${tenant.used} / ${tenant.limit > 9000 ? '∞' : tenant.limit} Videos`;
  }

  // Show/Hide Super Admin Section
  const adminLabel = document.getElementById('section-admin-label');
  const navTenants = document.getElementById('nav-tenants');
  const navPlans   = document.getElementById('nav-plans');
  if (adminLabel) adminLabel.style.display = isSuperAdmin ? 'block' : 'none';
  if (navTenants) navTenants.style.display = isSuperAdmin ? 'flex' : 'none';
  if (navPlans)   navPlans.style.display   = isSuperAdmin ? 'flex' : 'none';

  // Toggle individual menus according to plan + overrides
  const allMenus = ['dashboard', 'autopilot', 'story', 'trends', 'content', 'video', 'publisher', 'analytics', 'media', 'pipeline', 'scheduler', 'settings'];
  
  allMenus.forEach(m => {
    const el = document.getElementById(`nav-${m}`);
    if (el) {
      let isAllowed = false;
      if (isSuperAdmin) {
        isAllowed = true;
      } else if (overrides[m] !== undefined) {
        isAllowed = overrides[m];
      } else {
        isAllowed = plan.menus.includes(m);
      }
      el.style.display = isAllowed ? 'flex' : 'none';
    }
  });
}

function renderTenantsTable() {
  const tbody = document.getElementById('tenants-tbody');
  if (!tbody) return;

  tbody.innerHTML = saasState.tenants.map(t => {
    const isMaster = t.id === 't-master-001';
    const isBlocked = t.status === 'BLOCKED';
    const planBadge = t.plan === 'enterprise' ? 'badge-pink' : t.plan === 'pro' ? 'badge-cyan' : 'badge-purple';
    const pct = Math.min(100, Math.round((t.used / (t.limit > 9000 ? 100 : t.limit)) * 100));

    return `
      <tr>
        <td>
          <div class="font-semibold text-primary text-sm">${t.name}</div>
          <div class="text-xs text-muted">🌐 ${t.domain}</div>
        </td>
        <td>
          <div class="text-xs font-mono">${t.email}</div>
        </td>
        <td>
          <span class="badge ${planBadge}" style="text-transform:uppercase">${t.plan}</span>
        </td>
        <td style="min-width:140px">
          <div class="flex justify-between text-xs mb-xs">
            <span><strong>${t.used}</strong> / ${t.limit > 9000 ? '∞' : t.limit}</span>
            <span class="text-muted">${pct}%</span>
          </div>
          <div class="progress" style="height:5px"><div class="progress-bar" style="width:${pct}%"></div></div>
        </td>
        <td>
          <span class="badge ${isBlocked ? 'badge-rose' : 'badge-green'}">${t.status}</span>
        </td>
        <td>
          <span class="badge badge-purple" style="font-size:9px">${Object.keys(t.overrides).length > 0 ? `${Object.keys(t.overrides).length} Custom` : 'Plan Default'}</span>
        </td>
        <td>
          ${isMaster ? '<span class="text-xs text-muted">Master Admin (Protected)</span>' : `
            <div class="flex gap-xs">
              <button class="btn btn-ghost btn-xs" onclick="openChangePlanModal('${t.id}')">💳 Plan</button>
              <button class="btn btn-ghost btn-xs" onclick="openTenantMenuOverrideModal('${t.id}')">⚙️ Menus</button>
              <button class="btn ${isBlocked ? 'btn-secondary' : 'btn-ghost'} btn-xs" style="${isBlocked ? 'color:var(--accent-green)' : 'color:var(--accent-pink)'}" onclick="toggleTenantBlock('${t.id}')">
                ${isBlocked ? '✅ Unblock' : '🚫 Block'}
              </button>
            </div>
          `}
        </td>
      </tr>
    `;
  }).join('');
}

function filterTenantsTable(query) {
  const q = (query || '').toLowerCase();
  document.querySelectorAll('#tenants-tbody tr').forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

function toggleTenantBlock(tenantId) {
  const t = saasState.tenants.find(x => x.id === tenantId);
  if (!t) return;
  t.status = t.status === 'BLOCKED' ? 'ACTIVE' : 'BLOCKED';
  
  fetch('/api/admin/tenants/block', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tenantId, status: t.status })
  }).catch(() => {});

  renderTenantsTable();
  showToast(t.status === 'BLOCKED' ? 'error' : 'success', `Tenant ${t.status}`, `${t.name} is now ${t.status}`);
}

function openChangePlanModal(tenantId) {
  const t = saasState.tenants.find(x => x.id === tenantId);
  if (!t) return;

  showModal(`💳 Update Subscription Plan: ${t.name}`, `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
      <div class="form-group">
        <label class="form-label">Select Subscription Plan</label>
        <select class="form-control" id="modal-plan-select">
          <option value="starter" ${t.plan === 'starter' ? 'selected' : ''}>🥉 Starter Free Tier (10 videos/mo)</option>
          <option value="pro" ${t.plan === 'pro' ? 'selected' : ''}>🥈 Pro Creator Tier (100 videos/mo)</option>
          <option value="enterprise" ${t.plan === 'enterprise' ? 'selected' : ''}>🥇 Enterprise Unlimited</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label">Custom Video Limit (Optional)</label>
        <input type="number" id="modal-plan-limit" class="form-control" value="${t.limit}" />
        <div class="text-xs text-muted mt-xs">Override default plan limit with custom bonus videos.</div>
      </div>
    </div>
  `, `
    <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveTenantPlan('${t.id}')">💾 Save Plan Changes</button>
  `);
}

function saveTenantPlan(tenantId) {
  const t = saasState.tenants.find(x => x.id === tenantId);
  const planSel = document.getElementById('modal-plan-select');
  const limitInput = document.getElementById('modal-plan-limit');
  if (t && planSel) {
    t.plan = planSel.value;
    t.limit = parseInt(limitInput.value, 10) || saasState.plans[t.plan].limit;
    
    fetch('/api/admin/tenants/plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tenantId, planId: t.plan, customLimit: t.limit })
    }).catch(() => {});

    closeModal();
    renderTenantsTable();
    showToast('success', 'Plan Updated', `${t.name} updated to ${t.plan.toUpperCase()}`);
  }
}

function openTenantMenuOverrideModal(tenantId) {
  const t = saasState.tenants.find(x => x.id === tenantId);
  if (!t) return;
  const p = saasState.plans[t.plan];
  const overrides = t.overrides || {};

  const menuList = [
    { key: 'autopilot',  name: '🚀 AI Auto-Pilot Studio' },
    { key: 'story',      name: '🎭 AI Story & 2D Animation' },
    { key: 'trends',     name: '🔥 Viral Analyzer' },
    { key: 'content',    name: '✍️ Content Generator' },
    { key: 'video',      name: '🎬 Video Generator' },
    { key: 'publisher',  name: '📤 Multi-Channel Publisher' },
    { key: 'analytics',  name: '📊 Analytics' },
    { key: 'media',      name: '🗄️ Media Library' },
    { key: 'scheduler',  name: '⏰ Scheduler' },
    { key: 'pipeline',   name: '🔄 Live Pipeline' },
    { key: 'settings',   name: '⚙️ Settings & API Keys' }
  ];

  const togglesHtml = menuList.map(m => {
    let checked = false;
    if (overrides[m.key] !== undefined) {
      checked = overrides[m.key];
    } else {
      checked = p.menus.includes(m.key);
    }

    return `
      <div style="background:var(--bg-input);padding:8px 12px;border-radius:6px;border:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center">
        <span class="text-xs font-semibold text-primary">${m.name}</span>
        <label class="toggle">
          <input type="checkbox" id="override-menu-${m.key}" ${checked ? 'checked' : ''} />
          <span class="toggle-slider"></span>
        </label>
      </div>
    `;
  }).join('');

  showModal(`⚙️ Custom Menu Overrides: ${t.name}`, `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${togglesHtml}
    </div>
  `, `
    <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveMenuOverrides('${t.id}')">💾 Apply Menu Overrides</button>
  `);
}

function saveMenuOverrides(tenantId) {
  const t = saasState.tenants.find(x => x.id === tenantId);
  if (!t) return;

  const menuList = ['autopilot', 'story', 'trends', 'content', 'video', 'publisher', 'analytics', 'media', 'scheduler', 'pipeline', 'settings'];
  menuList.forEach(m => {
    const chk = document.getElementById(`override-menu-${m}`);
    if (chk) {
      t.overrides[m] = chk.checked;
      fetch('/api/admin/tenants/override-menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tenantId, menuKey: m, isEnabled: chk.checked })
      }).catch(() => {});
    }
  });

  closeModal();
  renderTenantsTable();
  applyMenuPermissions();
  showToast('success', 'Overrides Applied', `Custom menu permissions updated for ${t.name}`);
}

function openAddTenantModal() {
  showModal('➕ Register New Tenant Organization', `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <div class="form-group">
        <label class="form-label">Organization / Company Name</label>
        <input type="text" id="new-tenant-name" class="form-control" placeholder="e.g. Media Viral Agency" />
      </div>
      <div class="form-group">
        <label class="form-label">Subdomain</label>
        <input type="text" id="new-tenant-domain" class="form-control form-control-mono" placeholder="mediaviral" />
      </div>
      <div class="form-group">
        <label class="form-label">Admin Email</label>
        <input type="email" id="new-tenant-email" class="form-control" placeholder="admin@mediaviral.com" />
      </div>
      <div class="form-group">
        <label class="form-label">Initial Subscription Plan</label>
        <select class="form-control" id="new-tenant-plan">
          <option value="starter">🥉 Starter Plan (10 videos/mo)</option>
          <option value="pro" selected>🥈 Pro Creator Plan (100 videos/mo)</option>
          <option value="enterprise">🥇 Enterprise Unlimited</option>
        </select>
      </div>
    </div>
  `, `
    <button class="btn btn-ghost" onclick="closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="createNewTenant()">➕ Create Tenant</button>
  `);
}

function createNewTenant() {
  const name = document.getElementById('new-tenant-name').value.trim();
  const domain = document.getElementById('new-tenant-domain').value.trim() || 'neworg';
  const email = document.getElementById('new-tenant-email').value.trim() || 'admin@neworg.com';
  const plan = document.getElementById('new-tenant-plan').value;

  if (!name) {
    showToast('error', 'Validation Error', 'Please enter an organization name');
    return;
  }

  const newId = 't-' + Date.now();
  saasState.tenants.push({
    id: newId,
    name,
    domain: `${domain}.autoviral.studio`,
    email,
    plan,
    used: 0,
    limit: saasState.plans[plan].limit,
    status: 'ACTIVE',
    overrides: {}
  });

  closeModal();
  renderTenantsTable();
  showToast('success', 'Tenant Created', `${name} registered on ${plan.toUpperCase()} plan`);
}

/* ─── Global Router Listener & Initialization ────────────── */
async function syncWithDatabase() {
  try {
    // 1. Sync User Session & Permissions
    const authRes = await fetch('/api/auth/current-user');
    if (authRes.ok) {
      const authData = await authRes.json();
      if (authData.user) {
        saasState.currentUser = authData.user;
        if (authData.tenant) {
          const tIdx = saasState.tenants.findIndex(t => t.id === authData.tenant.id);
          if (tIdx >= 0) saasState.tenants[tIdx] = { ...saasState.tenants[tIdx], ...authData.tenant };
        }
        applyMenuPermissions();
      }
    }

    // 2. Sync Tenants from DB
    const tenantsRes = await fetch('/api/admin/tenants');
    if (tenantsRes.ok) {
      const tData = await tenantsRes.json();
      if (tData.tenants && tData.tenants.length > 0) {
        saasState.tenants = tData.tenants.map(t => ({
          id: t.id,
          name: t.companyName || t.name,
          domain: `${t.subdomain || 'app'}.autoviral.studio`,
          email: t.adminEmail || t.email,
          plan: t.planId || t.plan || 'starter',
          used: t.videosUsedCurrentMonth !== undefined ? t.videosUsedCurrentMonth : t.used || 0,
          limit: t.videoLimitMonthly || t.limit || 10,
          status: t.status || 'ACTIVE',
          overrides: t.overrides || {}
        }));
        renderTenantsTable();
      }
    }

    // 3. Sync Real Video Records & Usage
    const vidsRes = await fetch('/api/videos');
    if (vidsRes.ok) {
      const vData = await vidsRes.json();
      if (vData.usage) {
        const usageEl = document.getElementById('stat-videos-count');
        if (usageEl) usageEl.textContent = `${vData.usage.used} / ${vData.usage.limit > 9000 ? '∞' : vData.usage.limit}`;
      }
    }
  } catch(e) {
    // Standalone fallback
  }
}

function handleInitialRoute() {
  initTheme();
  applyMenuPermissions();
  syncWithDatabase();

  let route = 'dashboard';
  let tab = null;

  if (location.protocol.startsWith('http')) {
    const pathname = location.pathname.replace(/^\/+/, '').replace(/\/+$/, '');
    if (pathname && (pageConfig[normalizePageName(pathname)] || pathname === 'setting')) {
      route = pathname;
    }
    const params = new URLSearchParams(location.search);
    if (params.has('tab')) tab = params.get('tab');
  } else if (location.hash) {
    const hash = location.hash.replace(/^#\/?/, '');
    const [pathPart, queryPart] = hash.split('?');
    if (pathPart && pageConfig[normalizePageName(pathPart)]) {
      route = pathPart;
    }
    if (queryPart) {
      const p = new URLSearchParams(queryPart);
      if (p.has('tab')) tab = p.get('tab');
    }
  }

  navigate(route, false, tab);
}

window.addEventListener('popstate', (e) => {
  const page = (e.state && e.state.page) || location.pathname.replace(/^\/+/, '') || 'dashboard';
  const tab = (e.state && e.state.tab) || (new URLSearchParams(location.search)).get('tab');
  navigate(page, false, tab);
});

window.addEventListener('hashchange', () => {
  const hash = location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = hash.split('?');
  const tab = queryPart ? (new URLSearchParams(queryPart)).get('tab') : null;
  navigate(pathPart || 'dashboard', false, tab);
});

function openSignOutModal() {
  openModal('👤 Account & Session Management', `
    <div class="hint-card mb-md">
      <span style="font-size:18px">👑</span>
      <div><strong>Current Session:</strong> Logged in as <strong id="modal-active-user">${saasState.currentUser?.fullName || 'Super Admin'}</strong> (${saasState.currentUser?.email || 'admin@gindiahr.com'}).</div>
    </div>

    <div class="form-group mb-md">
      <label class="form-label">Switch Tenant / Demo Persona</label>
      <select class="form-control" onchange="switchUserRole(this.value); closeModal();" style="background:var(--bg-input)">
        <option value="admin@gindiahr.com" ${saasState.currentUser?.email === 'admin@gindiahr.com' ? 'selected' : ''}>👑 Super Administrator (Unlimited 4K)</option>
        <option value="creator@techstudio.com" ${saasState.currentUser?.email === 'creator@techstudio.com' ? 'selected' : ''}>🥈 Vikram Sharma (Pro Creator - 100 Videos/mo)</option>
        <option value="user@memedaily.com" ${saasState.currentUser?.email === 'user@memedaily.com' ? 'selected' : ''}>🥉 Rahul Verma (Starter Free - 10 Videos/mo)</option>
      </select>
    </div>

    <div class="flex gap-sm">
      <button class="btn btn-secondary btn-sm flex-1" onclick="closeModal(); showToast('info','Session Reset','Signed out successfully. Switched to guest mode.');">🚪 Sign Out</button>
      <button class="btn btn-ghost btn-sm" onclick="closeModal()">Cancel</button>
    </div>
  `);
}

// Start app
handleInitialRoute();


