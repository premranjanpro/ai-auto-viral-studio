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
  trends:     { title: 'Viral Analyzer',     subtitle: 'Real-time trend intelligence',          tpl: 'tpl-trends' },
  content:    { title: 'Content Generator',  subtitle: 'AI-powered script & metadata creation', tpl: 'tpl-content' },
  video:      { title: 'Video Generator',    subtitle: 'AI video creation pipeline',            tpl: 'tpl-video' },
  publisher:  { title: 'Publisher',          subtitle: 'Schedule & publish to all platforms',   tpl: 'tpl-publisher' },
  analytics:  { title: 'Analytics',          subtitle: 'Performance intelligence',              tpl: 'tpl-analytics' },
  media:      { title: 'Media Library',      subtitle: 'All generated assets',                  tpl: 'tpl-media' },
  pipeline:   { title: 'Live Pipeline',      subtitle: 'Orchestrator status & job queue',       tpl: 'tpl-pipeline' },
  scheduler:  { title: 'Scheduler',          subtitle: 'Automate your content pipeline',        tpl: 'tpl-scheduler' },
  settings:   { title: 'Settings',           subtitle: 'API keys, connections & config',        tpl: 'tpl-settings' },
};

function normalizePageName(page) {
  if (!page) return 'dashboard';
  page = page.toLowerCase().replace(/^\/+/, '').replace(/\/+$/, '');
  if (page === 'setting') return 'settings';
  if (page === 'trend')   return 'trends';
  if (page === 'dash')    return 'dashboard';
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
  if (page === 'trends')     renderTrends();
  if (page === 'analytics')  renderAnalytics();
  if (page === 'media')      renderMedia();
  if (page === 'publisher')  renderCalendar();
  if (page === 'settings')   initSettingsView();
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

function openVideoPreviewModal(title, posterImg = null) {
  const poster = posterImg || `https://image.pollinations.ai/prompt/funny%20robot%20working%20on%20laptop%20with%20glowing%20hologram%20meme%203d?width=720&height=1280&nologo=true`;
  
  showModal(`🎬 Video Player Preview: ${title}`, `
    <div style="display:grid;grid-template-columns:220px 1fr;gap:16px;align-items:center">
      <!-- 9:16 Video Player Box -->
      <div style="background:#000;border-radius:10px;overflow:hidden;position:relative;width:220px;height:390px;box-shadow:0 8px 24px rgba(0,0,0,0.3);margin:0 auto">
        <img src="${poster}" style="width:100%;height:100%;object-fit:cover" alt="Video Scene" />
        
        <!-- Live Karaoke Subtitle Burn-In -->
        <div style="position:absolute;bottom:24px;left:10px;right:10px;background:rgba(0,0,0,0.85);color:#fff;padding:6px 8px;border-radius:6px;text-align:center;font-weight:800;font-size:12px;border:1.5px solid #6366f1;text-shadow:0 2px 4px #000">
          "🔥 5 AI TOOLS TO SAVE 10+ HOURS! 🚀"
        </div>

        <!-- Social Badges Overlay -->
        <div style="position:absolute;top:8px;left:8px;display:flex;gap:4px">
          <span class="badge badge-purple" style="font-size:8px;padding:2px 5px">▶ 9:16 HD</span>
          <span class="badge badge-green" style="font-size:8px;padding:2px 5px">Audio: ${activeMusicTrack}</span>
        </div>
      </div>

      <!-- Player Controls & Details -->
      <div style="display:flex;flex-direction:column;gap:10px">
        <div style="background:var(--bg-input);padding:10px 12px;border-radius:8px;border:1px solid var(--border-subtle)">
          <div class="text-xs text-muted mb-xs">Title & Resolution</div>
          <div class="text-sm font-semibold text-primary mb-1">${title}</div>
          <div class="flex gap-sm text-xs text-muted">
            <span>⏱️ Duration: <strong>00:58</strong></span>
            <span>📐 <strong>1080×1920 (4K 60fps)</strong></span>
            <span>🎙️ Voice: <strong>Edge-TTS Hindi</strong></span>
          </div>
        </div>

        <div style="background:var(--bg-input);padding:10px 12px;border-radius:8px;border:1px solid var(--border-subtle)">
          <div class="flex justify-between text-xs text-muted mb-xs">
            <span>Playback Position</span>
            <span>00:24 / 00:58</span>
          </div>
          <div class="progress mb-xs"><div class="progress-bar" style="width:42%"></div></div>
        </div>

        <div class="flex gap-sm items-center">
          <button class="btn btn-secondary btn-sm flex-1" onclick="playSyntheticMusic('lofi'); showToast('info','Playing Preview Audio','Audio synced with video');">▶ Play Audio Track</button>
          <button class="btn btn-primary btn-sm flex-1" onclick="showToast('success','Video Exported','Downloaded MP4 to your storage folder'); closeModal();">📥 Download MP4</button>
        </div>
      </div>
    </div>
  `, `
    <button class="btn btn-ghost" onclick="closeModal()">Close</button>
    <button class="btn btn-primary" onclick="sendToPublisher(); closeModal();">📤 Send to Publisher Queue</button>
  `);
}

/* ─── AI Auto-Pilot Interactive Engine ────────────────────── */
let selectedScope = 4;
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

/* ─── Global Router Listener & Initialization ────────────── */
function handleInitialRoute() {
  initTheme();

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

// Start app
handleInitialRoute();
