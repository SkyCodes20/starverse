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
    const pattern=/\*\*(.+?)\*\*|\*([^*]+)\*|\x60([^\x60]+)\x60|(!?)\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g;
    let offset=0;
    for(const match of text.matchAll(pattern)){
      parent.append(text.slice(offset,match.index));
      const [raw,bold,italic,code,image,label,url]=match;
      if(image && !allowImages){
        parent.append(raw);
      }else if(image){
        const img=node('img');img.src=url;img.alt=label;img.loading='lazy';img.referrerPolicy='no-referrer';parent.append(img);
      }else if(url){
        const a=node('a',label||url);a.href=url;a.rel='noopener noreferrer';a.target='_blank';parent.append(a);
      }else parent.append(node(bold?'strong':italic?'em':'code',bold||italic||code));
      offset=match.index+raw.length;
    }
    parent.append(text.slice(offset));
  }
  function render(parent,raw,allowImages=true){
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
  let drafts=[],active=0;
  try{
    drafts=JSON.parse(localStorage.getItem(key)||'[]');
    if(!drafts.length){
      const old=JSON.parse(localStorage.getItem('universe-inkpad-v1')||'{}'),first=blank();
      fields.forEach(name=>{if(old['draft-'+name])first[name]=old['draft-'+name]});
      drafts=[first];
    }
  }catch{drafts=[]}
  if(!Array.isArray(drafts)||!drafts.length)drafts=[blank()];
  drafts=drafts.map(d=>({...blank(),...d,type:d.type||d.kind||'Article'}));
  function persist(){
    try{localStorage.setItem(key,JSON.stringify(drafts));$('draft-status').textContent='Saved in this browser'}
    catch{$('draft-status').textContent='Storage unavailable. Save a .md copy.'}
  }
  function preview(){
    const draft=drafts[active], container=$('proof');container.replaceChildren();
    if(draft.title)container.append(node('h2',draft.title));
    if(!draft.body)container.append(node('small','Live preview'));else render(container,draft.body);
  }
  function select(index){
    active=index;
    $('drafts').replaceChildren(...drafts.map((post,i)=>new Option(post.title||'Untitled',i)));
    $('drafts').value=String(index);
    for(const name of fields)input(name).value=drafts[index][name];
    preview();$('proof').scrollTop=0;
  }
  function record(){
    for(const name of fields)drafts[active][name]=input(name).value;
    $('drafts').options[active].text=drafts[active].title||'Untitled';persist();preview();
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
        if(typeof info.title!=='string'||typeof info.body!=='string')throw Error();
        d.title=info.title;d.body=info.body;
      }else if(meta&&d.body.startsWith(meta[0])){
        try{info=JSON.parse(meta[1]);d.body=d.body.slice(meta[0].length).trimStart()}catch{}
      }
      if(['Article','Note'].includes(info.type))d.type=info.type;
      if(/^\d{4}-\d\d-\d\d$/.test(info.date))d.date=info.date;
      if(Array.isArray(info.tags))d.tags=info.tags.join(', ');
      add(d);
    }catch{notify('Could not read this file.')}
  };
  select(0);
  $('draft-status').textContent='Documents stay in this browser';
})();
