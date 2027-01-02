// Additional state lives separately so a failed migration cannot damage the legacy stores.
window.memories=(()=>{
  const key='starverse.memories.v1', hour=3600000;
  const target=p=>Math.round(p.hours*60)*60000;
  const blank=()=>({version:1,capsules:[],trees:[],plant:null});
  const ok=b=>{if(!b)throw Error('Invalid memories')};
  const date=t=>Number.isSafeInteger(t)&&t>0&&t<8640000000000000;
  const validId=id=>typeof id==='string'&&/^[a-z0-9-]{5,80}$/i.test(id);
  function validate(data){
    ok(data?.version===1&&Array.isArray(data.capsules)&&Array.isArray(data.trees));
    const ids=new Set();
    function unique(id){ok(validId(id)&&!ids.has(id));ids.add(id)}
    const capsules=data.capsules.map(c=>{
      unique(c.id);
      ok(typeof c.title==='string'&&c.title.length<=90&&typeof c.text==='string'&&c.text.length<=10000);
      ok(date(c.at)&&date(c.due)&&c.due-c.at>=hour&&c.due-c.at<=720*hour&&(!c.opened||date(c.opened)&&c.opened>=c.due));
      return {id:c.id,title:c.title,text:c.text,at:c.at,due:c.due,opened:c.opened||0};
    });
    function plant(p,done){
      unique(p.id);
      ok(date(p.at)&&Number.isFinite(p.hours)&&Math.abs(p.hours*60-Math.round(p.hours*60))<1e-7&&p.hours>=.5&&p.hours<=16&&typeof p.strict==='boolean');
      ok(Number.isInteger(p.ms)&&p.ms>=0&&p.ms<=target(p)&&['Sakura','Willow','Ember','Draco','Luna','Phoenix','Mochi','Cosmo'].includes(p.species));
      const result={id:p.id,species:p.species,at:p.at,hours:p.hours,ms:p.ms,strict:p.strict};
      if(p.nickname!==undefined){ok(typeof p.nickname==='string'&&p.nickname.length<=24);result.nickname=p.nickname}
      if(done){ok(date(p.done)&&p.ms===target(p));result.done=p.done}
      else if(p.run){
        ok(date(p.run.from)&&date(p.run.until)&&p.run.until>=p.run.from&&p.run.until-p.run.from<=180*60000&&typeof p.run.away==='boolean');
        result.run={from:p.run.from,until:p.run.until,away:p.run.away};
      }
      return result;
    }
    const trees=data.trees.map(t=>plant(t,true));
    return {version:1,capsules,trees,plant:data.plant?plant(data.plant,false):null};
  }
  let problem='';
  function read(){
    const raw=localStorage.getItem(key);
    return raw===null?blank():validate(JSON.parse(raw));
  }
  function change(fn,dryRun=false){
    try{
      const state=read();fn(state);const result=validate(state);
      if(dryRun)return true;
      localStorage.setItem(key,JSON.stringify(result));problem='';
      window.dispatchEvent(new Event('memory-change'));return true;
    }catch{problem='Could not save. Check browser storage or export a backup.';return false}
  }
  function settle(s,now){
    const p=s.plant;if(!p?.run)return;
    const {from,until,away}=p.run,delta=Math.max(0,Math.min(now,until)-from);
    p.ms=Math.max(0,Math.min(target(p),p.ms+(away&&p.strict?-delta:delta)));
    p.run.from=Math.max(from,now);
    if(now>=until)delete p.run;
    if(p.ms>=target(p)){delete p.run;p.done=Math.min(now,until);s.trees.unshift(p);s.plant=null}
  }
  function snapshot(){
    try{
      const s=read(), active=!!s.plant;
      settle(s,Date.now());
      if(active&&!s.plant){
        try{localStorage.setItem(key,JSON.stringify(s))}
        catch{problem='Could not save the completed tree. Export a backup.'}
      }
      return s;
    }
    catch{problem='Saved memories could not be read. Existing data has been kept.';return blank()}
  }
  function sync(until,away=document.hidden){
    try{if(!read().plant)return}catch{return}
    const now=Date.now();
    change(s=>{
      settle(s,now);if(!s.plant)return;
      if(until>now)s.plant.run={from:now,until,away};
      else delete s.plant.run;
    });
  }
  function visibility(away){
    try{const p=read().plant;if(p?.run)sync(p.run.until,away)}catch{}
  }
  document.addEventListener('visibilitychange',()=>visibility(document.hidden));
  window.addEventListener('pagehide',()=>visibility(true));
  window.addEventListener('pageshow',()=>visibility(document.hidden));
  function backup(){
    const s=read();settle(s,Date.now());if(s.plant)delete s.plant.run;return s;
  }
  function merge(incoming,dryRun=false){
    if(!incoming)return true;
    return change(s=>{
      settle(s,Date.now());
      for(const c of incoming.capsules){
        const prev=s.capsules.find(v=>v.id===c.id);
        if(!prev)s.capsules.push(c);
        else if(prev.due===c.due&&prev.text===c.text&&c.opened&&!prev.opened)prev.opened=c.opened;
      }
      for(const t of incoming.trees){
        if(!s.trees.some(v=>v.id===t.id))s.trees.push(t);
        if(s.plant?.id===t.id)s.plant=null;
      }
      const p=incoming.plant;
      if(p&&!s.plant&&!s.trees.some(t=>t.id===p.id)){s.plant={...p};delete s.plant.run}
    },dryRun);
  }
  const id=()=>crypto.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  // Settle the old rules first. Editing a goal keeps earned time, replacement starts fresh.
  function plantTree(expected,settings,replace,clock){
    return change(s=>{
      const now=Date.now();
      settle(s,now);
      if((s.plant?.id||null)!==expected)throw Error('Tree changed');
      if(replace||!s.plant){
        s.plant={...settings,id:id(),at:now,ms:0};
        if(clock?.running&&clock.phase==='focus'&&clock.left>0)s.plant.run={from:now,until:now+clock.left,away:document.hidden};
      } else {
        Object.assign(s.plant,settings);
        if(s.plant.ms>=target(s.plant)){
          const completed=s.plant;completed.ms=target(completed);completed.done=now;
          delete completed.run;s.trees.unshift(completed);s.plant=null;
        }
      }
    })
  }
  function setMode(strict){return change(s=>{settle(s,Date.now());if(s.plant)s.plant.strict=!!strict})}
  return {snapshot,sync,backup,merge,validate,change,id,plantTree,setMode,warning:()=>problem};
})();
