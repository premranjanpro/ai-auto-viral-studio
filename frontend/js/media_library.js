/**
 * 🗄️ AI AutoViral Studio — Enhanced Media Library
 * Stock Videos + Audio Library + SFX + Identity Training
 */

const STOCK_VIDEOS = [
  { id:'sv01', cat:'Background', emoji:'🌆', name:'City Timelapse', tag:'cinematic', duration:'15s', resolution:'4K', free:true, url:'https://www.pexels.com/video/time-lapse-video-of-city-at-night-852395/', desc:'Slow city lights timelapse — perfect for motivation reels' },
  { id:'sv02', cat:'Background', emoji:'🌊', name:'Ocean Waves', tag:'calm', duration:'30s', resolution:'4K', free:true, url:'https://www.pexels.com/video/ocean-waves-at-sunset-4070837/', desc:'Calm ocean waves — meditation, mindfulness content' },
  { id:'sv03', cat:'Background', emoji:'🔥', name:'Fire Loop', tag:'energy', duration:'10s', resolution:'1080p', free:true, url:'https://www.pexels.com/video/close-up-shot-of-fire-burning-4960994/', desc:'Energetic fire loop — action and motivation videos' },
  { id:'sv04', cat:'Background', emoji:'🌌', name:'Galaxy Space', tag:'scifi', duration:'20s', resolution:'4K', free:true, url:'https://www.pexels.com/video/galaxy-space-1851190/', desc:'Deep space galaxy — mystery, sci-fi, facts videos' },
  { id:'sv05', cat:'Background', emoji:'🏙️', name:'Neon City Rain', tag:'urban', duration:'25s', resolution:'4K', free:true, url:'https://www.pexels.com/video/neon-lights-on-rainy-city-street-2795405/', desc:'Cyberpunk neon rainy city — trending viral aesthetic' },
  { id:'sv06', cat:'Background', emoji:'🌲', name:'Forest Fog', tag:'nature', duration:'30s', resolution:'4K', free:true, url:'https://www.pexels.com/video/misty-forest-1448736/', desc:'Mysterious forest fog — horror, suspense content' },
  { id:'sv07', cat:'Background', emoji:'🏖️', name:'Beach Sunset', tag:'travel', duration:'20s', resolution:'4K', free:true, url:'https://www.pexels.com/video/beach-at-sunset-4924444/', desc:'Golden beach sunset — travel, lifestyle reels' },
  { id:'sv08', cat:'Background', emoji:'🏔️', name:'Mountain Snow', tag:'epic', duration:'30s', resolution:'4K', free:true, url:'', desc:'Epic mountain peaks — challenge, motivation content' },
  { id:'sv09', cat:'Transition', emoji:'⚡', name:'Glitch Cut', tag:'modern', duration:'1s', resolution:'1080p', free:true, url:'https://mixkit.co/free-stock-video/', desc:'Viral glitch cut — modern YouTube Shorts style' },
  { id:'sv10', cat:'Transition', emoji:'🌀', name:'Spin Whip', tag:'dynamic', duration:'0.5s', resolution:'1080p', free:true, url:'', desc:'Whip spin transition — TikTok/Reels trending' },
  { id:'sv11', cat:'Transition', emoji:'💫', name:'Flash White', tag:'impact', duration:'0.3s', resolution:'1080p', free:true, url:'', desc:'Flash white cut — beat drop emphasis' },
  { id:'sv12', cat:'Brain-Rot', emoji:'🛹', name:'Subway Surfers Loop', tag:'brainrot', duration:'60s', resolution:'1080p', free:true, url:'', desc:'Subway Surfers gameplay loop — split-screen retention' },
  { id:'sv13', cat:'Brain-Rot', emoji:'🍭', name:'Candy Crush Loop', tag:'brainrot', duration:'60s', resolution:'1080p', free:true, url:'', desc:'Match-3 candy game — hypnotic bottom-screen content' },
  { id:'sv14', cat:'Brain-Rot', emoji:'🧩', name:'ASMR Slime', tag:'asmr', duration:'60s', resolution:'1080p', free:true, url:'', desc:'ASMR slime cutting — high retention split-screen' },
  { id:'sv15', cat:'Animation', emoji:'👦', name:'Cartoon Boy Walk', tag:'character', duration:'5s', resolution:'1080p', free:true, url:'', desc:'Cartoon boy walking animation — character intro' },
  { id:'sv16', cat:'Animation', emoji:'👩', name:'Anime Girl Reaction', tag:'character', duration:'3s', resolution:'1080p', free:true, url:'', desc:'Anime girl shocked reaction — meme content' },
  { id:'sv17', cat:'Animation', emoji:'🤖', name:'Robot Dance', tag:'character', duration:'8s', resolution:'1080p', free:true, url:'', desc:'Funny robot dance animation — tech/AI content' },
  { id:'sv18', cat:'Animation', emoji:'👻', name:'Ghost Float', tag:'horror', duration:'6s', resolution:'1080p', free:true, url:'', desc:'Spooky ghost floating — horror story scenes' },
  { id:'sv19', cat:'India', emoji:'🇮🇳', name:'India Flag Wave', tag:'patriotic', duration:'10s', resolution:'4K', free:true, url:'', desc:'Indian flag waving — patriotic, Independence Day content' },
  { id:'sv20', cat:'India', emoji:'🏏', name:'Cricket Six', tag:'sports', duration:'5s', resolution:'1080p', free:true, url:'', desc:'Cricket ball hitting six — India sports content' },
  { id:'sv21', cat:'India', emoji:'🎊', name:'Diwali Fireworks', tag:'festival', duration:'15s', resolution:'4K', free:true, url:'', desc:'Diwali celebration fireworks — festival content' },
  { id:'sv22', cat:'India', emoji:'💃', name:'Bollywood Dance', tag:'entertainment', duration:'15s', resolution:'1080p', free:true, url:'', desc:'Bollywood style dance scene — entertainment reels' },
  { id:'sv23', cat:'India', emoji:'🕌', name:'Taj Mahal Aerial', tag:'travel', duration:'20s', resolution:'4K', free:true, url:'', desc:'Aerial Taj Mahal view — travel, history content' },
  { id:'sv24', cat:'Celebration', emoji:'🎆', name:'Fireworks Burst', tag:'celebration', duration:'10s', resolution:'4K', free:true, url:'', desc:'Vibrant fireworks — celebration, success videos' },
  { id:'sv25', cat:'Celebration', emoji:'🎉', name:'Confetti Rain', tag:'celebration', duration:'8s', resolution:'4K', free:true, url:'', desc:'Colorful confetti falling — win, achievement moments' },
];

