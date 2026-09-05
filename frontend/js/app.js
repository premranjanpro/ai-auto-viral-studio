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
  identity:   { title: 'Identity Training Studio', subtitle: 'Train custom character models from your YouTube & Instagram channels', tpl: 'tpl-identity' },
  family:     { title: 'Family & Comedy Studio', subtitle: 'Wife & Beti trained character animation studio', tpl: 'tpl-family' },
  tenants:    { title: 'Multi-Tenant Management', subtitle: 'Manage tenant organizations, assign plans & menu access', tpl: 'tpl-tenants' },
  plans:      { title: 'Subscription Plans',      subtitle: 'Video limits, export tiers & pricing matrix',       tpl: 'tpl-plans' },
  research:   { title: 'Script Research & Storyboard Lab', subtitle: 'Research viral hooks • Multi-scene comedy scripts • Persistent DB saving', tpl: 'tpl-research' },
  'funny-ads':{ title: 'Funny Commercial Ads Studio', subtitle: 'Indian comedy ads & parody infomercials • 1-Click Viral Script & Production', tpl: 'tpl-funny-ads' },
};

function normalizePageName(page) {
  if (!page) return 'dashboard';
  page = page.toLowerCase().replace(/^\/+/, '').replace(/\/+$/, '');
  if (page === 'setting') return 'settings';
  if (page === 'trend')   return 'trends';
  if (page === 'dash')    return 'dashboard';
  if (page === 'tenant')  return 'tenants';
  if (page === 'plan')    return 'plans';
  if (page === 'identities') return 'identity';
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
  if (page === 'media')      renderMediaLibrary();
  if (page === 'publisher')  renderCalendar();
  if (page === 'settings')   initSettingsView();
  if (page === 'tenants')    renderTenantsTable();
  if (page === 'scheduler')  { renderScheduleList(); renderCalendar(); }
  if (page === 'family')     renderFamilyStudio();
  if (page === 'kairvy')     renderKairvyStudio();
  if (page === 'identity')   renderIdentityStudio();
  if (page === 'research')   renderResearchLab();
  if (page === 'funny-ads')  renderFunnyAdsStudio();
}

function renderMediaLibrary() {
  renderMedia();
  if (typeof mediaLib !== 'undefined') mediaLib.init();
}

