// The study desk and the standalone view share one countdown and audio bus.
// A session stays with its starting problem until paused, reset or finished.
(() => {
  const view=document.getElementById('study');
  const $=id=>document.getElementById('center-'+id);
  const timer=window.studyClock, sound=window.focusAudio, store=window.studyStore;
  const active=()=>document.body.dataset.page==='study';
  const sliders='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/></svg>';
  view.innerHTML=`
    <header class="orbit-header">
      <h2>Study Center<span>.</span></h2>
      <div class="mode-options"><button id="center-mini" class="orbit-link">▣ Mini</button>
      <button id="center-zen" class="orbit-link">${icon('expand')}Zen mode</button></div>
    </header>
    <p id="center-warning" role="alert" hidden></p>
    <div class="center-layout">
      <div class="center-core">
        <div class="dial">
          <svg viewBox="0 0 260 260" aria-hidden="true">
            <circle class="dial-ticks" cx="130" cy="130" r="122"/>
            <circle class="dial-track" cx="130" cy="130" r="112"/>
            <circle id="center-arc" cx="130" cy="130" r="112" transform="rotate(-90 130 130)"/>
            <circle id="center-planet" cx="130" cy="18" r="4"/>
          </svg>
          <div class="dial-face">
            <span class="eyebrow" id="center-phase"></span>
            <span id="center-time" role="timer"></span>
            <span id="center-round"></span>
          </div>
        </div>
        <div class="center-controls">
          <button id="center-reset" title="Reset timer" aria-label="Reset timer">${icon('reset')}</button>
          <button id="center-run"></button>
          <button id="center-settings" aria-label="Timer settings and breaks" title="Timer settings and breaks" aria-haspopup="dialog">${sliders}</button>
        </div>
        <div class="zen-extra"><button id="center-zen-audio"></button><button id="center-float">Mini ↘</button></div>
        <button class="orbit-link" id="center-skip" hidden>Skip break →</button>
        <p id="center-owner" hidden></p>
        <button id="center-exit" class="orbit-link">${icon('collapse')}Exit Zen</button>
      </div>
      <div class="center-side">
        <div class="center-choice">
          <span class="eyebrow">Session</span>
          <button id="center-plan" aria-haspopup="dialog"><span></span>${icon('arrow')}</button>
          <small id="center-length"></small>
        </div>
        <div class="center-choice sound-choice">
          <div>
            <span class="eyebrow">Soundscape</span>
            <button id="center-audio" aria-haspopup="dialog"><span></span>${icon('arrow')}</button>
            <small id="center-audio-info"></small>
          </div>
          <button id="center-listen"></button>
        </div>
        <details id="center-log">
          <summary><span class="eyebrow">Focus today</span><strong id="center-total"></strong></summary>
          <small>Live total across Study Center and DSA. The last 30 sessions appear below.</small>
          <div id="center-history"></div>
        </details>
        <a id="garden-link" href="#garden"><span class="garden-thumb"></span><span><strong>Focus Companions ↗</strong><small></small><progress max="1" value="0"></progress></span></a>
      </div>
    </div>

    <footer class="orbit-links"><a href="#dsa">${icon('layers')}DSA Journey</a>
      <a href="#stars">${icon('stars')}Constellations</a></footer>
    <div id="center-notice" role="status"></div>`;
  function setText(id,value){
    if($(id).textContent!==value)$(id).textContent=value;
  }
  // Mini is a second display for the same timer. Only the grip can move it.
  const mini=document.createElement('aside');
  mini.id='mini-clock';
  mini.hidden=true;
  mini.dataset.noSwipe='';
  mini.setAttribute('aria-label','Floating study timer');
  mini.innerHTML=`<div id="center-grip" title="Drag timer"><small id="center-mini-phase"></small><strong id="center-mini-time"></strong></div>
    <button id="center-mini-run" aria-label="Play"></button>
    <button id="center-mini-sound" aria-label="Choose sound">♫</button>
    <button id="center-mini-back" aria-label="Return to Study Center">${icon('expand')}</button>
    <button id="center-mini-close" aria-label="Hide mini timer">${icon('x')}</button>`;
  document.body.append(mini);
  function float(on){
    mini.hidden=!on;
    document.body.classList.toggle('mini-on',on);
    if(on){render(timer.snapshot());audio(sound.snapshot());fit();}
  }
  function launchMini(){
    zen(false);float(true);
    $('mini-back').focus({preventScroll:true});
    location.hash='home';
  }
  $('mini').onclick=$('float').onclick=launchMini;
  $('mini-run').onclick=timer.toggle;
  $('mini-sound').onclick=$('zen-audio').onclick=sound.open;
  $('mini-back').onclick=()=>{location.hash='study';};
  $('mini-close').onclick=()=>{
    float(false);
    if(!active()&&!['garden','revision'].includes(document.body.dataset.page))sound.stop();
  };
  let drag;
  function fit(x=mini.offsetLeft,y=mini.offsetTop){
    if(mini.hidden)return;
    mini.style.left=Math.max(6,Math.min(innerWidth-mini.offsetWidth-6,x))+'px';
    mini.style.top=Math.max(6,Math.min(innerHeight-mini.offsetHeight-6,y))+'px';
  }
  // Shift the companion only if it would obscure a newly selected problem.
  window.addEventListener('star-selected',()=>{
    if(mini.hidden)return;
    const card=document.getElementById('sky-card').getBoundingClientRect();
    const box=mini.getBoundingClientRect();
    if(box.right>card.left && box.left<card.right && box.bottom>card.top && box.top<card.bottom)
      fit(card.left>box.width+18 ? card.left-box.width-12 : (innerWidth-box.width)/2,
        card.top>innerHeight*.35 ? card.top-box.height-68 : innerHeight-box.height-12);
  });
  const grip=$('grip');
  grip.onpointerdown=e=>{
    grip.setPointerCapture(e.pointerId);
    drag=[e.clientX-mini.offsetLeft,e.clientY-mini.offsetTop];
  };
  grip.onpointermove=e=>{if(drag)fit(e.clientX-drag[0],e.clientY-drag[1]);};
  grip.onlostpointercapture=()=>drag=null;
  window.addEventListener('resize',()=>fit());
  let idle;
  function awaken(){
    clearTimeout(idle);
    view.classList.remove('quiet');
    if(document.body.classList.contains('in-zen'))idle=setTimeout(()=>view.classList.add('quiet'),3000);
  }
  for(const event of ['pointermove','pointerdown','keydown','focusin'])
    window.addEventListener(event,()=>{if(document.body.classList.contains('in-zen'))awaken();},{passive:true});

  function render(state) {
    if(state && !mini.hidden){
      setText('mini-time',state.text);
      setText('mini-phase',state.name+(state.owner?' · '+state.owner:''));
      const action=state.running?'Pause':'Play';
      if($('mini-run').title!==action){
        $('mini-run').title=action;
        $('mini-run').setAttribute('aria-label',action);
        $('mini-run').innerHTML=icon(action.toLowerCase());
      }
    }
    if(!active()||!state)return;
    updateTotal(state);
    const {left,minutes,text,phase,name,settings,rounds,owner,running,started}=state;
    const pomo=settings.mode==='pomo';
    const progress=1-left/(minutes*60000);
    const perimeter=2*Math.PI*112;
    $('arc').setAttribute('stroke-dasharray',progress*perimeter+' '+perimeter);
    $('planet').setAttribute('transform','rotate('+progress*360+' 130 130)');
    setText('phase',name);
    setText('time',text);
    const action=running?'Pause':started?'Resume':'Start';
    if($('run').dataset.action!==action){
      $('run').dataset.action=action;
      $('run').innerHTML=icon(running?'pause':'play')+action;
    }
    setText('round',phase!=='focus'?'Rest':pomo?'Round '+(rounds+1)+' of '+settings.rounds:
      !left?'Complete':started&&!running?'Paused':minutes+' min');
    $('skip').hidden=phase==='focus';
    $('owner').hidden=!(owner && (started || phase!=='focus'));
    setText('owner','Linked to LC '+owner+' · Reset to start a separate session.');
    const label=pomo?'Pomodoro':'Simple timer';
    if($('plan').firstChild.textContent!==label)$('plan').firstChild.textContent=label;
    setText('length',settings.focus+' min focus'+(pomo?' · '+settings.short+' / '+settings.long+' min breaks':' · No breaks'));
  }
  // Cache settled rows. Each pause replaces the row for this owner and start time.
  // While running, add only the focus time that the stored row does not include.
  let totalsDay,loggedTotal=0,loggedBySession=new Map();
  function updateTotal(state){
    if(totalsDay!==new Date().toDateString()){history();return}
    let current=0;
    if(state?.phase==='focus' && state.started){
      const recorded=loggedBySession.get(state.owner+'-'+state.started)||0;
      const midnight=new Date().setHours(0,0,0,0);
      current=Math.min(Date.now()-midnight,Math.max(0,state.elapsed-recorded));
    }
    setText('total',timer.format(loggedTotal+current));
  }
  function history(){
    if(!active())return;
    $('warning').hidden=!store.warning();
    setText('warning',store.warning());
    totalsDay=new Date().toDateString();
    loggedTotal=0;loggedBySession.clear();
    const rows=[];
    for(const [owner,data] of Object.entries({...store.entries(),0:store.get(0)})){
      for(const event of data.events||[]){
        if(event.kind!=='focus')continue;
        const duration=event.elapsed??(event.minutes*60000);
        if(event.started)loggedBySession.set(owner+'-'+event.started,duration);
        if(new Date(event.at).toDateString()===totalsDay)loggedTotal+=duration;
        rows.push({...event,owner:+owner,elapsed:duration});
      }
    }
    rows.sort((a,b)=>b.at-a.at);
    updateTotal(timer.snapshot());
    const host=$('history');
    host.replaceChildren();
    if(!rows.length)host.textContent='Pause or finish a session to log time.';
    for(const row of rows.slice(0,30)){
      const line=document.createElement('div');
      const date=document.createElement('time');
      date.textContent=new Date(row.at).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
      line.append(date,(row.owner?'LC '+row.owner+' · ':'')+timer.format(row.elapsed||0)+' · '+(row.state==='running'?'active':row.state||'complete'));
      host.append(line);
    }
  }
  function audio({title,state}){
    const playing=state==='playing'||state==='loading';
    setText('zen-audio',(playing?'♫ ':'♪ ')+title);
    $('mini-sound').title=title;
    $('mini-sound').classList.toggle('playing',playing);
    $('audio').firstChild.textContent=title;
    $('listen').innerHTML=icon(playing?'pause':'play');
    $('listen').setAttribute('aria-label',(playing?'Pause ':'Play ')+title);
    setText('audio-info',({idle:'Choose from 15 sounds',playing:'Playing',paused:'Paused',loading:'Loading…',error:'Unavailable · Try another sound'})[state]);
  }
  function zen(on){
    document.body.classList.toggle('in-zen',on);
    if(on){float(false);window.scrollTo(0,0);}
    awaken();
    if(active())$(on?'exit':'zen').focus({preventScroll:true});
  }
  $('zen').onclick=()=>zen(true);
  $('exit').onclick=()=>zen(false);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&document.body.classList.contains('in-zen')&&!document.querySelector('dialog[open]'))zen(false);
  });
  $('listen').onclick=sound.toggle;
  $('audio').onclick=sound.open;
  $('run').onclick=timer.toggle;
  $('reset').onclick=timer.reset;
  $('skip').onclick=timer.reset;
  $('settings').onclick=$('plan').onclick=timer.configure;
  let clear;
  window.addEventListener('timer-feedback',e=>{
    if(!active())return;
    clearTimeout(clear);
    setText('notice',e.detail);
    clear=setTimeout(()=>setText('notice',''),3000);
  });
  window.addEventListener('timer-update',e=>render(e.detail));
  window.addEventListener('timer-history',history);
  window.addEventListener('desk-sync',history);
  window.addEventListener('desk-storage',()=>{if(active()&&store.warning())history();});
  window.addEventListener('audio-update',e=>audio(e.detail));
  function route(){
    if(document.body.dataset.page==='garden'){float(false);timer.attach(0)}
    if(!active()){
      if(document.body.classList.contains('in-zen'))zen(false);
      return;
    }
    timer.attach(0);
    float(false);
    audio(sound.snapshot());
    history();
  }
  window.addEventListener('hashchange',route);
  route();
})();
