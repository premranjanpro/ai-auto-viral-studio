const familyStudio = (() => {
  let characters = [], selectedTags = [], currentAvatar = "👤";
  let activeRecCharId = null, mediaRecorder = null, audioChunks = [], recordingTimer = null, isRecording = false;
  let selectedScript = null, customDialogueLines = [];

  const SENTENCES = ["Namaste! Main ghar aa gayi hun!","Aaj khaana main banaaungi!","Beta homework khatam karo!","Kya hua? Kyun ro rahe ho?","Main tumse bahut pyaar karti hun!","Ye kya bakwaas hai?!","Chalo mandir chalte hain!","Aaj bazar se kuch laana hai!","Beta please phone rakh do!","Khana taiyaar hai aa jao!"];

  const SCRIPTS = [
    {id:"s01",title:"Zomato War",emoji:"🍕",dialogue:[{s:"c2",t:"Maa Zomato se pizza order karna hai!"},{s:"c1",t:"Maine aloo paratha banaya hai!"},{s:"c2",t:"Boring khaana hai maa..."},{s:"c1",t:"Boring?! Phone tod dungi!"},{s:"c2",t:"Aloo paratha best hai!"},{s:"c1",t:"Extra ghee doon?"}]},
    {id:"s02",title:"Homework vs Reels",emoji:"📚",dialogue:[{s:"c1",t:"Beta homework khatam hua?"},{s:"c2",t:"Haan 5 minute mein!"},{s:"c1",t:"5 minute mein 50 sawaal?!"},{s:"c2",t:"Instagram reels dekh raha tha..."},{s:"c1",t:"Phone dena!"},{s:"c2",t:"Maa nahi meri Reels!"}]},
    {id:"s03",title:"Result Day",emoji:"📝",dialogue:[{s:"c2",t:"Maa 70 percent aaye!"},{s:"c1",t:"Sirf 70?! Sharma ji ki beti 95!"},{s:"c2",t:"Pass toh hua!"},{s:"c1",t:"Pass toh bus bhi hoti hai!"},{s:"c2",t:"Ugh maa..."},{s:"c1",t:"100 nahi toh dinner nahi!"}]},
    {id:"s04",title:"WiFi War",emoji:"📡",dialogue:[{s:"c1",t:"Aaj se WiFi band!"},{s:"c2",t:"MAA! Homework kaise?!"},{s:"c1",t:"Books se jaise hum karte the!"},{s:"c2",t:"Wo 20 saal pehle tha..."},{s:"c1",t:"Main bhi nahi badli!"},{s:"c2",t:"Papa... password dedo..."}]},
    {id:"s05",title:"Wakeup Battle",emoji:"⏰",dialogue:[{s:"c1",t:"Uth jaao! School ka time!"},{s:"c2",t:"5 minute aur maa..."},{s:"c1",t:"Ghante se yahi bol rahi ho!"},{s:"c2",t:"Maa please..."},{s:"c1",t:"Main jaati hun!"},{s:"c2",t:"Maa wait! Uth raha hun!"}]},
    {id:"s06",title:"Kitchen Disaster",emoji:"🔥",dialogue:[{s:"c2",t:"Maa main aaj khaana banaaungi!"},{s:"c1",t:"Badhiya! Main rest karungi!"},{s:"c2",t:"Maa gas kaise jalate hain?"},{s:"c1",t:"..."},{s:"c2",t:"MAA Dal bahar aa rahi hai!"},{s:"c1",t:"Hat jao! Main hoon!"}]},
    {id:"s07",title:"Selfie Obsession",emoji:"🤳",dialogue:[{s:"c1",t:"Mandir jaane ke liye taiyaar hain!"},{s:"c2",t:"Ek minute... selfie leni hai!"},{s:"c1",t:"Mandir mein selfie?!"},{s:"c2",t:"Instagram ke liye zaroori!"},{s:"c1",t:"Bhagwan social media pe hain kya?!"},{s:"c2",t:"Unke 500 crore followers hain!"}]},
    {id:"s08",title:"Birthday Gift",emoji:"🎂",dialogue:[{s:"c2",t:"Birthday hai! Gift dogi?"},{s:"c1",t:"Tum ho — yahi meri gift ho!"},{s:"c2",t:"Maa iPhone chahiye!"},{s:"c1",t:"Tum iPhone se mehengi ho!"},{s:"c2",t:"Toh dedo na!"},{s:"c1",t:"Kal sabse aage baitho!"}]},
    {id:"s09",title:"Gym vs Gol Gappe",emoji:"💪",dialogue:[{s:"c1",t:"Main gym jaaungi! Diet shuru!"},{s:"c2",t:"Wow maa!"},{s:"c1",t:"Pehle gol gappe kha leti hun..."},{s:"c2",t:"Diet shuru hua bhi nahi aur khatam?"},{s:"c1",t:"Energy chahiye gym ke liye!"},{s:"c2",t:"Maa tum best ho!"}]},
    {id:"s10",title:"TV Remote Battle",emoji:"📺",dialogue:[{s:"c2",t:"Netflix pe meri show chal rahi thi!"},{s:"c1",t:"Serial dekh rahi hun! Remote mera!"},{s:"c2",t:"Maa Netflix alag hota hai!"},{s:"c1",t:"Remote mere haath mein hai!"},{s:"c2",t:"Papa! Dekho!"},{s:"c1",t:"Papa bhi meri serial dekhte hain!"}]},
    {id:"s11",title:"Good Night",emoji:"❤️",dialogue:[{s:"c1",t:"So jao beta..."},{s:"c2",t:"Maa maafi mango!"},{s:"c1",t:"Kyun?"},{s:"c2",t:"Din bhar daanta!"},{s:"c1",t:"...Maafi. So jao!"},{s:"c2",t:"I love you maa!"},{s:"c1",t:"Main bhi beta!"}]},
    {id:"s12",title:"Dance Together",emoji:"🤝",dialogue:[{s:"c2",t:"Maa saath mein dance karte hain!"},{s:"c1",t:"Main?!"},{s:"c2",t:"Haan maa! Reels!"},{s:"c1",t:"Kya karna hai?"},{s:"c2",t:"Ye step... ready?"},{s:"c1",t:"HAIYAAA! Aisa?!"}]},
    {id:"s13",title:"Power Cut",emoji:"💡",dialogue:[{s:"c2",t:"MAA LIGHT CHALI GAYI!"},{s:"c1",t:"Shant ho! Candle dhundti hun!"},{s:"c2",t:"Phone 5% battery!"},{s:"c1",t:"Candle dhundh rahi hun..."},{s:"c2",t:"5%! Emergency!"},{s:"c1",t:"50 saal se bina charge ke chal rahi hun!"}]},
    {id:"s14",title:"Neighbour Drama",emoji:"😤",dialogue:[{s:"c1",t:"Sharma ji ki beti IIT mein gayi!"},{s:"c2",t:"Maa phir shuru mat ho!"},{s:"c1",t:"Cricket bhi dance bhi IIT bhi!"},{s:"c2",t:"Toh Sharma ji ki beti ko apna lo!"},{s:"c1",t:"Aisa mat bolo..."},{s:"c2",t:"Then Sharma ji ki example mat do!"}]},
    {id:"s15",title:"YouTube Plan",emoji:"🌟",dialogue:[{s:"c2",t:"Maa YouTuber banna chahta hun!"},{s:"c1",t:"YouTuber?! Padhai karo!"},{s:"c2",t:"MrBeast ne padha nahi!"},{s:"c1",t:"Sharma ne padha engineer bana!"},{s:"c2",t:"Boring hai!"},{s:"c1",t:"Engineers ko salary milti hai!"}]}
  ];

  async function api(m,p,b) { const o={method:m,headers:{"Content-Type":"application/json"}}; if(b) o.body=JSON.stringify(b); return (await fetch(p,o)).json(); }

  async function loadCharacters() {
    try { const d=await api("GET","/api/family/characters"); characters=d.characters||[]; } catch(e) { characters=[]; }
    renderCharacterList(); populateCharSelects();
  }

  function roleLabel(r) { return {wife:"👩 Biwi",beti:"👧 Beti",husband:"👨 Husband",son:"👦 Beta",mother:"👵 Maa",father:"👴 Papa",custom:"⭐ Custom"}[r]||r; }

  function renderCharacterList() {
    const list=document.getElementById("family-char-list"); if(!list) return;
    const empty=document.getElementById("family-char-empty");
    if(characters.length===0){if(empty) empty.style.display="block"; return;}
    if(empty) empty.style.display="none";
    list.querySelectorAll(".family-char-card").forEach(c=>c.remove());
    characters.forEach(char=>{
      const trained=char.voiceConfig?.trained, hasC=!!char.channelAnalysis, samp=char.recordingSamples?.length||0;
      const card=document.createElement("div"); card.className="family-char-card";
      card.style.cssText="background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:var(--radius-lg);padding:16px;cursor:pointer;transition:all 0.2s;";
      card.innerHTML=`<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
        <div style="font-size:42px">${char.avatar||"👤"}</div>
        <div style="flex:1"><div style="font-weight:700;font-size:15px">${char.name}</div><div style="font-size:11px;color:var(--text-muted)">${roleLabel(char.role)}</div></div>
        <div style="display:flex;flex-direction:column;gap:4px">
          <button onclick="event.stopPropagation();familyStudio.editCharacter('${char.id}')" style="background:var(--bg-hover);border:none;border-radius:6px;padding:3px 7px;cursor:pointer;font-size:11px">✏️</button>
          <button onclick="event.stopPropagation();familyStudio.deleteCharacter('${char.id}')" style="background:rgba(239,68,68,0.1);border:none;border-radius:6px;padding:3px 7px;cursor:pointer;font-size:11px;color:#ef4444">🗑️</button>
        </div></div>
        <div style="font-size:10px;color:${trained?"var(--accent-green)":"var(--text-muted)"}">🎙️ ${trained?"✅ Trained":`${samp}/5 samples`}</div>
        <div style="font-size:10px;color:${hasC?"var(--accent-cyan)":"var(--text-muted)"}">📺 ${hasC?"✅ Analyzed":"Not analyzed"}</div>
        ${char.animationStyle?`<div style="text-align:center;font-size:28px;margin-top:8px">${char.animationStyle.split(" ")[0]}</div>`:""}
        ${char.channelAnalysis?`<div style="background:rgba(6,182,212,0.08);border-radius:6px;padding:6px 10px;font-size:10px;color:var(--accent-cyan);margin-top:6px">📊 ${char.channelAnalysis.channelName||"Channel"}</div>`:""}
        <div style="display:flex;gap:6px;margin-top:10px">
          <button onclick="event.stopPropagation();familyStudio.testVoice('${char.id}')" class="btn btn-secondary btn-xs" style="flex:1;font-size:10px">🔊 Test</button>
          <button onclick="event.stopPropagation();familyStudio.selectCharForRecording('${char.id}')" class="btn btn-primary btn-xs" style="flex:1;font-size:10px">🎙️ Record</button>
        </div>`;
      card.onmouseenter=()=>{card.style.transform="translateY(-2px)";card.style.borderColor="rgba(124,58,237,0.4)";};
      card.onmouseleave=()=>{card.style.transform="";card.style.borderColor="var(--border-subtle)";};
      list.appendChild(card);
    });
    const g=document.getElementById("btn-gen-family-video"); if(g) g.disabled=characters.length<2;
  }

  function populateCharSelects() {
    ["family-rec-char-select","family-analyze-char-select","family-gen-char1","family-gen-char2"].forEach(id=>{
      const el=document.getElementById(id); if(!el) return;
      const cur=el.value; el.innerHTML=`<option value="">— Select Character —</option>`;
      characters.forEach(c=>{ const o=document.createElement("option"); o.value=c.id; o.textContent=`${c.avatar} ${c.name} (${roleLabel(c.role)})`; el.appendChild(o); });
      if(cur) el.value=cur;
    });
  }

  function openAddCharModal() {
    selectedTags=[]; currentAvatar="👤";
    ["family-edit-char-id","family-char-name","family-char-channel"].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=""; });
    const mt=document.getElementById("family-char-modal-title"); if(mt) mt.textContent="➕ New Character";
    const ap=document.getElementById("family-char-avatar-preview"); if(ap) ap.textContent="👤";
    document.querySelectorAll(".tag-toggle").forEach(t=>t.classList.remove("active"));
    const m=document.getElementById("modal-family-char"); if(m) m.style.display="flex";
  }

  function editCharacter(id) {
    const char=characters.find(c=>c.id===id); if(!char) return;
    selectedTags=[...(char.personality||[])]; currentAvatar=char.avatar||"👤";
    document.getElementById("family-edit-char-id").value=id;
    document.getElementById("family-char-modal-title").textContent=`✏️ Edit: ${char.name}`;
    document.getElementById("family-char-name").value=char.name;
    document.getElementById("family-char-role").value=char.role||"custom";
    document.getElementById("family-char-voice").value=char.voiceConfig?.edgeTtsVoice||"hi-IN-SwaraNeural";
    document.getElementById("family-char-channel").value=char.channelUrl||"";
    document.getElementById("family-char-avatar-preview").textContent=currentAvatar;
    document.getElementById("modal-family-char").style.display="flex";
  }

  function closeCharModal() { const m=document.getElementById("modal-family-char"); if(m) m.style.display="none"; }

  function toggleTag(el,tag) {
    if(selectedTags.includes(tag)){selectedTags=selectedTags.filter(t=>t!==tag);el.classList.remove("active");}
    else{selectedTags.push(tag);el.classList.add("active");}
  }

  function openEmojiPicker() { const m=document.getElementById("modal-emoji-picker"); if(m) m.style.display="flex"; }
  function setAvatar(e) { currentAvatar=e; const ap=document.getElementById("family-char-avatar-preview"); if(ap) ap.textContent=e; const m=document.getElementById("modal-emoji-picker"); if(m) m.style.display="none"; }

  async function saveCharacter() {
    const name=document.getElementById("family-char-name").value.trim();
    if(!name){showToast("error","Name Required","Character ka naam dalo!"); return;}
    const editId=document.getElementById("family-edit-char-id").value;
    const payload={id:editId||undefined,name,role:document.getElementById("family-char-role").value,avatar:currentAvatar,personality:selectedTags,channelUrl:document.getElementById("family-char-channel").value,voiceConfig:{edgeTtsVoice:document.getElementById("family-char-voice").value,pitch:"0Hz",rate:"1.0",volume:"+0%",trained:false,sampleCount:0}};
    try{ const res=await api("POST","/api/family/characters",payload); if(res.success){showToast("success","✅ Saved!",res.message);closeCharModal();await loadCharacters();} }catch(e){showToast("error","Error","Save failed: "+e.message);}
  }

  async function deleteCharacter(id) {
    const char=characters.find(c=>c.id===id);
    if(!confirm(`"${char?.name}" ko delete karo?`)) return;
    try{await api("DELETE",`/api/family/characters/${id}`);showToast("info","Deleted",`${char?.name} removed`);await loadCharacters();}catch(e){}
  }

  function selectCharForRecording(charId) {
    activeRecCharId=charId;
    const sel=document.getElementById("family-rec-char-select"); if(sel&&sel.value!==charId) sel.value=charId;
    const panel=document.getElementById("family-rec-panel"); if(!panel) return;
    if(!charId){panel.innerHTML=`<div class="text-center text-muted" style="padding:32px"><div style="font-size:36px">🎤</div><div class="text-sm mt-sm">Pehle ek character select karo</div></div>`; return;}
    const char=characters.find(c=>c.id===charId); if(!char) return;
    const samp=char.recordingSamples?.length||0;
    panel.innerHTML=`<div style="padding:16px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;padding:10px;background:var(--bg-hover);border-radius:var(--radius-md)"><div style="font-size:36px">${char.avatar}</div><div><div style="font-weight:700">${char.name}</div><div style="font-size:11px;color:${char.voiceConfig?.trained?"var(--accent-green)":"var(--accent-yellow)"}"> ${char.voiceConfig?.trained?"✅ Voice Trained!":samp+"/5 samples"}</div></div></div><div style="background:rgba(124,58,237,0.08);border:2px solid rgba(124,58,237,0.2);border-radius:var(--radius-md);padding:16px;text-align:center;margin-bottom:14px"><div style="font-size:12px;color:var(--text-muted)">Ye sentence bol ke record karo:</div><div style="font-size:15px;font-weight:600;margin-top:6px">${SENTENCES[samp%SENTENCES.length]}</div></div><div id="rec-waveform" style="height:40px;background:var(--bg-card);border-radius:6px;margin-bottom:12px;display:flex;align-items:center;justify-content:center;gap:3px">${Array(20).fill(0).map(()=>`<div class="wv-bar" style="width:3px;height:4px;background:rgba(124,58,237,0.3);border-radius:2px;transition:height 0.1s"></div>`).join("")}</div><div id="rec-timer" style="text-align:center;font-size:12px;color:var(--text-muted);margin-bottom:12px">00:00</div><div style="display:flex;gap:8px"><button id="btn-rec-start" onclick="familyStudio.startRecording()" class="btn btn-primary" style="flex:1">🔴 Record Karo</button><button id="btn-rec-stop" onclick="familyStudio.stopRecording()" class="btn btn-secondary" style="flex:1;display:none">⏹️ Rokko</button></div><div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">${(char.recordingSamples||[]).map((s,i)=>`<span style="background:rgba(16,185,129,0.15);color:var(--accent-green);font-size:10px;padding:3px 8px;border-radius:999px">✅ Sample ${i+1}</span>`).join("")}</div></div>`;
  }

  async function startRecording() {
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      audioChunks=[]; mediaRecorder=new MediaRecorder(stream);
      mediaRecorder.ondataavailable=e=>audioChunks.push(e.data);
      mediaRecorder.onstop=handleRecordingStop; mediaRecorder.start(); isRecording=true;
      document.getElementById("btn-rec-start").style.display="none";
      document.getElementById("btn-rec-stop").style.display="block";
      let secs=0;
      recordingTimer=setInterval(()=>{ secs++; const m=Math.floor(secs/60).toString().padStart(2,"0"),s=(secs%60).toString().padStart(2,"0"); const t=document.getElementById("rec-timer"); if(t) t.textContent=`${m}:${s}`; document.querySelectorAll(".wv-bar").forEach(b=>{b.style.height=(4+Math.random()*32)+"px";b.style.background="var(--accent-violet)";}); },100);
      showToast("info","🔴 Recording...","Sentence bol ke phir rokko!");
    }catch(e){showToast("error","Mic Error","Microphone access nahi mila: "+e.message);}
  }

  function stopRecording() { if(mediaRecorder&&isRecording){mediaRecorder.stop();mediaRecorder.stream?.getTracks().forEach(t=>t.stop());clearInterval(recordingTimer);isRecording=false;} }

  async function handleRecordingStop() {
    const blob=new Blob(audioChunks,{type:"audio/wav"}); const reader=new FileReader();
    reader.onloadend=async()=>{ const char=characters.find(c=>c.id===activeRecCharId); const samp=char?.recordingSamples?.length||0; const sentence=SENTENCES[samp%SENTENCES.length];
      try{ const res=await api("POST",`/api/family/characters/${activeRecCharId}/samples`,{audioBlob:reader.result,sampleText:sentence,duration:"~3s"});
        if(res.success){showToast("success",`✅ Sample ${res.totalSamples}/5 saved!`,res.voiceTrained?"🎉 Voice trained!":` ${5-res.totalSamples} aur samples chahiye!`);await loadCharacters();selectCharForRecording(activeRecCharId);}
      }catch(e){showToast("error","Save Error",e.message);}
    }; reader.readAsDataURL(blob);
  }

  async function testVoice(charId) {
    const char=characters.find(c=>c.id===charId); if(!char) return;
    const text=prompt(`${char.name} ki awaaz test karo:`,`Main ${char.name} hun! Namaste!`); if(!text) return;
    const u=new SpeechSynthesisUtterance(text); u.lang="hi-IN";
    u.pitch=1+(parseInt((char.voiceConfig?.pitch||"0").replace(/[^-\d]/g,""))||0)/10;
    u.rate=parseFloat(char.voiceConfig?.rate||"1");
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    showToast("info",`🔊 ${char.name} bol raha hai...`,text.slice(0,40));
  }

  function selectCharForAnalysis(charId) { const char=characters.find(c=>c.id===charId); const u=document.getElementById("family-channel-url"); if(char?.channelUrl&&u) u.value=char.channelUrl; }

  async function analyzeChannel() {
    const charId=document.getElementById("family-analyze-char-select")?.value;
    const url=document.getElementById("family-channel-url")?.value?.trim();
    if(!url){showToast("error","URL chahiye","YouTube channel URL daalo!"); return;}
    const btn=document.getElementById("btn-analyze-channel"); if(btn){btn.disabled=true;btn.textContent="⏳ Analyzing...";}
    try{
      const res=await api("POST","/api/family/analyze-channel",{channelUrl:url,characterId:charId||undefined});
      if(res.success){
        const a=res.analysis;
        const rd=document.getElementById("family-channel-result"); if(rd) rd.style.display="block";
        const ri=document.getElementById("family-channel-result-inner");
        if(ri) ri.innerHTML=`<div style="background:var(--bg-card);border-radius:8px;padding:12px;margin-bottom:8px"><div style="font-weight:700">${res.channelName}</div><div style="font-size:11px;color:var(--text-muted)">${a.contentType} • ${a.language} • ${a.comedyStyle}</div></div><div style="background:rgba(124,58,237,0.08);border-radius:8px;padding:10px;margin-bottom:8px"><div style="font-size:28px">${a.animationEmoji||"👩"}</div><div style="font-size:11px;font-weight:600;color:var(--accent-violet)">${a.animationStyle||"expressive cartoon"}</div><div style="font-size:10px;color:var(--text-muted);margin-top:4px">${a.summary||""}</div></div><div style="display:flex;flex-wrap:wrap;gap:4px">${(a.personality||[]).map(p=>`<span style="background:rgba(6,182,212,0.15);color:var(--accent-cyan);font-size:9px;padding:2px 7px;border-radius:999px">${p}</span>`).join("")}</div>`;
        if(charId){showToast("success","✅ Channel Analyzed!",`Animation: ${a.animationEmoji} ${a.animationStyle}`);await loadCharacters();}
        else showToast("success","📊 Done!",res.channelName);
      }
    }catch(e){showToast("error","Analysis Failed",e.message);}
    finally{if(btn){btn.disabled=false;btn.textContent="🔍 Analyze";}}
  }

  function renderScriptGrid() {
    const grid=document.getElementById("family-script-grid"); if(!grid) return; grid.innerHTML="";
    SCRIPTS.forEach(script=>{
      const card=document.createElement("div");
      card.style.cssText="background:var(--bg-card);border:1.5px solid var(--border-subtle);border-radius:var(--radius-md);padding:10px;cursor:pointer;transition:all 0.2s;text-align:center;";
      card.innerHTML=`<div style="font-size:24px;margin-bottom:4px">${script.emoji}</div><div style="font-size:11px;font-weight:600;margin-bottom:4px">${script.title}</div><div style="font-size:9px;color:var(--text-muted)">${script.dialogue.length} lines</div>`;
      card.onclick=()=>selectScript(script,card);
      card.onmouseenter=()=>{if(!card.classList.contains("selected")) card.style.borderColor="var(--accent-violet)";};
      card.onmouseleave=()=>{if(!card.classList.contains("selected")) card.style.borderColor="var(--border-subtle)";};
      grid.appendChild(card);
    });
  }

  function selectScript(script,card) {
    selectedScript=script;
    document.querySelectorAll("#family-script-grid > div").forEach(c=>{c.classList.remove("selected");c.style.borderColor="var(--border-subtle)";c.style.background="var(--bg-card)";});
    card.classList.add("selected"); card.style.borderColor="var(--accent-violet)"; card.style.background="rgba(124,58,237,0.1)";
    customDialogueLines=script.dialogue.map(d=>({speaker:d.s==="c1"?"char1":"char2",text:d.t}));
    renderDialogueLines();
    showToast("info",`📜 ${script.title} loaded!`,`${script.dialogue.length} dialogue lines`);
  }

  function renderDialogueLines() {
    const box=document.getElementById("family-dialogue-lines"); if(!box) return;
    if(customDialogueLines.length===0){box.innerHTML=`<div class="text-muted text-xs text-center" style="padding:16px">Koi dialogue nahi</div>`;return;}
    box.innerHTML=customDialogueLines.map((line,i)=>`<div style="display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:6px;background:${line.speaker==="char1"?"rgba(236,72,153,0.08)":"rgba(6,182,212,0.08)"};margin-bottom:4px"><span style="font-size:10px;font-weight:700;color:${line.speaker==="char1"?"#ec4899":"#06b6d4"};width:50px;flex-shrink:0">${line.speaker==="char1"?"Char 1":"Char 2"}</span><span style="font-size:12px;flex:1">${line.text}</span><button onclick="familyStudio.removeDialogueLine(${i})" style="background:none;border:none;cursor:pointer;color:var(--text-muted);font-size:12px">✕</button></div>`).join("");
  }

  function addDialogueLine() {
    const speaker=document.getElementById("family-dlg-speaker")?.value||"char1";
    const text=document.getElementById("family-dlg-line")?.value?.trim();
    if(!text) return; customDialogueLines.push({speaker,text}); document.getElementById("family-dlg-line").value=""; renderDialogueLines();
  }

  function removeDialogueLine(idx){customDialogueLines.splice(idx,1);renderDialogueLines();}

  function previewScript() {
    if(customDialogueLines.length===0){showToast("warning","Script khali hai","Pehle script select karo!");return;}
    const c1=characters.find(c=>c.id===document.getElementById("family-gen-char1")?.value);
    const c2=characters.find(c=>c.id===document.getElementById("family-gen-char2")?.value);
    let i=0;
    function next(){if(i>=customDialogueLines.length)return; const line=customDialogueLines[i++]; const ch=line.speaker==="char1"?c1:c2;
      const u=new SpeechSynthesisUtterance(line.text); u.lang="hi-IN";
      if(ch?.voiceConfig){u.pitch=1+(parseInt((ch.voiceConfig.pitch||"0").replace(/[^-\d]/g,""))||0)/10;u.rate=parseFloat(ch.voiceConfig.rate||"1");}
      u.onend=next; window.speechSynthesis.speak(u);
    }
    window.speechSynthesis.cancel(); next();
    showToast("info","🔊 Preview Playing","Dono characters mein script bol raha hai...");
  }

  function openGenerateVideoModal(){navigate("family");}
  function loadVideos(){showToast("info","Loading...","Family video library refresh ho rahi hai");}

  async function generateVideo() {
    const c1Id=document.getElementById("family-gen-char1")?.value;
    const c2Id=document.getElementById("family-gen-char2")?.value;
    if(!c1Id||!c2Id){showToast("error","Characters chahiye","Dono characters select karo!");return;}
    if(c1Id===c2Id){showToast("error","Same character!","Alag alag characters select karo!");return;}
    if(customDialogueLines.length===0){showToast("error","Dialogue khali!","Script ya dialogue add karo!");return;}
    const modal=document.getElementById("modal-family-generate"); if(modal) modal.style.display="flex";
    const c1=characters.find(c=>c.id===c1Id), c2=characters.find(c=>c.id===c2Id);
    const steps=[{p:15,s:"🎭 Characters load ho rahe hain...",sub:`${c1?.name} & ${c2?.name} ready`,a:"🎭"},{p:30,s:"🎙️ Voice synthesis shuru...",sub:"TTS engine dialogue process kar raha hai",a:"🎙️"},{p:50,s:"🖼️ Scene images generate...",sub:"Pollinations AI se visuals create ho raha hai",a:"🖼️"},{p:70,s:"✂️ Clips compile ho rahe hain...",sub:"Har dialogue ke liye scene cut ho raha hai",a:"✂️"},{p:85,s:"📝 Subtitles add ho rahi hain...",sub:"Hormozi style captions laga rahe hain",a:"📝"},{p:95,s:"🎞️ Final render...",sub:"MP4 file ready ho rahi hai",a:"🎞️"}];
    for(const step of steps){
      const pg=document.getElementById("family-gen-progress"); if(pg) pg.style.width=step.p+"%";
      const st=document.getElementById("family-gen-status"); if(st) st.textContent=step.s;
      const sb=document.getElementById("family-gen-sub"); if(sb) sb.textContent=step.sub;
      const an=document.getElementById("family-gen-anim"); if(an) an.textContent=step.a;
      const pc=document.getElementById("family-gen-pct"); if(pc) pc.textContent=step.p+"%";
      await new Promise(r=>setTimeout(r,1200));
    }
    try{
      const res=await api("POST","/api/family/generate-video",{char1Id:c1Id,char2Id:c2Id,scriptId:selectedScript?.id,customDialogue:customDialogueLines,bgScene:document.getElementById("family-bg-scene")?.value,duration:document.getElementById("family-vid-dur")?.value});
      const pg=document.getElementById("family-gen-progress"); if(pg) pg.style.width="100%";
      const st=document.getElementById("family-gen-status"); if(st) st.textContent="✅ Video Ready!";
      const an=document.getElementById("family-gen-anim"); if(an) an.textContent="🎉";
      setTimeout(()=>{if(modal)modal.style.display="none";showToast("success","🎬 Comedy Video Ready!",`${c1?.name} & ${c2?.name} ki video ban gayi!`);},2000);
    }catch(e){if(modal)modal.style.display="none";showToast("error","Generation Failed",e.message);}
  }

  function injectStyles() {
    if(document.getElementById("family-studio-styles"))return;
    const style=document.createElement("style"); style.id="family-studio-styles";
    style.textContent=".tag-toggle{display:block;text-align:center;padding:5px 4px;font-size:10px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:var(--radius-sm);cursor:pointer;transition:all 0.15s;color:var(--text-secondary);user-select:none;}.tag-toggle:hover{border-color:var(--accent-violet);color:var(--accent-violet);}.tag-toggle.active{background:rgba(124,58,237,0.2);border-color:var(--accent-violet);color:var(--accent-violet);font-weight:700;}.emoji-pick:hover{background:rgba(124,58,237,0.15);transform:scale(1.2);}input[type=range]{width:100%;accent-color:var(--accent-violet);}";
    document.head.appendChild(style);
  }

  return{init:loadCharacters,loadCharacters,openAddCharModal,editCharacter,closeCharModal,saveCharacter,deleteCharacter,toggleTag,openEmojiPicker,setAvatar,selectCharForRecording,startRecording,stopRecording,testVoice,selectCharForAnalysis,analyzeChannel,addDialogueLine,removeDialogueLine,previewScript,openGenerateVideoModal,generateVideo,loadVideos,renderScriptGrid,injectStyles};
})();
familyStudio.injectStyles();