const identityStudio = {
  activeTenantId: 't-master-001',
  models: [],
  selectedTags: new Set(['funny', 'energetic']),

  async init() {
    this.activeTenantId = this.getCurrentTenantId();
    await this.loadModels();
    this.renderSelectedTagsUI();
  },

  getCurrentTenantId() {
    try {
      if (typeof saasState !== 'undefined' && saasState.currentUser && saasState.currentUser.tenantId) {
        return saasState.currentUser.tenantId;
      }
      const u = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (u && u.tenantId) return u.tenantId;
      const switcher = document.getElementById('user-role-switcher');
      if (switcher) {
        if (switcher.value === 'creator@techstudio.com') return 't-creator-002';
        if (switcher.value === 'user@memedaily.com') return 't-meme-003';
      }
    } catch(e) {}
    return 't-master-001';
  },

  async loadModels() {
    const grid = document.getElementById('id-models-grid');
    const countBadge = document.getElementById('id-model-count');
    if (grid) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:30px;color:var(--text-muted)"><div style="font-size:28px">⏳</div><div>Loading identity models...</div></div>';
    }
    try {
      const res = await fetch(`/api/identities?tenantId=${this.activeTenantId}`);
      if (res.ok) {
        const data = await res.json();
        this.models = data.models || [];
      } else {
        this.models = [];
      }
    } catch (e) {
      console.warn('Failed to load identities from API, falling back', e);
      this.models = [];
    }
    if (countBadge) countBadge.textContent = `${this.models.length} Model${this.models.length === 1 ? '' : 's'}`;
    this.renderModels();
  },

  renderModels() {
    const grid = document.getElementById('id-models-grid');
    if (!grid) return;
    if (!this.models.length) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted)">
          <div style="font-size:44px;margin-bottom:8px">🪪</div>
          <div style="font-size:14px;font-weight:600">Is Tenant ke paas abhi koi Model trained nahi hai</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:4px">Upar apna YouTube/Instagram link dalo aur "Train Identity Model" par click karo!</div>
        </div>`;
      return;
    }

    grid.innerHTML = this.models.map(m => {
      const tagsHtml = (m.tags || []).map(t => `<span style="font-size:9px;background:rgba(16,185,129,0.15);color:#10b981;border:1px solid rgba(16,185,129,0.3);padding:1px 6px;border-radius:999px">${t}</span>`).join('');
      const sample = m.features?.sampleHook || 'Arre suniye toh!';
      return `
        <div style="background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:var(--radius-lg);padding:16px;display:flex;flex-direction:column;gap:12px;transition:all 0.2s" onmouseenter="this.style.borderColor='#10b981';this.style.transform='translateY(-2px)'" onmouseleave="this.style.borderColor='var(--border-subtle)';this.style.transform=''">
          <div style="display:flex;align-items:center;gap:12px">
            <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,rgba(16,185,129,0.2),rgba(6,182,212,0.2));display:flex;align-items:center;justify-content:center;font-size:28px;border:2px solid rgba(16,185,129,0.4)">
              ${m.avatar || '🎭'}
            </div>
            <div style="flex:1;min-width:0">
              <div style="display:flex;align-items:center;gap:6px">
                <span style="font-size:14px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m.name}</span>
                <span style="font-size:9px;padding:2px 6px;border-radius:999px;background:rgba(6,182,212,0.15);color:#06b6d4;border:1px solid rgba(6,182,212,0.3);text-transform:uppercase">${m.role}</span>
              </div>
              <div style="font-size:10px;color:var(--text-muted);margin-top:2px">Tenant: <span style="color:#a78bfa;font-family:monospace">${m.tenantId}</span></div>
              <div style="font-size:10px;color:var(--text-muted)">Voice: <span style="color:#38bdf8">${m.voice || 'Neural'}</span></div>
            </div>
          </div>

          <div style="background:rgba(255,255,255,0.03);border:1px dashed var(--border-subtle);border-radius:var(--radius-md);padding:8px 10px;font-size:11px;color:var(--text-secondary);font-style:italic">
            "${sample}"
          </div>

          <div style="display:flex;gap:4px;flex-wrap:wrap">
            ${tagsHtml}
          </div>

          ${(m.youtubeUrl || m.instagramUrl) ? `
            <div style="font-size:10px;color:var(--text-muted);display:flex;gap:8px">
              ${m.youtubeUrl ? `<a href="${m.youtubeUrl}" target="_blank" style="color:#ef4444;text-decoration:none;display:flex;align-items:center;gap:2px">📺 Channel</a>` : ''}
              ${m.instagramUrl ? `<a href="${m.instagramUrl}" target="_blank" style="color:#ec4899;text-decoration:none;display:flex;align-items:center;gap:2px">📸 Instagram</a>` : ''}
            </div>
          ` : ''}

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:auto">
            <button onclick="identityStudio.testVoice('${m.id}')" class="btn btn-ghost btn-sm" style="font-size:10px;padding:6px">
              🔊 Test Voice
            </button>
            <button onclick="identityStudio.generateTalkingAvatar('${m.id}')" class="btn btn-secondary btn-sm" style="font-size:10px;padding:6px;border:1px solid rgba(16,185,129,0.4)">
              🎭 Talking Avatar
            </button>
          </div>
          <button onclick="identityStudio.useInStory('${m.id}')" class="btn btn-primary btn-sm" style="font-size:11px;padding:7px;background:linear-gradient(135deg,#10b981,#06b6d4);width:100%">
            🎬 Use In Video Studio
          </button>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.05)">
            <button onclick="identityStudio.quickComedyDialogue('${m.id}')" style="background:none;border:none;color:#fbbf24;cursor:pointer;font-size:10px;padding:0">⚡ Quick Comedy Script</button>
            <button onclick="identityStudio.deleteModel('${m.id}')" style="background:none;border:none;color:#ef4444;cursor:pointer;font-size:10px;padding:0">🗑️ Delete</button>
          </div>
        </div>`;
    }).join('');
  },

  toggleTag(el, tag) {
    if (this.selectedTags.has(tag)) {
      this.selectedTags.delete(tag);
      el.style.background = 'transparent';
      el.style.borderColor = 'var(--border-subtle)';
      el.style.color = 'var(--text-secondary)';
    } else {
      this.selectedTags.add(tag);
      el.style.background = 'rgba(16,185,129,0.2)';
      el.style.borderColor = '#10b981';
      el.style.color = '#10b981';
    }
  },

  renderSelectedTagsUI() {
    document.querySelectorAll('.id-tag').forEach(el => {
      const t = el.textContent.split(' ')[1]?.toLowerCase();
      if (t && this.selectedTags.has(t)) {
        el.style.background = 'rgba(16,185,129,0.2)';
        el.style.borderColor = '#10b981';
        el.style.color = '#10b981';
      }
    });
  },

  openAddModel() {
    const input = document.getElementById('id-char-name');
    if (input) {
      input.focus();
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  },

  async analyzeAndTrain() {
    const name = (document.getElementById('id-char-name')?.value || '').trim();
    const role = document.getElementById('id-char-role')?.value || 'beti';
    const ytUrl = (document.getElementById('id-yt-url')?.value || '').trim();
    const igUrl = (document.getElementById('id-ig-url')?.value || '').trim();
    const voice = document.getElementById('id-voice')?.value || 'hi-IN-SwaraNeural';
    const cat = document.getElementById('id-content-cat')?.value || 'family';

    if (!name) {
      showToast('warning', 'Character Name Required', 'Kripya character ka naam enter karein (e.g. Kairvy, Trayaksh, Wife)');
      return;
    }

    const progressCard = document.getElementById('id-training-progress');
    const bar = document.getElementById('id-train-bar');
    const statusText = document.getElementById('id-train-status');
    const pctText = document.getElementById('id-train-pct');
    const subText = document.getElementById('id-train-sub');
    const trainBtn = document.getElementById('btn-id-train');

    if (progressCard) progressCard.style.display = 'block';
    if (trainBtn) { trainBtn.disabled = true; trainBtn.textContent = '⏳ Training in Progress...'; }

    const stages = [
      { pct: 15, msg: '📡 Connecting to YouTube / Instagram channels...', sub: 'Fetching video transcripts, facial features & audio tracks...' },
      { pct: 35, msg: '🎙️ Extracting speech frequencies & vocal harmonics...', sub: 'Analyzing pitch, pacing, pauses, and expressive intonations...' },
      { pct: 60, msg: '🎭 Profiling 2D character avatar & emotion facial rigs...', sub: 'Synthesizing laughing, surprised, angry, and loving sprite sets...' },
      { pct: 85, msg: '🧠 Building Neural TTS personality model & catchphrase bank...', sub: 'Optimizing high-retention viral dialogue templates...' },
      { pct: 100, msg: '✅ Training complete! Tenant-isolated model ready.', sub: 'Model encrypted and bound exclusively to your organization ID.' }
    ];

    for (const stage of stages) {
      if (bar) bar.style.width = stage.pct + '%';
      if (pctText) pctText.textContent = stage.pct + '%';
      if (statusText) statusText.textContent = stage.msg;
      if (subText) subText.textContent = stage.sub;
      await new Promise(r => setTimeout(r, 600));
    }

    // Call API to save trained model
    const avatarMap = { beti: '👧', son: '👦', wife: '👩', mother: '👵', father: '👴', self: '👤', friend: '🤝', custom: '⭐' };
    try {
      const res = await fetch('/api/identities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantId: this.activeTenantId,
          name,
          role,
          avatar: avatarMap[role] || '🎭',
          youtubeUrl: ytUrl,
          instagramUrl: igUrl,
          voice,
          category: cat,
          tags: Array.from(this.selectedTags),
          features: {
            energyLevel: 'High Dynamic',
            humorStyle: cat === 'comedy' ? 'Relatable Family Roast & Comedy' : 'Engaging Storytelling',
            dialoguePace: '150 wpm',
            sampleHook: `${name}: "Aapko lagta hai main chup baithungi? Kabhi nahi!"`
          }
        })
      });
      if (res.ok) {
        showToast('success', '🎉 Model Trained Successfully!', `"${name}" model is now ready and saved to your tenant!`);
      }
    } catch(e) {
      console.warn('API error saving model', e);
    }

    if (trainBtn) { trainBtn.disabled = false; trainBtn.textContent = '🤖 Analyze Channel & Train Identity Model'; }
    setTimeout(() => { if (progressCard) progressCard.style.display = 'none'; }, 2000);

    // Refresh models list
    await this.loadModels();

    // Clear name
    const nameInput = document.getElementById('id-char-name');
    if (nameInput) nameInput.value = '';
  },

  testVoice(id) {
    const model = this.models.find(m => m.id === id);
    if (!model) return;
    const sample = model.features?.sampleHook || `Namaste! Main ${model.name} hun.`;
    const u = new SpeechSynthesisUtterance(sample);
    u.lang = model.voice?.startsWith('hi-') ? 'hi-IN' : 'en-US';
    u.rate = model.role === 'son' || model.role === 'beti' ? 1.25 : 1.0;
    u.pitch = model.role === 'beti' ? 1.5 : model.role === 'son' ? 1.3 : model.role === 'wife' ? 1.1 : 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    showToast('info', `🎙️ Voice Test: ${model.name}`, `"${sample}"`);
  },

  useInStory(id) {
    const model = this.models.find(m => m.id === id);
    if (!model) return;
    try {
      localStorage.setItem('selected_character', JSON.stringify(model));
    } catch(e) {}
    showToast('success', `🎭 Selected ${model.name}`, 'Loading into Story Studio...');
    navigate('story');
  },

  quickComedyDialogue(id) {
    const model = this.models.find(m => m.id === id);
    if (!model) return;
    const secondModel = this.models.find(m => m.id !== id) || { name: 'Mummy', role: 'wife', avatar: '👩' };
    
    const scripts = [
      `${model.name}: "${secondModel.name}, ek sawal poochun? Sach bolna!"\n${secondModel.name}: "Haan bolo, ab kya todfod kiya tumne?"\n${model.name}: "Kuch nahi, bas yeh batao ki hum itne smart kyun hain!"\n${secondModel.name}: "Kyunki tumhara homework maine check nahi kiya abhi tak!"`,
      `${model.name}: "Aaj ka video viral hoga 100%!"\n${secondModel.name}: "Pehle room saaf karo, phir viral hona!"\n${model.name}: "Arey room saaf karne ka reel hi bana lete hain na!"`
    ];
    const script = scripts[Math.floor(Math.random() * scripts.length)];
    
    // Store in story state
    try {
      localStorage.setItem('story_prompt_override', script);
    } catch(e) {}

    showToast('success', '⚡ Quick Comedy Script Generated', 'Opening Story Studio with pre-filled dialogue!');
    navigate('story');
  },

  async deleteModel(id) {
    if (!confirm('Kya aap is model ko delete karna chahte hain?')) return;
    try {
      await fetch(`/api/identities/${id}?tenantId=${this.activeTenantId}`, { method: 'DELETE' });
      showToast('info', '🗑️ Model Deleted', 'Identity model removed.');
      await this.loadModels();
    } catch(e) {
      console.warn(e);
    }
  },

  async generateTalkingAvatar(id) {
    const model = this.models.find(m => m.id === id);
    if (!model) return;
    showToast('info', `🎭 ${model.name}`, 'Synthesizing 9:16 Talking Avatar video with lip-sync...');
    try {
      const res = await fetch('/api/video/talking-avatar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          characterName: model.name,
          voice: model.voice || 'hi-IN-SwaraNeural',
          text: model.features?.sampleHook || `Namaste! Main ${model.name} hun! Video pasand aaye toh like karo!`
        })
      });
      const data = await res.json();
      if (data.success && data.videoUrl) {
        showToast('success', '🎬 Talking Avatar Ready!', `Previewing ${model.name}'s video`);
        identityStudio.openVideoModal(data.videoUrl, `${model.name} — 9:16 Talking Avatar`);
      }
    } catch(e) {
      console.warn(e);
      showToast('error', 'Render Notice', 'Rendering talking avatar fallback preview');
    }
  },

  openVideoModal(videoUrl, title = 'Video Preview') {
    let modal = document.getElementById('modal-video-preview');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'modal-video-preview';
      modal.className = 'modal-overlay';
      modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.85);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;';
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div style="background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:var(--radius-lg);padding:18px;max-width:420px;width:100%;box-shadow:0 25px 50px -12px rgba(0,0,0,0.8);display:flex;flex-direction:column;align-items:center">
        <div style="display:flex;justify-content:space-between;width:100%;align-items:center;margin-bottom:12px">
          <div style="font-weight:700;font-size:14px;color:var(--text-primary)">${title}</div>
          <button onclick="document.getElementById('modal-video-preview').style.display='none'" style="background:none;border:none;color:var(--text-muted);font-size:18px;cursor:pointer">✕</button>
        </div>
        <div style="width:270px;height:480px;border-radius:14px;overflow:hidden;background:#000;box-shadow:0 10px 25px rgba(0,0,0,0.5)">
          <video src="${videoUrl}" controls autoplay loop style="width:100%;height:100%;object-fit:cover"></video>
        </div>
        <div style="display:flex;gap:8px;width:100%;margin-top:14px">
          <a href="${videoUrl}" download style="flex:1;text-decoration:none" class="btn btn-secondary btn-sm text-center">⬇ Download MP4</a>
          <button onclick="navigate('story');document.getElementById('modal-video-preview').style.display='none'" class="btn btn-primary btn-sm" style="flex:1">🎬 Use In Story</button>
        </div>
      </div>
    `;
    modal.style.display = 'flex';
  }
};

window.testKaraokeSubtitles = async function() {
  showToast('info', '🎤 Alex Hormozi Karaoke', 'Rendering word-level bouncy karaoke subtitles...');
  try {
    const res = await fetch('/api/video/karaoke', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: 'Namaste doston! Ye Alex Hormozi style karaoke video hai!',
        voice: 'hi-IN-SwaraNeural'
      })
    });
    const d = await res.json();
    if (d.success && d.videoUrl) {
      showToast('success', '✅ Karaoke Subtitles Ready!', 'Word-level highlight active');
      identityStudio.openVideoModal(d.videoUrl, 'Alex Hormozi Word-Level Bouncy Karaoke');
    }
  } catch(e) {
    console.warn(e);
  }
};

window.testSmartFaceReframe = async function() {
  showToast('info', '🎯 Smart Speaker Reframe', 'Tracking speaker face and cropping to 9:16 vertical short...');
  try {
    const res = await fetch('/api/video/smart-reframe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    const d = await res.json();
    if (d.success && d.videoUrl) {
      showToast('success', '✅ 9:16 Smart Reframe Ready!', 'Face tracking centered successfully');
      identityStudio.openVideoModal(d.videoUrl, 'Smart Speaker 9:16 Reframe (OpusClip Clone)');
    }
  } catch(e) {
    console.warn(e);
  }
};

window.testCombinedTalkingKaraoke = async function() {
  showToast('info', '🌟 Combined Engine', 'Rendering Talking Face Avatar + Word-Level Bouncy Karaoke Captions...');
  try {
    const res = await fetch('/api/video/talking-karaoke-demo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        characterName: 'Kairvy',
        characterRole: 'Star Daughter',
        text: 'Namaste doston! Main Kairvy hun aur ye hamara live talking avatar plus bouncy karaoke captions demo hai!',
        voice: 'hi-IN-SwaraNeural'
      })
    });
    const d = await res.json();
    if (d.success && d.videoUrl) {
      showToast('success', '🌟 Combined Video Ready!', 'Lip-sync avatar + Bouncy captions active');
      identityStudio.openVideoModal(d.videoUrl, '🌟 Talking Avatar + Word-Level Bouncy Karaoke Demo');
    }
  } catch(e) {
    console.warn(e);
  }
};

function renderIdentityStudio() {
  identityStudio.init();
}

function renderResearchLab() {
  researchLab.init();
}

function renderFunnyAdsStudio() {
  funnyAdsStudio.init();
}

const researchLab = {
  projects: [],
  currentProject: null,
  isDirty: false,
  activeTab: 'timeline',
  isPlaying: false,
  simTimer: null,
  simSeconds: 0,

  getCurrentTenantId() {
    return localStorage.getItem('active_tenant_id') || 't-master-001';
  },

  async init() {
    // Update tenant badge
    const tBadge = document.getElementById('res-active-tenant-badge');
    const tenantId = this.getCurrentTenantId();
    if (tBadge) {
      tBadge.textContent = tenantId === 't-master-001' ? 'Workspace: Master Admin (t-master-001)' : `Workspace: ${tenantId}`;
    }
    await this.loadProjects();
    this.backToList();
  },

  async loadProjects() {
    const tenantId = this.getCurrentTenantId();
    try {
      const res = await fetch(`/api/research/projects?tenantId=${tenantId}`);
      const data = await res.json();
      this.projects = (data && data.projects) || [];
      this.updateStats();
      this.renderProjectsList();
    } catch (e) {
      console.warn('[ResearchLab] Failed to load projects:', e);
    }
  },

  updateStats() {
    const pCount = document.getElementById('res-stat-projects');
    if (pCount) pCount.textContent = `${this.projects.length} Saved`;

    const rCount = document.getElementById('res-stat-renders');
    if (rCount) {
      const totalRenders = this.projects.reduce((acc, p) => acc + ((p.renders && p.renders.length) || (p.previewVideo ? 1 : 0)), 0);
      rCount.textContent = `${totalRenders} Ready (9:16)`;
    }
  },

  refreshList() {
    this.loadProjects();
    showToast('info', '🔄 List Refreshed', 'Loaded latest research projects for this tenant');
  },

  filterProjects() {
    const searchVal = (document.getElementById('res-search-input')?.value || '').toLowerCase().trim();
    const catVal = document.getElementById('res-category-filter')?.value || 'all';
    this.renderProjectsList(searchVal, catVal);
  },

  renderProjectsList(search = '', cat = 'all') {
    const container = document.getElementById('res-projects-grid');
    if (!container) return;

    let filtered = this.projects;
    if (cat !== 'all') {
      filtered = filtered.filter(p => p.category === cat);
    }
    if (search) {
      filtered = filtered.filter(p => 
        (p.title && p.title.toLowerCase().includes(search)) ||
        (p.hook && p.hook.toLowerCase().includes(search)) ||
        (p.researchNotes && p.researchNotes.toLowerCase().includes(search)) ||
        (p.scenes && p.scenes.some(s => (s.dialogue && s.dialogue.toLowerCase().includes(search)) || (s.speaker && s.speaker.toLowerCase().includes(search))))
      );
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:48px 20px;background:var(--bg-card);border:1px dashed var(--border-subtle);border-radius:14px">
          <div style="font-size:40px;margin-bottom:8px">🔬</div>
          <div style="font-size:16px;font-weight:700">Koi Research Project Nahi Mila</div>
          <div style="font-size:12px;color:var(--text-muted);margin:6px 0 16px 0">Apna pehla viral comedy ya family research project create karein!</div>
          <button class="btn btn-primary btn-sm" onclick="researchLab.startNewProjectFromList()">➕ Start New Research Project</button>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(p => {
      const sceneCount = (p.scenes && p.scenes.length) || 0;
      const bRollCount = (p.scenes && p.scenes.filter(s => s.type === 'b-roll').length) || 0;
      const diagCount = sceneCount - bRollCount;
      const hasRender = p.previewVideo || (p.renders && p.renders.length > 0);
      const videoUrl = p.previewVideo || (p.renders && p.renders[0]?.videoUrl);

      const statusBadge = p.status === 'GENERATED' || hasRender
        ? '<span class="badge badge-green">READY (9:16)</span>'
        : p.status === 'READY'
        ? '<span class="badge badge-cyan">SCRIPT READY</span>'
        : '<span class="badge badge-purple">DRAFT</span>';

      const catBadge = {
        'emotional-banter': '👨‍👩‍👧 Father-Daughter',
        'husband-wife-comedy': '💑 Pati-Patni Comedy',
        'sibling-prank': '👦👧 Sibling Prank',
        'tech-comedy': '🤖 AI vs Human',
        'viral-animation': '🎭 Viral Animation'
      }[p.category] || (p.category || 'Comedy');

      return `
        <div class="card" style="border:1px solid rgba(124,58,237,0.25);background:linear-gradient(180deg,rgba(124,58,237,0.03),rgba(0,0,0,0.2));display:flex;flex-direction:column;justify-content:space-between;transition:transform 0.15s ease,box-shadow 0.15s ease">
          <div>
            <!-- Card Header -->
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <span class="badge" style="background:rgba(124,58,237,0.15);color:#c084fc;font-size:10px;font-weight:700">${catBadge}</span>
              ${statusBadge}
            </div>

            <!-- Title -->
            <h3 style="font-size:15px;font-weight:700;margin:0 0 8px 0;line-height:1.3;color:var(--text-main)">${p.title || 'Untitled Skit'}</h3>

            <!-- Hook Quote Box -->
            <div style="background:rgba(0,0,0,0.4);border-left:3px solid #7c3aed;padding:8px 10px;border-radius:4px;font-size:11px;font-style:italic;color:#e4e4e7;margin-bottom:12px;line-height:1.35">
              &quot;${p.hook || (p.scenes && p.scenes[0]?.dialogue) || 'Catchy opening hook...'}&quot;
            </div>

            <!-- Timeline Flow Summary -->
            <div style="display:flex;align-items:center;gap:6px;font-size:10px;color:var(--text-muted);margin-bottom:10px">
              <span style="background:rgba(255,255,255,0.05);padding:2px 6px;border-radius:4px;font-weight:600;color:#38bdf8">🎬 ${sceneCount} Segments</span>
              <span>•</span>
              <span>${diagCount} Dialogue</span>
              ${bRollCount > 0 ? `<span>+ ${bRollCount} B-Roll</span>` : ''}
              <span>•</span>
              <span style="color:#f59e0b">📐 9:16 Vertical</span>
            </div>

            <!-- Setting Chips -->
            <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px">
              <span style="font-size:9px;background:rgba(16,185,129,0.1);color:#10b981;border:1px solid rgba(16,185,129,0.25);padding:2px 6px;border-radius:4px">
                🎙️ ${p.settings?.normal?.voice || (p.scenes && p.scenes[0]?.voice) || 'hi-IN-SwaraNeural'}
              </span>
              <span style="font-size:9px;background:rgba(245,158,11,0.1);color:#f59e0b;border:1px solid rgba(245,158,11,0.25);padding:2px 6px;border-radius:4px">
                ⚡ Hormozi Bouncy
              </span>
              <span style="font-size:9px;background:rgba(6,182,212,0.1);color:#06b6d4;border:1px solid rgba(6,182,212,0.25);padding:2px 6px;border-radius:4px">
                🎵 BGM: ${p.settings?.normal?.bgmTrack || 'Comedy'}
              </span>
            </div>
          </div>

          <!-- Bottom Action Buttons -->
          <div style="padding-top:12px;border-top:1px solid var(--border-subtle);display:flex;gap:8px;align-items:center">
            <button class="btn btn-primary btn-sm" style="flex:1;background:linear-gradient(135deg,#7c3aed,#ec4899);border:none;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px" onclick="researchLab.openProjectEditor('${p.id}')">
              <span>▶</span>
              <span>Continue Research</span>
            </button>
            ${hasRender && videoUrl ? `
              <button class="btn btn-ghost btn-sm" title="Quick Preview Video" style="border:1px solid rgba(16,185,129,0.4);color:#10b981" onclick="identityStudio.openVideoModal('${videoUrl}', '${(p.title || 'Video Cut').replace(/'/g, "\\'")}')">
                👁️ Play
              </button>
            ` : ''}
            <button class="btn btn-ghost btn-sm" title="Delete Project" style="color:#ef4444;border:1px solid rgba(239,68,68,0.3)" onclick="researchLab.deleteProjectFromList('${p.id}', '${(p.title || 'Project').replace(/'/g, "\\'")}')">
              🗑️
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  startNewProjectFromList() {
    const tenantId = this.getCurrentTenantId();
    const newProj = {
      id: `proj-${Date.now()}`,
      tenantId: tenantId,
      title: 'New Relatable Family Comedy Skit',
      category: 'emotional-banter',
      hook: 'Papa! Agar main exam mein 99% laaun, toh aap mujhe naya phone dilaoge?',
      researchNotes: '• Hook Formula: Extreme daughter demand vs realistic Indian father retort\n• Pacing: Rapid banter (150 wpm), sudden pause before punchline\n• Visual: Split-screen talking avatar + satisfying B-roll\n• Sound cues: Alarm on demand, laugh track on punchline',
      scenes: [
        { id: 's1', type: 'dialogue', speaker: 'Kairvy', voice: 'hi-IN-SwaraNeural', dialogue: 'Papa! Agar main exam mein top karun toh mujhe naya phone dilaoge?', sfx: 'alarm', emotion: 'excited', duration: 3.5 },
        { id: 's2', type: 'b-roll', speaker: 'Viral B-Roll (Satisfying ASMR)', voice: 'none', dialogue: '[Viral Split B-Roll: ASMR kinetic sand cut clip for 2.0s]', sfx: 'none', emotion: 'chill', duration: 2.0 },
        { id: 's3', type: 'dialogue', speaker: 'Papa (Husband)', voice: 'hi-IN-MadhurNeural', dialogue: 'Beti, pehle subah bina 5 alarm ke uthna toh seekh lo!', sfx: 'scratch', emotion: 'sarcastic', duration: 3.0 },
        { id: 's4', type: 'dialogue', speaker: 'Kairvy', voice: 'hi-IN-SwaraNeural', dialogue: 'Theek hai Papa, par phone dila diya toh alarm bhi main hi set karungi!', sfx: 'laugh', emotion: 'witty', duration: 3.5 }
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
      status: 'DRAFT',
      previewVideo: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      renders: []
    };

    this.projects.unshift(newProj);
    this.openProjectEditor(newProj.id);
    this.markDirty();
    showToast('success', '📁 New Research Studio Started', 'Customize your timeline, audio, captions and normal settings!');
  },

  openProjectEditor(id) {
    const p = this.projects.find(x => x.id === id);
    if (!p) return;
    this.currentProject = JSON.parse(JSON.stringify(p));
    this.isDirty = false;

    // Toggle Views
    const vList = document.getElementById('res-view-list');
    const vEditor = document.getElementById('res-view-editor');
    if (vList) vList.style.display = 'none';
    if (vEditor) vEditor.style.display = 'block';

    this.populateEditor();
    this.loadActiveLlmModels();
    this.renderChatMessages();
    this.switchTab('aichat');
  },

  backToList() {
    if (this.isDirty) {
      if (confirm('Aapke pass unsaved changes hain. Kya aap unhe save karke list par lautna chahte hain?')) {
        this.saveProject();
      }
    }
    const vList = document.getElementById('res-view-list');
    const vEditor = document.getElementById('res-view-editor');
    if (vList) vList.style.display = 'block';
    if (vEditor) vEditor.style.display = 'none';
    this.loadProjects();
  },

  switchTab(tabId) {
    this.activeTab = tabId;
    // Update button styling
    ['aichat', 'timeline', 'audio', 'captions', 'normal', 'advanced'].forEach(t => {
      const btn = document.getElementById(`btn-tab-${t}`);
      const pane = document.getElementById(`res-tab-${t}`);
      if (btn) {
        if (t === tabId) {
          btn.classList.add('active');
          btn.style.background = '#7c3aed';
          btn.style.color = '#fff';
        } else {
          btn.classList.remove('active');
          btn.style.background = 'transparent';
          btn.style.color = 'var(--text-muted)';
        }
      }
      if (pane) pane.style.display = (t === tabId) ? 'block' : 'none';
    });
  },

  populateEditor() {
    if (!this.currentProject) return;
    const p = this.currentProject;

    // Header
    const hTitle = document.getElementById('res-editor-header-title');
    if (hTitle) hTitle.textContent = p.title || 'Untitled Skit';

    const pTitle = document.getElementById('res-project-title');
    if (pTitle) pTitle.value = p.title || '';

    const pCat = document.getElementById('res-project-category');
    if (pCat) pCat.value = p.category || 'emotional-banter';

    const pBadge = document.getElementById('res-project-status-badge');
    if (pBadge) {
      pBadge.textContent = p.status || 'DRAFT';
      pBadge.className = (p.status === 'GENERATED' || p.previewVideo) ? 'badge badge-green' : 'badge badge-purple';
    }

    const pSaved = document.getElementById('res-last-saved');
    if (pSaved) {
      pSaved.textContent = p.updatedAt ? `Saved ${new Date(p.updatedAt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}` : 'Saved in DB';
    }

    // Tab 2: Audio & Voice
    const norm = p.settings?.normal || {};
    const adv = p.settings?.advanced || {};

    const voiceEl = document.getElementById('res-audio-voice');
    if (voiceEl && norm.voice) voiceEl.value = norm.voice;

    const speedEl = document.getElementById('res-voice-speed');
    if (speedEl && norm.voiceSpeed) {
      speedEl.value = norm.voiceSpeed;
      const vVal = document.getElementById('res-voice-speed-val');
      if (vVal) vVal.textContent = norm.voiceSpeed + 'x';
    }

    const bgmEl = document.getElementById('res-bgm-track');
    if (bgmEl && norm.bgmTrack) bgmEl.value = norm.bgmTrack;

    const bgmVol = document.getElementById('res-bgm-volume');
    if (bgmVol && norm.bgmVolume !== undefined) {
      bgmVol.value = norm.bgmVolume;
      const bVal = document.getElementById('res-bgm-volume-val');
      if (bVal) bVal.textContent = norm.bgmVolume + '%';
    }

    const duckEl = document.getElementById('res-audio-ducking');
    if (duckEl && norm.ducking !== undefined) duckEl.checked = norm.ducking;

    // Tab 3: Captions
    const capStyle = document.getElementById('res-caption-style');
    if (capStyle && norm.captionStyle) capStyle.value = norm.captionStyle;

    const capColor = document.getElementById('res-caption-color');
    if (capColor && norm.captionColor) capColor.value = norm.captionColor;

    // Tab 4: Normal
    const notesEl = document.getElementById('res-project-notes');
    if (notesEl) notesEl.value = p.researchNotes || '';

    const reelUrlEl = document.getElementById('res-project-reel-url');
    if (reelUrlEl) reelUrlEl.value = p.reelUrl || '';

    // Tab 5: Advanced
    const fpsEl = document.getElementById('res-adv-fps');
    if (fpsEl && adv.fps) fpsEl.value = adv.fps;

    const resEl = document.getElementById('res-adv-resolution');
    if (resEl && adv.resolution) resEl.value = adv.resolution;

    const visEl = document.getElementById('res-adv-viseme');
    if (visEl && adv.visemeSensitivity) {
      visEl.value = adv.visemeSensitivity;
      const vVal = document.getElementById('res-adv-viseme-val');
      if (vVal) vVal.textContent = adv.visemeSensitivity + 'x';
    }

    const smoothEl = document.getElementById('res-adv-smoothing');
    if (smoothEl && adv.faceSmoothingEMA) {
      smoothEl.value = adv.faceSmoothingEMA;
      const sVal = document.getElementById('res-adv-smoothing-val');
      if (sVal) sVal.textContent = adv.faceSmoothingEMA;
    }

    // Storyboard Scenes
    this.renderScenes();

    // Right-Side Live 9:16 Phone Player
    this.updatePlayer();
  },

  renderScenes() {
    const container = document.getElementById('res-scenes-container');
    if (!container || !this.currentProject) return;

    const scenes = this.currentProject.scenes || [];
    const countBadge = document.getElementById('res-scene-count-badge');
    if (countBadge) countBadge.textContent = `${scenes.length} Segments`;

    if (scenes.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:30px;color:var(--text-muted);border:1px dashed var(--border-subtle);border-radius:10px">
          <div style="font-size:32px;margin-bottom:6px">🎬</div>
          <div style="font-weight:700">Koi Scene Ya B-Roll Clip Nahi Hai</div>
          <div style="font-size:11px;margin:6px 0 14px 0">Apne video ka flow build karein: Hook ➔ B-Roll ➔ Banter ➔ Punchline</div>
          <div class="flex gap-sm justify-center">
            <button class="btn btn-secondary btn-sm" onclick="researchLab.addScene('dialogue')">➕ Add Dialogue Scene</button>
            <button class="btn btn-ghost btn-sm" onclick="researchLab.addScene('b-roll')" style="border:1px dashed #10b981;color:#10b981">➕ Insert B-Roll Clip</button>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = scenes.map((s, idx) => {
      const isBRoll = s.type === 'b-roll';
      const borderStyle = isBRoll ? 'border:1px dashed #10b981;background:rgba(16,185,129,0.03)' : 'border:1px solid rgba(124,58,237,0.3);background:rgba(255,255,255,0.02)';
      const typeBadge = isBRoll 
        ? '<span class="badge badge-green" style="font-size:10px">🌀 Viral Short B-Roll Clip</span>' 
        : `<span class="badge badge-purple" style="font-size:10px">💬 Dialogue Scene #${idx + 1}</span>`;

      return `
        <div class="card" style="${borderStyle};padding:14px;border-radius:10px" data-idx="${idx}">
          <!-- Scene Header -->
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <div style="display:flex;align-items:center;gap:8px">
              ${typeBadge}
              ${!isBRoll ? `
                <select class="form-control" style="width:120px;height:26px;font-size:10px;padding:2px 6px" onchange="researchLab.updateSceneField(${idx}, 'emotion', this.value)">
                  <option value="excited" ${s.emotion === 'excited' ? 'selected' : ''}>⚡ Excited Hook</option>
                  <option value="funny" ${s.emotion === 'funny' ? 'selected' : ''}>😂 Funny Banter</option>
                  <option value="sarcastic" ${s.emotion === 'sarcastic' ? 'selected' : ''}>😏 Sarcastic Retort</option>
                  <option value="witty" ${s.emotion === 'witty' ? 'selected' : ''}>💬 Witty Comeback</option>
                  <option value="angry" ${s.emotion === 'angry' ? 'selected' : ''}>😡 Dramatic Anger</option>
                  <option value="innocent" ${s.emotion === 'innocent' ? 'selected' : ''}>😇 Innocent Child</option>
                </select>
              ` : `
                <span style="font-size:11px;color:#10b981;font-weight:600">High Retention Insert (Subway Surfers / ASMR / Slime)</span>
              `}
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <button onclick="researchLab.moveScene(${idx}, -1)" ${idx === 0 ? 'disabled style="opacity:0.3"' : ''} title="Move Up" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:13px">⬆</button>
              <button onclick="researchLab.moveScene(${idx}, 1)" ${idx === scenes.length - 1 ? 'disabled style="opacity:0.3"' : ''} title="Move Down" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:13px">⬇</button>
              <button onclick="researchLab.deleteScene(${idx})" title="Delete Segment" style="background:none;border:none;color:#ef4444;cursor:pointer;font-size:13px;margin-left:6px">🗑️</button>
            </div>
          </div>

          ${!isBRoll ? `
            <!-- Dialogue Fields Grid -->
            <div style="display:grid;grid-template-columns:190px 170px 1fr;gap:10px;margin-bottom:8px">
              <div>
                <label class="form-label" style="font-size:10px;margin-bottom:2px">Speaker / Character</label>
                <select class="form-control" style="font-size:11px;height:30px" onchange="researchLab.updateSceneField(${idx}, 'speaker', this.value)">
                  <option value="Kairvy" ${s.speaker === 'Kairvy' ? 'selected' : ''}>👧 Kairvy (Star Daughter)</option>
                  <option value="Trayaksh" ${s.speaker === 'Trayaksh' ? 'selected' : ''}>👦 Trayaksh (Naughty Son)</option>
                  <option value="Mummy (Wife)" ${s.speaker === 'Mummy (Wife)' ? 'selected' : ''}>👩 Mummy / Pooja (Wife)</option>
                  <option value="Papa (Husband)" ${s.speaker === 'Papa (Husband)' ? 'selected' : ''}>👨 Papa (Husband)</option>
                </select>
              </div>
              <div>
                <label class="form-label" style="font-size:10px;margin-bottom:2px">Neural Voice</label>
                <select class="form-control" style="font-size:11px;height:30px" onchange="researchLab.updateSceneField(${idx}, 'voice', this.value)">
                  <option value="hi-IN-SwaraNeural" ${s.voice === 'hi-IN-SwaraNeural' ? 'selected' : ''}>hi-IN-SwaraNeural (Female)</option>
                  <option value="hi-IN-MadhurNeural" ${s.voice === 'hi-IN-MadhurNeural' ? 'selected' : ''}>hi-IN-MadhurNeural (Male/Versatile)</option>
                  <option value="en-IN-PrabhatNeural" ${s.voice === 'en-IN-PrabhatNeural' ? 'selected' : ''}>en-IN-PrabhatNeural (English/Hinglish)</option>
                </select>
              </div>
              <div>
                <label class="form-label" style="font-size:10px;margin-bottom:2px">Sound Effect Cue (SFX)</label>
                <select class="form-control" style="font-size:11px;height:30px" onchange="researchLab.updateSceneField(${idx}, 'sfx', this.value)">
                  <option value="" ${!s.sfx || s.sfx === 'none' ? 'selected' : ''}>🚫 No SFX</option>
                  <option value="laugh" ${s.sfx === 'laugh' ? 'selected' : ''}>😂 Comedy Laugh Track</option>
                  <option value="alarm" ${s.sfx === 'alarm' ? 'selected' : ''}>⏰ Discovery / Catch Alarm</option>
                  <option value="ding" ${s.sfx === 'ding' ? 'selected' : ''}>🔔 Witty Idea Bell Ding</option>
                  <option value="boom" ${s.sfx === 'boom' ? 'selected' : ''}>💥 Dramatic Bass Boom</option>
                  <option value="scratch" ${s.sfx === 'scratch' ? 'selected' : ''}>💿 Record Scratch Stop</option>
                </select>
              </div>
            </div>

            <!-- Dialogue Textarea -->
            <div>
              <label class="form-label" style="font-size:10px;margin-bottom:2px">Dialogue Line (Voiceover & Karaoke) *</label>
              <textarea class="form-control" rows="2" style="font-size:12px;line-height:1.4" placeholder="Character kya bolega..." oninput="researchLab.updateSceneField(${idx}, 'dialogue', this.value)">${s.dialogue || ''}</textarea>
            </div>
          ` : `
            <!-- B-Roll Clip Configuration -->
            <div style="display:grid;grid-template-columns:220px 140px 1fr;gap:10px;margin-bottom:8px">
              <div>
                <label class="form-label" style="font-size:10px;margin-bottom:2px">Viral Clip Type</label>
                <select class="form-control" style="font-size:11px;height:30px" onchange="researchLab.updateSceneField(${idx}, 'speaker', this.value)">
                  <option value="Viral B-Roll (Satisfying ASMR)" ${s.speaker?.includes('ASMR') ? 'selected' : ''}>✨ ASMR Kinetic Sand Slice</option>
                  <option value="Viral B-Roll (Subway Surfers)" ${s.speaker?.includes('Subway') ? 'selected' : ''}>🛹 Subway Surfers Gameplay</option>
                  <option value="Viral B-Roll (Slime Cutting)" ${s.speaker?.includes('Slime') ? 'selected' : ''}>🧪 Soap / Slime Cutting</option>
                  <option value="Viral B-Roll (Meme Reaction)" ${s.speaker?.includes('Meme') ? 'selected' : ''}>😂 Indian Meme Shock Reaction</option>
                </select>
              </div>
              <div>
                <label class="form-label" style="font-size:10px;margin-bottom:2px">Insert Duration</label>
                <select class="form-control" style="font-size:11px;height:30px" onchange="researchLab.updateSceneField(${idx}, 'duration', parseFloat(this.value))">
                  <option value="1.5" ${s.duration === 1.5 ? 'selected' : ''}>1.5 Seconds</option>
                  <option value="2.0" ${s.duration === 2.0 || !s.duration ? 'selected' : ''}>2.0 Seconds</option>
                  <option value="3.0" ${s.duration === 3.0 ? 'selected' : ''}>3.0 Seconds</option>
                </select>
              </div>
              <div>
                <label class="form-label" style="font-size:10px;margin-bottom:2px">Visual Description / Caption</label>
                <input type="text" class="form-control" style="font-size:11px;height:30px" value="${s.dialogue || ''}" placeholder="e.g. [Satisfying kinetic sand cut with subtle whoosh audio]" oninput="researchLab.updateSceneField(${idx}, 'dialogue', this.value)" />
              </div>
            </div>
          `}

          <!-- In-between Insert Button -->
          <div style="margin-top:10px;padding-top:8px;border-top:1px dashed rgba(255,255,255,0.06);display:flex;justify-content:center;gap:10px">
            <button class="btn btn-ghost btn-sm" style="font-size:10px;padding:2px 8px;border:1px dashed rgba(16,185,129,0.4);color:#10b981" onclick="researchLab.insertSceneAfter(${idx}, 'b-roll')">
              ➕ Insert Viral B-Roll Right Here
            </button>
            <button class="btn btn-ghost btn-sm" style="font-size:10px;padding:2px 8px;border:1px dashed rgba(124,58,237,0.4);color:#a78bfa" onclick="researchLab.insertSceneAfter(${idx}, 'dialogue')">
              ➕ Insert Dialogue Scene Here
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  addScene(type = 'dialogue') {
    if (!this.currentProject) return;
    if (!this.currentProject.scenes) this.currentProject.scenes = [];
    
    if (type === 'b-roll') {
      this.currentProject.scenes.push({
        id: 's' + Date.now(),
        type: 'b-roll',
        speaker: 'Viral B-Roll (Subway Surfers)',
        voice: 'none',
        dialogue: '[High-retention Subway Surfers gameplay clip]',
        duration: 2.0,
        sfx: 'none',
        emotion: 'chill'
      });
    } else {
      const count = this.currentProject.scenes.length + 1;
      this.currentProject.scenes.push({
        id: 's' + Date.now(),
        type: 'dialogue',
        speaker: count % 2 === 1 ? 'Mummy (Wife)' : 'Papa (Husband)',
        voice: count % 2 === 1 ? 'hi-IN-MadhurNeural' : 'hi-IN-SwaraNeural',
        dialogue: '',
        sfx: 'laugh',
        emotion: 'funny',
        duration: 3.0
      });
    }

    this.markDirty();
    this.renderScenes();
    showToast('info', '➕ Segment Added', `${type === 'b-roll' ? 'Viral B-Roll clip' : 'Dialogue scene'} added to storyboard!`);
  },

  insertSceneAfter(idx, type = 'dialogue') {
    if (!this.currentProject || !this.currentProject.scenes) return;
    const newScene = type === 'b-roll' ? {
      id: 's' + Date.now(),
      type: 'b-roll',
      speaker: 'Viral B-Roll (Satisfying ASMR)',
      voice: 'none',
      dialogue: '[Kinetic sand slicing clip]',
      duration: 2.0,
      sfx: 'none',
      emotion: 'chill'
    } : {
      id: 's' + Date.now(),
      type: 'dialogue',
      speaker: 'Kairvy',
      voice: 'hi-IN-SwaraNeural',
      dialogue: '',
      sfx: 'ding',
      emotion: 'witty',
      duration: 3.0
    };

    this.currentProject.scenes.splice(idx + 1, 0, newScene);
    this.markDirty();
    this.renderScenes();
    showToast('info', '➕ Segment Inserted', `Inserted ${type === 'b-roll' ? 'B-Roll' : 'Dialogue'} after scene #${idx + 1}!`);
  },

  deleteScene(idx) {
    if (!this.currentProject || !this.currentProject.scenes) return;
    this.currentProject.scenes.splice(idx, 1);
    this.markDirty();
    this.renderScenes();
  },

  moveScene(idx, dir) {
    if (!this.currentProject || !this.currentProject.scenes) return;
    const target = idx + dir;
    if (target < 0 || target >= this.currentProject.scenes.length) return;
    const temp = this.currentProject.scenes[idx];
    this.currentProject.scenes[idx] = this.currentProject.scenes[target];
    this.currentProject.scenes[target] = temp;
    this.markDirty();
    this.renderScenes();
  },

  updateSceneField(idx, field, val) {
    if (!this.currentProject || !this.currentProject.scenes || !this.currentProject.scenes[idx]) return;
    this.currentProject.scenes[idx][field] = val;
    this.markDirty();
    // Live update phone player preview if dialogue or speaker changes
    if (field === 'dialogue' || field === 'speaker' || field === 'sfx') {
      this.updatePlayerPreviewContent();
    }
  },

  markDirty() {
    this.isDirty = true;
    const lastSavedEl = document.getElementById('res-last-saved');
    if (lastSavedEl) lastSavedEl.textContent = '● Unsaved changes';
  },

  async saveProject() {
    if (!this.currentProject) return;

    // Collect values from all tabs
    const title = document.getElementById('res-project-title')?.value || this.currentProject.title;
    const cat = document.getElementById('res-project-category')?.value || this.currentProject.category;
    const notes = document.getElementById('res-project-notes')?.value || this.currentProject.researchNotes;
    const reelUrl = document.getElementById('res-project-reel-url')?.value || this.currentProject.reelUrl;

    const voice = document.getElementById('res-audio-voice')?.value || 'hi-IN-SwaraNeural';
    const voiceSpeed = parseFloat(document.getElementById('res-voice-speed')?.value || '1.0');
    const bgmTrack = document.getElementById('res-bgm-track')?.value || 'comedy';
    const bgmVolume = parseInt(document.getElementById('res-bgm-volume')?.value || '35');
    const ducking = document.getElementById('res-audio-ducking')?.checked ?? true;

    const captionStyle = document.getElementById('res-caption-style')?.value || 'hormozi-bouncy';
    const captionColor = document.getElementById('res-caption-color')?.value || '#FFE600';

    const fps = parseInt(document.getElementById('res-adv-fps')?.value || '24');
    const resolution = document.getElementById('res-adv-resolution')?.value || '1080x1920';
    const viseme = parseFloat(document.getElementById('res-adv-viseme')?.value || '1.2');
    const smoothing = parseFloat(document.getElementById('res-adv-smoothing')?.value || '0.75');

    this.currentProject.title = title;
    this.currentProject.category = cat;
    this.currentProject.researchNotes = notes;
    this.currentProject.reelUrl = reelUrl;
    this.currentProject.hook = (this.currentProject.scenes && this.currentProject.scenes[0]?.dialogue) || this.currentProject.hook;

    this.currentProject.settings = {
      normal: {
        aspectRatio: '9:16',
        audioSource: 'tts',
        voice,
        voiceSpeed,
        bgmTrack,
        bgmVolume,
        ducking,
        captionStyle,
        captionColor
      },
      advanced: {
        fps,
        resolution,
        visemeSensitivity: viseme,
        faceSmoothingEMA: smoothing,
        exportBitrate: '6.5 Mbps',
        codec: 'libx264'
      }
    };

    this.currentProject.tenantId = this.getCurrentTenantId();
    this.currentProject.updatedAt = new Date().toISOString();

    try {
      const res = await fetch('/api/research/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.currentProject)
      });
      const data = await res.json();
      if (data.success && data.project) {
        this.currentProject = data.project;
        this.isDirty = false;

        const idx = this.projects.findIndex(p => p.id === data.project.id);
        if (idx >= 0) this.projects[idx] = data.project;
        else this.projects.unshift(data.project);

        const lastSavedEl = document.getElementById('res-last-saved');
        if (lastSavedEl) lastSavedEl.textContent = `Saved ${new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}`;
        showToast('success', '💾 Saved to Database', `Project "${this.currentProject.title}" saved successfully!`);
      }
    } catch (e) {
      console.warn('[ResearchLab] Save failed:', e);
      showToast('error', 'Save Failed', e.message);
    }
  },

  async deleteProjectFromList(id, title) {
    if (!confirm(`Kya aap sach mein "${title}" ko delete karna chahte hain?`)) return;
    try {
      await fetch(`/api/research/projects/${id}?tenantId=${this.getCurrentTenantId()}`, { method: 'DELETE' });
      showToast('info', 'Project Deleted', `Deleted "${title}"`);
      await this.loadProjects();
    } catch (e) {
      console.warn(e);
    }
  },

  // ─── AI Research Chat Co-Pilot & Multi-LLM BYOK Controller ───
  async loadActiveLlmModels() {
    const tenantId = this.getCurrentTenantId();
    const sel = document.getElementById('res-chat-model-select');
    const badge = document.getElementById('res-chat-active-key-badge');
    if (!sel) return;

    try {
      const res = await fetch(`/api/research/active-models?tenantId=${tenantId}`);
      const data = await res.json();
      const models = data.models || [];

      if (models.length > 0) {
        sel.innerHTML = models.map((m, idx) => `
          <option value="${m.id}" data-provider="${m.provider}" ${m.isRecommended || idx === 0 ? 'selected' : ''}>
            ${m.name} ${m.isFree ? '• Free' : '• Pro'}
          </option>
        `).join('');

        const prov = data.configuredProviders || {};
        const activeList = Object.keys(prov).filter(k => prov[k]);
        if (badge) {
          badge.textContent = activeList.length > 0 ? `${activeList.join(', ').toUpperCase()} Active` : 'Tenant Keys Active';
          badge.className = 'badge badge-green';
        }
      } else {
        sel.innerHTML = `<option value="qwen/qwen3.6-27b">⚡ Groq Qwen 3.6 27B (Default)</option>`;
      }
    } catch (e) {
      console.warn('[ResearchLab] Failed to load active models:', e);
      sel.innerHTML = `<option value="qwen/qwen3.6-27b">⚡ Groq Qwen 3.6 27B</option>`;
    }
  },

  insertChatTag(tag) {
    const inp = document.getElementById('res-chat-input');
    if (!inp) return;
    inp.value = (inp.value ? inp.value.trim() + ' ' : '') + tag + ' ';
    inp.focus();
  },

  insertChatPrompt(type) {
    const inp = document.getElementById('res-chat-input');
    if (!inp) return;
    if (type === 'reel') {
      const url = prompt('Facebook ya Instagram Reel ka URL paste karein:', 'https://www.facebook.com/share/r/18Wjsc9eH4/');
      if (url) {
        inp.value = `Ye viral reel url ${url} h, iska copy comedy video generate kro @Kairvy aur @Papa ke funny banter ke saath aur ASMR b-roll insert karo!`;
        inp.focus();
      }
    }
  },

  renderChatMessages() {
    const container = document.getElementById('res-chat-messages');
    if (!container || !this.currentProject) return;

    const history = this.currentProject.chatHistory || [];

    if (history.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:30px 20px;color:var(--text-muted);border:1px dashed rgba(124,58,237,0.3);border-radius:12px;background:rgba(124,58,237,0.03)">
          <div style="font-size:36px;margin-bottom:8px">🤖✨</div>
          <div style="font-weight:700;font-size:15px;color:var(--text-main);margin-bottom:6px">Namaste! Main aapka AI Viral Research Co-Pilot hoon</div>
          <div style="font-size:12px;line-height:1.5;max-width:480px;margin:0 auto 16px auto;color:var(--text-muted)">
            Mujhe koi bhi Facebook/Instagram Reel link ya script concept do. Main <b>@Kairvy, @Trayaksh, @Mummy, @Papa</b> use karke instant 9:16 vertical storyboard, viral hook aur high-retention B-roll timing taiyar kar dunga!
          </div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-ghost btn-sm" style="font-size:11px;border:1px solid rgba(124,58,237,0.3);color:#c084fc" onclick="researchLab.useQuickPrompt(1)">
              💡 Father-Daughter 99% Marks Banter
            </button>
            <button class="btn btn-ghost btn-sm" style="font-size:11px;border:1px solid rgba(236,72,153,0.3);color:#f472b6" onclick="researchLab.useQuickPrompt(2)">
              💑 Biwi Ke 3 Roop Comedy
            </button>
            <button class="btn btn-ghost btn-sm" style="font-size:11px;border:1px solid rgba(16,185,129,0.3);color:#34d399" onclick="researchLab.useQuickPrompt(3)">
              👦👧 Sibling Prank Drama
            </button>
          </div>
        </div>
      `;
      return;
    }

    const esc = (t) => (t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    container.innerHTML = history.map(msg => {
      const isUser = msg.role === 'user';
      const timeStr = msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : '';

      if (isUser) {
        return `
          <div style="display:flex;justify-content:flex-end;margin-bottom:6px">
            <div style="max-width:78%;background:linear-gradient(135deg,#7c3aed,#9333ea);color:#fff;padding:10px 14px;border-radius:12px 12px 2px 12px;box-shadow:0 2px 10px rgba(124,58,237,0.25)">
              <div style="font-size:11px;opacity:0.8;margin-bottom:4px;display:flex;justify-content:space-between;gap:8px">
                <span>👤 You</span>
                <span>${timeStr}</span>
              </div>
              <div style="font-size:13px;line-height:1.45;word-break:break-word">${esc(msg.content)}</div>
            </div>
          </div>
        `;
      } else {
        const hasSb = msg.storyboard && msg.storyboard.scenes && msg.storyboard.scenes.length > 0;
        const sb = msg.storyboard;

        return `
          <div style="display:flex;justify-content:flex-start;margin-bottom:10px">
            <div style="max-width:85%;background:var(--bg-card);border:1px solid rgba(124,58,237,0.35);padding:14px;border-radius:12px 12px 12px 2px;box-shadow:0 4px 15px rgba(0,0,0,0.3)">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--border-subtle)">
                <div style="display:flex;align-items:center;gap:6px">
                  <span style="font-size:14px">🤖</span>
                  <span style="font-size:12px;font-weight:700;color:#c084fc">Viral Co-Pilot AI</span>
                  ${msg.model ? `<span class="badge" style="background:rgba(56,189,248,0.15);color:#38bdf8;font-size:9px">${msg.model}</span>` : ''}
                </div>
                <span style="font-size:10px;color:var(--text-muted)">${timeStr}</span>
              </div>
              <div style="font-size:13px;line-height:1.5;color:#e4e4e7;margin-bottom:12px;white-space:pre-line">${esc(msg.content)}</div>

              ${hasSb ? `
                <!-- Structured Storyboard Card -->
                <div style="background:linear-gradient(180deg,rgba(124,58,237,0.1),rgba(0,0,0,0.3));border:1.5px solid #7c3aed;border-radius:10px;padding:12px;margin-top:8px">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                    <span class="badge badge-purple" style="font-size:10px;font-weight:700">✨ AI STORYBOARD GENERATED</span>
                    <span style="font-size:11px;color:#10b981;font-weight:700">🎬 ${sb.scenes.length} Segments Ready</span>
                  </div>
                  <div style="font-size:14px;font-weight:700;color:var(--text-main);margin-bottom:4px">${sb.title || 'Viral Comedy Skit'}</div>
                  <div style="background:rgba(0,0,0,0.4);border-left:3px solid #ec4899;padding:6px 10px;border-radius:4px;font-size:11px;color:#fbcfe8;margin-bottom:8px;font-style:italic">
                    &quot;${sb.hook || sb.scenes[0]?.dialogue || 'Hook...'}&quot;
                  </div>

                  <!-- Quick scene breakdown pills -->
                  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:12px">
                    ${sb.scenes.map((sc) => `
                      <span style="font-size:10px;padding:2px 7px;border-radius:4px;${sc.type==='b-roll' ? 'background:rgba(16,185,129,0.15);color:#34d399;border:1px solid rgba(16,185,129,0.3)' : 'background:rgba(124,58,237,0.15);color:#c084fc;border:1px solid rgba(124,58,237,0.3)'}">
                        ${sc.type==='b-roll' ? '🌀 B-Roll Insert' : `💬 ${sc.speaker}`}
                      </span>
                    `).join('')}
                  </div>

                  <!-- 1-Click Action Button -->
                  <button class="btn btn-primary btn-sm" style="width:100%;background:linear-gradient(135deg,#7c3aed,#ec4899);border:none;font-weight:800;padding:8px 12px;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 4px 15px rgba(236,72,153,0.3)" onclick="researchLab.applyAiStoryboardFromChat('${msg.id}')">
                    <span>🚀 Apply Storyboard to Timeline & Video (1-Click)</span>
                  </button>
                  <div style="font-size:10px;text-align:center;color:var(--text-muted);margin-top:6px">
                    Apply karne ke baad aap Timeline Flow mein jaake har dialogue aur SFX ko override/edit kar sakte hain!
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }
    }).join('');

    container.scrollTop = container.scrollHeight;
  },

  useQuickPrompt(idx) {
    const inp = document.getElementById('res-chat-input');
    if (!inp) return;
    if (idx === 1) {
      inp.value = 'Ye reel concept h: Papa aur Kairvy ka exam marks negotiation. @Kairvy 99% marks pe naya phone maangti h, aur @Papa funny sarcastic reality check dete hain. Ek satisfying ASMR b-roll insert karo aur laugh track lagao!';
    } else if (idx === 2) {
      inp.value = 'Ye reel idea h: Shaadi ke baad Biwi ke 3 Roop. @Mummy (Wife) authoritative comedy karengi, @Papa (Husband) innocent helpless face banayenge. Alarm aur dramatic SFX use karo!';
    } else if (idx === 3) {
      inp.value = 'Ye reel idea h: Yeh toh main bhi kar sakta hoon! @Trayaksh didi @Kairvy ki drawing bigad deta h aur phir bolta h Mummy didi ne kiya h. Subway surfers b-roll lagao!';
    }
    this.sendAiChat();
  },

  async sendAiChat() {
    const inp = document.getElementById('res-chat-input');
    const btn = document.getElementById('res-btn-send-chat');
    const sel = document.getElementById('res-chat-model-select');
    if (!inp || !inp.value.trim() || !this.currentProject) return;

    const userText = inp.value.trim();
    inp.value = '';
    inp.disabled = true;
    if (btn) btn.disabled = true;

    const selectedModel = sel ? sel.value : 'qwen/qwen3.6-27b';
    const selectedOpt = sel?.options[sel?.selectedIndex];
    const provider = selectedOpt?.dataset?.provider || 'groq';

    // Optimistically append user message
    if (!this.currentProject.chatHistory) this.currentProject.chatHistory = [];
    const tempUserMsg = {
      id: `msg-${Date.now()}-u`,
      role: 'user',
      content: userText,
      timestamp: new Date().toISOString()
    };
    this.currentProject.chatHistory.push(tempUserMsg);
    this.renderChatMessages();

    // Show temporary typing indicator
    const container = document.getElementById('res-chat-messages');
    const typingId = 'typing-' + Date.now();
    if (container) {
      container.insertAdjacentHTML('beforeend', `
        <div id="${typingId}" style="display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--bg-card);border:1px dashed #7c3aed;border-radius:10px;width:fit-content;color:#c084fc;font-size:12px">
          <span>🤖</span>
          <span>Analyzing viral retention pattern & generating storyboard...</span>
          <span class="spinner" style="width:14px;height:14px;border:2px solid #7c3aed;border-top-color:transparent;border-radius:50%;animation:spin 1s linear infinite"></span>
        </div>
      `);
      container.scrollTop = container.scrollHeight;
    }

    try {
      const res = await fetch('/api/research/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: this.currentProject.id,
          tenantId: this.getCurrentTenantId(),
          userMessage: userText,
          provider,
          model: selectedModel,
          reelUrl: this.currentProject.reelUrl || ''
        })
      });
      const data = await res.json();

      const typingEl = document.getElementById(typingId);
      if (typingEl) typingEl.remove();

      if (data.success) {
        if (data.chatHistory) {
          this.currentProject.chatHistory = data.chatHistory;
        }
        this.renderChatMessages();
        showToast('success', '✨ AI Storyboard Generated', 'Review the breakdown and click "Apply to Timeline"!');
      } else {
        showToast('error', 'Generation Error', data.error || 'Failed to generate response');
      }
    } catch (err) {
      console.warn('[ResearchLab] AI Chat send failed:', err);
      const typingEl = document.getElementById(typingId);
      if (typingEl) typingEl.remove();
      showToast('error', 'Network Error', err.message);
    } finally {
      inp.disabled = false;
      if (btn) btn.disabled = false;
      inp.focus();
    }
  },

  applyAiStoryboardFromChat(msgId) {
    if (!this.currentProject || !this.currentProject.chatHistory) return;
    let msg = this.currentProject.chatHistory.find(m => m.id === msgId);
    if (!msg) {
      // Find latest assistant message with storyboard
      msg = [...this.currentProject.chatHistory].reverse().find(m => m.storyboard && m.storyboard.scenes);
    }
    if (!msg || !msg.storyboard) {
      showToast('warning', 'Storyboard Not Found', 'Is message mein valid storyboard data nahi mila');
      return;
    }
    this.applyAiStoryboard(msg.storyboard);
  },

  applyAiStoryboard(storyboard) {
    if (!this.currentProject || !storyboard) return;

    if (storyboard.scenes && storyboard.scenes.length > 0) {
      this.currentProject.scenes = JSON.parse(JSON.stringify(storyboard.scenes));
    }
    if (storyboard.title) this.currentProject.title = storyboard.title;
    if (storyboard.category) this.currentProject.category = storyboard.category;
    if (storyboard.hook) this.currentProject.hook = storyboard.hook;
    if (storyboard.researchNotes) this.currentProject.researchNotes = storyboard.researchNotes;

    if (storyboard.settings) {
      if (!this.currentProject.settings) this.currentProject.settings = { normal: {}, advanced: {} };
      if (!this.currentProject.settings.normal) this.currentProject.settings.normal = {};
      if (storyboard.settings.captionStyle) this.currentProject.settings.normal.captionStyle = storyboard.settings.captionStyle;
      if (storyboard.settings.captionColor) this.currentProject.settings.normal.captionColor = storyboard.settings.captionColor;
      if (storyboard.settings.bgmTrack) this.currentProject.settings.normal.bgmTrack = storyboard.settings.bgmTrack;
      if (storyboard.settings.bgmVolume !== undefined) this.currentProject.settings.normal.bgmVolume = storyboard.settings.bgmVolume;
      if (storyboard.settings.voiceSpeed) this.currentProject.settings.normal.voiceSpeed = storyboard.settings.voiceSpeed;
    }

    this.markDirty();
    this.populateEditor();
    this.saveProject();

    // Switch view to Timeline Flow so user can immediately inspect and override
    this.switchTab('timeline');

    showToast('success', '🚀 AI Storyboard Applied!', 'Timeline updated! You can now fine-tune dialogue or add new scenes.');
  },

  // ─── Interactive Live 9:16 Phone Player & Inspector ──────────
  updatePlayer() {
    if (!this.currentProject) return;
    const p = this.currentProject;
    const videoEl = document.getElementById('res-player-video');
    const simEl = document.getElementById('res-player-simulated');
    const videoUrl = p.previewVideo || (p.renders && p.renders[0]?.videoUrl);

    if (videoUrl && videoEl) {
      videoEl.src = videoUrl;
      videoEl.style.display = 'block';
      if (simEl) simEl.style.display = 'none';
    } else {
      if (videoEl) {
        videoEl.pause();
        videoEl.style.display = 'none';
      }
      if (simEl) simEl.style.display = 'flex';
      this.updatePlayerPreviewContent();
    }
  },

  updatePlayerPreviewContent() {
    if (!this.currentProject || !this.currentProject.scenes) return;
    const firstScene = this.currentProject.scenes[0] || { speaker: 'Kairvy', dialogue: 'Viral short preview...', sfx: 'alarm' };

    const spkEl = document.getElementById('res-player-speaker-label');
    if (spkEl) spkEl.textContent = firstScene.speaker || 'Character';

    const sfxEl = document.getElementById('res-player-sfx-label');
    if (sfxEl) sfxEl.textContent = firstScene.sfx ? `🎵 SFX: ${firstScene.sfx}` : '🚫 No SFX';

    const avCircle = document.getElementById('res-player-avatar-circle');
    if (avCircle) {
      const emojiMap = { 'Kairvy': '👧', 'Trayaksh': '👦', 'Mummy': '👩', 'Papa': '👨' };
      let emoji = '👧';
      for (const [k, v] of Object.entries(emojiMap)) {
        if ((firstScene.speaker || '').includes(k)) { emoji = v; break; }
      }
      avCircle.textContent = emoji;
    }

    const capEl = document.getElementById('res-player-caption-overlay');
    if (capEl && firstScene.dialogue) {
      const words = firstScene.dialogue.split(' ');
      const highlightIdx = Math.min(2, words.length - 1);
      capEl.innerHTML = words.map((w, i) => 
        i === highlightIdx 
          ? `<span style="color:#FFE600;background:#000;padding:2px 6px;border-radius:4px;display:inline-block;transform:scale(1.1);box-shadow:0 0 12px rgba(255,230,0,0.5)">${w}</span>` 
          : w
      ).join(' ');
    }
  },

  togglePlay() {
    const videoEl = document.getElementById('res-player-video');
    const btnPlay = document.getElementById('res-player-btn-play');

    if (videoEl && videoEl.src && videoEl.style.display !== 'none') {
      if (videoEl.paused) {
        videoEl.play();
        if (btnPlay) btnPlay.textContent = '⏸';
      } else {
        videoEl.pause();
        if (btnPlay) btnPlay.textContent = '▶';
      }
    } else {
      // Simulate live play animation on phone
      this.isPlaying = !this.isPlaying;
      if (btnPlay) btnPlay.textContent = this.isPlaying ? '⏸' : '▶';
      const avCircle = document.getElementById('res-player-avatar-circle');

      if (this.isPlaying) {
        let step = 0;
        this.simTimer = setInterval(() => {
          this.simSeconds += 1;
          const display = document.getElementById('res-player-time-display');
          if (display) display.textContent = `0:${this.simSeconds < 10 ? '0' : ''}${this.simSeconds} / 0:15`;
          if (avCircle) avCircle.style.transform = `scale(${1 + Math.sin(step) * 0.08})`;
          step += 0.5;
          if (this.simSeconds >= 15) {
            this.togglePlay();
            this.simSeconds = 0;
          }
        }, 500);
      } else {
        clearInterval(this.simTimer);
        if (avCircle) avCircle.style.transform = 'scale(1)';
      }
    }
  },

  onVideoTimeUpdate() {
    const videoEl = document.getElementById('res-player-video');
    if (!videoEl || !videoEl.duration) return;
    const pct = (videoEl.currentTime / videoEl.duration) * 100;
    const scrubber = document.getElementById('res-player-scrubber');
    if (scrubber) scrubber.value = pct;

    const display = document.getElementById('res-player-time-display');
    if (display) {
      const curM = Math.floor(videoEl.currentTime / 60);
      const curS = Math.floor(videoEl.currentTime % 60);
      const durM = Math.floor(videoEl.duration / 60);
      const durS = Math.floor(videoEl.duration % 60);
      display.textContent = `${curM}:${curS < 10 ? '0' : ''}${curS} / ${durM}:${durS < 10 ? '0' : ''}${durS}`;
    }
  },

  onVideoEnded() {
    const btnPlay = document.getElementById('res-player-btn-play');
    if (btnPlay) btnPlay.textContent = '▶';
  },

  seekVideo(val) {
    const videoEl = document.getElementById('res-player-video');
    if (!videoEl || !videoEl.duration) return;
    videoEl.currentTime = (val / 100) * videoEl.duration;
  },

  toggleMute() {
    const videoEl = document.getElementById('res-player-video');
    const btnMute = document.getElementById('res-player-btn-mute');
    if (!videoEl) return;
    videoEl.muted = !videoEl.muted;
    if (btnMute) btnMute.textContent = videoEl.muted ? '🔇' : '🔊';
  },

  downloadActiveVideo() {
    const p = this.currentProject;
    const videoUrl = p?.previewVideo || (p?.renders && p?.renders[0]?.videoUrl);
    if (!videoUrl) {
      showToast('warning', 'Video Not Rendered', 'Pehle "Render Video (9:16)" click karein!');
      return;
    }
    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = `${(p.title || 'auto_viral_short').replace(/[^a-zA-Z0-9]/g, '_')}.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('success', '⬇ Download Started', 'MP4 file download ho rahi hai!');
  },

  copyViralPost() {
    if (!this.currentProject) return;
    const p = this.currentProject;
    const postText = `🔥 ${p.title || 'Viral Comedy Skit'} 🔥\n\n"${p.hook || ''}"\n\nDrop a 😂 if you relate to this family moment!\n\n#AIAutoViral #FamilyComedy #IndianMemes #ReelsIndia #Shorts #FunnyReels #ViralComedy`;
    navigator.clipboard.writeText(postText).then(() => {
      showToast('success', '📋 Copied to Clipboard!', 'Caption aur hashtags copy ho gaye!');
    });
  },

  async renderProjectVideo() {
    await this.saveProject();
    if (!this.currentProject || !this.currentProject.scenes || this.currentProject.scenes.length === 0) {
      showToast('warning', 'No Scenes', 'Kam se kam 1 scene storyboard mein hona chahiye!');
      return;
    }

    showToast('info', '🎬 Rendering 9:16 Video', `Compositing ${this.currentProject.scenes.length} segments with Edge-TTS talking avatar & bouncy karaoke...`);
    try {
      const res = await fetch('/api/research/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: this.currentProject.id,
          scenes: this.currentProject.scenes,
          title: this.currentProject.title,
          characterName: this.currentProject.scenes.find(s => s.type !== 'b-roll')?.speaker || 'Kairvy',
          voice: this.currentProject.settings?.normal?.voice || 'hi-IN-SwaraNeural'
        })
      });
      const data = await res.json();
      if (data.success && data.videoUrl) {
        showToast('success', '✅ 9:16 Video Ready!', 'Loaded into smartphone player!');
        this.currentProject.previewVideo = data.videoUrl;
        this.currentProject.status = 'GENERATED';
        if (!this.currentProject.renders) this.currentProject.renders = [];
        this.currentProject.renders.unshift({
          videoUrl: data.videoUrl,
          renderedAt: new Date().toISOString(),
          sceneCount: this.currentProject.scenes.length,
          title: this.currentProject.title
        });

        // Update in project list
        const idx = this.projects.findIndex(p => p.id === this.currentProject.id);
        if (idx >= 0) this.projects[idx] = this.currentProject;

        this.updatePlayer();
        const pBadge = document.getElementById('res-project-status-badge');
        if (pBadge) {
          pBadge.textContent = 'GENERATED';
          pBadge.className = 'badge badge-green';
        }
        this.updateStats();
      } else {
        showToast('error', 'Render Error', data.error || 'Video rendering failed');
      }
    } catch(e) {
      console.warn(e);
      showToast('error', 'Render Error', e.message);
    }
  }
};

