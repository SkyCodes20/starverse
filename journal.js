// Local Markdown editor and study note preview.
(() => {
  const $=id=>document.getElementById(id);
  const node=(tag,text='',className='')=>{
    const el=document.createElement(tag);el.textContent=text;el.className=className;return el;
  };
  let timer;
  function notify(msg){
    $('toast').textContent=msg;clearTimeout(timer);
    timer=setTimeout(()=>$('toast').textContent='',3500);
  }
  // Small Markdown subset. Build nodes so HTML in a draft remains plain text.
  function inline(parent,text,allowImages=true){
    // Keep giant single lines as text to bound formatting work.
    if(text.length>16000){parent.append(text);return}
    const pattern=/\*\*(.+?)\*\*|\*([^*]+)\*|\x60([^\x60]+)\x60|(!?)\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g;
    let offset=0;
    for(const match of text.matchAll(pattern)){
      parent.append(text.slice(offset,match.index));
      const [raw,bold,italic,code,image,label,url]=match;
      if(image && !allowImages){
        parent.append(raw);
      }else if(image){
        // An imported file cannot silently contact a third-party image host.
        let src;
        try {src=new URL(url)} catch {parent.append(raw);continue}
        if(src.protocol!=='https:'||src.username||src.password){parent.append(raw);continue}
        const button=node('button','Load image from '+src.host,'soft-link');
        button.type='button';button.title=label;
        button.onclick=()=>{
          const img=node('img');img.alt=label;img.referrerPolicy='no-referrer';
          img.onerror=()=>img.replaceWith(button);img.src=src.href;button.replaceWith(img);
        };
        parent.append(button);
      }else if(url){
        const a=node('a',label||url);a.href=url;a.rel='noopener noreferrer';a.target='_blank';parent.append(a);
      }else parent.append(node(bold?'strong':italic?'em':'code',bold||italic||code));
      offset=match.index+raw.length;
    }
    parent.append(text.slice(offset));
  }
  function render(parent,raw,allowImages=true){
    if(raw.length>1500000||raw.split('\n',12001).length>12000){
      parent.append(node('small','Large document · plain text preview'),node('pre',raw));return;
    }
    const parts=raw.replace(/\r/g,'').split(/^\x60{3}.*$/m);
    for(const [index,part] of parts.entries()){
      if(index%2){
        const pre=node('pre');pre.append(node('code',part.trimEnd().replace(/^\n/,'')));parent.append(pre);continue;
      }
      let para,list;
      for(const line of part.split('\n')){
        const heading=line.match(/^(#{1,4})\s+(.+)/),bullet=line.match(/^([-*]|\d+\.)\s+(.+)/);
        if(!bullet)list=null;
        if(!line.trim()){para=null;continue}
        if(heading||line.startsWith('> ')){
          const el=node(heading?(heading[1].length>2?'h4':'h3'):'blockquote');
          inline(el,heading?heading[2]:line.slice(2),allowImages);parent.append(el);para=null;
        }else if(bullet){
          const type=bullet[1].endsWith('.')?'ol':'ul';
          if(!list||list.localName!==type){list=node(type);parent.append(list)}
          const li=node('li');inline(li,bullet[2],allowImages);list.append(li);para=null;
        }else{
          if(!para){para=node('p');parent.append(para)}else para.append(node('br'));
          inline(para,line,allowImages);
        }
      }
    }
  }
  // Notes can come from a backup. Keep remote images as text in this preview.
  window.previewStudyNote = (parent, raw) => render(parent, raw, false);
  // Markdown Playground is a local writing tool. Reuse the older single draft on first use.
  const key='universe-writing-v1', fields=['title','type','date','tags','body'];
  const input=name=>$('draft-'+name);
  function blank(){
    const now=new Date();now.setMinutes(now.getMinutes()-now.getTimezoneOffset());
    return {title:'',type:'Article',date:now.toISOString().slice(0,10),tags:'',body:''};
  }
  let drafts=[],active=0,blocked=false,recovered=false;
  const valid=d=>d && typeof d==='object' && !Array.isArray(d);
  const status=message=>{ $('draft-status').textContent=message; };
  // Recover each document separately. Preserve the original bytes before repair.
  function protect(source,raw) {
    recovered=true;
    try {
      // Reloading a repaired draft before the first edit should not fill storage.
      const prefix=source+'.recovery.';
      if(Object.keys(localStorage).some(k=>k.startsWith(prefix)&&localStorage.getItem(k)===raw))return;
      const backup=prefix+Date.now();
      localStorage.setItem(backup,raw);
    } catch { blocked=true; }
  }
  function restore(){
    let raw;
    try { raw=localStorage.getItem(key); } catch { blocked=true; return; }
    let rows=[];
    if(raw!==null){
      let damaged=false;
      try {rows=JSON.parse(raw)} catch {damaged=true}
      if(!Array.isArray(rows)){
        rows=valid(rows)&&typeof rows.body==='string'?[rows]:[];
        damaged=true;
      }
      for(const row of rows){
        if(!valid(row)){damaged=true;continue}
        const d=blank();
        for(const name of fields){
          const value=row[name]??(name==='type'?row.kind:undefined);
          if(typeof value==='string')d[name]=value;
          else if(value!==undefined||row[name]===null)damaged=true;
        }
        if(!['Note','Article'].includes(d.type)){damaged=true;d.type='Article'}
        if(!/^\d{4}-\d\d-\d\d$/.test(d.date)){damaged=true;d.date=blank().date}
        drafts.push(d);
      }
      if(damaged)protect(key,raw);
    }
    if(!drafts.length){
      const first=blank();
      try{
        const old=JSON.parse(localStorage.getItem('universe-inkpad-v1')||'{}');
        for(const name of fields)if(typeof old?.['draft-'+name]==='string')first[name]=old['draft-'+name];
      }catch{}
      drafts.push(first);
    }
  }
  restore();
  if(!drafts.length)drafts=[blank()];
  function persist(){
    try{
      if(blocked)throw Error();
      localStorage.setItem(key,JSON.stringify(drafts));status('Saved in this browser');
    }catch{status('Changes are temporary. Save a .md copy before leaving.')}
  }
  function labels(){
    const used=new Set(drafts.map(d=>d.title.trim()).filter(Boolean));
    let count=0;
    // New documents are prepended. Number from oldest to newest.
    return [...drafts].reverse().map(d=>{
      if(d.title.trim())return d.title;
      let name;
      do {count++;name=count===1?'Untitled':'Untitled '+count}while(used.has(name));
      return name;
    }).reverse();
  }
  function preview(){
    const draft=drafts[active], container=$('proof');container.replaceChildren();
    if(draft.title)container.append(node('h2',draft.title));
    if(!draft.body)container.append(node('small','Live preview'));else render(container,draft.body);
  }
  function select(index){
    active=index;
    $('drafts').replaceChildren(...labels().map((title,i)=>new Option(title,i)));
    $('drafts').value=String(index);
    for(const name of fields)input(name).value=drafts[index][name];
    preview();$('proof').scrollTop=0;
  }
  function record(){
    for(const name of fields)drafts[active][name]=input(name).value;
    labels().forEach((name,i)=>{const o=$('drafts').options[i];if(o.text!==name)o.text=name});persist();preview();
  }
  function add(draft){drafts.unshift(draft);select(0);persist()}
  fields.forEach(name=>input(name).oninput=record);
  $('fresh').onclick=()=>{add(blank());input('title').focus()};
  $('drafts').onchange=()=>select(Number($('drafts').value));
  $('delete-draft').onclick=async()=>{
    if(!await ask('Delete this document?', 'This removes the current Markdown draft from this browser.', 'Delete document'))return;
    drafts.splice(active,1);if(!drafts.length)drafts.push(blank());select(0);persist();
  };
  $('preview').onclick=()=>{
    const visible=$('split').classList.toggle('proof-only');
    $('preview').textContent=visible?'Edit':'Preview';$('preview').setAttribute('aria-pressed',visible);
    $('proof').scrollTop=0;
  };
  const tick=String.fromCharCode(96);
  const formats={bold:['**','**'],italic:['*','*'],heading:['## ',''],quote:['> ',''],code:[tick,tick],link:['[','](https://)'],image:['![','](https://)']};
  document.querySelectorAll('[data-md]').forEach(button=>button.onclick=()=>{
    if($('split').classList.contains('proof-only'))$('preview').click();
    const area=input('body'),start=area.selectionStart,end=area.selectionEnd;
    const selected=area.value.substring(start,end)||'text';
    let [a,b]=formats[button.dataset.md];
    if(['heading','quote'].includes(button.dataset.md)&&start&&area.value[start-1]!=='\n')a='\n'+a;
    if(button.dataset.md==='code'&&selected.includes('\n')){a='\n'+tick.repeat(3)+'\n';b=a}
    area.setRangeText(a+selected+b,start,end);area.focus();
    area.setSelectionRange(start+a.length,start+a.length+selected.length);record();
  });
  function download(filename,text){
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    const a=node('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),15000);
  }
  function entry(){
    const d=drafts[active];
    const id=d.title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'post-'+d.date;
    return {...d,id,tags:d.tags.split(',').map(t=>t.trim()).filter(Boolean)};
  }
  $('export-post').onclick=()=>{
    const p=entry();
    download(p.id+'.md','# '+(p.title||'Untitled')+'\n\n<!-- '+JSON.stringify({type:p.type,date:p.date,tags:p.tags})+' -->\n\n'+p.body);
  };
  $('export-json').onclick=()=>download(entry().id+'.json',JSON.stringify(entry(),null,2));
  $('import-post').onclick=()=>$('source-md').click();
  $('source-md').onchange=async e=>{
    const file=e.target.files[0];if(!file)return;e.target.value='';
    if(file.size>1000000)return notify('Please choose a file smaller than 1 MB.');
    try{
      const text=(await file.text()).replace(/\r/g,'');
      const d=blank(),title=text.match(/^# (.+)\n*/),meta=text.match(/^<!-- (.+) -->$/m);
      d.title=title?title[1]:file.name.replace(/\.(md|txt)$/i,'');
      d.body=text.slice(title?title[0].length:0);
      let info={};
      if(file.name.toLowerCase().endsWith('.json')){
        info=JSON.parse(text);
        if(!valid(info)||typeof info.title!=='string'||typeof info.body!=='string'||
          (info.tags!==undefined&&(!Array.isArray(info.tags)||!info.tags.every(x=>typeof x==='string')))||
          (info.date!==undefined&&typeof info.date!=='string'))throw Error();
        d.title=info.title;d.body=info.body;
      }else if(meta&&d.body.startsWith(meta[0])){
        try{info=JSON.parse(meta[1]);d.body=d.body.slice(meta[0].length).trimStart()}catch{}
      }
      if(['Article','Note'].includes(info.type))d.type=info.type;
      if(/^\d{4}-\d\d-\d\d$/.test(info.date))d.date=info.date;
      if(Array.isArray(info.tags)&&info.tags.every(x=>typeof x==='string'))d.tags=info.tags.join(', ');
      add(d);
    }catch{notify('Could not read this file.')}
  };
  select(0);
  status(blocked?'Storage unavailable. Export edits before leaving.':recovered?'Recovered readable drafts. Original data retained in this browser.':'Documents stay in this browser');
})();