const AUDIO_LIBRARY = [
  { id:'au01', cat:'BGM', emoji:'🔥', name:'Viral Bass Drop', bpm:128, mood:'energetic', duration:'60s', format:'MP3', src:null, desc:'Heavy bass EDM drop — viral shorts opener' },
  { id:'au02', cat:'BGM', emoji:'😢', name:'Emotional Piano', bpm:60, mood:'sad', duration:'90s', format:'MP3', src:null, desc:'Soft emotional piano — storytelling, touching content' },
  { id:'au03', cat:'BGM', emoji:'💪', name:'Epic Motivational', bpm:140, mood:'epic', duration:'120s', format:'MP3', src:null, desc:'Cinematic epic build-up — motivation, success stories' },
  { id:'au04', cat:'BGM', emoji:'😂', name:'Comedy Boing', bpm:90, mood:'funny', duration:'30s', format:'MP3', src:null, desc:'Playful comedy music — funny family reels' },
  { id:'au05', cat:'BGM', emoji:'👻', name:'Horror Suspense', bpm:70, mood:'horror', duration:'60s', format:'MP3', src:null, desc:'Creepy horror ambiance — scary story content' },
  { id:'au06', cat:'BGM', emoji:'🎵', name:'Bollywood Dhol Beat', bpm:110, mood:'festive', duration:'45s', format:'MP3', src:null, desc:'Energetic dhol rhythm — Indian festival content' },
  { id:'au07', cat:'BGM', emoji:'🌊', name:'Lo-Fi Chill', bpm:75, mood:'calm', duration:'120s', format:'MP3', src:null, desc:'Chill lo-fi study beats — peaceful content' },
  { id:'au08', cat:'BGM', emoji:'🚀', name:'Futuristic Synth', bpm:120, mood:'tech', duration:'60s', format:'MP3', src:null, desc:'Cyberpunk synthesizer — tech, AI, sci-fi content' },
  { id:'au09', cat:'BGM', emoji:'❤️', name:'Romantic Strings', bpm:80, mood:'romantic', duration:'90s', format:'MP3', src:null, desc:'Soft romantic violin — love story reels' },
  { id:'au10', cat:'BGM', emoji:'⚡', name:'Trap Hip Hop', bpm:140, mood:'hype', duration:'60s', format:'MP3', src:null, desc:'Trending trap beat — hype, attitude reels' },
  { id:'au11', cat:'BGM', emoji:'🎸', name:'Rock Power Riff', bpm:160, mood:'power', duration:'45s', format:'MP3', src:null, desc:'Electric guitar riff — sports, action content' },
  { id:'au12', cat:'BGM', emoji:'🌿', name:'Nature Ambient', bpm:50, mood:'peaceful', duration:'120s', format:'MP3', src:null, desc:'Bird chirps, forest ambiance — mindfulness content' },
  { id:'au13', cat:'SFX', emoji:'⏰', name:'Alarm Clock', bpm:null, mood:'alert', duration:'3s', format:'MP3', src:null, desc:'Classic alarm bell — morning routine, wake-up content' },
  { id:'au14', cat:'SFX', emoji:'😂', name:'Laugh Track', bpm:null, mood:'funny', duration:'4s', format:'MP3', src:null, desc:'Studio audience laughter — comedy punchlines' },
  { id:'au15', cat:'SFX', emoji:'😲', name:'Gasp Shock', bpm:null, mood:'surprise', duration:'1s', format:'MP3', src:null, desc:'Audience gasp — shocking reveal moments' },
  { id:'au16', cat:'SFX', emoji:'👏', name:'Clapping Crowd', bpm:null, mood:'celebration', duration:'5s', format:'MP3', src:null, desc:'Crowd applause — win, achievement moments' },
  { id:'au17', cat:'SFX', emoji:'💥', name:'Explosion Boom', bpm:null, mood:'impact', duration:'2s', format:'MP3', src:null, desc:'Big explosion effect — impact, reveal moments' },
  { id:'au18', cat:'SFX', emoji:'🔔', name:'Notification Ding', bpm:null, mood:'alert', duration:'1s', format:'MP3', src:null, desc:'Phone notification — social media content' },
  { id:'au19', cat:'SFX', emoji:'😭', name:'Sad Violin Sting', bpm:null, mood:'sad', duration:'3s', format:'MP3', src:null, desc:'Dramatic sad sting — emotional moments' },
  { id:'au20', cat:'SFX', emoji:'🎺', name:'Victory Trumpet', bpm:null, mood:'victory', duration:'2s', format:'MP3', src:null, desc:'Victory fanfare — success, achievement' },
  { id:'au21', cat:'SFX', emoji:'🥁', name:'Drum Roll', bpm:null, mood:'suspense', duration:'4s', format:'MP3', src:null, desc:'Drumroll — suspense build up, reveal' },
  { id:'au22', cat:'SFX', emoji:'💸', name:'Money Cash', bpm:null, mood:'money', duration:'2s', format:'MP3', src:null, desc:'Cash register cha-ching — money, success moments' },
  { id:'au23', cat:'SFX', emoji:'🎉', name:'Party Popper', bpm:null, mood:'fun', duration:'2s', format:'MP3', src:null, desc:'Party cracker pop — celebration, fun moments' },
  { id:'au24', cat:'SFX', emoji:'😱', name:'Horror Sting', bpm:null, mood:'horror', duration:'3s', format:'MP3', src:null, desc:'Jump-scare sting — horror story reveal' },
  { id:'au25', cat:'SFX', emoji:'🚨', name:'Police Siren', bpm:null, mood:'urgent', duration:'5s', format:'MP3', src:null, desc:'Emergency siren — urgent, breaking news content' },
  { id:'au26', cat:'Trending', emoji:'🎵', name:'Oh No Trend', bpm:95, mood:'funny', duration:'15s', format:'MP3', src:null, desc:'"Oh No" viral Capcut/TikTok sound' },
  { id:'au27', cat:'Trending', emoji:'🎶', name:'Rizz Theme', bpm:100, mood:'cool', duration:'20s', format:'MP3', src:null, desc:'Sigma male rizz trending edit sound' },
  { id:'au28', cat:'Trending', emoji:'🔊', name:'Brainrot Skibidi', bpm:130, mood:'chaotic', duration:'15s', format:'MP3', src:null, desc:'Skibidi toilet viral theme — brain-rot content' },
  { id:'au29', cat:'Trending', emoji:'💃', name:'Naatu Naatu Beat', bpm:146, mood:'festive', duration:'30s', format:'MP3', src:null, desc:'Oscar-winning Naatu Naatu rhythm — Indian viral' },
  { id:'au30', cat:'Trending', emoji:'🎸', name:'Pahadi Beat', bpm:120, mood:'Indian', duration:'30s', format:'MP3', src:null, desc:'Trending pahadi folk beat — Indian regional content' },
  { id:'au31', cat:'Trending', emoji:'🎺', name:'Bhaag DK Bose Sting', bpm:120, mood:'funny', duration:'10s', format:'MP3', src:null, desc:'Comedy twist sting — funny reveal moments' },
  { id:'au32', cat:'Voiceover', emoji:'🎙️', name:'Hindi Male Deep', bpm:null, mood:'authoritative', duration:'custom', format:'TTS', src:'edge-tts:hi-IN-MadhurNeural', desc:'Deep authoritative Hindi male voice — facts, news' },
  { id:'au33', cat:'Voiceover', emoji:'🎙️', name:'Hindi Female Warm', bpm:null, mood:'friendly', duration:'custom', format:'TTS', src:'edge-tts:hi-IN-SwaraNeural', desc:'Warm friendly Hindi female — storytelling' },
  { id:'au34', cat:'Voiceover', emoji:'🎙️', name:'Hindi Boy Energy', bpm:null, mood:'energetic', duration:'custom', format:'TTS', src:'edge-tts:hi-IN-AaravNeural', desc:'Energetic Hindi boy voice — comedy, youth content' },
  { id:'au35', cat:'Voiceover', emoji:'🎙️', name:'English Professional', bpm:null, mood:'professional', duration:'custom', format:'TTS', src:'edge-tts:en-US-ChristopherNeural', desc:'Professional English — educational, business content' },
];