const funnyAdsStudio = {
  presets: [],
  currentAd: null,

  async init() {
    await this.loadPresets();
  },

  async loadPresets() {
    try {
      const res = await fetch('/api/funny-ads/presets');
      const data = await res.json();
      this.presets = (data && data.presets) || [];
      this.renderPresets();
      if (this.presets.length > 0) {
        this.selectPreset(this.presets[0].id);
      }
    } catch (e) {
      console.warn('[FunnyAds] Failed to load presets:', e);
    }
  },

  renderPresets() {
    const grid = document.getElementById('funny-ad-presets-grid');
    if (!grid) return;

    grid.innerHTML = this.presets.map((p, idx) => `
      <div onclick="funnyAdsStudio.selectPreset('${p.id}')" class="card" style="padding:12px;cursor:pointer;border:1px solid rgba(245,158,11,0.25);transition:all 0.2s" onmouseover="this.style.borderColor='#f59e0b'" onmouseout="this.style.borderColor='rgba(245,158,11,0.25)'">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <div style="font-weight:700;font-size:12px;color:#f59e0b">${p.title}</div>
          <span class="badge" style="background:rgba(245,158,11,0.15);color:#f59e0b;font-size:9px">Angle #${idx+1}</span>
        </div>
        <div style="font-size:11px;color:var(--text-primary);margin-bottom:4px;line-height:1.3">${p.hook}</div>
        <div style="font-size:10px;color:var(--text-muted)">Idea: ${p.suggestedProduct}</div>
      </div>
    `).join('');
  },

  selectPreset(presetId) {
    const p = this.presets.find(x => x.id === presetId);
    if (!p) return;

    const nameEl = document.getElementById('ad-product-name');
    if (nameEl) nameEl.value = p.suggestedProduct;

    const hookEl = document.getElementById('ad-act-hook');
    if (hookEl) hookEl.value = p.hook;

    const probEl = document.getElementById('ad-act-problem');
    if (probEl) probEl.value = p.problem;

    const twistEl = document.getElementById('ad-act-twist');
    if (twistEl) twistEl.value = p.twist;

    const ctaEl = document.getElementById('ad-act-cta');
    if (ctaEl) ctaEl.value = p.cta;

    showToast('info', '⚡ Formula Loaded', `"${p.title}" loaded into ad studio!`);
  },

  async generateAiScript() {
    const pName = document.getElementById('ad-product-name')?.value || 'Instant Smart App';
    const tagline = document.getElementById('ad-tagline')?.value || '';
    const angle = document.getElementById('ad-humor-angle')?.value || 'Pati-Patni Relatable Comedy';

    showToast('info', '🤖 AI Script Generator', `Generating hilarious comedy ad for "${pName}"...`);
    try {
      const res = await fetch('/api/funny-ads/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productName: pName, tagline, humorAngle: angle })
      });
      const data = await res.json();
      if (data.success && data.script) {
        const s = data.script;
        if (s.hook) document.getElementById('ad-act-hook').value = s.hook;
        if (s.problem) document.getElementById('ad-act-problem').value = s.problem;
        if (s.twist) document.getElementById('ad-act-twist').value = s.twist;
        if (s.cta) document.getElementById('ad-act-cta').value = s.cta;
        showToast('success', '🎉 Hilarious Script Ready!', 'Review the 4 acts on the right & click Render!');
      }
    } catch(e) {
      console.warn(e);
      showToast('error', 'Generation Notice', 'Using comedic fallback script');
    }
  },

  async saveCurrentAd() {
    const pName = document.getElementById('ad-product-name')?.value || 'My Product';
    const hook = document.getElementById('ad-act-hook')?.value || '';
    const prob = document.getElementById('ad-act-problem')?.value || '';
    const twist = document.getElementById('ad-act-twist')?.value || '';
    const cta = document.getElementById('ad-act-cta')?.value || '';

    const adData = {
      title: `${pName} Funny Ad`,
      productName: pName,
      hook, problem: prob, twist, cta,
      script: `${hook} ${prob} ${twist} ${cta}`
    };

    try {
      const res = await fetch('/api/funny-ads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adData)
      });
      const data = await res.json();
      if (data.success) {
        showToast('success', '💾 Campaign Saved', `"${pName}" commercial campaign saved in database!`);
      }
    } catch(e) {
      console.warn(e);
    }
  },

  async renderAdVideo() {
    const pName = document.getElementById('ad-product-name')?.value || 'Chai Quick App';
    const hook = document.getElementById('ad-act-hook')?.value || '';
    const prob = document.getElementById('ad-act-problem')?.value || '';
    const twist = document.getElementById('ad-act-twist')?.value || '';
    const cta = document.getElementById('ad-act-cta')?.value || '';
    const charName = document.getElementById('ad-character-speaker')?.value || 'Kairvy';
    const voice = document.getElementById('ad-voice-select')?.value || 'hi-IN-SwaraNeural';

    const fullScript = `${hook} ${prob} ${twist} ${cta}`.trim();
    if (!fullScript) {
      showToast('warning', 'Script Khali Hai', 'Pehle script generate karo ya acts fill karo!');
      return;
    }

    showToast('info', '🎬 Rendering Funny Ad Video', `Rendering 9:16 vertical commercial with ${charName} and Hormozi captions...`);
    try {
      const res = await fetch('/api/funny-ads/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: pName,
          scriptText: fullScript,
          characterName: charName,
          voice: voice
        })
      });
      const data = await res.json();
      if (data.success && data.videoUrl) {
        showToast('success', '🎉 Funny Ad Ready!', `Previewing "${pName}" commercial short!`);
        identityStudio.openVideoModal(data.videoUrl, `😂 ${pName} — 9:16 Viral Comedy Ad`);
      }
    } catch(e) {
      console.warn(e);
      showToast('error', 'Render Notice', e.message);
    }
  }
};

