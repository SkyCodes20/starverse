// One active countdown. Keep its deadline on the starting problem, even if
// a different notebook is on screen. Pauses update one stable history row.
window.studyClock = (() => {
  const desk=document.getElementById('desk');
  const el=name=>document.getElementById('desk-'+name);
  const inCenter=()=>(['study','garden','revision'].includes(document.body.dataset.page)||document.body.classList.contains('mini-on')) && !desk.open;
  const feedback=message=>window.dispatchEvent(new CustomEvent('timer-feedback',{detail:message}));
  const store=window.studyStore;
  const $=name=>document.getElementById('timer-'+name);
  const panel=document.getElementById('clock-dialog');
  const defaults={mode:'simple',focus:25,short:5,long:15,rounds:4,auto:false,chime:true};
  const names={focus:'Focus',short:'Short break',long:'Long break'};
  const settingsKey='starverse.clock.settings';
  const ownerKey='starverse.clock.owner';
  const countKey='starverse.clock.rounds';
  const read=k=>{try{return JSON.parse(localStorage.getItem(k));}catch{return null;}};
  const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
  const valid=s=>s && ['simple','pomo'].includes(s.mode) &&
    Object.entries({focus:180,short:60,long:60,rounds:12}).every(([key,max])=>
      Number.isInteger(s[key])&&s[key]>0&&s[key]<=max);
  const saved=read(settingsKey);
  // Ignore malformed preferences without changing existing clocks or history.
  let settings={...defaults};
  if(valid(saved)){
    for(const key of Object.keys(defaults)){
      if(typeof saved[key]===typeof defaults[key])settings[key]=saved[key];
    }
  }
  const storedRounds=read(countKey);
  let rounds=Number.isInteger(storedRounds)&&storedRounds>=0&&storedRounds<settings.rounds?storedRounds:0;
  let viewed,owner,clock,interval,tone,plainTitle='',lastTitle='';
  const fresh=phase=>({phase,minutes:settings[phase],left:settings[phase]*60000,end:0,started:0});
  const remaining=c=>c.end?Math.min(c.minutes*60000,Math.max(0,c.end-Date.now())):c.left;
  const used=c=>c.started?c.minutes*60000-remaining(c):0;
  const elapsed=id=>clock && owner===id && clock.phase==='focus'?used(clock):0;
  const format=ms=>{
    const n=Math.floor(ms/1000);
    return n<60?(ms&&n===0?'<1s':n+'s'):Math.floor(n/60)+'m '+String(n%60).padStart(2,'0')+'s';
  };
  function unlock(){
    if(!settings.chime)return;
    try {
      tone??=new (window.AudioContext||window.webkitAudioContext)();
      if(tone.state==='suspended')tone.resume().catch(()=>{});
    }catch{}
  }
  function chime(){
    if(!settings.chime||tone?.state!=='running')return;
    const oscillator=tone.createOscillator(),gain=tone.createGain(),now=tone.currentTime;
    oscillator.frequency.value=660;
    gain.gain.setValueAtTime(0,now);
    gain.gain.linearRampToValueAtTime(.045,now+.024);
    gain.gain.exponentialRampToValueAtTime(.0001,now+1.15);
    oscillator.connect(gain).connect(tone.destination);
    oscillator.start();oscillator.stop(now+1.2);
  }
  function title(value) {
    if(document.title!==lastTitle)plainTitle=document.title;
    if(value) {
      lastTitle=value+' · '+names[clock.phase]+' · STARVERSE';
      if(document.title!==lastTitle)document.title=lastTitle;
    } else {
      if(document.title===lastTitle)document.title=plainTitle;
      lastTitle='';
    }
  }
  function snapshot(){
    if(!clock)return null;
    const left=remaining(clock),seconds=Math.ceil(left/1000);
    const text=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
    return {text,left,phase:clock.phase,name:names[clock.phase],minutes:clock.minutes,owner,
      running:!!clock.end,started:clock.started,elapsed:used(clock),settings,rounds};
  }
  function render(){
    if(!clock)return;
    const current=snapshot(), {text,left}=current;
    title(clock.end?text:'');
    if(inCenter()||desk.open)window.dispatchEvent(new CustomEvent('timer-update',{detail:current}));
    if(!desk.open)return;
    el('countdown').textContent=text;
    el('run').style.setProperty('--elapsed',(1-left/(clock.minutes*60000))*360+'deg');
  }
  function controls(){
    clearInterval(interval);
    if(clock.end)interval=setInterval(tick,500);
    const action=clock.end?'Pause':clock.started?'Resume':'Start';
    el('run').innerHTML=icon(clock.end?'pause':'play');
    el('run').title=action+' '+names[clock.phase].toLowerCase()+' timer';
    el('run').setAttribute('aria-label',el('run').title);
    const label=[clock.phase!=='focus'||settings.mode==='pomo'?names[clock.phase]:'',
      owner!==viewed?(owner?'LC '+owner:'Study Center'):''].filter(Boolean).join(' · ');
    el('owner').hidden=!label;
    el('owner').textContent=label;
    el('owner').title='Focus time is logged under the starting problem';
    const select=el('duration');
    select.querySelector('[data-custom]')?.remove();
    if(![...select.options].some(o=>+o.value===clock.minutes)){
      const option=new Option(clock.minutes+' min',clock.minutes);option.dataset.custom='';select.add(option);
    }
    select.value=clock.minutes;
    select.disabled=!!clock.end || clock.phase!=='focus';
    render();
  }
  function save(state,previous=clock){
    const fields={clock};
    const events=store.get(owner).events||[];
    if(state && previous.phase==='focus' && previous.started) {
      const elapsed=state==='complete'?previous.minutes*60000:used(previous);
      const rest=events.filter(e=>e.kind!=='focus'||e.started!==previous.started);
      if(elapsed>0)rest.push({
        kind:'focus',at:state==='complete'?previous.end:Date.now(),
        started:previous.started,minutes:previous.minutes,elapsed,state
      });
      fields.events=rest.sort((a,b)=>b.at-a.at);
    }
    store.save(owner,fields);
    window.memories.sync(clock.phase==='focus'?clock.end:0);
    write(ownerKey,clock.started||clock.phase!=='focus'||settings.mode==='pomo'?owner:null);
    if(fields.events)window.dispatchEvent(new CustomEvent('timer-history',{detail:owner}));
    controls();
  }
  function tick(){
    if(!clock?.end||remaining(clock)>0){render();return;}
    const ended=clock;
    const focus=ended.phase==='focus';
    let next='focus';
    if(focus && settings.mode==='pomo'){
      rounds=(rounds+1)%settings.rounds;
      write(countKey,rounds);
      next=rounds?'short':'long';
    }
    clock=fresh(next);
    // Do not invent study sessions while the browser was closed or asleep.
    const timely=Date.now()-ended.end<5000;
    if(settings.mode==='simple' && focus)clock.left=0;
    if(settings.mode==='pomo' && settings.auto && timely && (desk.open || inCenter())){
      clock.started=Date.now();
      clock.end=clock.started+clock.left;
    }
    save(focus?'complete':null,ended);
    if(focus)desk.dispatchEvent(new Event('focus-finished'));
    if(timely)chime();
    if(panel.open)fields();
    if(desk.open || inCenter())feedback(names[ended.phase]+' complete');
  }
  function attach(id){
    viewed=Number(id);
    if(clock && (clock.end || clock.started || owner===viewed || clock.phase!=='focus')){
      tick();controls();return;
    }
    owner=viewed;
    const prior=store.get(owner).clock;
    if(prior && (prior.end||prior.started||prior.phase && prior.phase!=='focus')){
      clock={phase:'focus',...prior};
      if(!clock.started && (clock.end || clock.left>0 && clock.left<clock.minutes*60000))
        clock.started=Math.max(1,(clock.end||Date.now()+clock.left)-clock.minutes*60000);
    } else clock=fresh('focus');
    tick();controls();
  }
  function recover(){
    if(clock?.end || clock?.started || (clock && document.body.classList.contains('mini-on')))return;
    const ref=read(ownerKey);
    const rows=Object.entries({...store.entries(),0:store.get(0)});
    const active=rows.find(([id,item])=>Number(id)===ref && item.clock?.end) ||
      rows.find(([,item])=>item.clock?.end) ||
      rows.find(([id,item])=>Number(id)===ref && (item.clock?.started || item.clock?.phase && item.clock.phase!=='focus'));
    if(active){clock=null;attach(Number(active[0]));}
    else if(!desk.open)clock=null;
  }
  function toggle(){
    unlock();
    if(clock.end){
      const left=remaining(clock);
      if(!left)return tick();
      clock={...clock,left,end:0};
      save('paused');
    } else {
      const now=Date.now();
      const resume=!!clock.started;
      if(!resume && clock.phase==='focus')owner=viewed;
      const left=clock.left||clock.minutes*60000;
      clock={...clock,left,started:clock.started||now,end:now+left};
      save(resume?'running':null);
    }
  };
  function restart(phase='focus'){
    const previous=clock;
    clock=fresh('focus');
    if(owner===viewed) {clock=fresh(phase);save('partial',previous);return;}
    save('partial',previous);
    // Explicit reset in a different workspace keeps the original partial time.
    owner=viewed;
    const old=store.get(owner).clock;
    clock=fresh(phase);
    if(old?.started && old.phase==='focus') save('partial',old);
    else save();
  }
  el('run').onclick=toggle;
  el('reset').onclick=()=>restart();
  el('duration').onchange=()=>{
    settings={...settings,focus:Number(el('duration').value)};
    write(settingsKey,settings);restart();
  };
  function fields(){
    $('cycle').hidden=$('mode').value!=='pomo';
    $('cycle').querySelectorAll('input').forEach(node=>node.disabled=$('cycle').hidden);
    $('skip').hidden=clock.phase==='focus';
    $('info').textContent='Choose 1–180 focus minutes. Changing mode or duration saves your elapsed focus time and resets the timer. Breaks don’t count as study time.';
  }
  $('mode').onchange=fields;
  el('settings').onclick=()=>{
    for(const [k,v] of Object.entries(settings)) {
      if(!Object.hasOwn(defaults,k))continue;
      if(['chime','auto'].includes(k))$(k).checked=v;else $(k).value=v;
    }
    fields();panel.showModal();
  };
  panel.querySelector('header button').onclick=()=>panel.close();
  panel.onkeydown=e=>e.stopPropagation();
  $('skip').onclick=()=>{panel.close();if(clock.phase!=='focus')restart();};
  $('form').onsubmit=e=>{
    e.preventDefault();
    const next={mode:$('mode').value,auto:$('auto').checked,chime:$('chime').checked};
    for(const key of ['focus','short','long','rounds'])next[key]=Number($(key).value);
    if(next.mode==='simple')for(const key of ['short','long','rounds'])next[key]=settings[key];
    if(!valid(next))return;
    const reset=['mode','focus','short','long','rounds'].some(k=>settings[k]!==next[k]);
    settings=next;write(settingsKey,next);panel.close();
    if(reset){rounds=0;write(countKey,0);restart();}
    unlock();feedback('Timer settings saved');
  };
  window.addEventListener('desk-sync',e=>{
    if(e.detail!==owner)return;
    const incoming=store.get(owner).clock;
    if(incoming){clock={phase:'focus',...incoming};controls();}
  });
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});
  window.addEventListener('pagehide',()=>{clearInterval(interval);title('');});
  window.addEventListener('pageshow',()=>{if(clock){tick();controls();}});
  recover();
  if(clock?.end)window.memories.sync(clock.phase==='focus'?clock.end:0);
  function startFocus(minutes){
    attach(0);
    if(clock.started||clock.phase!=='focus'){
      feedback('Finish or reset the current session first.');return;
    }

    settings={...settings,focus:minutes};write(settingsKey,settings);restart();toggle();
  }
  return {startFocus,attach,elapsed,format,recover,snapshot,toggle,reset:()=>restart(),
    configure:el('settings').onclick};
})();
