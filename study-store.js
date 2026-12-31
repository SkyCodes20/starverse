// Drawings and code can be much larger than a check mark. Give them their own
// IndexedDB store and leave the original progress key readable by older copies.
window.studyStore = (() => {
  const work = new Map();
  const pending = new Map();
  const unsaved = new Set();
  let db, channel, unavailable = false;

  const get = id => work.get(Number(id)) || {};
  const entries = () => Object.fromEntries(work);
  const changed = () => window.dispatchEvent(new Event('desk-storage'));
  const warning = () => unavailable || unsaved.size
    ? 'Some workspace data can’t be saved in this browser. Export JSON before leaving.' : '';
  const saving = () => pending.size > 0;

  function open() {
    return new Promise(resolve => {
      function fail() {
        unavailable = true;
        resolve();
        changed();
      }
      try {
        const request = indexedDB.open('starverse-study', 1);
        request.onupgradeneeded = () => request.result.createObjectStore('problems');
        request.onerror = fail;
        request.onsuccess = () => {
          db = request.result;
          db.onversionchange = () => { db.close(); fail(); };
          db.onclose = fail;
          const read = db.transaction('problems').objectStore('problems').openCursor();
          read.onerror = fail;
          read.onsuccess = () => {
            const cursor = read.result;
            if (cursor) {
              work.set(cursor.key, cursor.value);
              cursor.continue();
            } else resolve();
          };
          try {
            channel = new BroadcastChannel('starverse-notebook');
            channel.onmessage = ({data}) => {
              if (!pending.has(data.id) && !unsaved.has(data.id)) {
                work.set(data.id, data.value);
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
    pending.set(id,value);
    function finish(ok) {
      if (pending.get(id) !== value) return;
      pending.delete(id);
      if (ok) {
        unsaved.delete(id);
        channel?.postMessage({id,value});
      } else unsaved.add(id);
      changed();
    }
    try {
      const tx = db.transaction('problems','readwrite');
      tx.oncomplete = () => finish(true);
      tx.onabort = () => finish(false);
      tx.objectStore('problems').put(value,id);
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
      if (copy.lang) check([...document.querySelector('#desk-lang').options].some(o=>o.value===copy.lang));
      if (item.lines !== undefined) {
        check(Array.isArray(item.lines));
        for (const line of item.lines) {
          check(Array.isArray(line) && line.length >= 4 && line.length % 2 === 0);
          const [tool,color] = line;
          check(['pen','line','node','eraser'].includes(tool) && [0,1,2,3].includes(color));
          check(tool !== 'line' || line.length === 6);
          check(tool !== 'node' || line.length === 4);
          for (let i=2;i<line.length;i++) {
            check(Number.isInteger(line[i]) && line[i]>=0 && line[i]<=(i%2 ? 900 : 1440));
          }
        }
        copy.lines = item.lines;
      }
      if (item.events !== undefined) {
        check(Array.isArray(item.events));
        copy.events = item.events.map(event => {
          check(object(event) && stamp(event.at) && ['revision','solved','focus'].includes(event.kind));
          if (event.kind === 'focus') check([5,15,25,45,60].includes(event.minutes));
          return {at:event.at,kind:event.kind,minutes:event.minutes};
        });
      }
      if (item.clock !== undefined) {
        const {minutes,left,end} = item.clock;
        check([5,15,25,45,60].includes(minutes) && Number.isInteger(left) && left>=0 && left<=minutes*60000);
        check(end === 0 || stamp(end) && end<=Date.now()+86400000);
        copy.clock = {minutes,left,end};
      }
      clean[id] = copy;
    }
    return clean;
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
      const log = new Map();
      for (const e of [...item.events||[],...local.events||[]]) log.set(e.kind+'-'+e.at,e);
      next.events = [...log.values()].sort((a,b)=>b.at-a.at);
      save(id,next);
    }
    return conflicts;
  }
  return {open, get, entries, save, record, warning, saving, validate, merge};
})();