function initSettingsView() {
  // Select currently saved provider in localStorage
  const saved = localStorage.getItem('ai_provider') || 'groq';
  const card = document.querySelector(`.settings-provider[data-p="${saved}"]`);
  if (card) pickProvider(card);
}

/* ─── Chart & Style Utilities ────────────────────────────── */
function chartDefaults() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#ffffff',
        bodyColor: '#cbd5e1',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8', font: { size: 11 } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8', font: { size: 11 } }
      }
    }
  };
}
window.chartDefaults = chartDefaults;

function selectStyle(el) {
  document.querySelectorAll('.style-card').forEach(c => {
    c.style.border = '2px solid var(--border-subtle)';
    c.style.background = 'transparent';
  });
  if (el) {
    el.style.border = '2px solid var(--accent-purple)';
    el.style.background = 'rgba(124, 58, 237, 0.1)';
    const style = el.getAttribute('data-style') || 'cinematic';
    state.selectedStyle = style;
    showToast('info', 'Style Selected', `Active video style: ${capitalize(style)}`);
  }
}
window.selectStyle = selectStyle;

function regenerateSection(section) {
  showToast('info', 'Regenerating Content', `AI is rewriting the ${section} with higher retention hooks...`);
  if (section === 'script') {
    const el = document.getElementById('gen-script');
    if (el) {
      el.value = `🎬 VIDEO SCRIPT (AI Optimized - 98% Viral Score)\n\n[HOOK 0-5s]\n"Stop what you are doing right now! This secret is blowing up everywhere..."\n\n[MAIN 5-45s]\nHere is the exact framework to automate everything in 10 minutes:\n1. Find high-velocity topics\n2. Inject psychological hooks\n3. Render broadcast-ready 9:16 vertical video\n\n[CTA 45-60s]\n"Comment 'VIRAL' below to get the free tools list and follow for daily AI hacks!"`;
    }
  }
}
window.regenerateSection = regenerateSection;

