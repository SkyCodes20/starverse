// Sound is opt-in. Only the selected layers are fetched, and the browser can
// cache the MP3s. Keeping the decodes out of page load also helps mobile Safari.
(() => {
  const el = id => document.getElementById('focus-'+id);
  const desk = document.getElementById('desk');
  const launcher = document.getElementById('desk-audio');
  const panel = el('dialog');
  const key = 'starverse.focus-audio';
  const sounds = [
    ['rain','Gentle rain','M6 14a4 4 0 0 1 0-8 6 6 0 0 1 11 2 3 3 0 1 1 1 6H6M8 17l-1 3m6-3-1 4m6-4-1 3'],
    ['fire','Fireplace','M12 2c1 6-6 6-4 12-2-1-3-3-3-4-6 15 19 16 14 2l-2-5c0 3-1 3-2 4 1-4-1-7-3-9ZM9 21c-1-3 2-5 3-7 1 2 4 4 3 7'],
    ['ocean','Slow tide','M2 11c7 0 8-11 17-6-8-1-5 9 3 7M2 15q3 3 6 0t6 0 8 0M2 20q3 3 6 0t6 0 8 0'],
    ['forest','Cedar grove','M9 2 4 10h3l-5 8h14l-5-8h3ZM9 18v4m7-12 2-4 4 7h-2l3 5h-5m0 0v3'],
    ['brook','Mossy creek','M2 9l5-5 4 4 4-5 7 7H3m9 0c-18 6 16 4 2 12M2 18h3m13-5h4'],
    ['night','Night garden','M19 13A8 8 0 0 1 10 3a9 9 0 1 0 9 10ZM18 2v6m-3-3h6m-1 13v4m-2-2h4'],
    ['wind','Pine breeze','M2 8h10a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M5 16h8a3 3 0 1 1-3 3'],
    ['train','Sleeper train','M5 5q0-3 7-3t7 3v11q0 2-2 2H7q-2 0-2-2ZM5 11h14M8 14v.5m8-.5v.5M8 18l-3 4m11-4 3 4M6 6h12'],
    ['cabin','Rainy cabin','M2 12 12 4l10 8M5 10v11h14V10M10 21v-7h4v7M3 3 2 6m19-3-1 3',{rain:.68,fire:.68}],
    ['coast','Coastal dusk','M2 14h20M7 14a5 5 0 0 1 10 0M12 4v2M4 7l2 2m14-2-2 2M4 18h16m-12 3h8',{ocean:.86,night:.48}],
    ['valley','Hidden valley','M1 19 9 6l5 8 3-6 6 11H1Zm5-5 3-2 3 2M15 2v3m-2-1h4',{forest:.75,brook:.62}],
    ['window','Window seat','M4 5q0-2 2-2h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2ZM4 15h16M10 6l-3 5m9-4-2 4',{train:.76,rain:.57}],
    ['brown','Brown noise','M2 11v2m4-5v8m4-12v16m4-16v16m4-12v8m4-5v2'],
    ['pink','Pink noise','M2 10v4m4-8v12m4-9v6m4-11v16m4-13v10m4-7v4'],
    ['tones','Binaural','M2 12Q7 0 12 12t10 0M2 12q5 12 10 0t10 0']
  ];
  const glyph = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
  let preferences = {};
  try { preferences = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const byId = id => sounds.find(s=>s[0]===id);
  const suggested = () => window.universeTheme.get()==='dark' ? 'fire' : 'rain';
  let chosen = byId(preferences.sound)?.[0];
  let selected = chosen || suggested();
  let volume = Number.isFinite(preferences.volume) ? Math.max(0,Math.min(100,preferences.volume)) : 28;
  let muted = false, state = 'idle', sequence = 0;
  let context, output, playing, request, suspendTimer;
  el('end').checked = preferences.end !== false;
  el('volume').value = volume;
  function remember() {
    try { localStorage.setItem(key,JSON.stringify({sound:chosen,volume,end:el('end').checked})); } catch {}
  }

  // A short overlap also removes encoder padding in browsers that retain it.
  async function ambience(name, signal) {
    const response = await fetch('assets/focus/'+name+'.mp3',{signal});
    if (!response.ok) throw Error('Audio unavailable');
    const data = await context.decodeAudioData(await response.arrayBuffer());
    const trim = Math.round(data.sampleRate*.08);
    const overlap = Math.round(data.sampleRate*.42);
    const length = data.length - 2*trim - overlap;
    for (let ch=0; ch<data.numberOfChannels; ch++) {
      const samples = data.getChannelData(ch);
      for (let i=0; i<overlap; i++) {
        const angle = i/overlap*Math.PI/2;
        samples[trim+i] = samples[trim+length+i]*Math.cos(angle)+samples[trim+i]*Math.sin(angle);
      }
    }
    return {data,start:trim/data.sampleRate,end:(trim+length)/data.sampleRate};
  }

  // Filter random samples into a short reusable buffer, with no audio thread
  // callbacks. Brown noise has more bass than pink noise.
  function noise(name) {
    const rate = 24000;
    const data = context.createBuffer(1,rate*9,rate);
    const samples = data.getChannelData(0);
    let low=0, mid=0, high=0, energy=0;
    for (let i=0;i<samples.length;i++) {
      const x = Math.random()*2-1;
      low = .989*low + x*.1;
      mid = .92*mid + x*.23;
      high = .55*high + x*.38;
      const y = name==='brown' ? low : low+mid+high+.18*x;
      samples[i]=y;
      energy+=y*y;
    }
    const scale = (name==='brown' ? .072 : .05)/Math.sqrt(energy/samples.length);
    for (let i=0;i<samples.length;i++) samples[i]*=scale;
    const n=rate/4;
    for (let i=0;i<n;i++) {
      const t=i/n*Math.PI/2;
      samples[i]=samples[i]*Math.sin(t)+samples[samples.length-n+i]*Math.cos(t);
    }
    return {data,start:0,end:(samples.length-n)/rate};
  }

  function begin(layers) {
    const bus=context.createGain(), sources=[];
    bus.gain.value=0;
    bus.connect(output);
    if (selected==='tones') {
      // Separate left and right signals, with an 8 Hz difference.
      const stereo=context.createChannelMerger(2);
      const quiet=context.createGain();
      quiet.gain.value=.055;
      stereo.connect(quiet).connect(bus);
      [174,182].forEach((hz,i)=>{
        const tone=context.createOscillator();
        tone.frequency.value=hz;
        tone.connect(stereo,0,i);
        sources.push(tone);
      });
    }
    for (const {data,start,end,level} of layers) {
      const source=context.createBufferSource();
      source.buffer=data;
      source.loop=true;
      source.loopStart=start;
      source.loopEnd=end;
      const gain=context.createGain();
      gain.gain.value=level;
      source.connect(gain).connect(bus);
      sources.push(source);
    }
    const now=context.currentTime;
    for (const s of sources) s.start(now,s.loopStart || 0);
    bus.gain.setTargetAtTime(1,now,.19);
    return () => {
      const t=context.currentTime;
      bus.gain.setTargetAtTime(0,t,.09);
      for (const s of sources) s.stop(t+.7);
      sources[0].onended=()=>bus.disconnect();
    };
  }
  function stop(next='idle') {
    sequence++;
    request?.abort();
    playing?.();
    playing=null;
    clearTimeout(suspendTimer);
    if (context) suspendTimer=setTimeout(()=>context.suspend().catch(()=>{}),780);
    state=next;
    render();
  }
  async function play() {
    const ticket=++sequence;
    clearTimeout(suspendTimer);
    request?.abort();
    request=new AbortController();
    const {signal}=request;
    const sound=selected;
    state='loading';
    render();
    try {
      if (!context) {
        context=new (window.AudioContext || window.webkitAudioContext)();
        output=context.createGain();
        output.connect(context.destination);
        updateLevel();
      }
      await context.resume();
      if (ticket!==sequence) return;
      const mix=byId(sound)[3] || (sound==='tones' ? {} : {[sound]:1});
      const layers=await Promise.all(Object.entries(mix).map(async ([name,level])=>{
        const buffer=['pink','brown'].includes(name) ? noise(name) : await ambience(name,signal);
        return {...buffer,level};
      }));
      if (ticket!==sequence) return;
      playing?.();
      playing=begin(layers);
      state='playing';
      render();
    } catch {
      if (ticket===sequence) stop('error');
    }
  }

  function updateLevel() {
    const level = muted ? 0 : volume;
    window.dispatchEvent(new CustomEvent('audio-level',{detail:level}));
    if (output) output.gain.setTargetAtTime(level/100,context.currentTime,.025);
    el('level').textContent=level+'%';
    el('mute').innerHTML=glyph('M3 9h4l5-4v14l-5-4H3Z'+(level ? 'M16 9q3 3 0 6m3-9q6 6 0 12' : 'M16 9l6 6m0-6-6 6'));
    el('mute').setAttribute('aria-label',level ? 'Mute' : 'Unmute');
    el('mute').title=level ? 'Mute' : 'Unmute';
  }
  const active = () => state==='loading' || state==='playing';
  function render() {
    const title = byId(selected)[1];
    const action = state==='loading' ? 'Cancel' : state==='playing' ? 'Pause' : 'Play';
    panel.dataset.state=state;
    el('title').textContent=title;
    el('play').innerHTML=state==='loading' ? icon('x') : active() ? glyph('M6 6h12v12H6Z') : icon('play');
    el('play').setAttribute('aria-label',action+' '+title);
    el('play').title=action;
    const message = {error:'Couldn’t play this sound. Try another or check your connection.',loading:'Loading…',playing:'Playing',paused:'Paused',idle:'Press play or choose a sound.'};
    el('status').textContent=message[state]+(selected==='tones' && state!=='error' ? ' Use stereo headphones · 8 Hz difference.' : '');
    for (const b of el('options').children) b.setAttribute('aria-pressed',b.dataset.sound===selected);
    window.dispatchEvent(new CustomEvent('audio-update',{detail:{state,title}}));
    launcher.dataset.state=state;
    launcher.title=active() ? title+' · Open audio controls' : 'Focus audio';
    launcher.setAttribute('aria-label',launcher.title);
    launcher.lastElementChild.textContent=state==='loading' ? 'Loading…' : state==='playing' ? title : 'Audio';
  }
  for (const [name,label,path] of sounds) {
    const button=document.createElement('button');
    button.dataset.sound=name;
    button.innerHTML=glyph(path)+label;
    button.onclick=()=>{
      chosen=selected=name;
      remember();
      play();
    };
    el('options').append(button);
  }
  el('play').onclick=()=>{
    if(state==='loading')return stop();
    if(state==='playing'||state==='paused'){
      const pause=state==='playing', token=sequence;
      state=pause?'paused':'playing';render();
      (pause?context.suspend():context.resume()).catch(()=>{if(sequence===token)stop('error')});
    } else play();
  };
  el('volume').oninput=e=>{ volume=Number(e.target.value); muted=false; updateLevel(); remember(); };
  el('mute').onclick=()=>{
    if (!volume) { volume=28; el('volume').value=volume; remember(); muted=false; }
    else muted=!muted;
    updateLevel();
  };
  el('end').onchange=remember;
  launcher.onclick=()=>{
    if (!chosen && state==='idle') selected=suggested();
    render();
    panel.showModal();
    panel.scrollTop=0;
  };
  el('close').innerHTML=icon('x');
  el('close').onclick=()=>panel.close();
  panel.onkeydown=e=>e.stopPropagation();
  panel.onclick=e=>{
    if (e.target!==panel) return;
    const box=panel.getBoundingClientRect();
    if (e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) panel.close();
  };
  desk.addEventListener('focus-finished',()=>{ if (el('end').checked) stop(); });
  // Native 'close' can be dispatched a frame later, especially in another tab.
  // React to the actual dialog state for Escape, navigation and the X alike.
  new MutationObserver(()=>{
    if (desk.open || ['study','garden','revision'].includes(document.body.dataset.page) || document.body.classList.contains('mini-on')) return;
    if (panel.open) panel.close();
    stop();
  }).observe(desk,{attributes:true,attributeFilter:['open']});
  window.addEventListener('pagehide',()=>stop());
  window.focusAudio={open:launcher.onclick,stop:()=>stop(),toggle:el('play').onclick,
    volume:value=>{el('volume').value=value;el('volume').dispatchEvent(new Event('input'))},
    snapshot:()=>({state,title:byId(selected)[1],level:muted?0:volume})};
  window.addEventListener('hashchange',()=>{
    if(!desk.open && !location.hash.startsWith('#dsa/solve/') && !document.body.classList.contains('mini-on') && !['study','garden','revision'].includes(document.body.dataset.page)){
      if(panel.open)panel.close();
      if(active()||state==='paused')stop();
    }
  });
  updateLevel();
  render();
})();
