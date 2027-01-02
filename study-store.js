// Drawings and code can be much larger than a check mark. Give them their own
// IndexedDB store and leave the original progress key readable by older copies.
window.studyStore = (() => {
  const work = new Map();
  const protectedRows=new Set();
  const pending = new Map();
  const unsaved = new Set();
  let db, channel, unavailable = false;

  const get = id => work.get(Number(id)) || {};
  // Zero is reserved for independent focus sessions. Keep it out of the
  // problem database and the legacy export so v2.2 can still read both.
  const centerKey='starverse.center.v1';
  const entries = () => Object.fromEntries([...work].filter(([id])=>id!==0));
  let opening;
  function readCenter() {
    try {
      const raw=localStorage.getItem(centerKey);
      if(raw!==null)work.set(0,validateCenter(JSON.parse(raw)));
      else work.delete(0);
    } catch { protectedRows.add(0);unsaved.add(0); }
  }
  window.addEventListener('storage',e=>{
    if(e.key!==centerKey||unsaved.has(0))return;
    readCenter();
    window.dispatchEvent(new CustomEvent('desk-sync',{detail:0}));
  });
  const changed = () => window.dispatchEvent(new Event('desk-storage'));
  const warning = () => protectedRows.size ? "Some saved work is unreadable. Original entries are protected. Export your readable work before leaving." : unavailable || unsaved.size
    ? 'Some workspace data can’t be saved in this browser. Export JSON before leaving.' : '';
  const saving = () => pending.size > 0;
  function settled(){
    if(!saving())return Promise.resolve();
    return new Promise(resolve=>{
      function check(){
        if(saving())return;
        window.removeEventListener('desk-storage',check);
        resolve();
      }
      window.addEventListener('desk-storage',check);
    });
  }

  // Keep the database readable if an older copy of STARVERSE reopens it.
  // IndexedDB preserves shared references: if an old tab replaces a path,
  // discard only that path's extra shape metadata on the next read.
  function pack(item) {
    if(!item.lines?.some(line=>!Array.isArray(line)))return item;
    const details=[];
    const lines=item.lines.map((mark,index)=>{
      if(Array.isArray(mark))return mark;
      const {points,type,ink,...style}=mark;
      const [x,y,u,v]=points;
      let path;
      if(type==='box')path=['pen',ink,x,y,u,y,u,v,x,v,x,y];
      else if(type==='text')path=['pen',ink,x,y];
      else path=[type==='arrow'?'line':type,ink,...points];
      details[index]={path,type,...style};
      return path;
    });
    return {...item,lines,details};
  }
  function unpack(item) {
    if(!item.details)return item;
    const {details,lines,...fields}=item;
    fields.lines=lines.map((line,index)=>{
      const info=details[index];
      if(!info || info.path!==line)return line;
      const {path,type,...style}=info;
      const points=type==='box'?[line[2],line[3],line[6],line[7]]:line.slice(2);
      return {type,points,ink:line[1],...style};
    });
    return fields;
  }

  function accept(id,value){
    if(!Number.isSafeInteger(id)||id<1)return false;
    try{
      const row=validate({[id]:unpack(value)},{[id]:true})[id];
      work.set(id,row);return true;
    }catch{
      // Leave unreadable IndexedDB entries untouched. Continue to the next row.
      protectedRows.add(id);unsaved.add(id);changed();return false;
    }
  }

  function open() {
    if(opening)return opening;
    readCenter();
    return opening=new Promise(resolve => {
      function fail() {
        unavailable = true;
        resolve();
        changed();
      }
      try {
        const request = indexedDB.open('starverse-study', 1);
        request.onupgradeneeded = () => request.result.createObjectStore('problems');
        request.onblocked = request.onerror = fail;
        request.onsuccess = () => {
          db = request.result;
          db.onversionchange = () => { db.close(); fail(); };
          db.onclose = fail;
          const read = db.transaction('problems').objectStore('problems').openCursor();
          read.onerror = fail;
          read.onsuccess = () => {
            const cursor = read.result;
            if (cursor) {
              accept(cursor.key,cursor.value);
              cursor.continue();
            } else resolve();
          };
          try {
            channel = new BroadcastChannel('starverse-notebook');
            channel.onmessage = ({data}) => {
              if (data && !pending.has(data.id) && !unsaved.has(data.id) && accept(data.id,data.value)) {
                window.dispatchEvent(new CustomEvent('desk-sync',{detail:data.id}));
              }
            };
          } catch { /* A single tab still works without BroadcastChannel. */ }
        };
      } catch { fail(); }
    });
  }

  // Save only the changed problem. Never discard a tab's copy on a quota error.
  function save(id, fields) {
    id = Number(id);
    const value = {...get(id), ...fields};
    work.set(id,value);
    if(protectedRows.has(id)){changed();return;}
    if(id===0){
      try {
        localStorage.setItem(centerKey,JSON.stringify(value));
        unsaved.delete(0);
      } catch { unsaved.add(0); }
      changed();
      return;
    }
    pending.set(id,value);
    const stored=pack(value);
    function finish(ok) {
      if (pending.get(id) !== value) return;
      pending.delete(id);
      if (ok) {
        unsaved.delete(id);
        channel?.postMessage({id,value:stored});
      } else unsaved.add(id);
      changed();
    }
    try {
      const tx = db.transaction('problems','readwrite');
      tx.oncomplete = () => finish(true);
      tx.onabort = () => finish(false);
      tx.objectStore('problems').put(stored,id);
    } catch { finish(false); }
    changed();
  }

  // The list and workspace share the same log. A solve is a milestone,
  // while a revision can be recorded again after a brief double-click guard.
  function record(id,event,extra={}) {
    const events = get(id).events || [];
    const duplicate = events.some(previous => previous.kind === event.kind && (
      event.kind === 'solved' || previous.at === event.at ||
      (event.kind === 'revision' && Math.abs(previous.at-event.at) < 5000)
    ));
    if (duplicate) {
      if (Object.keys(extra).length) save(id,extra);
      return false;
    }
    save(id,{...extra,events:[event,...events].sort((a,b)=>b.at-a.at)});
    return true;
  }

  // Validation is completed before any part of an import is applied.
  function validate(data, problems) {
    const object = obj => obj && typeof obj === 'object' && !Array.isArray(obj);
    const stamp = n => Number.isSafeInteger(n) && n > 0 && n < 8640000000000000;
    const check = ok => { if (!ok) throw Error('Invalid workspace backup'); };
    check(object(data));
    const clean = {};
    for (const [id,item] of Object.entries(data)) {
      check(Object.hasOwn(problems,id) && object(item));
      const copy = {};
      for (const [key,max] of Object.entries({code:200000,lang:24,time:80,space:80})) {
        if (item[key] === undefined) continue;
        check(typeof item[key] === 'string' && item[key].length <= max);
        copy[key] = item[key];
      }
      if (copy.lang) check(Workbench.supports(copy.lang));
      if(item.codes!==undefined)copy.codes=Workbench.sources(item);
      if (item.lines !== undefined) copy.lines=Ink.validate(item.lines);
      if (item.events !== undefined) {
        check(Array.isArray(item.events));
        copy.events = item.events.map(event => {
          check(object(event) && stamp(event.at) && ['revision','solved','focus'].includes(event.kind));
          const entry={at:event.at,kind:event.kind};
          if(event.kind==='focus') {
            check(Number.isInteger(event.minutes)&&event.minutes>=1&&event.minutes<=180);
            entry.minutes=event.minutes;
            if(event.state!==undefined) {
              check(['complete','paused','partial','running'].includes(event.state));
              entry.state=event.state;
            }
          }
          if(event.started!==undefined){check(stamp(event.started));entry.started=event.started;}
          if(event.elapsed!==undefined){
            check(Number.isInteger(event.elapsed)&&event.elapsed>=0&&event.elapsed<=(event.minutes||180)*60000);
            entry.elapsed=event.elapsed;
          }
          for(const key of ['time','space']) if(event[key]!==undefined){
            check(typeof event[key]==='string'&&event[key].length<=80); entry[key]=event[key];
          }
          return entry;
        });
      }
      if (item.clock !== undefined) {
        const {minutes,left,end,phase,started} = item.clock;
        check(Number.isInteger(minutes)&&minutes>=1&&minutes<=180&&Number.isInteger(left)&&left>=0&&left<=minutes*60000);
        check(end === 0 || stamp(end) && end<=Date.now()+86400000);
        check(!phase||['focus','short','long'].includes(phase));
        check(started===undefined||started===0||stamp(started));
        copy.clock={minutes,left,end,phase:phase||'focus',started:started||0};
      }
      clean[id] = copy;
    }
    return clean;
  }

  function validateCenter(value){
    if(!value || typeof value!=='object' || Array.isArray(value))throw Error('Invalid study data');
    const {clock,events}=value;
    const center=validate({0:{clock,events}},{0:true})[0];
    if(center.events?.some(e=>e.kind!=='focus'))throw Error('Invalid focus session');
    return center;
  }

  function merge(incoming) {
    let conflicts = 0;
    for (const [id,item] of Object.entries(incoming)) {
      const local = get(id);
      const next = {...item,...local};
      // Prefer local work on conflicts. Import a missing sketch or solution intact.
      for (const key of ['code','lines','time','space']) {
        if (!item[key]?.length) continue;
        if (!local[key]?.length) {
          next[key] = item[key];
          if (key === 'code') next.lang = item.lang || 'Java';
        } else if (JSON.stringify(local[key]) !== JSON.stringify(item[key])) conflicts++;
      }
      if(item.codes||local.codes){
        const incomingCodes=Workbench.sources(item),currentCodes=Workbench.sources(local);
        next.codes={...incomingCodes,...currentCodes};
        for(const [key,text] of Object.entries(incomingCodes))if(!currentCodes[key])next.codes[key]=text;
        next.code=next.codes[next.lang||'Java']||'';
      }
      const log = new Map();
      for (const e of [...item.events||[],...local.events||[]]) log.set(e.kind+'-'+(e.started||e.at),e);
      next.events = [...log.values()].sort((a,b)=>b.at-a.at);
      save(id,next);
    }
    return conflicts;
  }
  return {open, get, entries, save, record, warning, saving, settled, validate, validateCenter, merge};
})();