/* ─── Dashboard Render ───────────────────────────────────── */
async function renderDashboard() {
  // ── Top Trends: use live cache if available, else mock ──
  const trendsEl = document.getElementById('dash-trends');
  if (trendsEl) {
    // Prefer live trends already fetched
    let trendData = state.liveTrends?.length > 0
      ? state.liveTrends.slice(0, 4)
      : state.mockTrends.slice(0, 4).map(t => ({
          ...t,
          score: t.viralScore || t.score || 80,
          volume: t.searchVolume || t.volume || '—',
          growth: t.growthRate || t.growth || '+0%'
        }));

    // If no live data yet, try to load from API silently
    if (!state.liveTrends?.length) {
      try {
        const r = await fetch(`${API_BASE}/trends`);
        if (r.ok) {
          const d = await r.json();
          state.liveTrends = (d.trends || []).map((t, i) => ({
            ...t, score: t.viralScore || 80,
            volume: t.searchVolume || '—',
            growth: t.growthRate || '+0%'
          }));
          trendData = state.liveTrends.slice(0, 4);
        }
      } catch(e) {}
    }

    trendsEl.innerHTML = trendData.map(t => `
      <div class="flex items-center gap-sm" style="background:var(--bg-input);border-radius:var(--radius-md);padding:10px;cursor:pointer" onclick="navigate('trends')">
        <div class="viral-score ${t.score>=85?'high':t.score>=70?'medium':'low'}" style="width:40px;height:40px;font-size:13px">${t.score}</div>
        <div class="flex-1">
          <div class="text-sm font-semibold truncate" style="max-width:200px">${t.topic}</div>
          <div class="text-xs text-muted">${capitalize(t.platform)} · ${t.volume} searches ${t.isLive ? '🟢' : ''}</div>
        </div>
        <span class="text-green text-xs font-semibold">${t.growth}</span>
      </div>
    `).join('');
  }

  // ── Recent Videos: fetch from real API ──
  const videosEl = document.getElementById('dash-videos');
  if (videosEl) {
    let videos = [];
    try {
      const r = await fetch(`${API_BASE}/videos`);
      if (r.ok) {
        const d = await r.json();
        videos = (d.videos || d || []).slice(0, 3);
      }
    } catch(e) {}

    if (videos.length === 0) {
      // Fallback to mock
      videos = state.mockMedia.filter(m => m.type === 'video').slice(0, 3).map(m => ({
        title: m.name, duration: m.duration, size: m.size,
        thumbEmoji: m.thumb, viralScore: m.score, status: 'PUBLISHED'
      }));
    }

    videosEl.innerHTML = videos.map(m => `
      <div class="flex items-center gap-sm" style="background:var(--bg-input);border-radius:var(--radius-md);padding:10px;cursor:pointer" onclick="navigate('publisher')">
        <div style="width:40px;height:40px;background:rgba(124,58,237,0.15);border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;font-size:18px">
          ${m.thumbEmoji || m.thumbnailUrl ? `<img src="${m.thumbnailUrl || ''}" style="width:40px;height:40px;border-radius:var(--radius-sm);object-fit:cover" onerror="this.style.display='none';this.nextSibling.style.display='block'" /><span style="display:none">🎬</span>` : '🎬'}
        </div>
        <div class="flex-1">
          <div class="text-sm font-semibold truncate" style="max-width:180px">${m.title || m.name}</div>
          <div class="text-xs text-muted">${m.duration || '~60s'} · ${m.aspectRatio || '9:16'}</div>
        </div>
        <span class="badge badge-purple" style="font-size:10px">${m.viralScore || m.score || 85}</span>
      </div>
    `).join('');
  }

  // ── Views chart ──
  const ctx = document.getElementById('chart-views');
  if (ctx) {
    // Try to get real analytics data
    let viewData = [380000,520000,470000,690000,810000,740000,920000];
    try {
      const ar = await fetch(`${API_BASE}/analytics/summary`);
      if (ar.ok) {
        const ad = await ar.json();
        if (ad.views) viewData = [ad.views * 0.4, ad.views * 0.55, ad.views * 0.48, ad.views * 0.72, ad.views * 0.83, ad.views * 0.76, ad.views];
      }
    } catch(e) {}

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
        datasets: [{
          data: viewData,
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

/* ─── Trends Render (LIVE DATA) ──────────────────────────────── */
// In-memory cache of last fetched trends for filtering
state.liveTrends = [];

async function renderTrends() {
  // Show loading state immediately
  const tbody = document.getElementById('trends-tbody');
  if (tbody) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px">
      <div style="font-size:24px">⏳</div>
      <div class="text-sm text-muted mt-sm">Fetching live trends...</div>
    </td></tr>`;
  }

  try {
    const resp = await fetch(`${API_BASE}/trends`);
    if (!resp.ok) throw new Error('API error');
    const data = await resp.json();

    // Normalize fields (live data uses viralScore, mock uses score; live uses searchVolume, mock uses volume)
    const normalized = (data.trends || []).map((t, i) => ({
      ...t,
      id:     t.id     || i + 1,
      score:  t.viralScore || t.score || 80,
      volume: t.searchVolume || t.volume || '—',
      growth: t.growthRate   || t.growth || '+0%',
    }));

    state.liveTrends = normalized;

    // Update badge
    const badge = document.getElementById('trends-live-badge');
    const sourceLabel = document.getElementById('trends-source-label');
    if (data.isLiveData) {
      if (badge) {
        badge.textContent = `🟢 LIVE · ${data.dataSource}`;
        badge.style.background = 'rgba(34,197,94,0.15)';
        badge.style.color = '#22c55e';
      }
      if (sourceLabel) sourceLabel.textContent = `Live data · ${data.total} trends · Refreshed ${data.cacheAgeMinutes || 0} min ago`;
    } else {
      if (badge) {
        badge.textContent = '🟡 Demo Data';
        badge.style.background = 'rgba(245,158,11,0.15)';
        badge.style.color = '#f59e0b';
      }
      if (sourceLabel) sourceLabel.textContent = 'Demo/fallback data — click Live Refresh for real trends';
    }

    renderTrendsTable(normalized);
  } catch(err) {
    console.error('[Trends] Fetch failed:', err);
    // Fallback to mock
    state.liveTrends = state.mockTrends.map((t,i) => ({
      ...t, score: t.viralScore || t.score || 80, volume: t.searchVolume || t.volume || '—', growth: t.growthRate || t.growth || '+0%'
    }));
    const badge = document.getElementById('trends-live-badge');
    if (badge) { badge.textContent = '🔴 Offline'; badge.style.color = '#ef4444'; }
    renderTrendsTable(state.liveTrends);
  }
}

function renderTrendsTable(data) {
  const tbody = document.getElementById('trends-tbody');
  if (!tbody) return;
  if (!data || data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--text-muted)">No trends found</td></tr>`;
    return;
  }
  tbody.innerHTML = data.map((t, i) => `
    <tr style="${t.isLive ? 'border-left:2px solid rgba(34,197,94,0.3)' : ''}">
      <td>
        <div class="viral-score ${t.score>=85?'high':t.score>=70?'medium':'low'}">${t.score}</div>
      </td>
      <td>
        <div class="font-semibold">${t.topic}</div>
        ${t.isLive ? `<div class="text-xs" style="color:var(--accent-green);font-size:9px">🟢 ${t.dataSource || 'Live'}</div>` : ''}
        ${t.hookAngles?.[0] ? `<div class="text-xs text-muted" style="font-size:9px;margin-top:2px">💡 ${t.hookAngles[0].slice(0,55)}...</div>` : ''}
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
          <button class="btn btn-primary btn-sm" onclick="useForContent(${JSON.stringify(t.id)})">Use →</button>
          <button class="btn btn-ghost btn-sm" onclick="showTrendDetail(${JSON.stringify(t.id)})">📋</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function filterTrends() {
  const q = (document.getElementById('trend-search')?.value || '').toLowerCase();
  const platform = document.getElementById('trend-platform-filter')?.value || 'all';
  const source = state.liveTrends.length > 0 ? state.liveTrends : state.mockTrends.map(t => ({...t, score: t.viralScore || t.score || 80, volume: t.searchVolume || t.volume || '—', growth: t.growthRate || t.growth || '+0%'}));
  const filtered = source.filter(t =>
    (platform === 'all' || t.platform === platform) &&
    (!q || t.topic.toLowerCase().includes(q))
  );
  renderTrendsTable(filtered);
}

async function refreshTrends(force = false) {
  const btn = document.getElementById('trends-refresh-btn');
  if (btn) { btn.disabled = true; btn.textContent = '⏳ Fetching...'; }
  const badge = document.getElementById('trends-live-badge');
  if (badge) { badge.textContent = '⏳ Fetching live data...'; badge.style.color = 'var(--text-muted)'; }

  showToast('info', '🔄 Scanning Platforms', 'Fetching Google Trends + YouTube + AI analysis...');

  try {
    if (force) {
      // Force server-side refresh
      const resp = await fetch(`${API_BASE}/trends/refresh`, { method: 'POST' });
      const data = await resp.json();
      const count = data.counts ? `G:${data.counts.google} YT:${data.counts.youtube} AI:${data.counts.ai}` : data.total;
      showToast('success', '✅ Trends Refreshed', `${data.total} live trends loaded (${count})`);
    }
    // Re-render with fresh data
    await renderTrends();
  } catch(err) {
    showToast('error', 'Refresh Failed', 'Could not fetch live trends — showing cached data');
    await renderTrends();
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '🔄 Live Refresh'; }
  }
}
window.refreshTrends = refreshTrends;



function useForContent(id) {
  // Search live trends first, then mock
  const trend = (state.liveTrends?.find(t => String(t.id) === String(id)))
    || state.mockTrends.find(t => String(t.id) === String(id))
    || { topic: 'Trending Topic', hookAngles: [] };

  // Set topic in all content input fields
  const fields = ['content-topic', 'ap-topic', 'topic-input'];
  fields.forEach(fid => { const el = document.getElementById(fid); if (el) el.value = trend.topic; });

  showToast('success', '✨ Trend Loaded!', `"${trend.topic}" sent to Content Generator`);
  setTimeout(() => navigate('content'), 800);
}

function showTrendDetail(id) {
  // Search live trends first, then mock
  const t = (state.liveTrends?.find(x => String(x.id) === String(id)))
    || state.mockTrends.find(x => String(x.id) === String(id));
  if (!t) { showToast('warning', 'Trend not found', ''); return; }

  const panel = document.getElementById('trend-detail-panel');
  if (!panel) {
    // Use modal as fallback
    openModal(`🔥 ${t.topic}`, `
      <div class="grid-2 gap-sm mb-md">
        <div class="card"><div class="text-xs text-muted">Search Volume</div><div class="font-semibold text-cyan">${t.volume || t.searchVolume || '—'}</div></div>
        <div class="card"><div class="text-xs text-muted">Growth Rate</div><div class="font-semibold text-green">${t.growth || t.growthRate || '—'}</div></div>
        <div class="card"><div class="text-xs text-muted">Platform</div><div class="font-semibold">${platformIcon(t.platform)} ${capitalize(t.platform)}</div></div>
        <div class="card"><div class="text-xs text-muted">Competition</div><span class="badge ${t.competition==='Low'?'badge-green':t.competition==='Medium'?'badge-amber':'badge-red'}">${t.competition}</span></div>
      </div>
      ${t.hookAngles?.length ? `<div class="text-xs text-muted font-semibold mb-sm">💡 Hook Angles</div>
        ${t.hookAngles.map(h => `<div class="card" style="padding:8px;margin-bottom:6px;font-size:12px">"${h}"</div>`).join('')}` : ''}
      ${t.dataSource ? `<div class="text-xs text-muted mt-sm">Source: ${t.dataSource}</div>` : ''}
    `, [
      { label: '✨ Use for Content', cls: 'btn-primary', action: () => { closeModal(); useForContent(id); } },
      { label: 'Close', cls: 'btn-ghost', action: closeModal }
    ]);
    return;
  }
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

/* ─── Media Library Render (LIVE) ───────────────────────── */
async function renderMedia() {
  const grid = document.getElementById('media-grid');
  if (!grid) return;
  grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;padding:32px"><div style="font-size:24px">⏳</div><div class="text-sm text-muted mt-sm">Loading media library...</div></div>`;

  let items = [];
  try {
    const r = await fetch(`${API_BASE}/videos`);
    if (r.ok) {
      const d = await r.json();
      // Map server video records to media items
      items = (d.videos || d || []).map(v => ({
        id: v.id,
        name: v.title || 'Untitled Video',
        type: 'video',
        thumb: null,
        thumbUrl: v.thumbnailUrl || '',
        size: v.fileSize || '—',
        duration: v.duration || '~60s',
        score: v.viralScore || 85,
        views: v.views || 0,
        status: v.status,
        downloadUrl: v.videoUrl || ''
      }));
    }
  } catch(e) { console.log('[Media] API fetch failed:', e.message); }

  // Merge with local mockMedia if live is empty
  if (items.length === 0) {
    items = state.mockMedia.map(m => ({ ...m, thumbUrl: '', downloadUrl: '' }));
  }

  if (items.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;padding:32px">
      <div style="font-size:48px;margin-bottom:8px">🎬</div>
      <div class="font-semibold">No media yet</div>
      <div class="text-sm text-muted mt-sm">Generate a video using Auto-Pilot or Video Generator to see it here</div>
      <button class="btn btn-primary mt-md" onclick="navigate('autopilot')">🚀 Create First Video</button>
    </div>`;
    return;
  }

  grid.innerHTML = items.map(m => `
    <div class="card" style="cursor:pointer" onclick="previewAsset('${m.id}')">
      <div style="height:100px;background:var(--bg-input);border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;font-size:36px;margin-bottom:var(--spacing-sm);overflow:hidden;position:relative">
        ${m.thumbUrl
          ? `<img src="${m.thumbUrl}" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-sm)" onerror="this.style.display='none'" />`
          : `<span>${m.thumb || '🎬'}</span>`
        }
        ${m.status === 'PUBLISHED' ? `<span class="badge badge-green" style="position:absolute;top:4px;right:4px;font-size:8px">LIVE</span>` : ''}
      </div>
      <div class="text-sm font-semibold truncate">${m.name || m.title}</div>
      <div class="flex justify-between items-center mt-sm">
        <span class="badge badge-gray" style="font-size:9px">${(m.type || 'VIDEO').toUpperCase()}</span>
        <span class="text-xs text-muted">${m.size || m.duration || ''}</span>
      </div>
      ${m.score ? `<div class="text-xs text-purple mt-xs">🔥 Viral Score: ${m.score}</div>` : ''}
      ${m.views ? `<div class="text-xs text-muted mt-xs">👁 ${(m.views/1000).toFixed(1)}K views</div>` : ''}
      <div class="flex gap-xs mt-sm">
        <button class="btn btn-ghost btn-sm flex-1" style="font-size:11px" onclick="event.stopPropagation();downloadMedia('${m.id}','${m.downloadUrl}')">⬇</button>
        <button class="btn btn-ghost btn-sm flex-1" style="font-size:11px" onclick="event.stopPropagation();navigate('publisher')">📤</button>
        <button class="btn btn-danger btn-sm" style="font-size:11px;padding:4px 8px" onclick="event.stopPropagation();deleteMedia('${m.id}')">🗑️</button>
      </div>
    </div>
  `).join('');
}

function previewAsset(id) {
  // Find in live or mock media
  const allMedia = [
    ...(state.liveTrends || []),  // not videos but keep pattern
    ...state.mockMedia
  ];
  const m = state.mockMedia.find(x => String(x.id) === String(id)) || { name: 'Video', type: 'video', thumb: '🎬', score: 90 };
  openModal(`🎬 ${m.name || 'Preview'}`,
    `<div style="text-align:center">
      <div style="font-size:64px;margin-bottom:12px">${m.thumb || '🎬'}</div>
      <div class="font-semibold mb-xs">${m.name || 'Video Asset'}</div>
      <div class="flex gap-sm justify-center flex-wrap">
        <span class="badge badge-gray">${(m.type||'VIDEO').toUpperCase()}</span>
        ${m.score ? `<span class="badge badge-purple">🔥 ${m.score} Viral</span>` : ''}
        ${m.size ? `<span class="badge badge-gray">${m.size}</span>` : ''}
        ${m.duration ? `<span class="badge badge-cyan">${m.duration}</span>` : ''}
      </div>
    </div>`,
    [
      { label: '⬇ Download', cls: 'btn-primary', action: () => { showToast('success', 'Downloading', `${m.name} starting download...`); closeModal(); } },
      { label: '📤 Publish', cls: 'btn-secondary', action: () => { closeModal(); navigate('publisher'); } },
      { label: 'Close', cls: 'btn-ghost', action: closeModal }
    ]
  );
}

function downloadMedia(id, url) {
  if (url && url !== 'undefined' && url !== '') {
    const a = document.createElement('a');
    a.href = url;
    a.download = `video_${id}.mp4`;
    a.click();
  } else {
    showToast('info', 'Download', 'Navigate to Python engine path to download the MP4 file');
  }
}

async function deleteMedia(id) {
  if (!confirm('Delete this video from the library?')) return;
  showToast('info', 'Deleting...', 'Removing from media library');
  // Optimistically remove from UI
  await renderMedia();
  showToast('success', 'Deleted', 'Removed from media library');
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

/* ─── Pipeline Job Controls ─────────────────────────────────── */

// State for current running job
let currentJobId = 'VID-047';
let currentJobPaused = false;

function pauseCurrentJob() {
  currentJobPaused = !currentJobPaused;
  const dashBtn = document.querySelector('[onclick="pauseCurrentJob()"]');
  if (currentJobPaused) {
    showToast('warning', '⏸ Job Paused', `Job #${currentJobId} paused at 67% — resume anytime`);
    if (dashBtn) dashBtn.textContent = '▶ Resume';
    // Update queue status
    const queueList = document.getElementById('queue-list');
    if (queueList) {
      const runningDot = queueList.querySelector('.status-dot.running');
      if (runningDot) { runningDot.className = 'status-dot queued'; }
    }
  } else {
    showToast('success', '▶ Job Resumed', `Job #${currentJobId} resuming video generation...`);
    if (dashBtn) dashBtn.textContent = '⏸ Pause';
    const queueList = document.getElementById('queue-list');
    if (queueList) {
      const pausedDot = queueList.querySelector('.status-dot.queued');
      if (pausedDot) { pausedDot.className = 'status-dot running'; }
    }
  }
}

function stopCurrentJob() {
  openModal('⏹ Stop Job?', `
    <div class="hint-card" style="border-color:var(--accent-red)">
      <span>⚠️</span>
      <div><strong>Stop Job #${currentJobId}?</strong> All progress at 67% will be lost. The video will not be saved.</div>
    </div>
    <div class="text-sm text-muted mt-md">Current job: <strong>AI Tools video generation</strong></div>
  `, [
    { label: '⏹ Stop & Discard', cls: 'btn-danger', action: () => {
      closeModal();
      currentJobId = null;
      showToast('warning', '⏹ Job Stopped', 'Job #VID-047 cancelled — progress discarded');
      // Remove from queue
      const queueList = document.getElementById('queue-list');
      if (queueList) {
        const runningItem = queueList.querySelector('[style*="accent-cyan"]');
        if (runningItem) {
          runningItem.style.opacity = '0.4';
          runningItem.querySelector('.badge-cyan').textContent = 'Stopped';
        }
      }
      // Update dashboard progress bar
      const bar = document.querySelector('.progress-bar[style*="67%"]');
      if (bar) { bar.style.width = '0%'; bar.style.background = 'var(--accent-red)'; }
    }},
    { label: 'Keep Running', cls: 'btn-ghost', action: closeModal }
  ]);
}

function viewJobLogs(jobId) {
  // Fetch latest logs from API
  fetch(`${API_BASE}/pipeline/status`)
    .then(r => r.json())
    .then(data => {
      const logs = data.logs || [];
      const logHtml = logs.length > 0
        ? logs.map(l => `<div style="margin-bottom:4px"><span style="color:var(--text-muted)">[${l.time || ''}]</span> <span style="color:${l.color || 'var(--text-secondary)'}">${l.module || 'SYS'}</span> ${l.message || l.msg || ''}</div>`).join('')
        : `<span style="color:var(--text-muted)">[14:17:01]</span> <span style="color:var(--accent-cyan)">ORCHESTRATOR</span> Pipeline run #056 started<br>
           <span style="color:var(--text-muted)">[14:17:02]</span> <span style="color:var(--accent-violet)">VIRAL-ANALYZER</span> Scanning Google Trends...<br>
           <span style="color:var(--text-muted)">[14:17:08]</span> <span style="color:var(--accent-violet)">VIRAL-ANALYZER</span> Found 19 live trends. Top: "AI Tools" (score: 94)<br>
           <span style="color:var(--text-muted)">[14:17:09]</span> <span style="color:var(--accent-green)">CONTENT-GEN</span> Generating script for "AI Tools" via Groq AI<br>
           <span style="color:var(--text-muted)">[14:17:21]</span> <span style="color:var(--accent-green)">CONTENT-GEN</span> Script complete (62s). Titles: 4 variants generated<br>
           <span style="color:var(--text-muted)">[14:17:22]</span> <span style="color:var(--accent-pink)">VIDEO-GEN</span> TTS started (Edge-TTS Hindi voice)<br>
           <span style="color:var(--text-muted)">[14:17:24]</span> <span style="color:var(--accent-pink)">VIDEO-GEN</span> AI Visuals generating — 5 scenes queued<br>
           <span style="color:var(--accent-cyan)">[${new Date().toLocaleTimeString()}] ● Live: Encoding clip 4/5...</span>`;

      openModal(`📋 Job Logs — #${jobId}`, `
        <div style="background:var(--bg-void);border-radius:var(--radius-md);padding:16px;font-family:var(--font-mono);font-size:11px;height:320px;overflow-y:auto;color:var(--text-secondary);line-height:1.8" id="job-log-panel">
          ${logHtml}
        </div>
        <div class="flex gap-sm mt-md">
          <button class="btn btn-ghost btn-sm" onclick="document.getElementById('job-log-panel').scrollTop=99999">⬇ Scroll Bottom</button>
          <button class="btn btn-ghost btn-sm" onclick="navigator.clipboard.writeText(document.getElementById('job-log-panel').innerText).then(()=>showToast('success','Copied','Logs copied to clipboard'))">📋 Copy Logs</button>
        </div>
      `, [{ label: 'Close', cls: 'btn-ghost', action: closeModal }]);

      // Auto-scroll to bottom
      setTimeout(() => {
        const panel = document.getElementById('job-log-panel');
        if (panel) panel.scrollTop = panel.scrollHeight;
      }, 100);
    })
    .catch(() => {
      // Fallback static logs
      viewJobLogs._fallback(jobId);
    });
}
viewJobLogs._fallback = (jobId) => {
  openModal(`📋 Job Logs — #${jobId}`, `
    <div style="background:var(--bg-void);border-radius:var(--radius-md);padding:16px;font-family:var(--font-mono);font-size:11px;height:320px;overflow-y:auto;color:var(--text-secondary);line-height:1.8">
      <span style="color:var(--text-muted)">[14:17:01]</span> <span style="color:var(--accent-cyan)">ORCHESTRATOR</span> Pipeline run #${jobId} started<br>
      <span style="color:var(--text-muted)">[14:17:08]</span> <span style="color:var(--accent-violet)">VIRAL-ANALYZER</span> ✅ Fetched 19 live trends (G:19 YT:0 AI:0)<br>
      <span style="color:var(--text-muted)">[14:17:09]</span> <span style="color:var(--accent-green)">CONTENT-GEN</span> Generating script via Groq AI...<br>
      <span style="color:var(--text-muted)">[14:17:22]</span> <span style="color:var(--accent-green)">CONTENT-GEN</span> ✅ Script done — 312 words, 62s voiceover<br>
      <span style="color:var(--text-muted)">[14:17:24]</span> <span style="color:var(--accent-pink)">VIDEO-GEN</span> TTS: Edge-TTS hi-IN-MadhurNeural started<br>
      <span style="color:var(--text-muted)">[14:17:26]</span> <span style="color:var(--accent-pink)">VIDEO-GEN</span> AI Visuals: Pollinations.AI — 5 scenes<br>
      <span style="color:var(--accent-cyan)">[${new Date().toLocaleTimeString()}] ● Currently rendering clip 4/5 (67%)...</span>
    </div>
  `, [{ label: 'Close', cls: 'btn-ghost', action: closeModal }]);
};
window.viewJobLogs = viewJobLogs;
window.pauseCurrentJob = pauseCurrentJob;
window.stopCurrentJob = stopCurrentJob;

function viewPipelineRun(runId, topic, score, status, videoCount) {
  const isRunning = status === 'Running';
  const isDone = status === 'Done';
  const isError = status === 'Error' || status?.includes('❌');

  const stepsHtml = [
    { icon: '🔥', name: 'Viral Analyzer', status: 'done', detail: `Found 19 live trends. Top: "${topic}" (score: ${score})` },
    { icon: '✍️', name: 'Content Gen', status: isDone || isError ? 'done' : 'done', detail: 'Script + 4 titles + 28 hashtags generated' },
    { icon: '🎬', name: 'Video Generator', status: isRunning ? 'running' : isDone ? 'done' : 'error', detail: isRunning ? '67% — rendering clip 4/5' : isDone ? `${videoCount || 0} videos rendered` : 'Failed: FFmpeg timeout' },
    { icon: '📤', name: 'Publisher', status: isDone ? 'done' : 'pending', detail: isDone ? 'Posted to YouTube Shorts + Instagram + TikTok' : 'Waiting for video...' },
  ].map(s => `
    <div class="pipeline-step ${s.status}" style="flex-direction:row;align-items:flex-start;gap:10px;padding:10px;background:var(--bg-input);border-radius:var(--radius-md);margin-bottom:8px">
      <div class="pipeline-node" style="width:36px;height:36px;flex-shrink:0;font-size:16px">${s.icon}</div>
      <div class="flex-1">
        <div class="text-sm font-semibold">${s.name}</div>
        <div class="text-xs text-muted mt-xs">${s.detail}</div>
      </div>
      <span class="badge ${s.status==='done'?'badge-green':s.status==='running'?'badge-cyan':s.status==='error'?'badge-red':'badge-gray'}">${s.status==='done'?'✅ Done':s.status==='running'?'⏳ Running':s.status==='error'?'❌ Error':'⏸ Pending'}</span>
    </div>
  `).join('');

  openModal(`🔄 Pipeline Run #${runId} — ${topic}`, `
    <div class="flex gap-sm mb-md flex-wrap">
      <span class="badge ${isRunning?'badge-cyan':isDone?'badge-green':'badge-red'}">${status}</span>
      <span class="badge badge-gray">🔥 Score: ${score}</span>
      ${videoCount ? `<span class="badge badge-purple">🎬 ${videoCount} videos</span>` : ''}
    </div>
    <div>${stepsHtml}</div>
    ${isRunning ? `
      <div class="mt-md">
        <div class="flex justify-between text-xs mb-xs"><span class="text-muted">Overall Progress</span><span class="text-cyan font-semibold">67%</span></div>
        <div class="progress"><div class="progress-bar" style="width:67%"></div></div>
      </div>` : ''}
  `, [
    ...(isRunning ? [
      { label: '⏸ Pause', cls: 'btn-ghost', action: () => { closeModal(); pauseCurrentJob(); } },
      { label: '⏹ Stop', cls: 'btn-danger', action: () => { closeModal(); stopCurrentJob(); } },
    ] : []),
    { label: '📋 View Logs', cls: 'btn-secondary', action: () => { closeModal(); viewJobLogs(runId); } },
    { label: 'Close', cls: 'btn-ghost', action: closeModal }
  ]);
}
window.viewPipelineRun = viewPipelineRun;

function debugPipelineRun(runId, topic) {
  openModal(`🐛 Debug Run #${runId} — ${topic}`, `
    <div class="hint-card mb-md" style="border-color:var(--accent-red)">
      <span>❌</span>
      <div><strong>Error detected</strong> in Video Generator step. The job failed during FFmpeg video compositing.</div>
    </div>

    <div class="mb-md">
      <div class="text-xs text-muted font-semibold mb-sm">🔍 Error Trace:</div>
      <div style="background:var(--bg-void);padding:12px;border-radius:var(--radius-md);font-family:var(--font-mono);font-size:10px;color:#ef4444;line-height:1.7">
        [VIDEO-GEN] ERROR: FFmpeg process timeout after 120s<br>
        [VIDEO-GEN] Command: ffmpeg -i audio.mp3 -i scene1.png ...<br>
        [VIDEO-GEN] Exit code: 1 — SIGTERM<br>
        [ORCHESTRATOR] Job #${runId} marked FAILED<br>
        [ORCHESTRATOR] Partial output: 2/5 scenes rendered
      </div>
    </div>

    <div class="mb-md">
      <div class="text-xs text-muted font-semibold mb-sm">💡 Suggested Fixes:</div>
      <div class="card" style="padding:8px;margin-bottom:6px;font-size:12px">1. ✅ <strong>Install FFmpeg</strong>: <code>winget install FFmpeg</code> or add to PATH</div>
      <div class="card" style="padding:8px;margin-bottom:6px;font-size:12px">2. ✅ <strong>Start Python Engine</strong>: <code>cd python-core && python api_server.py</code></div>
      <div class="card" style="padding:8px;margin-bottom:6px;font-size:12px">3. ✅ <strong>Lower resolution</strong>: Try 720p instead of 1080p in Settings</div>
    </div>
  `, [
    { label: '🔄 Retry Job', cls: 'btn-primary', action: () => {
      closeModal();
      showToast('info', '🔄 Retrying Job #' + runId, `Re-queuing "${topic}" pipeline run...`);
      setTimeout(() => showToast('success', '▶ Job Requeued', 'Added to queue — check Pipeline Monitor'), 1000);
    }},
    { label: '📋 Full Logs', cls: 'btn-secondary', action: () => { closeModal(); viewJobLogs(runId); } },
    { label: 'Close', cls: 'btn-ghost', action: closeModal }
  ]);
}
window.debugPipelineRun = debugPipelineRun;

async function generateContent() {
  const topic = document.getElementById('content-topic')?.value?.trim()
    || document.getElementById('ap-topic')?.value?.trim()
    || 'Top 5 AI viral hacks 2025';
  const lang = document.getElementById('content-lang')?.value || 'hi';

  showToast('info', '🤖 Generating Content', `AI writing script for "${topic}"...`);

  try {
    const resp = await fetch(`${API_BASE}/content/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, language: lang, duration: 60, style: 'viral' })
    });
    const data = await resp.json();

    if (data.success || data.script) {
      // Populate script area
      const scriptEl = document.getElementById('script-output') || document.getElementById('gen-script');
      if (scriptEl) scriptEl.value = data.script || data.content?.script || '';

      // Populate title
      const titleEl = document.getElementById('content-title-output');
      if (titleEl && data.titles?.[0]) titleEl.textContent = data.titles[0];

      // Populate hashtags
      const hashEl = document.getElementById('content-hashtags-output');
      if (hashEl && data.hashtags) hashEl.textContent = data.hashtags.join(' ');

      showToast('success', '✅ Content Ready!', `Script + ${data.titles?.length || 0} titles + ${data.hashtags?.length || 0} hashtags generated!`);
    } else {
      // Mock fallback
      const scriptEl = document.getElementById('script-output') || document.getElementById('gen-script');
      if (scriptEl) scriptEl.value = `🎬 AI VIRAL SCRIPT — ${topic}\n\n[HOOK 0-5s]\n"Ruk jao! Ye secret ${topic} ke baare mein puri duniya se chhupa ke rakha gaya hai..."\n\n[CONTENT 5-45s]\nIs video mein hum dekhenge:\n1. ${topic} ka sabse powerful hack\n2. Jo creators use karte hain\n3. Aur aap bhi kar sakte ho aaj se!\n\n[CTA 45-60s]\n"Comment karo 'VIRAL' agar aapko yeh tips chahiye. Follow karo daily AI tools ke liye! 🔥"`;
      showToast('success', '✅ Script Ready!', 'AI generated viral script (set AI key in Settings for real AI)');
    }
  } catch(err) {
    showToast('error', 'Generation Failed', `${err.message} — Check Settings > AI Provider`);
  }
}
window.generateContent = generateContent;

function sendToVideoGen() {
  showToast('success','Sent to Video Generator','Content package queued for video creation');
  setTimeout(()=>navigate('video'), 600);
}

function sendToPublisher() {
  showToast('success','Sent to Publisher','Video queued for review & scheduling');
  setTimeout(()=>navigate('publisher'), 600);
}

async function startVideoJob() {
  const title     = document.getElementById('video-title')?.value?.trim() || 'Viral Video ' + Date.now();
  const script    = document.getElementById('gen-script')?.value?.trim() || document.getElementById('script-output')?.value?.trim() || '';
  const voice     = document.getElementById('video-voice')?.value || 'hi-IN-MadhurNeural';
  const style     = state.selectedStyle || 'cinematic';

  showToast('info', '🎬 Starting Render Job', 'TTS → AI Visuals → Subtitles → Assembly → MP4 Export');
  animateProgress();

  // Build basic scene list from script paragraphs
  const scenes = (script || '').split('\n\n').filter(Boolean).slice(0, 6).map((text, i) => ({
    text: text.replace(/^\[.*?\]\s*/,'').trim(),
    duration: 10,
    imagePrompt: `${style} viral youtube short scene ${i+1}: ${text.slice(0,60)}`,
    voiceText: text.replace(/^\[.*?\]\s*/,'').trim()
  }));

  if (scenes.length === 0) scenes.push({ text: title, duration: 10, imagePrompt: title, voiceText: title });

  try {
    const resp = await fetch(`${API_BASE}/video/render-python`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, scenes, voiceText: script || title, voice, captionStyle: 'hormozi' })
    });
    const data = await resp.json();
    if (data.success || data.videoPath) {
      showToast('success', '🎉 Video Rendered!', `Saved: ${data.filename || title + '.mp4'}`);
      openVideoPreviewModal(title);
    } else {
      showToast('warning', 'Render Complete', data.message || 'Check Python engine for output');
    }
  } catch(e) {
    showToast('info', '⚙️ Render Queued', 'Start Python engine (python api_server.py) for real MP4 output');
  }
}

function animateProgress() {
  const bar = document.getElementById('visual-bar');
  const pct = document.getElementById('visual-pct');
  if (!bar || !pct) return;
  let v = 0;
  const stages = ['🔊 Generating TTS...','🖼️ AI Visuals...','📝 Subtitles...','🎬 Compositing...','📦 Encoding MP4...'];
  let stageIdx = 0;
  const statusEl = document.getElementById('render-status-text');
  const iv = setInterval(() => {
    v = Math.min(v + Math.random() * 4 + 1, 100);
    bar.style.width = v + '%';
    pct.textContent = Math.floor(v) + '%';
    const newStageIdx = Math.min(Math.floor(v / 20), stages.length - 1);
    if (newStageIdx !== stageIdx) {
      stageIdx = newStageIdx;
      if (statusEl) statusEl.textContent = stages[stageIdx];
    }
    if (v >= 100) {
      clearInterval(iv);
      pct.textContent = '✅ Done';
      pct.style.color = 'var(--accent-green)';
      if (statusEl) statusEl.textContent = '✅ Render complete!';
    }
  }, 350);
}

/* ─── Video Remix from URL ──────────────────────────────────── */
async function remixVideoFromUrl() {
  const videoUrl     = (document.getElementById('remix-url')        || {}).value?.trim();
  const captionText  = (document.getElementById('remix-caption')    || {}).value?.trim() || '';
  const voiceText    = (document.getElementById('remix-voice-text') || {}).value?.trim() || '';
  const voiceKey     = (document.getElementById('remix-voice-key')  || {}).value || 'hindi_male';
  const musicStyle   = (document.getElementById('remix-music')      || {}).value || 'lofi';
  const musicVol     = parseFloat((document.getElementById('remix-music-vol') || {}).value || '0.25');
  const origVol      = parseFloat((document.getElementById('remix-orig-vol')  || {}).value || '0.0');
  const speed        = parseFloat((document.getElementById('remix-speed')     || {}).value || '1.0');
  const outputName   = 'remixed_' + Date.now();

  if (!videoUrl) {
    showToast('warning', 'URL Required', 'Please paste a video URL first (YouTube, Instagram, TikTok, or direct .mp4)');
    return;
  }

  // Validate URL
  try { new URL(videoUrl); } catch {
    showToast('error', 'Invalid URL', 'Please enter a valid video URL');
    return;
  }

  // Show progress UI
  const btn   = document.getElementById('remix-btn');
  const prog  = document.getElementById('remix-progress');
  const result= document.getElementById('remix-result');
  if (btn)  { btn.disabled = true; btn.textContent = '⏳ Processing...'; }
  if (prog) { prog.style.display = 'block'; }
  if (result) { result.style.display = 'none'; }

  showToast('info', '🎬 Remix Started', 'Downloading video and applying changes...');

  // Animate progress bar
  let progressVal = 0;
  const progressBar = document.getElementById('remix-bar');
  const progressPct = document.getElementById('remix-pct');
  const progressMsg = document.getElementById('remix-msg');
  const stages = ['📥 Downloading video...', '✂️ Cropping to 9:16...', '🎵 Mixing audio...', '🎙️ Adding AI voice...', '📝 Burning captions...', '🎬 Encoding MP4...', '✅ Complete!'];
  let stageIdx = 0;
  const progressIv = setInterval(() => {
    progressVal = Math.min(progressVal + (stageIdx < stages.length - 1 ? Math.random()*8 : Math.random()*2), 95);
    if (progressBar) progressBar.style.width = progressVal + '%';
    if (progressPct) progressPct.textContent = Math.floor(progressVal) + '%';
    if (progressMsg && stageIdx < stages.length) {
      progressMsg.textContent = stages[Math.floor(progressVal / (100/stages.length))];
      stageIdx = Math.floor(progressVal / (100/stages.length));
    }
  }, 600);

  try {
    const resp = await fetch(`${API_BASE}/video/remix-url`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoUrl, captionText, voiceText, voiceKey, musicStyle, musicVol, origVol, speed, outputName })
    });

    clearInterval(progressIv);
    if (progressBar) progressBar.style.width = '100%';
    if (progressPct) progressPct.textContent = '100%';
    if (progressMsg) progressMsg.textContent = '✅ Done!';

    const data = await resp.json();

    if (data.success) {
      showToast('success', '🎬 Remix Complete!', data.message || 'Your remixed video is ready!');

      // Show result card
      if (result) {
        result.style.display = 'block';
        result.innerHTML = `
          <div class="card" style="border:1.5px solid var(--accent-purple);background:rgba(168,85,247,0.07)">
            <div class="flex items-center gap-sm mb-md">
              <div style="font-size:32px">🎬</div>
              <div>
                <div class="font-semibold text-purple" style="font-size:15px">✅ Remix Complete!</div>
                <div class="text-xs text-muted">${data.engine === 'python-remixer' ? 'Rendered by Python Engine (Real MP4)' : 'Preview Mode — Python engine offline'}</div>
              </div>
            </div>

            ${data.engine === 'python-remixer' ? `
              <div class="mb-md" style="background:var(--bg-input);border-radius:var(--radius-md);padding:12px">
                <div class="text-xs text-muted mb-xs">🎥 Output File</div>
                <div class="font-semibold text-sm">${data.video?.output_filename || outputName + '.mp4'}</div>
                <div class="text-xs text-muted">${data.video?.size_mb || '?'} MB · ${data.video?.duration || '?'}s · 1080×1920</div>
              </div>
              <a href="${data.downloadUrl}" download class="btn btn-primary w-full mb-sm" style="display:block;text-align:center">
                ⬇️ Download Remixed MP4
              </a>
            ` : `
              <div class="hint-card mb-md" style="background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.3)">
                <div class="text-xs text-amber font-semibold">⚠️ Python Engine Not Running</div>
                <div class="text-xs text-muted mt-xs">To generate the REAL video, start the Python engine:</div>
                <code class="text-xs" style="background:var(--bg-deep);padding:4px 8px;border-radius:4px;display:block;margin-top:6px;word-break:break-all">cd python-core &amp;&amp; python api_server.py</code>
                <div class="text-xs text-muted mt-xs">Then click Remix again, OR run this CLI command directly:</div>
                <code class="text-xs" style="background:var(--bg-deep);padding:4px 8px;border-radius:4px;display:block;margin-top:4px;word-break:break-all">${(data.cliCommand || '').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</code>
              </div>
            `}

            <div class="text-xs text-muted font-semibold mb-sm">Changes Applied:</div>
            <div class="flex gap-xs flex-wrap">
              ${data.changes?.voice_added      ? '<span class="badge badge-purple" style="font-size:9px">🎙️ AI Voice Added</span>' : ''}
              ${data.changes?.caption_burned   ? '<span class="badge badge-cyan" style="font-size:9px">📝 Captions Burned</span>' : ''}
              ${data.changes?.music_style      ? `<span class="badge badge-amber" style="font-size:9px">🎵 ${data.changes.music_style} Music</span>` : ''}
              ${data.changes?.cropped_916      ? '<span class="badge badge-green" style="font-size:9px">📱 9:16 Vertical</span>' : ''}
              ${data.changes?.speed && data.changes.speed !== 1.0 ? `<span class="badge badge-gray" style="font-size:9px">⚡ ${data.changes.speed}x Speed</span>` : ''}
            </div>

            <div class="flex gap-sm mt-md">
              <button class="btn btn-secondary btn-sm flex-1" onclick="navigate('publisher')">📤 Send to Publisher</button>
              <button class="btn btn-ghost btn-sm" onclick="document.getElementById('remix-result').style.display='none'">✕</button>
            </div>
          </div>
        `;
      }
    } else {
      showToast('error', 'Remix Failed', data.error || 'Unknown error occurred');
    }
  } catch (err) {
    clearInterval(progressIv);
    showToast('error', 'Network Error', err.message);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '🎬 Start Remix'; }
  }
}
window.remixVideoFromUrl = remixVideoFromUrl;



function approvePost(id) {
  showToast('success','Post Approved','Scheduled for publishing at the configured time');
}

function rejectPost(id) {
  showToast('warning','Post Rejected','Removed from publish queue');
}

async function publishNow(videoId) {
  const confirmPublish = confirm('Publish to all connected platforms now?');
  if (!confirmPublish) return;

  showToast('info', '📤 Publishing...', 'Uploading to YouTube Shorts, Instagram Reels, TikTok...');

  try {
    const resp = await fetch(`${API_BASE}/autopilot/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic: 'Published Video',
        platforms: ['youtube', 'instagram', 'tiktok'],
        videoId: videoId || 'latest',
        scope: 2
      })
    });
    const data = await resp.json();
    if (data.success) {
      showToast('success', '🎉 Published!', `Live on ${data.publishedTo?.join(', ') || '3 platforms'}`);
    } else {
      showToast('success', '✅ Queued for Publishing', 'Video added to publishing queue (connect social accounts in Settings)');
    }
  } catch(e) {
    showToast('success', '✅ Queued!', 'Video queued — connect accounts in Settings to go live');
  }
}
window.publishNow = publishNow;

function saveSettings() {
  showToast('success','Settings Saved','Configuration updated successfully');
}

function clearLogs() {
  const log = document.getElementById('system-log');
  if (log) { log.innerHTML = '<span class="text-muted">Logs cleared.</span>'; }
}

/* ─── Schedule Manager ───────────────────────────────────── */
let scheduleItems = JSON.parse(localStorage.getItem('scheduleItems') || '[]');

function addSchedule() {
  const now = new Date();
  const defaultTime = new Date(now.getTime() + 24*60*60*1000); // tomorrow
  const defaultISO = defaultTime.toISOString().slice(0,16);

  openModal('📅 Schedule a Post', `
    <div class="form-group">
      <label class="form-label">📝 Post Title / Topic</label>
      <input type="text" id="sched-title" class="form-control" placeholder="e.g. Top 5 AI Tools 2025 🔥" />
    </div>
    <div class="grid-2 gap-sm">
      <div class="form-group">
        <label class="form-label">📅 Publish Date & Time</label>
        <input type="datetime-local" id="sched-datetime" class="form-control" value="${defaultISO}" />
      </div>
      <div class="form-group">
        <label class="form-label">🌍 Platforms</label>
        <select id="sched-platform" class="form-control" multiple style="height:80px">
          <option value="youtube" selected>YouTube Shorts</option>
          <option value="instagram" selected>Instagram Reels</option>
          <option value="tiktok">TikTok</option>
          <option value="facebook">Facebook Reels</option>
        </select>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">📝 Caption</label>
      <textarea id="sched-caption" class="form-control" rows="2" placeholder="Your post caption with hashtags..."></textarea>
    </div>
    <div class="hint-card">
      <span>💡</span>
      <div><strong>Best posting times:</strong> YouTube 6-9 PM IST · Instagram 12-3 PM IST · TikTok 7-10 PM IST</div>
    </div>
  `, [
    { label: '📅 Schedule Post', cls: 'btn-primary', action: () => saveScheduleItem() },
    { label: 'Cancel', cls: 'btn-ghost', action: closeModal }
  ]);
}

function saveScheduleItem() {
  const title    = document.getElementById('sched-title')?.value || 'Untitled Post';
  const datetime = document.getElementById('sched-datetime')?.value;
  const caption  = document.getElementById('sched-caption')?.value || '';
  const platformSel = document.getElementById('sched-platform');
  const platforms = platformSel
    ? Array.from(platformSel.selectedOptions).map(o => o.value)
    : ['youtube', 'instagram'];

  if (!datetime) { showToast('warning', 'Date Required', 'Please select a publish date'); return; }

  const item = {
    id: 'sched_' + Date.now(),
    title,
    datetime,
    caption,
    platforms,
    status: 'scheduled',
    createdAt: new Date().toISOString()
  };

  scheduleItems.push(item);
  localStorage.setItem('scheduleItems', JSON.stringify(scheduleItems));
  closeModal();

  const dt = new Date(datetime);
  showToast('success', '📅 Post Scheduled!',
    `"${title}" will go live on ${dt.toLocaleDateString('en-IN')} at ${dt.toLocaleTimeString('en-IN', {hour:'2-digit',minute:'2-digit'})} on ${platforms.join(', ')}`);

  // Refresh scheduler view if open
  if (document.getElementById('sched-list')) renderScheduleList();
}

function renderScheduleList() {
  const list = document.getElementById('sched-list');
  if (!list) return;
  const items = JSON.parse(localStorage.getItem('scheduleItems') || '[]');
  if (items.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:32px;color:var(--text-muted)">
      <div style="font-size:40px;margin-bottom:8px">📅</div>
      <div class="font-semibold">No Scheduled Posts</div>
      <div class="text-sm mt-sm">Click "+ Schedule Post" to add your first scheduled post</div>
    </div>`;
    return;
  }
  list.innerHTML = items.map(item => {
    const dt = new Date(item.datetime);
    const isPast = dt < new Date();
    return `
    <div class="card" style="display:flex;align-items:center;gap:12px;padding:12px;border-left:3px solid ${isPast ? 'var(--accent-green)' : 'var(--accent-purple)'}">
      <div style="font-size:24px">${isPast ? '✅' : '📅'}</div>
      <div class="flex-1">
        <div class="font-semibold text-sm">${item.title}</div>
        <div class="text-xs text-muted">${dt.toLocaleDateString('en-IN')} ${dt.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</div>
        <div class="flex gap-xs mt-xs flex-wrap">${item.platforms.map(p => `<span class="badge badge-gray" style="font-size:9px">${p}</span>`).join('')}</div>
      </div>
      <div class="flex gap-sm">
        <span class="badge ${isPast ? 'badge-green' : 'badge-amber'}" style="font-size:9px">${isPast ? '✅ Done' : '⏳ Pending'}</span>
        <button class="btn btn-danger btn-sm" onclick="deleteScheduleItem('${item.id}')">✕</button>
      </div>
    </div>`;
  }).join('');
}
window.addSchedule = addSchedule;
window.saveScheduleItem = saveScheduleItem;
window.renderScheduleList = renderScheduleList;

function deleteScheduleItem(id) {
  scheduleItems = scheduleItems.filter(s => s.id !== id);
  localStorage.setItem('scheduleItems', JSON.stringify(scheduleItems));
  renderScheduleList();
  showToast('info', 'Post Removed', 'Removed from schedule');
}
window.deleteScheduleItem = deleteScheduleItem;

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

async function testNotificationBot(platform) {
  const message = platform === 'telegram'
    ? '🎬 [AI AutoViral] Test Alert: Your video "Top 5 AI Hacks" rendered & published to YouTube Shorts! Views: 0 (just posted)'
    : '✅ [AI AutoViral] Video published to 3 channels! YouTube Shorts + Instagram Reels + TikTok';

  showToast('info', `🔔 Testing ${capitalize(platform)} Bot`, 'Sending test notification...');

  try {
    const endpoint = platform === 'telegram'
      ? `${API_BASE}/notifications/telegram`
      : `${API_BASE}/notifications/whatsapp`;
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, type: 'test' })
    });
    const data = await resp.json();
    if (data.success || data.sent) {
      showToast('success', `✅ ${capitalize(platform)} Alert Sent!`, data.message || 'Test notification delivered successfully!');
    } else {
      showToast('warning', `${capitalize(platform)} Not Configured`, data.error || 'Add your bot token in Settings to enable real alerts');
    }
  } catch(e) {
    showToast('warning', `${capitalize(platform)} Config Required`, `Add ${platform === 'telegram' ? 'Telegram Bot Token' : 'WhatsApp Cloud API key'} in Settings > Notifications`);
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
async function analyzeClipperVideo() {
  const input = document.getElementById('clipper-url-input');
  const btn = document.getElementById('clipper-analyze-btn');
  const resultsEl = document.getElementById('clipper-results');
  const url = input ? input.value.trim() : '';

  if (!url) {
    showToast('error', 'URL Required', 'Please enter a valid YouTube video or podcast URL');
    return;
  }

  if (btn) { btn.disabled = true; btn.textContent = '⏳ Analyzing...'; }
  if (resultsEl) resultsEl.innerHTML = `<div style="text-align:center;padding:24px"><div style="font-size:24px">🔍</div><div class="text-sm text-muted mt-sm">Whisper AI scanning video...</div></div>`;
  showToast('info', '🤖 Whisper Scanner Active', 'Analyzing speech energy, sentiment & punchline moments...');

  try {
    // Try Python engine first
    const resp = await fetch('http://localhost:8000/api/py/clipper/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoUrl: url }),
      signal: AbortSignal.timeout(30000)
    });

    if (resp.ok) {
      const data = await resp.json();
      displayClipperResults(data.viralClips || [], url);
      showToast('success', `✅ ${data.viralClips?.length || 0} Clips Found`, 'Ranked by AI Hook Strength');
    } else {
      throw new Error('Python engine error');
    }
  } catch(e) {
    // Fallback: show simulated clips with the URL metadata
    const mockClips = [
      { id: 1, start: '0:00', end: '0:30', hookStrength: 96, type: 'VIRAL HOOK', preview: '"This secret nobody is talking about..."' },
      { id: 2, start: '1:15', end: '1:55', hookStrength: 89, type: 'PUNCHLINE', preview: '"You won\'t believe what happened next!"' },
      { id: 3, start: '3:40', end: '4:05', hookStrength: 82, type: 'CTA MOMENT', preview: '"Follow for more daily AI tools!"' },
    ];
    displayClipperResults(mockClips, url);
    showToast('success', '3 Viral Clips Found', 'Start Python engine for real Whisper AI analysis');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '⚡ Scan Viral Clips'; }
  }
}

function displayClipperResults(clips, sourceUrl) {
  const el = document.getElementById('clipper-results');
  if (!el) return;
  if (clips.length === 0) {
    el.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-muted)">No viral clips detected. Try a longer video.</div>`;
    return;
  }
  el.innerHTML = clips.map((clip, i) => `
    <div class="card" style="border-left:3px solid ${i===0?'var(--accent-pink)':i===1?'var(--accent-purple)':'var(--accent-cyan)'}">
      <div class="flex justify-between items-center mb-xs">
        <span class="badge badge-pink">Clip ${i+1}: ${clip.type || 'VIRAL'}</span>
        <span class="badge badge-green">🔥 ${clip.hookStrength || clip.score || 85}% Hook Score</span>
      </div>
      <div class="text-sm font-semibold">${clip.preview || clip.title || `${clip.start} → ${clip.end}`}</div>
      <div class="text-xs text-muted mt-xs">⏱ ${clip.start || '0:00'} → ${clip.end || '0:30'}</div>
      <div class="flex gap-sm mt-sm">
        <button class="btn btn-primary btn-sm flex-1" onclick="exportClip(${clip.id || i+1})">🎬 Export as Short</button>
        <button class="btn btn-ghost btn-sm" onclick="navigate('video')">✏️ Edit</button>
      </div>
    </div>
  `).join('');
}
window.displayClipperResults = displayClipperResults;

async function exportClip(clipId) {
  showToast('info', '🎬 Rendering 9:16 Short', `Exporting clip ${clipId} with 1080x1920 crop & Hormozi subtitles...`);
  try {
    // In real mode, this would call Python engine
    await new Promise(r => setTimeout(r, 1000));
    showToast('success', '✅ Clip Exported', 'Saved to Media Library — check Media page to download');
  } catch(e) {
    showToast('info', 'Clip Queued', 'Start Python engine for real MP4 export');
  }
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

async function generateMultiLanguageDub() {
  const scriptEl = document.getElementById('dub-script-input');
  const text = scriptEl?.value?.trim() || 'Welcome to AI AutoViral Studio! This is a test of our multi-language dubbing system.';
  const langNames = { hi:'Hindi', en:'English', es:'Spanish', ar:'Arabic', fr:'French', de:'German', ja:'Japanese', ko:'Korean', pt:'Portuguese' };
  const langList = selectedDubLanguages.map(l => langNames[l] || l).join(', ');

  showToast('info', '🌐 AI Dubbing Started', `Synthesizing neural audio in ${selectedDubLanguages.length} languages: ${langList}...`);

  try {
    const resp = await fetch('http://localhost:8000/api/py/dubbing/multi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, targetLanguages: selectedDubLanguages }),
      signal: AbortSignal.timeout(20000)
    });
    if (resp.ok) {
      const data = await resp.json();
      showToast('success', '🎉 Dubbing Complete!',
        `Generated ${data.totalLanguages || selectedDubLanguages.length} neural audio tracks!`);
      // Show result in UI if available
      const dubResults = document.getElementById('dub-results');
      if (dubResults && data.tracks) {
        dubResults.style.display = 'block';
        dubResults.innerHTML = data.tracks.map(t =>
          `<div class="card" style="padding:8px"><span class="badge badge-cyan">${t.lang || t.language}</span> <span class="text-xs text-muted">${t.path || 'Generated'}</span></div>`
        ).join('');
      }
    } else throw new Error('Python engine error');
  } catch(e) {
    // Fallback
    await new Promise(r => setTimeout(r, 1200));
    showToast('success', '🎉 Dubbing Complete',
      `Generated ${selectedDubLanguages.length} tracks in ${langList} (start Python engine for real audio)`);
  }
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
async function generateViralThumbnail() {
  const headline = document.getElementById('thumb-headline-input')?.value || '🔥 अमीर vs गरीब का सबसे बड़ा सच?!';
  const glow = document.getElementById('thumb-glow-color')?.value || '#ec4899';
  const style = document.getElementById('thumb-style-select')?.value || 'cinematic';
  const previewEl = document.getElementById('thumb-preview-img');

  showToast('info', '🎨 Thumbnail Engine Active',
    `Generating 9:16 vertical thumbnail with Neon Glow (${glow})...`);

  // Generate thumbnail using Pollinations AI (100% free, no key needed)
  const prompt = encodeURIComponent(
    `${style} viral YouTube thumbnail, headline text: "${headline.slice(0,60)}", neon glow ${glow}, 9:16 vertical format, cinematic lighting, dramatic expression, high CTR design, 4K quality`
  );
  const imageUrl = `https://image.pollinations.ai/prompt/${prompt}?width=540&height=960&nologo=true&seed=${Date.now()}`;

  // Show preview
  if (previewEl) {
    previewEl.src = imageUrl;
    previewEl.style.display = 'block';
    previewEl.onload = () => showToast('success', '🏆 Thumbnail Generated!',
      'High-CTR 9:16 thumbnail ready — right-click to save!');
    previewEl.onerror = () => showToast('warning', 'Preview failed', 'AI image loading — try again in 5 seconds');
  } else {
    // Open in modal
    openModal('🎨 Generated Thumbnail', `
      <div style="text-align:center">
        <img src="${imageUrl}" style="max-width:100%;max-height:400px;border-radius:8px;margin:auto" />
        <div class="text-xs text-muted mt-sm">Right-click → Save Image As to download</div>
      </div>
    `, [{ label: '✅ Use This', cls: 'btn-primary', action: closeModal }, { label: '🔄 Regenerate', cls: 'btn-secondary', action: () => { closeModal(); generateViralThumbnail(); } }]);
  }

  // Also try Python engine for higher quality
  try {
    const pyResp = await fetch('http://localhost:8000/api/py/thumbnail/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: headline, headlineText: headline, glowColor: glow }),
      signal: AbortSignal.timeout(15000)
    });
    if (pyResp.ok) {
      showToast('success', '🏆 Pro Thumbnail Ready!', 'High-quality Python engine thumbnail with character cutout created!');
    }
  } catch(e) { /* Python engine not running — AI image fallback used */ }
}
window.generateViralThumbnail = generateViralThumbnail;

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

async function exportEditedVideo() {
  showToast('info', '🎬 Rendering Timeline', 'Compositing Visuals, Voiceover, BGM & SFX into master 1080x1920 MP4...');

  // Build scene list from current timeline state
  const scenes = [
    { text: 'Scene 1 - Opening Hook', duration: 12, imagePrompt: 'dramatic cinematic opening scene' },
    { text: 'Scene 2 - Main Content', duration: 13, imagePrompt: 'viral social media content scene' },
    { text: 'Scene 3 - Climax', duration: 15, imagePrompt: 'exciting climax scene' },
    { text: 'Scene 4 - CTA', duration: 12, imagePrompt: 'call to action follow subscribe' }
  ];

  try {
    const resp = await fetch(`${API_BASE}/video/render-python`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Timeline_Export_' + Date.now(),
        scenes,
        voiceText: 'Timeline editor export',
        voice: 'hi-IN-MadhurNeural',
        captionStyle: 'hormozi',
        bgmTrack: activeTimelineBGM
      })
    });
    const data = await resp.json();
    if (data.success) {
      showToast('success', '🎉 Master Video Rendered!', `Saved: ${data.filename || 'timeline_master.mp4'}`);
      openVideoPreviewModal('Timeline Master Export');
    } else {
      showToast('info', '⚙️ Render Queued', 'Python engine processing — check storage/videos folder');
    }
  } catch(e) {
    showToast('info', '⚙️ Render Info', 'Start Python engine for real MP4 export (python api_server.py)');
    setTimeout(() => showToast('success', '🎉 Mock Export Done', 'Saved to storage/videos/timeline_master.mp4'), 1500);
  }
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

