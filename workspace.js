// The practice list owns notes, solved state and bookmarks. This dialog edits
// those same records through callbacks and uses studyStore for everything else.
window.studyDesk = (() => {
  const store = window.studyStore;
  const desk = document.getElementById('desk');
  const el = name => document.getElementById('desk-'+name);
  const each = (selector,fn) => desk.querySelectorAll(selector).forEach(fn);
  let id, progress, messageTimer;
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
  for (const key of ['time','space']) {
    el(key).oninput = () => save({[key]:el(key).value});
  }

  // Events record real actions only. Old check marks have no known date.
  // Undo only the affected entries. A timer can finish between edits.
  let edits = [];
  const eventKey = e => e.kind+'-'+(e.started||e.at);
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
    const sessions=events.filter(e=>e.kind==='focus');
    const duration=e=>e.elapsed??(e.minutes*60000);
    const total=sessions.reduce((sum,e)=>sum+duration(e),0);
    el('total').textContent=sessions.length?
      timer.format(total)+' studied · '+sessions.length+' session'+(sessions.length===1?'':'s')+
      ' · Latest '+timer.format(duration(sessions[0])):'No focus time logged yet';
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
      const label = event.kind === 'focus' ? timer.format(duration(event))+' focus'+
        (event.state==='paused'?' · Paused':event.state==='partial'?' · Partial':event.state==='running'?' · In progress':'') :
        event.kind === 'revision' ? 'Revised' : 'Marked solved';
      const remove = document.createElement('button');
      remove.innerHTML = icon('trash');
      remove.title = 'Remove entry';
      remove.setAttribute('aria-label','Remove '+label+' · '+date.textContent);
      remove.onclick = () => removeEntries([event]);
      const description=document.createElement('span');
      description.textContent=label;
      if(event.kind==='solved' && (event.elapsed||event.time||event.space)){
        const extra=document.createElement('small');
        extra.textContent=[event.elapsed?timer.format(event.elapsed):'',event.time?'Time '+event.time:'',event.space?'Space '+event.space:''].filter(Boolean).join(' · ');
        description.append(extra);
      }
      row.append(description,date,remove);
      list.append(row);
    }
  }
  function log(kind,at=Date.now()) {
    const event = {kind,at};
    if(kind==='solved') Object.assign(event,{elapsed:timer.elapsed(id),time:data().time,space:data().space});
    if(!store.record(id,event))return false;
    if (kind === 'revision') remember({added:event});
    historyList();
    return true;
  }
  el('revise').onclick = () => {
    feedback(log('revision') ? 'Revision logged' : 'Just logged this revision');
    el('events').scrollTop = 0;
  };

  const timer=window.studyClock;
  window.addEventListener('timer-history',e=>{
    if(desk.open && id===e.detail)historyList();
  });
  window.addEventListener('timer-feedback',e=>{if(desk.open)feedback(e.detail);});

  const board=Ink.board({
    canvas:el('canvas'),bar:el('tools'),hint:el('hint'),undo:el('undo'),redo:el('redo'),
    clear:el('clear'),png:el('png'),palette:['--text','--accent','--sky','--leaf'],
    save:lines=>save({lines})
  });
  const finishStroke=()=>board.finish();
  function color(index) {
    board.color(index);
    each('[data-ink]',b=>b.setAttribute('aria-pressed',Number(b.dataset.ink)===index));
  }
  each('[data-ink]',b=>b.onclick=()=>color(Number(b.dataset.ink)));
  desk.onkeydown = e => {
    if (e.ctrlKey || e.metaKey) {
      if (e.key.toLowerCase()==='k') { e.stopPropagation(); e.preventDefault(); pickerOpen(); }
      if (!desk.querySelector('.desk-board').hidden && !e.target.closest('.cm-editor') && ['z','y'].includes(e.key.toLowerCase()) && !e.target.matches('input,textarea,select')) {
        e.preventDefault();
        el(e.shiftKey||e.key.toLowerCase()==='y'?'redo':'undo').click();
      }
    }
  };

  function theme() {
    if (!desk.open) return;
    el('theme').innerHTML=icon(window.universeTheme.get()==='dark'?'sun':'moon');

  }
  window.addEventListener('universe-theme-change',theme);
  el('theme').onclick = () => document.getElementById('theme-toggle').click();
  el('question').ontoggle=renderQuestion;
  // Both opening the notebook and a queued details toggle may request the same card.
  let renderVersion=0;
  async function renderQuestion(){
    const version=++renderVersion;
    if(!id || !el('question').open)return;
    const problemId=id;
    el('prompt').textContent='Loading…';
    el('example').replaceChildren();
    el('limits').textContent='';
    el('short').hidden=true;
    el('statement').hidden=true;
    try {
      if(!window.revisionQuestions)await window.loadPracticeCards();
      if(version!==renderVersion || problemId!==id || !el('question').open)return;lab.resume();
      const card=window.practiceCards?.[id];
      el('short').hidden=!!card;
      el('statement').hidden=!card;
      el('prompt').textContent=card?card[0]:window.revisionQuestions[id];
      if(!card){
        el('example').textContent=window.revisionExamples[id]||'';
        return;
      }
      // Use text nodes so <, > and operator examples always display literally.
      function part(parent,tag,value) {
        const child=document.createElement(tag);
        child.textContent=value;
        parent.append(child);
        return child;
      }
      if(card[4])part(el("example"),"small",card[4]);
      card[1].forEach(([input,output,explanation],index)=>{
        const block=document.createElement('div');
        part(block,'strong','Example '+(index+1));
        for(const [label,value] of [['Input',input],['Output',output]]){
          const line=document.createElement('p');
          part(line,'b',label);
          part(line,'code',value);
          block.append(line);
        }
        if(explanation)part(block,'p',explanation).className='example-detail';
        el('example').append(block);
      });
      const limits=document.createElement('strong');
      limits.textContent='Constraints';
      const list=document.createElement('ul');
      for (const constraint of card[2]){
        const item=document.createElement('li');
        item.textContent=constraint;
        list.append(item);
      }
      el('limits').append(limits,list);
      if(card[3]){
        part(el('limits'),'strong','Follow-up');
        part(el('limits'),'p',card[3]);
      }
    } catch {
      if(version===renderVersion && problemId===id)el('prompt').textContent='Could not load the question. Reopen this section to retry or open LeetCode above.';
    }
  }
  el('back').onclick=()=>{desk.close();if(location.hash!=='#dsa')location.hash='dsa'};
  el('close').onclick=()=>desk.close();
  desk.addEventListener('close',()=>{
    for(const dialog of [el('picker'),document.getElementById('clock-dialog'),document.getElementById('ink-dialog')]){
      if(dialog.open)dialog.close('cancel');
    }
    if(desk.open)return;
    lab.remember();finishStroke();
    if(location.hash.startsWith('#dsa/solve/')){
      const from=history.state?.from||'#dsa';
      history.replaceState(null,'',/^#(stars|dsa)(\/|$)/.test(from)?from:'#dsa');
      if(document.body.dataset.page!==location.hash.slice(1).split('/')[0]||from.startsWith('#dsa/')&&!document.querySelector('.pattern')){window.dispatchEvent(new HashChangeEvent('hashchange'));return}
    }
    progress.done();
    if(document.body.dataset.page==='study'||document.body.classList.contains('mini-on'))timer.attach(0);
  });
  window.addEventListener('pagehide',()=>{ if (desk.open) finishStroke(); });

  const codePanel=document.createElement('div');
  codePanel.className='code-panel';
  const actions=desk.querySelector('.desk-foot');
  actions.querySelector('.desk-clock').hidden=true;
  const lab=Workbench.shell(desk,[desk.querySelector('.desk-intro'),el('question')],{
    Code:codePanel,Notes:el('notes'),Sketch:desk.querySelector('.desk-board'),History:el('history')
  },actions);
  desk.querySelector('.desk-panes').hidden=true;
  let editor;
  desk.addEventListener('close',()=>{if(!desk.open){editor?.destroy();editor=null}});
  function restore() {
    edits = [];
    const item=data();
    for (const key of ['time','space']) {
      const value=item[key] || '';
      if (el(key).value!==value) el(key).value=value;
    }
    editor?.destroy();
    editor=Workbench.editor(codePanel,item,save,200000,id);
    board.load(item.lines||[]);
    timer.attach(id);
    historyList();
    theme();
  }
  window.addEventListener('desk-sync',e=>{
    if(desk.open && id===e.detail) restore();
  });

  function open(problemId,problem,topic,callbacks) {
    const switching=desk.open;
    if(switching){lab.remember();finishStroke();}
    id=Number(problemId);
    progress=callbacks;
    el('id').textContent='LC '+id;
    el('topic').textContent=topic;
    el('level').className='difficulty '+problem.level;
    el('level').textContent=problem.level;
    el('heading').textContent=problem.name;
    el('heading').setAttribute('aria-label',problem.name+' — open on LeetCode in a new tab');
    el('question').open=true;renderQuestion();
    el('heading').href=el('link').href='https://leetcode.com/problems/'+problem.slug+'/';
    el('feedback').textContent='';
    preview(false);
    lab.reset("desk."+id,switching);
    color(0);
    el('tools').querySelector('[data-tool=pen]').click();
    if(!switching)desk.showModal();
    updateArrows();
    desk.scrollTop=0;
    restore();
    showProgress();
    desk.querySelector('.read-pane').scrollTop=0;
    el('heading').focus({preventScroll:true});lab.resume();
    el('note').setSelectionRange(0,0);
    el('note').scrollTop=0;
  }
  // Previous and next always follow sheet order, independent of search filters.
  const picker=el('picker'), query=el('query'), results=el('results');
  const filters=['sheet','difficulty','filter'].map(el);
  let position, found, limit;
  function updateArrows() {
    position=progress.catalog.findIndex(p=>p.id===id);
    el('prev').disabled=position<=0;
    el('next').disabled=position<0 || position===progress.catalog.length-1;
  }
  function switchTo(item,topic=item.topics[0]) {
    if(picker.open) picker.close();
    if(item.id===id) return;
    finishStroke();
    progress.select(item.id);
    open(item.id,item,topic.name,progress);
    el('switch').focus({preventScroll:true});
    feedback('Opened LC '+item.id);
  }
  el('prev').onclick=()=>switchTo(progress.catalog[position-1]);
  el('next').onclick=()=>switchTo(progress.catalog[position+1]);
  function pickerOpen() {
    if(picker.open || document.getElementById('focus-dialog').open) return;
    if(el('sheet').length===1) {
      for(const book of progress.sheets) el('sheet').add(new Option(book.num+' · '+book.name,book.num));
    }
    query.value='';
    filters.forEach(f=>f.value='');
    picker.showModal();
    search();
    query.focus();
  }
  el('switch').onclick=pickerOpen;
  el('cancel').onclick=()=>picker.close();
  picker.onclick=e=>{
    if(e.target!==picker) return;
    const r=picker.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) picker.close();
  };
  picker.onkeydown=e=>{
    if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){
      e.preventDefault();e.stopPropagation();picker.close();
    }
  };
  el('clear-filters').onclick=()=>{
    query.value='';
    filters.forEach(f=>f.value='');
    search();
    query.focus();
  };
  function search() {
    const [sheet,level,status]=filters.map(f=>f.value);
    const text=query.value.trim().toLowerCase().replace(/^(?:lc\s*|#)(?=\d)/,'');
    const words=text.split(/\s+/);
    found=[];
    for(const problem of progress.catalog) {
      const state=problem.read();
      if(level && level!==problem.level) continue;
      if(status && (status==='todo' ? state.solved : !state[status])) continue;
      const topic=problem.topics.find(t=>{
        if(sheet && Number(sheet)!==t.sheet) return false;
        const haystack=[problem.id,problem.name,t.name,t.pattern].join(' ').toLowerCase();
        return words.every(word=>haystack.includes(word));
      });
      if(!topic) continue;
      const match={problem,topic,state};
      if(String(problem.id)===text || problem.name.toLowerCase()===text) found.unshift(match);
      else found.push(match);
    }
    el('count').textContent=found.length+(found.length===1?' problem':' problems');
    results.replaceChildren();
    results.scrollTop=0;
    limit=0;
    appendRows();
    if(!found.length) results.textContent='No matches. Try another number or clear the filters.';
  }
  function appendRows() {
    const batch=found.slice(limit,limit+40);
    for(const {problem,topic,state} of batch) {
      const button=document.createElement('button');
      const label=document.createElement('span');
      label.textContent=problem.id+'. '+problem.name;
      const sub=document.createElement('small');
      sub.textContent=[topic.name,problem.level,state.solved?'Solved':'',state.bookmark?'Bookmarked':''].filter(Boolean).join(' · ');
      label.append(sub);
      button.append(label);
      if(problem.id===id) {
        button.setAttribute('aria-current','true');
        button.append('Open');
      }
      button.onclick=()=>switchTo(problem,topic);
      results.append(button);
    }
    limit+=batch.length;
    if(limit<found.length) {
      const more=document.createElement('button');
      more.textContent='Show more';
      more.onclick=()=>{
        const first=limit;
        more.remove(); appendRows();
        results.children[first].focus();
      };
      results.append(more);
    }
  }
  filters.forEach(f=>f.onchange=search);
  query.oninput=search;
  query.onkeydown=e=>{
    if(e.isComposing) return;
    if(e.key==='Enter') results.firstElementChild?.click();
    if(e.key==='ArrowDown'){e.preventDefault();results.firstElementChild?.focus();}
  };
  results.onkeydown=e=>{
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      (e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling||query)?.focus();
    }
  };
  return {open,showProgress,ready:timer.recover};
})();
