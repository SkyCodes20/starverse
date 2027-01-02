// DSA Journey. Only load the catalog when someone opens this part of the site.
(() => {
  const root = document.getElementById('dsa-workspace');
  const modal = document.getElementById('study-dialog');
  const desk = window.studyDesk;
  const store = window.studyStore;
  const resumeKey = 'starverse.last-problem';
  let recent;
  const storageKey = 'little-universe.dsa.v1';
  const format = 'little-universe/dsa';
  const find = selector => root.querySelector(selector);
  const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
    .replaceAll('>','&gt;').replaceAll('"','&quot;');
  const unique = values => Array.from(new Set(values));
  const number = n => String(n).padStart(2,'0');
  const sectionNames = {A:'Core practice', B:'Extra practice', C:'Checkpoint', D:'Revisit in later sheets'};
  let sheets, problems, allIds, loading, sheet, topic, matches, lastPick;
  let records = {};
  // Group exactly as the map does. A repeated problem belongs to its first sheet.
  let constellations=[], awards={};
  function readAwards(raw) {
    const result={};
    if(!raw || typeof raw!=='object')return result;
    for(const {num} of sheets){
      const a=raw[num];
      if(a && typeof a.date==='string' && /^\d{4}-\d\d-\d\dT/.test(a.date) &&
         Number.isFinite(Date.parse(a.date)) && typeof a.seen==='boolean')
        result[num]={date:a.date,seen:a.seen};
    }
    return result;
  }
  function unlock(){
    let changed=false;
    constellations.forEach(({num,ids})=>{
      if(!awards[num] && ids.length && ids.every(id=>records[id]?.solved)){
        awards[num]={date:new Date().toISOString(),seen:false};
        changed=true;
      }
    });
    return changed;
  }
  function claim(num){
    if(!awards[num]||awards[num].seen)return false;
    awards[num].seen=true;
    saveProgress();
    return true;
  }
  let storageBlocked = false;
  let warning = '';

  function setUp() {
    ({sheets, problems} = window.practiceData);
    allIds = Object.keys(problems).map(Number);
    sheets.forEach((book, i) => {
      book.num = i+1;
      book.topics.forEach((part, j) => {
        part.num = j+1;
        part.patterns.forEach((group, k) => {
          group.key = [i,j,k].join('-');
          group.ids = unique(group.items.map(item=>item.id));
        });
        part.ids = unique(part.patterns.flatMap(group=>group.ids));
      });
      book.ids = unique(book.topics.flatMap(part=>part.ids));
    });
    const seen=new Set();
    constellations=sheets.map(book=>({num:book.num,ids:book.ids.filter(id=>!seen.has(id)&&seen.add(id))}));
    try { recent = Number(localStorage.getItem(resumeKey)); } catch {}
    return Promise.all([store.open(),Ink.ready]).then(()=>{loadProgress();});
  }

  // Both downloads and local storage use the same versioned format.
  function decode(text, backup=false) {
    const data = JSON.parse(text);
    const isObject = obj => obj && typeof obj === 'object' && !Array.isArray(obj);
    if (data?.format !== format || !(data.version===1 || backup && [2,3,4,5,6,7,8].includes(data.version)) || !isObject(data.records)) throw Error();
    const clean = {};
    for (const [key, item] of Object.entries(data.records)) {
      if (!Object.hasOwn(problems,key) || !isObject(item) || typeof item.solved !== 'boolean' ||
          typeof item.bookmark !== 'boolean' || typeof item.note !== 'string' || item.note.length>100000) throw Error();
      clean[key] = {solved:item.solved, bookmark:item.bookmark, note:item.note};
    }
    if (!backup) return clean;
    const work = data.version>=2 ? store.validate(data.work,problems) : {};
    const drawing=data.version>=3?Ink.validate(data.sketchbook,true):[];
    if(data.version>=3 && data.center!==undefined)work[0]=store.validateCenter(data.center);
    return {clean,work,drawing,reviews:data.version>=5?reviewStore.validate(data.reviews):null,memories:data.version>=4?window.memories.validate(data.memories):null,awards:readAwards(data.awards)};
  }
  function encode(backup=false) {
    const data = {format,version:1,savedAt:new Date().toISOString(),records,awards};
    if (backup) {
      data.version = 8;
      data.reviews=reviewStore.backup();
      data.memories=window.memories.backup();
      data.sketchbook=Ink.home();
      data.work = store.entries();
      data.center=store.get(0);
    }
    return JSON.stringify(data);
  }
  function loadProgress() {
    try {
      const raw = localStorage.getItem(storageKey);
      records = raw ? decode(raw) : {};
      awards = raw ? readAwards(JSON.parse(raw).awards) : {};
      storageBlocked = false;
      warning = '';
      if(unlock())saveProgress();
    } catch {
      storageBlocked = true;
      warning = 'Saved progress could not be opened. Changes are temporary. Export a JSON backup before leaving.';
    }
  }
  function saveProgress() {
    try {
      if (storageBlocked) throw Error();
      localStorage.setItem(storageKey,encode());
      warning = '';
    } catch {
      warning = 'Changes are only in this tab. Export a JSON backup before leaving.';
    }
    showWarning();
  }
  function showWarning() {
    const banner = find('#storage-warning');
    if (!banner) return;
    const message = warning || store.warning();
    banner.hidden = !message;
    banner.textContent = message;
  }
  function update(id, change) {
    const entry = {solved:false,bookmark:false,note:'',...records[id],...change};
    if (entry.solved || entry.bookmark || entry.note) records[id] = entry;
    else delete records[id];
    if(change.solved)unlock();
    saveProgress();
  }
  function combineRecords(imported) {
    // A backup can add check marks and bookmarks. It never clears existing progress.
    const next = {...records};
    for (const [id, item] of Object.entries(imported)) {
      const current = records[id];
      if (!current) { next[id] = item; continue; }
      const separator = '\n\n— Imported note —\n\n';
      const notes = unique([current.note,item.note].flatMap(note=>note.split(separator)));
      const note = notes.filter(Boolean).join(separator);
      if (note.length>100000) throw Error();
      next[id] = {solved:current.solved || item.solved,bookmark:current.bookmark || item.bookmark,note};
    }
    return next;
  }
  function merge(next,unlocked){
    records = next;
    for(const [num,incoming] of Object.entries(unlocked)){
      const old=awards[num];
      awards[num]=old?{date:Date.parse(old.date)<Date.parse(incoming.date)?old.date:incoming.date,
        seen:old.seen||incoming.seen}:incoming;
    }
    unlock();
    saveProgress();
  }
  const count = ids => ids.reduce((sum,id)=>sum+Number(!!records[id]?.solved),0);
  const percent = ids => Math.round(1000*count(ids)/ids.length)/10;
  const score = ids => '<span class="score">'+count(ids)+' / '+ids.length+'</span>';
  const meter = ids => '<progress aria-label="Solved" value="'+count(ids)+'" max="'+ids.length+'"></progress>';
  const button = (cmd,label,symbol,style='text-button') =>
    '<button type="button" data-action="'+cmd+'" class="'+style+'">'+(symbol?icon(symbol):'')+label+'</button>';
  const download = book => '<a class="text-button pdf-link" href="sheets/'+encodeURIComponent(book.pdf)+
    '" aria-label="Download PDF '+book.num+' · '+escape(book.name)+'" download>'+icon('download')+'PDF</a>';
  const zip = '<a class="text-button" href="sheets/DSA-sheets.zip" download>'+icon('download')+'All PDFs (.zip)</a>';

  function summary() {
    return '<div class="study-total"><span>Overall progress</span>'+meter(allIds)+score(allIds)+
      '<strong>'+percent(allIds)+'%</strong></div>';
  }
  function shelf() {
    return '<div class="sheet-list">'+sheets.map(book=>
      '<div class="sheet-row"><a class="sheet-open" href="#dsa/'+book.num+'">'+
        '<span class="sheet-num">'+number(book.num)+'</span><span class="sheet-name">'+escape(book.name)+'</span>'+
        '<span class="sheet-prog">'+meter(book.ids)+score(book.ids)+'</span><span class="turn">›</span></a>'+
        download(book)+'</div>').join('')+'</div>';
  }
  function sheetHeader() {
    if (!sheet) return '';
    return '<div class="crumbs"><a href="#dsa" class="text-button">← All sheets</a>'+
      button('guide','Study guide','book')+download(sheet)+'</div>'+
      '<div class="book-title"><span class="sheet-num">'+number(sheet.num)+'</span><h3>'+escape(sheet.name)+'</h3>'+
      score(sheet.ids)+'</div><div class="parts" role="group" aria-label="Topics">'+
      sheet.topics.map(part=>'<a href="#dsa/'+sheet.num+'/'+part.num+'"'+(topic===part?' aria-current="page"':'')+'>'+
        escape(part.name)+' '+score(part.ids)+'</a>').join('')+'</div>';
  }
  function displayForm() {
    root.innerHTML = '<p role="alert" id="storage-warning" '+(warning?'':'hidden')+'>'+warning+'</p>'+
      '<div id="study-summary" aria-live="polite"></div><div id="sheet-heading"></div>'+
      '<div class="study-filters"><label class="field search-field">'+icon('search')+
      '<input id="lc-search" name="practice-search" autocomplete="off" type="search" placeholder="Problem, number or pattern…" aria-label="Search problems and patterns"></label>'+
      '<select class="field" id="lc-level" aria-label="Difficulty"><option value="">All levels</option>'+
        '<option>Easy</option><option>Medium</option><option>Hard</option></select>'+
      '<select class="field" id="lc-status" aria-label="Progress and priority"><option value="">All problems</option>'+
        '<option>Unsolved</option><option>Solved</option><option>Must</option><option>Bookmarked</option><option>With notes</option><option>With sketches</option><option>With solutions</option><option>Revised</option></select>'+
      button('random','Random','shuffle','outline roll')+'</div>'+
      '<div id="patterns"></div><div class="study-tools">'+
      button('backup','Progress & backups','download')+zip+'</div>'+
      '<p class="local-copy">Tick problems as you solve them. Repeats share one check mark. Progress stays in this browser. Export a JSON backup to move it to another device.</p>';
    root.setAttribute('aria-busy','false');
    showWarning();
    render();
  }
  const words = str => str.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  function getGroups(query,level,status) {
    const groups = [];
    const num = query.match(/^(?:lc\s*|#\s*)?(\d+)$/i);
    const terms = words(query).split(' ');
    for (const book of sheet?[sheet]:sheets) {
      for (const part of topic?[topic]:book.topics) {
        for (const group of part.patterns) {
          const items = group.items.filter(item=>{
            const {id,must,note} = item;
            const problem = problems[id];
            const data = records[id];
            if (level && problem.level!==level) return false;
            if (status==='Solved' && !data?.solved || status==='Unsolved' && data?.solved ||
                status==='Must' && !must || status==='Bookmarked' && !data?.bookmark ||
                status==='With notes' && !data?.note ||
                status==='With sketches' && !store.get(id).lines?.length ||
                status==='With solutions' && !store.get(id).code ||
                status==='Revised' && !store.get(id).events?.some(e=>e.kind==='revision')) return false;
            if (num) return id===Number(num[1]);
            const text = words([id,problem.name,problem.keywords,part.name,group.name,note].join(' '));
            return terms.every(term=>text.includes(term));
          });
          if (items.length) groups.push({book,part,group,items});
        }
      }
    }
    return groups;
  }
  function problemLine(item) {
    const id = item.id, problem = problems[id], data = records[id];
    const name = escape(problem.name);
    return '<div class="problem-line"><label class="tick"><input type="checkbox" data-solved="'+id+
      '" title="Click to mark '+(data?.solved?'unsolved':'solved')+'" aria-label="Solved '+id+' '+name+'" '+(data?.solved?'checked':'')+'></label>'+
      '<div class="question"><button class="desk-open" data-work="'+id+'" title="Open workspace" aria-label="Open workspace for '+id+' '+name+'">'+
      '<span class="lc-id">'+id+'.</span> '+name+'</button> '+
      '<a class="lc-out" target="_blank" rel="noopener noreferrer" href="https://leetcode.com/problems/'+problem.slug+
      '/" title="Open on LeetCode" aria-label="Open '+id+' on LeetCode">'+icon('arrow')+'</a>'+
      '<div class="flags"><span class="difficulty '+problem.level+'">'+problem.level+'</span>'+
        '<button data-work="'+id+'" class="desk-shortcut">'+icon('window')+'Workspace</button>'+
        (item.must?'<span class="priority">Must</span>':'')+(problem.premium?'<span>Premium</span>':'')+
        (item.note?'<span>'+escape(item.note)+'</span>':'')+'</div></div>'+
      '<button data-note="'+id+'" class="mini" aria-label="Notes for '+id+'" title="Personal notes" data-filled="'+!!data?.note+'">'+icon('pen')+'</button>'+
      '<button data-bookmark="'+id+'" class="mini" aria-label="Bookmark '+id+'" title="Bookmark" aria-pressed="'+!!data?.bookmark+'">'+
      icon('bookmark')+'</button></div>';
  }
  // Keep a single entry per shared LC number, in the original PDF order.
  let catalog;
  function problemCatalog() {
    if (catalog) return catalog;
    const index=new Map();
    for(const book of sheets) for(const part of book.topics) for(const group of part.patterns) {
      for(const id of group.ids) {
        if(!index.has(id)) index.set(id,{id,...problems[id],topics:[],read:()=>records[id]||{}});
        index.get(id).topics.push({sheet:book.num,name:part.name,pattern:group.name});
      }
    }
    catalog=[...index.values()];
    return catalog;
  }
  function launch(id, control) {
    const group = control.closest('.pattern');
    const key = group?.dataset.key;
    const books = sheet ? [sheet] : sheets;
    const parts = topic ? [topic] : books.flatMap(book=>book.topics);
    const part = parts.find(t=>t.patterns.some(g=>key ? g.key===key : g.ids.includes(id))) ||
      sheets.flatMap(book=>book.topics).find(t=>t.ids.includes(id));
    const original=id;
    const origin=location.hash.startsWith('#dsa/solve/')?history.state?.from||'#dsa':location.hash;
    if(!location.hash.startsWith('#dsa/solve/'))history.pushState({from:origin},'', '#dsa/solve/'+id);
    function select(next) {
      id=recent=next;
      if(location.hash!=='#dsa/solve/'+id)history.replaceState({from:origin},'','#dsa/solve/'+id);
      try { localStorage.setItem(resumeKey,String(id)); } catch {}
    }
    select(id);
    const randomPick = modal.open;
    if (randomPick) modal.close();
    const y = control.getBoundingClientRect().top;
    desk.open(id,problems[id],part?.name || '',{
      select, catalog:problemCatalog(), sheets,
      read:()=>records[id]||{},
      update:change=>update(id,change),
      warning:()=>warning,
      done:()=>{
        if(document.body.dataset.page==='stars'){window.starMap.show(id);return;}
        if (!location.hash.startsWith('#dsa') || (!randomPick && !control.isConnected)) return;
        render(true);
        const target = key ? find('[data-key="'+key+'"] .desk-open[data-work="'+original+'"]') :
          find(randomPick ? '[data-action=random]' : '.desk-start');
        (target || find('#lc-search')).focus({preventScroll:true});
        if (target && key) window.scrollBy({top:target.getBoundingClientRect().top-y,behavior:'instant'});
      }
    });
  }
  function startCard() {
    const resume = Object.hasOwn(problems,recent);
    const id = resume ? recent : sheets[0].ids.find(i=>!records[i]?.solved) || sheets[0].ids[0];
    return '<button class="desk-start" data-work="'+id+'">'+icon('window')+
      '<span><strong>'+(resume?'Continue':'Open workspace')+'</strong>'+
      '<small>'+id+'. '+escape(problems[id].name)+'</small></span>'+icon('arrow')+'</button>';
  }
  function groupHTML({book,part,group,items},open) {
    const skills = group.section==='C' && part.skills;
    return '<details class="pattern" data-key="'+group.key+'" '+(open?'open':'')+'>'+
      '<summary><span>'+escape(group.name)+'</span>'+score(group.ids)+'</summary>'+
      (group.hint?'<p class="pattern-hint">'+escape(group.hint)+'</p>':'')+
      items.map(problemLine).join('')+
      (skills?'<details class="skills-check"><summary>Skills to check</summary><ul>'+
        skills.map(s=>'<li>'+escape(s)+'</li>').join('')+'</ul></details>':'')+
      '</details>';
  }
  function render(keep=false) {
    const query = find('#lc-search').value.trim(), level=find('#lc-level').value, status=find('#lc-status').value;
    const filtered = query || level || status;
    const groups = getGroups(query,level,status);
    matches = unique(groups.flatMap(row=>row.items.map(item=>item.id)));
    find('[data-action=random]').disabled = matches.length===0;
    const backup = find('[data-action=backup]');
    find('#study-summary').innerHTML=summary();
    find('#sheet-heading').innerHTML=sheetHeader();
    const results = find('#patterns');
    // On longer practice pages the backup control stays near the top.
    if (sheet || filtered) find('#study-summary').append(backup);
    else find('.study-tools').prepend(backup);
    if (!sheet && !filtered) { results.innerHTML=startCard()+shelf(); return; }
    const prior = new Map([...results.querySelectorAll('.pattern')].map(el=>[el.dataset.key,el.open]));
    let html = '';
    if (filtered) {
      html += '<div class="match-count"><span role="status">'+matches.length+' distinct problem'+(matches.length===1?'':'s')+
        (topic?' in '+escape(topic.name):'')+'</span>'+button('clear','Clear filters','x')+'</div>';
    }
    if (!matches.length) html+='<p class="empty-match">No problems match these filters.</p>';
    if (groups.length>1 && sheet) {
      html += '<label class="jump-row"><span>'+groups.length+' patterns</span>'+
        '<select class="field" aria-label="Jump to pattern" id="pattern-jump"><option value="">Jump to pattern</option>'+
        groups.map(({group})=>'<option value="'+group.key+'">'+
          (group.section ? group.section+' · ' : '')+escape(group.name)+'</option>').join('')+'</select></label>';
    }
    let lastHeading;
    groups.forEach((row,index)=>{
      const {group,part,book} = row;
      const heading = !sheet ? number(book.num)+' · '+part.name+(group.section?' / '+group.section:'')
        : group.section ? group.section+' · '+sectionNames[group.section] : part.name;
      if (heading!==lastHeading) {
        html+='<h4 class="pattern-head">'+escape(heading)+'</h4>';
        lastHeading=heading;
      }
      const open = keep && prior.has(group.key) ? prior.get(group.key) : filtered ? matches.length<=50 : index===0;
      html += groupHTML(row,open);
    });
    results.innerHTML=html;
  }

  // A single native dialog handles keyboard focus and Escape for each tool.
  function show(title,markup) {
    modal.innerHTML = '<div class="study-head"><h3 id="study-title">'+escape(title)+'</h3>'+
      '<button class="mini" data-action="close" aria-label="Close dialog">'+icon('x')+'</button></div>'+markup;
    if (!modal.open) modal.showModal();
    modal.scrollTop=0;
  }
  function guide() {
    const blocks = sheet.guide.concat(sheet.theory||[]);
    show('Study guide · '+number(sheet.num),'<div class="guide-body">'+blocks.map(([title,text,code])=>
      '<details><summary>'+escape(title)+(code?' · Java':'')+'</summary>'+
        (code?'<pre><code>'+escape(text)+'</code></pre>':'<p>'+escape(text).replaceAll(' • ','<br>• ')+'</p>')+'</details>'
    ).join('')+'</div>');
  }
  function random(revision=false) {
    const source = revision ? matches.filter(id=>records[id]?.solved) : matches;
    const pool = source.length>1 ? source.filter(id=>id!==lastPick) : source;
    if (!pool.length) return;
    lastPick=pool[Math.floor(Math.random()*pool.length)];
    show('Random practice','<div class="pick">'+problemLine({id:lastPick})+'</div>'+
      '<div class="pick-actions">'+button('again','Another problem','shuffle')+
      button('revision','Revise a solved problem','undo')+'</div><small role="status"></small>');
    modal.querySelector('[data-action=again]').disabled=matches.length<2;
    modal.querySelector('[data-action=revision]').disabled=!matches.some(id=>records[id]?.solved);
  }
  function notes(id) {
    show('Notes · '+id,'<p class="note-name">'+escape(problems[id].name)+'</p>'+
      '<textarea class="field" aria-label="Personal notes" placeholder="What helped you solve it?" rows="7" maxlength="100000"></textarea>'+
      '<div class="pick-actions"><small role="status">Saved in your browser as you type.</small>'+
      button('close','Done',null,'solid')+'</div>');
    const input = modal.querySelector('textarea');
    if (warning) modal.querySelector('small').textContent=warning;
    input.value=records[id]?.note||'';
    input.focus();
    input.oninput=()=>{
      update(id,{note:input.value});
      modal.querySelector('small').textContent=warning||'Saved in this browser.';
    };
    modal.addEventListener('close',()=>render(true),{once:true});
  }
  function backups() {
    show('Progress & backups',
      '<p>JSON includes your progress, constellation unlocks, notes, code, Inkbook, problem drawings, Study Center timer, history, garden, revision attempts, drafts and Time Capsules. Sealed letters are readable in the file. Keep it private. These stay in this browser on this site. Make a backup before clearing browser data or changing sites.</p>'+
      '<div class="backup-actions">'+button('export','Export JSON','download','solid')+
      button('import','Import JSON',null,'outline')+'<input type="file" accept=".json,application/json" hidden></div>'+
      '<p>Inkbook is included. A nonempty local drawing is kept on import. Older JSON backups still work. Import combines progress, notes and history. Your current sketch, code, complexity fields, revision drafts, active tree and timer win if they differ.</p>'+
      '<p class="import-message" role="status"></p><hr><p>CSV includes your notes. The PNG summary only shows counts.</p>'+
      '<div class="backup-actions">'+button('csv','Spreadsheet (.csv)','download')+button('png','Progress card (.png)','download')+'</div>');
    const file=modal.querySelector('input');
    const message=modal.querySelector('.import-message');
    file.onchange=async()=>{
      const selected=file.files[0];
      if (!selected) return;
      file.value='';
      let writing=false;
      const trigger=modal.querySelector('[data-action=import]');
      trigger.disabled=true;
      message.textContent='Checking backup…';
      try {
        if (selected.size>128000000) throw Error();
        const raw=await selected.text();
        if(!modal.open||!file.isConnected)return;
        const incoming=decode(raw,true);
        if (!modal.open || !file.isConnected) return;
        await Promise.all([store.settled(),Ink.settled()]);
        if(!modal.open||!file.isConnected)return;
        if(storageBlocked||store.warning()||Ink.warning()){
          message.textContent='Some local data is unavailable. Save a backup and check browser storage before importing.';return;
        }
        const next=combineRecords(incoming.clean);
        if(!window.memories.merge(incoming.memories,true))throw Error();
        if(incoming.reviews)reviewStore.merge(incoming.reviews);
        writing=true;
        if(!window.memories.merge(incoming.memories))throw Error();
        merge(next,incoming.awards);
        const conflicts = store.merge(incoming.work)+Ink.mergeHome(incoming.drawing);
        desk.ready();
        if(document.body.dataset.page==='dsa')render(true);
        else if(document.body.dataset.page==='revision')window.renderRevision?.();
        else window.dispatchEvent(new Event('backup-imported'));
        message.textContent='Saving imported work…';
        await Promise.all([store.settled(),Ink.settled()]);
        message.textContent=warning||store.warning()||Ink.warning()||'Backup merged. '+count(allIds)+' of '+allIds.length+' problems solved.'+
          (conflicts ? ' Kept '+conflicts+' differing local fields.' : '');
      } catch { message.textContent=writing?'Import interrupted. Some data may have merged. Check storage and export before retrying.':'Couldn’t read or merge this backup. Check the file and available storage. No data imported.'; }
      finally { trigger.disabled=false; }
    };
  }
  function saveFile(name,blob) {
    const link=document.createElement('a');
    link.href=URL.createObjectURL(blob);
    link.download='dsa-'+name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  function spreadsheet() {
    // Quote text and protect notes that spreadsheets could interpret as formulas.
    function cell(value) {
      let text=String(value);
      if (/^\s*[=+\-@]/.test(text)) text="'"+text;
      return '"'+text.replaceAll('"','""')+'"';
    }
    const lines=[['Sheet','Topic','Pattern','Section','ID','Problem','Level','Must','Link','Solved','Bookmarked','Notes']];
    for (const book of sheets) for (const part of book.topics) for (const group of part.patterns) {
      for (const {id,must} of group.items) {
        const p=problems[id], data=records[id];
        lines.push([book.num,part.name,group.name,group.section,id,p.name,p.level,!!must,
          'https://leetcode.com/problems/'+p.slug+'/',!!data?.solved,!!data?.bookmark,data?.note||'']);
      }
    }
    const csv=lines.map(row=>row.map(cell).join(',')).join('\r\n');
    saveFile('practice.csv',new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));
  }
  function progressCard() {
    const canvas=document.createElement('canvas');
    canvas.width=1200;canvas.height=800;
    const ctx=canvas.getContext('2d');
    const color=token=>getComputedStyle(root).getPropertyValue('--'+token).trim();
    ctx.fillStyle=color('paper');ctx.fillRect(0,0,1200,800);
    function label(text,x,y,font,token) {
      ctx.font=font;ctx.fillStyle=color(token);ctx.fillText(text,x,y);
    }
    label('STARVERSE    /    '+new Date().toLocaleDateString('en-GB'),74,87,'22px monospace','muted');
    label('DSA Journey.',72,192,'76px Georgia','text');
    label(count(allIds)+' / '+allIds.length+' solved',786,186,'32px monospace','accent');
    sheets.forEach((book,i)=>{
      const y=298+99*i;
      label(number(book.num),76,y,'22px monospace','accent');
      label(book.name,142,y,'33px Georgia','text');
      label(count(book.ids)+' / '+book.ids.length,947,y,'26px monospace','muted');
      ctx.fillStyle=color('line');ctx.fillRect(142,y+22,980,6);
      ctx.fillStyle=color('accent');ctx.fillRect(142,y+22,980*count(book.ids)/book.ids.length,6);
    });
    canvas.toBlob(blob=>{if(blob)saveFile('progress.png',blob)});
  }

  const commands = {
    clear:()=>{ for (const field of root.querySelectorAll('input[type=search],select')) field.value=''; render(); },
    guide, random, backup:backups,
    close:()=>modal.close(),
    again:()=>random(),
    revision:()=>random(true),
    export:()=>{try{saveFile('backup.json',new Blob([encode(true)],{type:'application/json'}))}catch{modal.querySelector('.import-message').textContent='Could not read saved data. No backup was created.'}},
    import:()=>modal.querySelector('input[type=file]').click(),
    csv:spreadsheet, png:progressCard
  };
  function handleClick(event) {
    const control=event.target.closest('button');
    if (!control) return;
    const {action,note,bookmark}=control.dataset;
    if (control.dataset.work) launch(Number(control.dataset.work),control);
    else if (action) commands[action]();
    else if (note) notes(note);
    else if (bookmark) {
      const active=!records[bookmark]?.bookmark;
      update(bookmark,{bookmark:active});
      control.setAttribute('aria-pressed',String(active));
      refresh(control,'bookmark',bookmark);
    }
  }
  function refresh(control,kind,id) {
    const key=control.closest('.pattern')?.dataset.key;
    const previousY=control.getBoundingClientRect().top;
    render(true);
    if (modal.open) {
      const status=modal.querySelector('small');
      if (status) status.textContent=warning||'Progress updated.';
      modal.querySelector('[data-action=again]').disabled=!matches.some(match=>match!==lastPick);
      modal.querySelector('[data-action=revision]').disabled=!matches.some(match=>records[match]?.solved);
    } else if (key) {
      const current=find('[data-key="'+key+'"] [data-'+kind+'="'+id+'"]');
      if(current) {
        current.focus({preventScroll:true});
        window.scrollBy({top:current.getBoundingClientRect().top-previousY,behavior:'instant'});
      }
    }
  }
  function handleChange(event) {
    const id=event.target.dataset.solved;
    if (id) {
      if (event.target.checked && !records[id]?.solved) {
        store.record(id,{kind:'solved',at:Date.now()});
      }
      update(id,{solved:event.target.checked});
      refresh(event.target,'solved',id);
    } else if (event.target.id==='pattern-jump') {
      if (!event.target.value) return;
      const group=find('[data-key="'+event.target.value+'"]');
      group.open=true;
      group.querySelector('summary').focus({preventScroll:true});
      group.scrollIntoView({block:'start'});
      event.target.value='';
    } else if (event.target.matches('select')) render();
  }
  for (const container of [root,modal]) {
    container.addEventListener('click',handleClick);
    container.addEventListener('change',handleChange);
  }
  root.addEventListener('input',event=>{if(event.target.id==='lc-search')render()});
  window.addEventListener('storage',event=>{
    if (sheets && !loading && (event.key===storageKey || event.key===null)) {
      loadProgress();
      showWarning();
      desk.showProgress();
      if(document.body.dataset.page==='stars')window.starMap?.show();
      if (find('#patterns') && !document.getElementById('desk').open) render(true);
    }
  });
  window.addEventListener('desk-storage',showWarning);
  function route() {
    if (document.getElementById('desk').open) document.getElementById('desk').close();
    if (modal.open) modal.close();
    const [view,s,t]=location.hash.slice(1).split('/');
    if (view!=='dsa' && view!=='stars' && view!=='revision') return;
    if (loading) return;
    if (!sheets) {
      loading=true;
      window.practiceReady=setUp().then(()=>{ loading=false; route(); });
      return;
    }
    if(view==='revision')return;
    if(view==='stars'){
      sheet=topic=null;
      window.starMap?.show();
      return;
    }
    sheet=sheets[Number(s)-1];
    topic=sheet && (sheet.topics[Number(t)-1]||sheet.topics[0]);
    displayForm();
    if(s==='backups'){history.replaceState(null,'','#dsa');backups()}
    if(s==='solve'){
      if(problems[+t])launch(+t,root);
      else {location.hash='dsa';ask('Problem unavailable','That problem is outside the STARVERSE sheets.', 'OK',0,0,true)}
    }
    if (topic) document.title=topic.name+' · DSA Journey · STARVERSE';
  }
  window.openProgressBackups=async link=>{
    const origin=location.hash;
    if(!sheets){
      loading=true;
      window.practiceReady=setUp().then(()=>{loading=false;route()});
    }
    await window.practiceReady;
    if(location.hash!==origin||modal.open||!link.isConnected)return;
    const y=scrollY;
    modal.addEventListener('close',()=>{
      if(location.hash!==origin)return;
      if(link.isConnected)link.focus({preventScroll:true});
      window.scrollTo({top:y,behavior:'instant'});
    },{once:true});
    backups();
  };
  window.starProgress=()=>sheets && !loading ? {sheets,problems,records,warning,launch,awards,claim} : null;
  window.addEventListener('hashchange',route);
  route();
})();