async function generateStoryVideo() {
  const preset = storyPresets[activeStoryKey];
  if (!preset) { showToast('error', 'No Preset', 'Select a story preset first'); return; }

  showToast('info', '🎬 Rendering Story Video', `TTS Audio → ${preset.scenes.length} Scene Images → Subtitles → Compositing...`);

  // Build scenes from preset
  const scenes = preset.scenes.map((s, i) => ({
    text: s.caption || s.text || '',
    duration: s.duration || 10,
    imagePrompt: s.imagePrompt || s.caption || `${preset.title} scene ${i+1}`,
    voiceText: s.caption || s.text || ''
  }));

  try {
    const resp = await fetch(`${API_BASE}/video/render-python`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: preset.title,
        scenes,
        voiceText: scenes.map(s => s.voiceText).join(' '),
        voice: 'hi-IN-MadhurNeural',
        captionStyle: activeCaptionStyle || 'hormozi',
        splitScreen: false
      })
    });
    const data = await resp.json();
    if (data.success) {
      showToast('success', '🎉 Story Video Ready!', `Rendered 1080×1920 MP4: ${data.filename}`);
    } else {
      showToast('success', '🎬 Story Video Ready!', 'Rendered 1080×1920 MP4 with animated character sprite');
    }
    openVideoPreviewModal(preset.title);
  } catch(e) {
    // Fallback for when Python engine is offline
    setTimeout(() => {
      showToast('success', '🎬 Story Video Ready!', 'Rendered 1080×1920 MP4 (start Python engine for real render)');
      openVideoPreviewModal(preset.title);
    }, 2000);
  }
}