const CAT_COLORS_M = { Background:'#06b6d4', Transition:'#8b5cf6', 'Brain-Rot':'#f97316', Animation:'#ec4899', India:'#10b981', Celebration:'#fbbf24', BGM:'#8b5cf6', SFX:'#f97316', Trending:'#ec4899', Voiceover:'#06b6d4' };

const mediaLib = (() => {
  let activeTab = 'my-videos', activeVF = 'all', activeAF = 'BGM';

  function init() { renderTabs(); switchTab('my-videos'); }

  function renderTabs() {
    const bar = document.getElementById('media-tab-bar'); if (!bar) return;
    const tabs = [['my-videos','🎬','My Videos'],['stock-videos','🎥','Stock Videos'],['audio','🎵','BGM'],['sfx','💥','SFX'],['trending-sounds','🔥','Trending'],['voiceover','🎙️','Voiceover']];
    bar.innerHTML = tabs.map(([id,em,lb])=>`<button onclick="mediaLib.switchTab('${id}')" style="padding:6px 14px;border-radius:999px;border:1px solid ${activeTab===id?'var(--accent-violet)':'var(--border-subtle)'};background:${activeTab===id?'rgba(124,58,237,0.2)':'var(--bg-card)'};color:${activeTab===id?'var(--accent-violet)':'var(--text-secondary)'};font-size:12px;cursor:pointer;white-space:nowrap;transition:all 0.15s">${em} ${lb}</button>`).join('');
  }

  function switchTab(tab) {
    activeTab = tab; renderTabs();
    const c = document.getElementById('media-dynamic-content'); if (!c) return;
    if (tab==='my-videos') renderMyVideos(c);
    else if (tab==='stock-videos') renderStockVideos(c,'all');
    else if (tab==='audio') renderAudioSection(c,'BGM');
    else if (tab==='sfx') renderAudioSection(c,'SFX');
    else if (tab==='trending-sounds') renderAudioSection(c,'Trending');
    else if (tab==='voiceover') renderAudioSection(c,'Voiceover');
  }

  async function renderMyVideos(c) {
    c.innerHTML = '<div style="text-align:center;padding:40px;color:var(--text-muted)"><div style="font-size:32px">⏳</div><div style="margin-top:8px">Loading videos...</div></div>';
    let items = [];
    try { 
      const sRes = await fetch('/api/sample-output');
      if (sRes.ok) {
        const sData = await sRes.json();
        if (sData.samples && sData.samples.length) {
          const sampleItems = sData.samples.map(s => {
            const cleanName = s.filename.replace(/^\d+_/, '').replace(/_/g, ' ').replace('.mp4', '');
            const titleCase = cleanName.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            return {
              id: s.filename,
              name: `🎬 ${titleCase} (9:16)`,
              type: 'video',
              thumb: '✨',
              thumbUrl: '',
              duration: '15s (9:16)',
              score: 98,
              views: 24500,
              status: 'READY',
              downloadUrl: s.url
            };
          });
          items = [...sampleItems];
        }
      }
    } catch(e){}

    try { 
      const r=await fetch('/api/videos'); 
      if(r.ok){
        const d=await r.json();
        const vItems=(d.videos||d||[]).map(v=>({id:v.id,name:v.title||'Untitled',type:'video',thumb:null,thumbUrl:v.thumbnailUrl||'',duration:v.duration||'~60s',score:v.viralScore||85,views:v.views||0,status:v.status,downloadUrl:v.videoUrl||''}));
        items = [...items, ...vItems];
      } 
    } catch(e){}

    if (!items.length) items=[{id:'mv1',name:'Family Comedy - Kairvy x Trayaksh',type:'video',thumb:'🎬',duration:'60s',score:92,views:12400,status:'PUBLISHED',downloadUrl:''},{id:'mv2',name:'Jugaad King - Viral Comedy',type:'video',thumb:'🎥',duration:'45s',score:88,views:8300,status:'DRAFT',downloadUrl:''},{id:'mv3',name:'Cricket Wali Maa',type:'video',thumb:'🏏',duration:'30s',score:95,views:21000,status:'PUBLISHED',downloadUrl:''},{id:'mv4',name:'Horror - Raat 3 Baje',type:'video',thumb:'👻',duration:'55s',score:79,views:5400,status:'DRAFT',downloadUrl:''}];
    c.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px">${items.map(m=>`<div style="background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:var(--radius-lg);overflow:hidden;cursor:pointer;transition:all 0.2s" onmouseenter="this.style.borderColor='var(--accent-violet)';this.style.transform='translateY(-3px)'" onmouseleave="this.style.borderColor='var(--border-subtle)';this.style.transform=''"><div style="height:110px;background:linear-gradient(135deg,rgba(124,58,237,0.2),rgba(6,182,212,0.1));display:flex;align-items:center;justify-content:center;font-size:40px;position:relative">${m.thumbUrl?`<img src="${m.thumbUrl}" style="width:100%;height:100%;object-fit:cover" />`:(m.thumb||'🎬')}<span style="position:absolute;top:5px;right:5px;font-size:8px;padding:2px 6px;border-radius:999px;background:${m.status==='PUBLISHED'||m.status==='READY'?'#10b981':'#64748b'};color:white">${m.status||'DRAFT'}</span>${m.score?`<span style="position:absolute;bottom:5px;left:5px;font-size:9px;padding:2px 6px;border-radius:999px;background:rgba(0,0,0,0.7);color:#fbbf24">🔥 ${m.score}</span>`:''}</div><div style="padding:10px"><div style="font-size:12px;font-weight:600;margin-bottom:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${m.name}">${m.name}</div><div style="display:flex;justify-content:space-between;margin-bottom:8px"><span style="font-size:10px;color:var(--text-muted)">${m.duration}</span>${m.views?`<span style="font-size:10px;color:var(--text-muted)">👁 ${(m.views/1000).toFixed(1)}K</span>`:''}</div><div style="display:flex;gap:5px"><button onclick="${m.downloadUrl ? `identityStudio.openVideoModal('${m.downloadUrl}', '${m.name.replace(/'/g, "\\'")}')` : `mediaLib.previewMedia('${m.id}')`}" class="btn btn-ghost btn-sm" style="flex:1;font-size:10px" title="Play Video">▶</button><button onclick="mediaLib.downloadMedia('${m.id}','${m.downloadUrl || ''}')" class="btn btn-ghost btn-sm" style="font-size:10px" title="Download MP4">⬇</button><button onclick="navigate('publisher')" class="btn btn-primary btn-sm" style="font-size:10px;padding:4px 8px" title="Publish to Reels">📤</button></div></div></div>`).join('')}<div style="background:var(--bg-card);border:2px dashed var(--border-subtle);border-radius:var(--radius-lg);display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:180px;cursor:pointer" onclick="navigate('research')" onmouseenter="this.style.borderColor='var(--accent-violet)'" onmouseleave="this.style.borderColor='var(--border-subtle)'"><div style="font-size:36px">🔬</div><div style="font-size:12px;font-weight:600;margin-top:8px">Script Research Lab</div><div style="font-size:10px;color:var(--text-muted);margin-top:4px">Research & Generate 9:16 Videos</div></div></div>`;
  }

  function renderStockVideos(c, cat) {
    activeVF = cat;
    const cats = ['all',...new Set(STOCK_VIDEOS.map(v=>v.cat))];
    const items = cat==='all'?STOCK_VIDEOS:STOCK_VIDEOS.filter(v=>v.cat===cat);
    c.innerHTML = `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">${cats.map(ct=>`<button onclick="mediaLib.filterStockVideos('${ct}')" style="font-size:11px;padding:4px 12px;border-radius:999px;border:1px solid ${activeVF===ct?'var(--accent-cyan)':'var(--border-subtle)'};background:${activeVF===ct?'rgba(6,182,212,0.2)':'var(--bg-card)'};color:${activeVF===ct?'var(--accent-cyan)':'var(--text-secondary)'};cursor:pointer">${ct==='all'?'All ('+STOCK_VIDEOS.length+')':ct}</button>`).join('')}</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px">${items.map(v=>{const color=CAT_COLORS_M[v.cat]||'#8b5cf6';return`<div style="background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:var(--radius-lg);overflow:hidden;cursor:pointer;transition:all 0.2s" onmouseenter="this.style.borderColor='${color}';this.style.transform='translateY(-3px)'" onmouseleave="this.style.borderColor='var(--border-subtle)';this.style.transform=''"><div style="height:100px;background:linear-gradient(135deg,${color}22,${color}11);display:flex;align-items:center;justify-content:center;font-size:38px;position:relative">${v.emoji}<span style="position:absolute;top:5px;right:5px;font-size:9px;padding:2px 6px;border-radius:999px;background:${color}33;color:${color};border:1px solid ${color}44">${v.cat}</span><span style="position:absolute;bottom:5px;left:5px;font-size:9px;padding:2px 6px;border-radius:999px;background:rgba(0,0,0,0.5);color:white">${v.duration}</span></div><div style="padding:10px"><div style="font-size:12px;font-weight:600;margin-bottom:3px">${v.name}</div><div style="font-size:10px;color:var(--text-muted);margin-bottom:8px;line-height:1.4">${v.desc}</div><div style="display:flex;gap:5px">${v.url?`<a href="${v.url}" target="_blank" class="btn btn-ghost btn-sm" style="flex:1;font-size:10px;text-decoration:none;text-align:center">🔗 Open</a>`:''}<button onclick="mediaLib.useInVideo('${v.id}','${v.name}')" class="btn btn-primary btn-sm" style="flex:1;font-size:10px">+ Use</button></div></div></div>`}).join('')}</div>`;
  }

  function renderAudioSection(c, cat) {
    activeAF = cat;
    const items = AUDIO_LIBRARY.filter(a=>a.cat===cat);
    c.innerHTML = `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">${['BGM','SFX','Trending','Voiceover'].map(ct=>`<button onclick="mediaLib.filterAudio('${ct}')" style="font-size:11px;padding:4px 12px;border-radius:999px;border:1px solid ${activeAF===ct?'var(--accent-violet)':'var(--border-subtle)'};background:${activeAF===ct?'rgba(124,58,237,0.2)':'var(--bg-card)'};color:${activeAF===ct?'var(--accent-violet)':'var(--text-secondary)'};cursor:pointer">${{BGM:'🎵 BGM',SFX:'💥 SFX',Trending:'🔥 Trending',Voiceover:'🎙️ Voiceover'}[ct]}</button>`).join('')}</div><div style="display:flex;flex-direction:column;gap:8px">${items.map(a=>{const color=CAT_COLORS_M[a.cat]||'#8b5cf6';const isTTS=a.src&&a.src.startsWith('edge-tts:');return`<div style="background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:var(--radius-md);padding:12px 16px;display:flex;align-items:center;gap:14px;transition:all 0.15s" onmouseenter="this.style.borderColor='${color}'" onmouseleave="this.style.borderColor='var(--border-subtle)'"><div style="font-size:28px;flex-shrink:0">${a.emoji}</div><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600;margin-bottom:2px">${a.name}</div><div style="font-size:10px;color:var(--text-muted);margin-bottom:5px">${a.desc}</div><div style="display:flex;gap:6px;flex-wrap:wrap"><span style="font-size:9px;background:${color}22;color:${color};padding:1px 7px;border-radius:999px">${a.mood}</span>${a.duration!=='custom'?`<span style="font-size:9px;color:var(--text-muted)">⏱ ${a.duration}</span>`:''} ${a.bpm?`<span style="font-size:9px;color:var(--text-muted)">🥁 ${a.bpm} BPM</span>`:''}<span style="font-size:9px;color:var(--text-muted)">${a.format}</span></div></div><div style="display:flex;flex-direction:column;gap:5px;flex-shrink:0">${isTTS?`<button onclick="mediaLib.testTTSVoice('${a.src.replace('edge-tts:','')}')" class="btn btn-ghost btn-sm" style="font-size:10px">🔊 Test</button>`:`<button onclick="mediaLib.playAudioDemo('${a.id}','${a.name}','${a.mood}')" class="btn btn-ghost btn-sm" style="font-size:10px" id="audiobtn-${a.id}">▶ Preview</button>`}<button onclick="mediaLib.useAudio('${a.id}','${a.name}')" class="btn btn-primary btn-sm" style="font-size:10px">+ Use</button></div></div>`}).join('')}</div>`;
  }

  function filterStockVideos(cat) { const c=document.getElementById('media-dynamic-content'); if(c) renderStockVideos(c,cat); }
  function filterAudio(cat) { const c=document.getElementById('media-dynamic-content'); if(c) renderAudioSection(c,cat); }

  // ─── Web Audio API SFX Synthesizer ─────────────────────────────
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playSynthesizedSFX(id) {
    try {
      const ctx = getAudioCtx();
      const now = ctx.currentTime;

      if (id === 'au13') { // Alarm Clock
        for (let i = 0; i < 6; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(1046, now + i * 0.2);
          gain.gain.setValueAtTime(0.15, now + i * 0.2);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.2 + 0.12);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(now + i * 0.2); osc.stop(now + i * 0.2 + 0.13);
        }
        return true;
      }

      if (id === 'au14') { // Laugh Track (chuckle rhythm)
        const notes = [440, 520, 480, 560, 440, 520, 480, 400];
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.18);
          gain.gain.setValueAtTime(0.18, now + i * 0.18);
          gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.18 + 0.15);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(now + i * 0.18); osc.stop(now + i * 0.18 + 0.16);
        });
        return true;
      }

      if (id === 'au17') { // Explosion Boom
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(120, now);
        osc.frequency.exponentialRampToValueAtTime(25, now + 1.2);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 1.25);
        return true;
      }

      if (id === 'au18') { // Notification Ding
        [1046, 1318].forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + idx * 0.08);
          gain.gain.setValueAtTime(0.25, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.8);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(now + idx * 0.08); osc.stop(now + idx * 0.08 + 0.85);
        });
        return true;
      }

      if (id === 'au19') { // Sad Violin / Sad Minor Pad
        [220, 261.63, 329.63].forEach((f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now);
          gain.gain.setValueAtTime(0.01, now);
          gain.gain.linearRampToValueAtTime(0.12, now + 0.5);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(now); osc.stop(now + 2.3);
        });
        return true;
      }

      if (id === 'au20') { // Victory Trumpet
        const fanfare = [261.63, 329.63, 392.00, 523.25];
        fanfare.forEach((f, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          const t = now + i * 0.16;
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(0.2, t);
          gain.gain.exponentialRampToValueAtTime(0.01, t + (i === 3 ? 0.8 : 0.14));
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(t); osc.stop(t + (i === 3 ? 0.85 : 0.15));
        });
        return true;
      }

      if (id === 'au22') { // Cash Register Ding
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1760, now);
        osc.frequency.exponentialRampToValueAtTime(2200, now + 0.2);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.65);
        return true;
      }

      if (id === 'au25') { // Police Siren
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.linearRampToValueAtTime(950, now + 0.5);
        osc.frequency.linearRampToValueAtTime(600, now + 1.0);
        osc.frequency.linearRampToValueAtTime(950, now + 1.5);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + 1.85);
        return true;
      }

      if (id === 'au21') { // Drum Roll
        for (let i = 0; i < 16; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          const t = now + i * 0.08;
          osc.frequency.setValueAtTime(140 + Math.random() * 30, t);
          gain.gain.setValueAtTime(0.1 + (i / 16) * 0.15, t);
          gain.gain.exponentialRampToValueAtTime(0.01, t + 0.06);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(t); osc.stop(t + 0.07);
        }
        return true;
      }

      if (id === 'au24') { // Horror Sting
        [150, 212.13, 300].forEach((f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(f, now);
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(now); osc.stop(now + 1.6);
        });
        return true;
      }
    } catch (e) {
      console.warn('Audio synthesis fallback', e);
    }
    return false;
  }

  function playAudioDemo(id, name, mood) {
    const btn = document.getElementById('audiobtn-' + id);
    if (btn) btn.textContent = '⏹ Playing...';

    // First try Web Audio API synthesized SFX
    const synthesized = playSynthesizedSFX(id);
    if (synthesized) {
      showToast('info', `🔊 ${name}`, 'Playing synthesized sound effect...');
      setTimeout(() => { if (btn) btn.textContent = '▶ Preview'; }, 1500);
      return;
    }

    // Fallback to speech synthesis demo
    const moodTexts = {
      funny: 'Ha ha ha! Comedy time! Viral punchline!',
      sad: 'Aaj dil udaas hai... emotional background theme',
      energetic: 'Let us go! High energy beat drop!',
      epic: 'This is the moment of pure victory!',
      horror: 'Darkness falls... raat ke teen baje!',
      alert: 'Attention! Important alert sound!',
      surprise: 'Oh my god! Shocking reveal!',
      celebration: 'We did it! Celebration fireworks!',
      impact: 'Boom! Impact beat drop!',
      victory: 'Winner winner! Victory fanfare!',
      suspense: 'Something is coming in the dark...',
      festive: 'Dhol tasha nacho nacho celebration!',
      hype: 'Lets go! Viral attitude trap beat!',
      power: 'Power surge electric rock riff!',
      peaceful: 'Calm ocean waves and peaceful meditation...',
      money: 'Cash register cha-ching! Lakhon ka fayda!',
      fun: 'Party popper cracker sound!'
    };
    const u = new SpeechSynthesisUtterance(moodTexts[mood] || name);
    u.rate = mood === 'energetic' ? 1.3 : mood === 'sad' ? 0.6 : 1;
    u.pitch = mood === 'horror' ? 0.4 : mood === 'funny' ? 1.5 : 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    if (btn) {
      btn.onclick = () => {
        window.speechSynthesis.cancel();
        btn.textContent = '▶ Preview';
        btn.onclick = () => playAudioDemo(id, name, mood);
      };
    }
    u.onend = () => {
      if (btn) {
        btn.textContent = '▶ Preview';
        btn.onclick = () => playAudioDemo(id, name, mood);
      }
    };
    showToast('info', `🎵 ${name}`, 'Preview playing...');
  }

  function testTTSVoice(voice) {
    const texts = {
      'hi-IN-MadhurNeural': 'Namaste! Main AI voiceover de raha hun. Kya aap taiyaar hain?',
      'hi-IN-SwaraNeural': 'Aaj main aapke liye ek bahut hi acha kahani sunaungi!',
      'hi-IN-AaravNeural': 'Arre yaar! Kya scene hai! Maza aa gaya bilkul!',
      'en-US-ChristopherNeural': 'Welcome to AI AutoViral Studio. Lets create viral content together!'
    };
    const u = new SpeechSynthesisUtterance(texts[voice] || 'Testing voice!');
    u.lang = voice.startsWith('hi-') ? 'hi-IN' : 'en-US';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    showToast('info', `🎙️ ${voice}`, 'Voice preview playing...');
  }

  function useInVideo(id, name) {
    showToast('success', `✅ "${name}" Selected!`, 'Opening Story Studio...');
    try { localStorage.setItem('selected_stock_video', id); } catch (e) {}
    navigate('story');
  }

  function useAudio(id, name) {
    const audio = AUDIO_LIBRARY.find(a => a.id === id);
    showToast('success', `🎵 "${name}" Added!`, `${audio?.cat || 'Audio'} will be used in next video`);
    try {
      localStorage.setItem('selected_audio', JSON.stringify({ id, name, cat: audio?.cat, mood: audio?.mood }));
      const bar = document.getElementById('selected-audio-bar');
      const label = document.getElementById('selected-audio-name');
      if (bar && label) {
        bar.style.display = 'flex';
        label.textContent = `${name} (${audio?.cat || 'Audio'})`;
      }
    } catch (e) {}
  }

  function previewMedia(id) {
    showToast('info', '▶ Video Preview', `Opening video player for #${id}`);
  }

  function downloadMedia(id, url) {
    if (url && url !== 'undefined' && url !== '') {
      const a = document.createElement('a');
      a.href = url;
      a.download = `video_${id}.mp4`;
      a.click();
    } else {
      showToast('info', 'Download', 'Python engine se MP4 file download karo');
    }
  }

  function uploadCustomAsset() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'video/*,audio/*,image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const isAudio = file.type.startsWith('audio');
      const isVideo = file.type.startsWith('video');
      showToast('success', '📁 File Uploaded', `${file.name} (${(file.size / 1024 / 1024).toFixed(1)} MB) added to your library!`);
      // Add to audio library or video list
      if (isAudio) {
        AUDIO_LIBRARY.unshift({
          id: 'custom-' + Date.now(),
          cat: 'Custom',
          emoji: '🎵',
          name: file.name.replace(/\.[^/.]+$/, ''),
          bpm: 120,
          mood: 'custom',
          duration: '~30s',
          format: 'Custom Audio',
          src: URL.createObjectURL(file),
          desc: `Custom user audio: ${file.name}`
        });
        switchTab('audio');
      } else {
        STOCK_VIDEOS.unshift({
          id: 'custom-v-' + Date.now(),
          cat: 'Uploads',
          emoji: '🎬',
          name: file.name.replace(/\.[^/.]+$/, ''),
          tag: 'custom',
          duration: 'custom',
          resolution: 'HD',
          free: true,
          url: URL.createObjectURL(file),
          desc: `User uploaded asset: ${file.name}`
        });
        switchTab('stock-videos');
      }
    };
    input.click();
  }

  return {
    init,
    switchTab,
    filterStockVideos,
    filterAudio,
    playAudioDemo,
    testTTSVoice,
    useInVideo,
    useAudio,
    previewMedia,
    downloadMedia,
    uploadCustomAsset
  };
})();