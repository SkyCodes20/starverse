// The practice list owns notes, solved state and bookmarks. This dialog edits
// those same records through callbacks and uses studyStore for everything else.
window.studyDesk = (() => {
  const store = window.studyStore;
  const desk = document.getElementById('desk');
  const el = name => document.getElementById('desk-'+name);
  const each = (selector,fn) => desk.querySelectorAll(selector).forEach(fn);
  let id, progress, clock, interval, messageTimer;
  const data = () => store.get(id);
  const save = fields => store.save(id,fields);
  const paths = {
    headphones:'M3 15v-3a9 9 0 0 1 18 0v3M3 14h4v7H5a2 2 0 0 1-2-2zm18 0h-4v7h2a2 2 0 0 0 2-2z',
    left:'M15 5l-7 7 7 7', line:'M5 19 19 5',
    node:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
    eraser:'M3 14 14 3l7 7-10 10H9zm4-4 7 7m-3 3h10',
    play:'M7 4v16l13-8Z', pause:'M8 5v14m8-14v14',
    reset:'M3 12a9 9 0 1 1 3 6.7M3 5v7h7',
    history:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l4 2',
    list:'M3 6h1m5 0h12M3 12h1m5 0h12M3 18h1m5 0h12',
    check:'m4 12 5 5L20 6'
  };
  for (const [key,d] of Object.entries(paths)) icons[key] = '<path d="'+d+'"/>';
  each('[data-symbol]',button => button.innerHTML = icon(button.dataset.symbol));

  function feedback(message) {
    clearTimeout(messageTimer);
    el('feedback').textContent = message;
    messageTimer = setTimeout(()=>el('feedback').textContent='',3000);
  }
  function status() {
    if (!desk.open) return;
    const warning = progress.warning() || store.warning();
    el('warning').hidden = !warning;
    el('warning').textContent = warning;
    el('status').textContent = warning ? 'Save issue' : store.saving() ? 'Saving…' : 'Saved locally';
    el('status').classList.toggle('issue',!!warning);
  }
  window.addEventListener('desk-storage',status);

  function showProgress() {
    if (!desk.open) return;
    const record = progress.read();
    el('bookmark').setAttribute('aria-pressed',!!record.bookmark);
    el('bookmark').lastElementChild.textContent = record.bookmark ? 'Bookmarked' : 'Bookmark';
    el('solved').setAttribute('aria-pressed',!!record.solved);
    el('solved').title = record.solved ? 'Click to mark unsolved' : 'Click to mark solved';
    el('solved').lastElementChild.textContent = record.solved ? 'Solved' : 'Mark solved';
    if (el('note').value !== (record.note || '')) {
      el('note').value = record.note || '';
      if (!el('preview').hidden) preview(true);
    }
    status();
  }
  el('bookmark').onclick = () => {
    progress.update({bookmark:!progress.read().bookmark});
    showProgress();
  };
  el('solved').onclick = () => {
    const solved = !progress.read().solved;
    progress.update({solved});
    if (solved) log('solved');
    showProgress();
    feedback(solved ? 'Marked as solved' : 'Marked as unsolved');
  };

  // Notes use the same text as the quick-note pencil and the Journal renderer.
  function preview(active) {
    el('preview-toggle').setAttribute('aria-pressed',active);
    el('preview-toggle').textContent = active ? 'Edit' : 'Preview';
    el('preview').hidden = !active;
    el('note').hidden = active;
    each('[data-format]',b => b.disabled = active);
    if (active) {
      el('preview').replaceChildren();
      window.previewStudyNote(el('preview'),el('note').value || 'Nothing to preview yet.');
    }
  }
  el('preview-toggle').onclick = () => preview(el('preview').hidden);
  el('note').oninput = () => {
    progress.update({note:el('note').value});
    status();
  };
  each('[data-format]',button => button.onclick = () => {
    const input = el('note'), mark = button.dataset.format;
    const start = input.selectionStart, end = input.selectionEnd;
    const text = input.value.slice(start,end);
    const formatted = mark === '- ' ? '- '+text.replaceAll('\n','\n- ') : mark+text+mark;
    if (input.value.length + formatted.length - text.length > input.maxLength) return;
    input.setRangeText(formatted,start,end,'end');
    input.focus();
    input.setSelectionRange(start+mark.length,start+mark.length+text.length);
    input.oninput();
  });
  function page(name) {
    confirmClear(false);
    each('[data-page-id]',button => {
      const active = button.dataset.pageId === name;
      button.setAttribute('aria-pressed',active);
      el(button.dataset.pageId).hidden = !active;
    });
  }
  each('[data-page-id]',button => button.onclick = () => page(button.dataset.pageId));
  for (const key of ['time','space','code','lang']) {
    el(key).oninput = () => save({[key]:el(key).value});
  }
  el('copy').onclick = async () => {
    if (!el('code').value) return feedback('No code to copy');
    try {
      await navigator.clipboard.writeText(el('code').value);
      feedback('Copied solution');
    } catch {
      el('code').select();
      feedback('Selected. Use ⌘C or Ctrl+C.');
    }
  };

  // Events record real actions only. Old check marks have no known date.
  // Undo only the affected entries. A timer can finish between edits.
  let edits = [];
  const eventKey = e => e.kind+'-'+e.at;
  function remember(change) {
    edits.push(change);
    if (edits.length > 30) edits.shift();
  }
  function removeEntries(items) {
    remember({removed:items});
    const keys = new Set(items.map(eventKey));
    save({events:data().events.filter(e=>!keys.has(eventKey(e)))});
    historyList();
    el('revert').focus({preventScroll:true});
    feedback(items.length === 1 ? 'Entry removed' : 'History cleared');
  }
  el('revert').onclick = () => {
    const edit = edits.pop();
    if (!edit) return;
    const remaining = new Map((data().events || []).map(e=>[eventKey(e),e]));
    if (edit.added) remaining.delete(eventKey(edit.added));
    else for (const e of edit.removed) {
      if (e.kind !== 'solved' || ![...remaining.values()].some(v=>v.kind==='solved')) {
        remaining.set(eventKey(e),e);
      }
    }
    save({events:[...remaining.values()].sort((a,b)=>b.at-a.at)});
    historyList();
    if (!edits.length) el('revise').focus({preventScroll:true});
    feedback('History updated');
  };
  function confirmClear(active) {
    el('actions').hidden = active;
    el('confirm').hidden = !active;
  }
  el('erase').onclick = () => { confirmClear(true); el('keep').focus(); };
  el('keep').onclick = () => { confirmClear(false); el('erase').focus(); };
  el('yes').onclick = () => removeEntries(data().events.slice());
  function historyList() {
    confirmClear(false);
    const list = el('events');
    list.replaceChildren();
    const events = data().events || [];
    el('erase').disabled = !events.length;
    el('revert').hidden = !edits.length;
    el('revert').textContent = edits.at(-1)?.added ? 'Undo revision' : 'Undo removal';
    if (!events.length) list.textContent = 'Log a revision, finish a focus session or mark this problem solved to start its history.';
    for (const event of events) {
      const row = document.createElement('div');
      const date = document.createElement('time');
      date.dateTime = new Date(event.at).toISOString();
      date.textContent = new Date(event.at).toLocaleString(undefined,{
        day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'
      });
      const label = event.kind === 'focus' ? event.minutes+' min focus' :
        event.kind === 'revision' ? 'Revised' : 'Marked solved';
      const remove = document.createElement('button');
      remove.innerHTML = icon('trash');
      remove.title = 'Remove entry';
      remove.setAttribute('aria-label','Remove '+label+' · '+date.textContent);
      remove.onclick = () => removeEntries([event]);
      row.append(label,date,remove);
      list.append(row);
    }
  }
  function log(kind,at=Date.now(),minutes) {
    const event = {kind,at,minutes};
    if (!store.record(id,event,kind==='focus' ? {clock} : {})) return false;
    if (kind === 'revision') remember({added:event});
    historyList();
    return true;
  }
  el('revise').onclick = () => {
    feedback(log('revision') ? 'Revision logged' : 'Just logged this revision');
    el('events').scrollTop = 0;
  };

  // Store a deadline so returning from LeetCode or reloading doesn't lose time.
  function drawTime() {
    const left = clock.end ? Math.max(0,clock.end-Date.now()) : clock.left;
    if (clock.end && !left) {
      const at = clock.end;
      clock = {...clock,left:0,end:0};
      clearInterval(interval);
      log('focus',at,clock.minutes);
      desk.dispatchEvent(new Event('focus-finished'));
      feedback('Focus session complete');
      timerControls();
    }
    const seconds = Math.ceil(left/1000);
    el('countdown').textContent = [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
    el('run').style.setProperty('--elapsed',(1-left/(clock.minutes*60000))*360+'deg');
  }
  function timerControls() {
    const action = clock.end ? 'Pause' : clock.left && clock.left!==clock.minutes*60000 ? 'Resume' : 'Start';
    el('run').innerHTML = icon(clock.end?'pause':'play');
    el('run').title = action+' focus timer';
    el('run').setAttribute('aria-label',el('run').title);
    el('duration').value = clock.minutes;
    el('duration').disabled = !!clock.end;
  }
  function setTimer(value, persist=true) {
    clearInterval(interval);
    clock = value;
    if (persist) save({clock});
    timerControls();
    drawTime();
    if (clock.end) interval = setInterval(drawTime,500);
  }
  el('run').onclick = () => {
    drawTime();
    const now = Date.now();
    if (clock.end) setTimer({...clock,left:Math.max(0,clock.end-now),end:0});
    else setTimer({...clock,end:now+(clock.left || clock.minutes*60000)});
  };
  el('duration').onchange = el('reset').onclick = () => {
    const minutes = Number(el('duration').value);
    setTimer({minutes,left:minutes*60000,end:0});
  };

  // A line stores [tool, ink index, x1, y1, x2, y2, ...]. Integer coordinates
  // keep backups small and make drawings independent of device size and theme.
  const canvas = el('canvas'), ctx = canvas.getContext('2d');
  const palette = ['--text','--accent','--sky','--leaf'];
  let colors, lines, undo, redo, tool='pen', ink=0, stroke, pointer;
  function choose(next,color) {
    tool = next;
    ink = color;
    each('[data-tool]',b => b.setAttribute('aria-pressed',b.dataset.tool===tool));
    each('[data-ink]',b => b.setAttribute('aria-pressed',Number(b.dataset.ink)===ink));
  }
  each('[data-tool]',b => b.onclick = () => choose(b.dataset.tool,ink));
  each('[data-ink]',b => b.onclick = () => choose(tool==='eraser'?'pen':tool,Number(b.dataset.ink)));

  function paint(line,start=4) {
    const [kind,index,x,y] = line;
    ctx.globalCompositeOperation = kind==='eraser'?'destination-out':'source-over';
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.lineWidth = kind==='eraser'?52:5;
    ctx.strokeStyle = colors[index];
    ctx.beginPath();
    if (kind==='node') ctx.arc(x,y,51,0,2*Math.PI);
    else {
      ctx.moveTo(line[start-2],line[start-1]);
      if (line.length===4) ctx.lineTo(x+.1,y);
      for (let i=start;i<line.length;i+=2) ctx.lineTo(line[i],line[i+1]);
    }
    ctx.stroke();
  }
  function redraw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for (const line of lines) paint(line);
    if (stroke) paint(stroke);
    el('hint').hidden = !!lines.length || !!stroke;
    el('undo').disabled = !undo.length && !lines.length;
    el('redo').disabled = !redo.length;
    el('clear').disabled = el('png').disabled = !lines.length;
  }
  function apply(next) {
    lines = next;
    save({lines});
    redraw();
  }
  function changeBoard(next) {
    undo.push(lines);
    if (undo.length>100) undo.shift();
    redo = [];
    apply(next);
  }
  el('undo').onclick = () => { if (lines.length || undo.length) { redo.push(lines); apply(undo.pop() || lines.slice(0,-1)); } };
  el('redo').onclick = () => { if (redo.length) { undo.push(lines); apply(redo.pop()); } };
  el('clear').onclick = () => changeBoard([]);
  el('png').onclick = () => {
    const copy = document.createElement('canvas');
    copy.width=canvas.width; copy.height=canvas.height;
    const c=copy.getContext('2d');
    c.fillStyle=getComputedStyle(desk).getPropertyValue('--paper');
    c.fillRect(0,0,copy.width,copy.height);
    c.drawImage(canvas,0,0);
    const a = document.createElement('a');
    a.download='starverse-'+id+'.png';
    a.href=copy.toDataURL();
    a.click();
  };
  function point(event) {
    const r=canvas.getBoundingClientRect();
    const fit=(v,max)=>Math.min(max,Math.max(0,Math.round(v*max)));
    return [fit((event.clientX-r.left)/r.width,canvas.width),fit((event.clientY-r.top)/r.height,canvas.height)];
  }
  canvas.onpointerdown = e => {
    if (stroke || e.button!==0) return;
    pointer=e.pointerId;
    canvas.setPointerCapture(pointer);
    const pos=point(e);
    stroke=[tool,ink,...pos];
    if (tool==='line') stroke.push(...pos);
    redraw();
  };
  canvas.onpointermove = e => {
    if (!stroke || e.pointerId!==pointer) return;
    const [x,y] = point(e);
    if (stroke[0]==='line' || stroke[0]==='node') {
      stroke[stroke.length-2]=x; stroke[stroke.length-1]=y;
      redraw();
    } else if (Math.hypot(x-stroke.at(-2),y-stroke.at(-1))>=2) {
      stroke.push(x,y);
      paint(stroke,stroke.length-2);
    }
  };
  function finishStroke(e) {
    if (!stroke || (e && e.pointerId!==pointer)) return;
    const next=[...lines,stroke];
    stroke=null;
    changeBoard(next);
  }
  canvas.onpointerup = e => { canvas.onpointermove(e); finishStroke(e); };
  canvas.onlostpointercapture = canvas.onpointercancel = finishStroke;
  desk.onkeydown = e => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key.toLowerCase()==='k') e.stopPropagation();
      if (e.key.toLowerCase()==='z' && !e.target.matches('input,textarea,select')) {
        e.preventDefault();
        el(e.shiftKey?'redo':'undo').click();
      }
    }
  };

  function theme() {
    if (!desk.open) return;
    el('theme').innerHTML=icon(window.universeTheme.get()==='dark'?'sun':'moon');
    const css=getComputedStyle(desk);
    colors=palette.map(key=>css.getPropertyValue(key).trim());
    redraw();
  }
  window.addEventListener('universe-theme-change',theme);
  el('theme').onclick = () => document.getElementById('theme-toggle').click();
  function expand(wide) {
    desk.classList.toggle('wide',wide);
    el('expand').innerHTML=icon(wide?'collapse':'expand');
    el('expand').title=wide?'Restore size':'Expand workspace';
    el('expand').setAttribute('aria-label',el('expand').title);
  }
  el('expand').onclick = () => expand(!desk.classList.contains('wide'));
  el('back').onclick = el('close').onclick = () => desk.close();
  desk.addEventListener('close',()=>{
    clearInterval(interval);
    finishStroke();
    progress.done();
  });
  window.addEventListener('pagehide',()=>{ if (desk.open) finishStroke(); });

  function restore() {
    edits = [];
    const item=data();
    for (const key of ['time','space','code','lang']) {
      const value=item[key] || (key==='lang'?'Java':'');
      if (el(key).value!==value) el(key).value=value;
    }
    lines=item.lines||[];
    undo=[];
    redo=[];
    stroke=null;
    setTimer(item.clock || {minutes:25,left:1500000,end:0},false);
    historyList();
    theme();
  }
  window.addEventListener('desk-sync',e=>{ if (desk.open && id===e.detail) restore(); });

  function open(problemId,problem,topic,callbacks) {
    id=Number(problemId);
    progress=callbacks;
    el('id').textContent='LC '+id;
    el('topic').textContent=topic;
    el('level').className='difficulty '+problem.level;
    el('level').textContent=problem.level;
    el('title').textContent=problem.name;
    el('link').href='https://leetcode.com/problems/'+problem.slug+'/';
    el('feedback').textContent='';
    preview(false);
    page('notes');
    choose('pen',0);
    expand(false);
    desk.showModal();
    desk.scrollTop=0;
    restore();
    showProgress();
    for (const key of ['note','code']) {
      el(key).setSelectionRange(0,0);
      el(key).scrollTop=0;
    }
  }
  return {open,showProgress};
})();