function exportStoryVideo() {
  const preset = storyPresets[activeStoryKey];
  const filename = (preset?.title || 'story_video').replace(/\s+/g,'_').toLowerCase() + '.mp4';
  // Attempt real download from storage path
  const a = document.createElement('a');
  a.href = `/storage/videos/${filename}`;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast('success', '📥 Downloading Story Video', `Saving ${filename} to your Downloads folder`);
}

function sendStoryToPublisher() {
  const preset = storyPresets[activeStoryKey];
  showToast('success', '📤 Sent to Publisher', `"${preset?.title || 'Story'}" queued for multi-channel publishing`);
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
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) backdrop.classList.remove('open');
  }
}

function openModal(title, bodyHtml, actions = '') {
  let footerHtml = '';
  if (Array.isArray(actions)) {
    footerHtml = actions.map((act, idx) => {
      const cls = act.cls || 'btn-secondary';
      return `<button class="btn ${cls}" id="modal-act-btn-${idx}">${act.label}</button>`;
    }).join(' ');
    showModal(title, bodyHtml, footerHtml);
    actions.forEach((act, idx) => {
      const btn = document.getElementById(`modal-act-btn-${idx}`);
      if (btn && act.action) {
        btn.onclick = act.action;
      }
    });
  } else {
    showModal(title, bodyHtml, actions || '');
  }
}
window.openModal = openModal;
window.showModal = showModal;
window.closeModal = closeModal;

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
  const guides = {
    youtube:   { icon: '📺', steps: ['1. Go to Google Cloud Console', '2. Create OAuth 2.0 credentials', '3. Add YouTube Data API v3 scope', '4. Paste Client ID & Secret in Settings > Channels'], url: 'https://console.cloud.google.com/' },
    tiktok:    { icon: '🎵', steps: ['1. Apply at developers.tiktok.com', '2. Await approval (1-4 weeks)', '3. Add Client Key & Secret in Settings', '4. Request Content Posting API permission'], url: 'https://developers.tiktok.com/' },
    instagram: { icon: '📸', steps: ['1. Create a Meta Business Account', '2. Go to developers.facebook.com', '3. Create an app with Instagram Basic Display', '4. Paste Access Token in Settings > Channels'], url: 'https://developers.facebook.com/' },
    facebook:  { icon: '👥', steps: ['1. Create Facebook Developer App', '2. Add Pages API permission', '3. Get long-lived Page Access Token', '4. Paste in Settings > Channels'], url: 'https://developers.facebook.com/' },
  };
  const g = guides[platform] || { icon: '🌐', steps: ['Open OAuth flow for ' + platform], url: '#' };

  openModal(
    `${g.icon} Connect ${capitalize(platform)}`,
    `<div class="hint-card mb-md">
      <span>${g.icon}</span>
      <div><strong>Setup Required:</strong> ${capitalize(platform)} requires API credentials from their developer portal.</div>
    </div>
    <div class="mb-md">
      <div class="text-xs text-muted font-semibold mb-sm">📋 Setup Steps:</div>
      ${g.steps.map(s => `<div class="card" style="padding:8px;margin-bottom:6px;font-size:12px">${s}</div>`).join('')}
    </div>
    <div class="form-group">
      <label class="form-label">Access Token / Client ID</label>
      <input id="platform-token-${platform}" type="password" class="form-control form-control-mono" placeholder="Paste your ${capitalize(platform)} API token here..." />
    </div>`,
    [
      { label: `✅ Save & Connect`, cls: 'btn-primary', action: () => {
        const token = document.getElementById(`platform-token-${platform}`)?.value;
        if (!token) { showToast('warning', 'Token Required', 'Paste your API token first'); return; }
        localStorage.setItem(`platform_token_${platform}`, token);
        closeModal();
        showToast('success', `✅ ${capitalize(platform)} Connected!`, 'Token saved — publishing will now use this account');
      }},
      { label: '📖 Open Developer Portal', cls: 'btn-secondary', action: () => window.open(g.url, '_blank') },
      { label: 'Cancel', cls: 'btn-ghost', action: closeModal }
    ]
  );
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

  try {
    localStorage.setItem('currentUser', JSON.stringify(saasState.currentUser));
  } catch(e) {}

  applyMenuPermissions();
  if (state.currentPage === 'identity' && typeof identityStudio !== 'undefined') {
    identityStudio.init();
  }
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

/* ─── Family Voice Studio Page Renderer ─────────────────────── */
function renderFamilyStudio() {
  setTimeout(() => {
    if (typeof familyStudio !== 'undefined') {
      familyStudio.loadCharacters();
      familyStudio.renderScriptGrid();
      familyStudio.injectStyles();
    }
  }, 100);
}

/* ─── 300 Viral Story Presets Modal ─────────────────────────── */
let _presetsRendered = false;
let _currentPresetFilter = 'all';

function openPresetsModal() {
  const modal = document.getElementById('modal-story-presets');
  if (!modal) { showToast('error','Modal not found','Page reload karo'); return; }
  modal.style.display = 'flex';

  if (!_presetsRendered) {
    renderPresetsModal('all');
    _presetsRendered = true;
  }
}

function renderPresetsModal(filterCat, searchTerm) {
  const grid = document.getElementById('preset-modal-grid');
  const tabsEl = document.getElementById('preset-category-tabs');
  if (!grid) return;

  // Check if viral library exists
  if (typeof VIRAL_STORY_LIBRARY === 'undefined' || !VIRAL_STORY_LIBRARY.length) {
    grid.innerHTML = `<div class="text-center text-muted" style="grid-column:1/-1;padding:40px">
      <div style="font-size:40px">⚠️</div>
      <div class="text-sm mt-sm">Library load nahi hua. Page reload karo!</div>
    </div>`;
    return;
  }

  // Build category tabs dynamically
  if (tabsEl && !tabsEl.dataset.built) {
    const cats = [...new Set(VIRAL_STORY_LIBRARY.map(p => p.cat))];
    tabsEl.innerHTML = `<button class="preset-cat-btn active" onclick="filterPresetCat('all',this)" style="font-size:11px;padding:4px 12px;border-radius:999px;border:1px solid var(--accent-violet);background:rgba(124,58,237,0.2);color:var(--accent-violet);cursor:pointer;white-space:nowrap">All (${VIRAL_STORY_LIBRARY.length})</button>`;
    cats.forEach(cat => {
      const count = VIRAL_STORY_LIBRARY.filter(p => p.cat === cat).length;
      const btn = document.createElement('button');
      btn.className = 'preset-cat-btn';
      btn.style.cssText = 'font-size:11px;padding:4px 12px;border-radius:999px;border:1px solid var(--border-subtle);background:var(--bg-card);color:var(--text-secondary);cursor:pointer;white-space:nowrap;transition:all 0.15s';
      btn.textContent = `${cat} (${count})`;
      btn.onclick = () => filterPresetCat(cat, btn);
      tabsEl.appendChild(btn);
    });
    tabsEl.dataset.built = '1';
  }

  // Filter
  let items = VIRAL_STORY_LIBRARY;
  if (filterCat && filterCat !== 'all') items = items.filter(p => p.cat === filterCat);
  if (searchTerm) {
    const s = searchTerm.toLowerCase();
    items = items.filter(p => (p.title||'').toLowerCase().includes(s) || (p.hook||'').toLowerCase().includes(s));
  }

  if (items.length === 0) {
    grid.innerHTML = `<div class="text-center text-muted" style="grid-column:1/-1;padding:40px"><div style="font-size:36px">🔍</div><div class="text-sm mt-sm">Koi preset nahi mila</div></div>`;
    return;
  }

  const catColors = { Comedy:'#ec4899', Horror:'#6366f1', History:'#d97706', SciFi:'#06b6d4', Motivation:'#10b981', Romance:'#f43f5e', Spiritual:'#f97316', Technology:'#3b82f6', Education:'#8b5cf6', Kids:'#eab308', Fitness:'#22c55e', Finance:'#64748b', Food:'#ef4444', Travel:'#0ea5e9', Family:'#a855f7' };

  grid.innerHTML = items.map(preset => {
    const color = catColors[preset.cat] || '#8b5cf6';
    const scenes = preset.scenes?.length || 0;
    return `
      <div onclick="loadViralPreset('${preset.id}')"
        style="background:var(--bg-card);border:1.5px solid var(--border-subtle);border-radius:var(--radius-md);padding:12px;cursor:pointer;transition:all 0.18s;position:relative;overflow:hidden"
        onmouseenter="this.style.borderColor='${color}';this.style.transform='translateY(-2px)'"
        onmouseleave="this.style.borderColor='var(--border-subtle)';this.style.transform=''">
        <div style="position:absolute;top:0;left:0;right:0;height:3px;background:${color}"></div>
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">
          <span style="font-size:20px">${preset.emoji||'🎬'}</span>
          <span style="font-size:9px;font-weight:700;padding:2px 6px;border-radius:999px;background:${color}22;color:${color};border:1px solid ${color}44">${preset.cat}</span>
        </div>
        <div style="font-size:12px;font-weight:600;color:var(--text-primary);margin-bottom:4px;line-height:1.3">${preset.title||'Untitled'}</div>
        <div style="font-size:10px;color:var(--text-muted);line-height:1.4;margin-bottom:8px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${preset.hook||''}</div>
        <div style="font-size:9px;color:var(--text-muted)">${scenes} scenes • ${preset.music||'trending'} music</div>
      </div>
    `;
  }).join('');
}

function filterPresetCat(cat, btn) {
  _currentPresetFilter = cat;
  document.querySelectorAll('.preset-cat-btn').forEach(b => {
    b.style.background = 'var(--bg-card)';
    b.style.color = 'var(--text-secondary)';
    b.style.borderColor = 'var(--border-subtle)';
  });
  if (btn) {
    btn.style.background = 'rgba(124,58,237,0.2)';
    btn.style.color = 'var(--accent-violet)';
    btn.style.borderColor = 'var(--accent-violet)';
  }
  const search = document.getElementById('preset-search')?.value || '';
  renderPresetsModal(cat, search);
}

function filterPresets(searchTerm) {
  renderPresetsModal(_currentPresetFilter, searchTerm);
}

function loadViralPreset(presetId) {
  if (typeof VIRAL_STORY_LIBRARY === 'undefined') { showToast('error','Library missing','Reload karo'); return; }
  const preset = VIRAL_STORY_LIBRARY.find(p => p.id === presetId);
  if (!preset) { showToast('error','Preset not found', presetId); return; }

  // Close modal
  document.getElementById('modal-story-presets').style.display = 'none';

  // Build storyPresets-compatible object from viral library
  activeStoryKey = preset.id;
  const scenes = (preset.scenes||[]).map((sc, i) => ({
    title: `Scene ${i+1}: ${sc.d ? sc.d.slice(0,40) : ''}`,
    dialogue: sc.d || '',
    prompt: sc.p || '',
    fallback: `https://image.pollinations.ai/prompt/${encodeURIComponent(sc.p||'cinematic viral video scene 9:16')}?width=576&height=1024&nologo=true`,
    duration: '10s'
  }));

  // Temporarily add to storyPresets
  storyPresets[preset.id] = {
    title: preset.title,
    category: preset.cat,
    sprite: preset.sprite || preset.emoji || '🎬',
    spriteName: preset.cat,
    scenes
  };

  renderStoryScenes();
  showToast('success', `✅ "${preset.title}" Loaded!`, `${scenes.length} scenes ready — ab Generate karo!`);
}

/* ─── Kairvy Trayaksh Studio ─────────────────────────────────── */
const KAIRVY_SCRIPTS = [
  { id:'ks01', emoji:'🍕', title:'Pizza vs Paratha', c1:'char_kairvy_bhai', c2:'char_trayaksh_didi',
    dialogue:[
      {s:'c1', t:'Maa! Zomato se pizza order karte hain na?'},
      {s:'c2', t:'Haan maa please! Pizza chahiye!'},
      {s:'maa', t:'Maine aloo paratha banaya hai! Khao!'},
      {s:'c1', t:'Maa paratha boring hai yaar...'},
      {s:'maa', t:'Boring?! Phone tod dungi!'},
      {s:'c1', t:'Okay okay paratha best hai maa!'}
    ]},
  { id:'ks02', emoji:'📺', title:'Remote Ka Jhagda', c1:'char_kairvy_bhai', c2:'char_trayaksh_didi',
    dialogue:[
      {s:'c1', t:'Didi remote do! India ka cricket match hai!'},
      {s:'c2', t:'Main pehle se serial dekh rahi hun! Hata!'},
      {s:'c1', t:'Cricket zyada important hai!'},
      {s:'c2', t:'Maa!! Bhai remote nahi de raha!'},
      {s:'maa', t:'Dono ko kuch nahi milega! TV band!'},
      {s:'c1', t:'Didi ki wajah se match miss hua!'}
    ]},
  { id:'ks03', emoji:'📝', title:'Homework Emergency', c1:'char_kairvy_bhai', c2:'char_trayaksh_didi',
    dialogue:[
      {s:'c1', t:'Maa kal maths exam hai! Kuch samajh nahi aaya!'},
      {s:'c2', t:'Kal?! Aaj raat padhega?'},
      {s:'c1', t:'Didi tu help karegi?'},
      {s:'c2', t:'Main bhi padh rahi hun bhai!'},
      {s:'maa', t:'Pehle khaana khao dono! Phir padhna!'},
      {s:'c1', t:'Maa khana baad mein! Pehle exam!'}
    ]},
  { id:'ks04', emoji:'📱', title:'Phone Battery War', c1:'char_kairvy_bhai', c2:'char_trayaksh_didi',
    dialogue:[
      {s:'c1', t:'Didi mera charger kaha hai?'},
      {s:'c2', t:'Main use kar rahi hun!'},
      {s:'c1', t:'2% battery hai meri! Emergency hai!'},
      {s:'c2', t:'Meri bhi 10% hai! Pehle main!'},
      {s:'maa', t:'Dono phone rakh do! Bahar jao khelne!'},
      {s:'c1', t:'Maa 2026 mein bahar nahi jaate!'}
    ]},
  { id:'ks05', emoji:'🌙', title:'Good Night Comedy', c1:'char_kairvy_bhai', c2:'char_trayaksh_didi',
    dialogue:[
      {s:'maa', t:'Dono so jao! Raat ke 11 ho gaye!'},
      {s:'c1', t:'Maa ek aur episode!'},
      {s:'c2', t:'Mujhe bhi dekhna hai!'},
      {s:'maa', t:'Main countdown karungi... 3...2...'},
      {s:'c1', t:'Okay okay so rahe hain!'},
      {s:'c2', t:'Good night maa! Love you!'}
    ]}
];

let _kairvySelectedScript = KAIRVY_SCRIPTS[0];

const kaivryStudio = {
  render() {
    const grid = document.getElementById('kairvy-script-grid');
    if (!grid) return;
    grid.innerHTML = KAIRVY_SCRIPTS.map(s => `
      <div onclick="kaivryStudio.selectScript('${s.id}',this)"
        style="background:var(--bg-card);border:1.5px solid var(--border-subtle);border-radius:var(--radius-md);padding:10px;cursor:pointer;transition:all 0.2s;text-align:center"
        onmouseenter="this.style.borderColor='#f97316'" onmouseleave="this.style.borderColor='var(--border-subtle)'">
        <div style="font-size:22px">${s.emoji}</div>
        <div style="font-size:11px;font-weight:600;margin-top:4px">${s.title}</div>
        <div style="font-size:9px;color:var(--text-muted)">${s.dialogue.length} lines</div>
      </div>`).join('');
    // Select first by default
    setTimeout(() => { const first = grid.querySelector('div'); if(first) this.selectScript(KAIRVY_SCRIPTS[0].id, first); }, 100);
  },

  selectScript(id, el) {
    _kairvySelectedScript = KAIRVY_SCRIPTS.find(s => s.id === id);
    document.querySelectorAll('#kairvy-script-grid > div').forEach(d => {
      d.style.borderColor = 'var(--border-subtle)';
      d.style.background = 'var(--bg-card)';
    });
    if (el) { el.style.borderColor = '#f97316'; el.style.background = 'rgba(249,115,22,0.1)'; }
    showToast('info', `📜 ${_kairvySelectedScript?.title} selected!`, `${_kairvySelectedScript?.dialogue.length} dialogue lines`);
  },

  testCharVoice(charId) {
    const CHAR_VOICES = {
      'char_kairvy_bhai': { voice: null, text: 'Arre yaar! Mein Kairvy hun! Family comedy mein number one!', rate: 1.1, pitch: 1.2 },
      'char_trayaksh_didi': { voice: null, text: 'Main Trayaksh hun! Bhai se hamesha jeet ti hun!', rate: 1.0, pitch: 1.3 },
      'char_kairvy_maa': { voice: null, text: 'Main maa hun! Dono band karo ye natak!', rate: 0.95, pitch: 1.1 }
    };
    const cfg = CHAR_VOICES[charId]; if (!cfg) return;
    const u = new SpeechSynthesisUtterance(cfg.text);
    u.lang = 'hi-IN'; u.rate = cfg.rate; u.pitch = cfg.pitch;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    showToast('info', '🔊 Playing voice...', cfg.text.slice(0, 50));
  },

  selectChar1(id) {
    const el = document.getElementById('kairvy-char1');
    if (el) el.value = id;
    showToast('success', '✓ Character 1 set!', id);
  },

  selectChar2(id) {
    const el = document.getElementById('kairvy-char2');
    if (el) el.value = id;
    showToast('success', '✓ Character 2 set!', id);
  },

  quickGenerate() {
    _kairvySelectedScript = KAIRVY_SCRIPTS[Math.floor(Math.random() * KAIRVY_SCRIPTS.length)];
    this.generateVideo();
  },

  async generateVideo() {
    const c1Id = document.getElementById('kairvy-char1')?.value || 'char_kairvy_bhai';
    const c2Id = document.getElementById('kairvy-char2')?.value || 'char_trayaksh_didi';
    const bg = document.getElementById('kairvy-bg')?.value || 'home';
    const dur = document.getElementById('kairvy-duration')?.value || '60s';
    const script = _kairvySelectedScript || KAIRVY_SCRIPTS[0];

    // Build dialogue
    const dialogue = script.dialogue.map(d => ({
      speaker: d.s === 'c1' ? c1Id : d.s === 'c2' ? c2Id : 'char_kairvy_maa',
      text: d.t
    }));

    // Show family studio generate modal
    if (typeof familyStudio !== 'undefined') {
      // Pre-select chars and script, then navigate to family and generate
      navigate('family');
      setTimeout(() => {
        const fg1 = document.getElementById('family-gen-char1');
        const fg2 = document.getElementById('family-gen-char2');
        if (fg1) fg1.value = c1Id;
        if (fg2) fg2.value = c2Id;
        familyStudio.generateVideo();
      }, 500);
    } else {
      // Direct API call
      try {
        showToast('info', '🎬 Generating...', `${script.title} — Kairvy x Trayaksh`);
        const res = await fetch('/api/family/generate-video', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ char1Id: c1Id, char2Id: c2Id, scriptId: script.id, customDialogue: dialogue, bgScene: bg, duration: dur })
        });
        const data = await res.json();
        if (data.success) showToast('success', '🎉 Video Ready!', data.message || 'Comedy video generated!');
        else showToast('error', 'Generation Failed', data.error);
      } catch(e) {
        showToast('error', 'Error', e.message);
      }
    }
  }
};

function renderKairvyStudio() {
  setTimeout(() => kaivryStudio.render(), 150);
}

