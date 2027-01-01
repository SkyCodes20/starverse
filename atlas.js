/* The Atlas: a small, on-demand reference library. No storage or backend needed. */
(() => {
  const root = document.getElementById('atlas');
  const catalog = window.atlasCatalog;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const href = (chapter, entry) => '#atlas/' + chapter.id + (entry ? '/' + entry[0] : '');
  const labels = ['Growth','Structures','Sorting','Searching','Java','Patterns'];
  // Each chapter uses a small diagram, rendered only on the Atlas landing page.
  function drawDiagrams() {
    const palette=getComputedStyle(root), accent=palette.getPropertyValue('--accent').trim(), ink=palette.getPropertyValue('--text').trim();
    root.querySelectorAll('.learn-illustration canvas').forEach(canvas=>{
      const ctx=canvas.getContext('2d');if(!ctx)return;
      ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,200,90);
      ctx.lineWidth=1.45;ctx.lineCap='round';ctx.lineJoin='round';
      const path=(points,color=accent,alpha=1)=>{
        ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.beginPath();
        points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
      };
      const dot=(x,y,r=3,color=accent,alpha=1)=>{
        ctx.fillStyle=color;ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
      };
      const text=(value,x,y,color=ink,size=12)=>{
        ctx.globalAlpha=1;ctx.fillStyle=color;ctx.font=size+'px monospace';ctx.textAlign='center';ctx.fillText(value,x,y);
      };
      const block=(x,y,w,h,active)=>{
        ctx.fillStyle=active?accent:ink;ctx.globalAlpha=active?.21:.05;ctx.fillRect(x,y,w,h);
        ctx.globalAlpha=active?.95:.35;ctx.strokeStyle=active?accent:ink;ctx.strokeRect(x,y,w,h);
      };
      for(let x=12;x<200;x+=16)for(let y=12;y<90;y+=16)dot(x,y,.65,ink,.13);
      switch(canvas.dataset.chart){
        case 'complexity':
          path([[30,12],[30,73],[174,73]],ink,.4);
          for(const [index,fn] of [x=>Math.log2(1+7*x)*6,x=>42*x,x=>60*x*x].entries()){
            const points=Array.from({length:61},(_,i)=>[30+i*2.25,73-fn(i/60)]);
            path(points,index===1?ink:accent,index===2?1:.58);
            dot(...points.at(-1),2.8,index===1?ink:accent);
          }break;
        case 'structures':
          const tree=[[100,15],[61,43],[139,43],[40,72],[80,72],[120,72],[160,72]];
          tree.forEach((point,i)=>{if(i)path([tree[Math.floor((i-1)/2)],point],ink,.42)});
          tree.forEach(([x,y],i)=>{dot(x,y,9,accent,.21);dot(x,y,4.5,[0,2,5].includes(i)?accent:ink,.95)});
          path([[100,15],[139,43],[120,72]]);break;
        case 'sorting':
          [14,44,26,55,34,19,63].forEach((h,i)=>block(30+i*9,75-h,5,h,false));
          path([[99,46],[111,46],[107,42]]);path([[111,46],[107,50]]);
          [14,19,26,34,44,55,63].forEach((h,i)=>block(119+i*9,75-h,5,h,true));break;
        case 'searching':
          [2,4,7,9,12,16,21].forEach((n,i)=>{block(16+24*i,34,23,23,i===3);text(n,27.5+24*i,49,i===3?accent:ink,11)});
          path([[99,12],[99,27],[95,23]]);path([[99,27],[103,23]]);
          path([[15,62],[15,67],[183,67],[183,62]],ink,.45);break;
        case 'collections':
          [['A','12'],['B','24'],['C','36']].forEach(([k,v],i)=>{
            const y=9+i*26;block(43,y,31,19,false);text(k,59,y+14);
            path([[82,y+10],[115,y+10],[111,y+6]]);path([[115,y+10],[111,y+14]]);
            block(124,y,33,19,true);text(v,140,y+14,accent);
          });break;
        case 'patterns':
          [1,3,5,2,4,8,6].forEach((v,i)=>{block(16+24*i,34,23,23,i>=2&&i<=4);text(v,27+24*i,49,i>=2&&i<=4?accent:ink)});
          path([[64,29],[64,24],[135,24],[135,29]]);
          path([[66,63],[66,68],[136,68],[136,63]],ink,.5);
          path([[144,24],[166,24],[161,20]]);path([[166,24],[161,28]]);break;
      }
    });
  }
  window.addEventListener('universe-theme-change',()=>{if(!root.hidden){drawDiagrams();plot()}});
  let currentHash = '', currentChapter = null, query = '', sampleN=32;

  function entryDescription(chapter, entry) {return entry[chapter.columns.length+1];}
  function entryCode(chapter, entry) {return entry[chapter.columns.length+2];}
  const matches = (chapter, entry, q) => {
    const hay=(chapter.title+' '+chapter.subtitle+' '+entry.join(' ')).toLowerCase();
    return q.split(/\s+/).every(term=>hay.includes(term));
  };
  function cards() {
    return '<div class="learn-chapters">'+catalog.map((chapter,i)=>
      '<a class="learn-chapter" href="'+href(chapter)+'"><div class="learn-illustration learn-'+chapter.art+'" aria-hidden="true"><canvas data-chart="'+chapter.id+'" width="400" height="180"></canvas></div><div class="learn-chapter-text"><h3>'+esc(chapter.title)+'</h3><p>'+esc(chapter.subtitle)+'</p></div><span class="learn-arrow" aria-hidden="true">↗</span></a>'
    ).join('')+'</div>';
  }
  function header(chapter) {
    return '<div class="learn-label">'+(chapter?'<a href="#atlas">The Atlas</a><span aria-hidden="true">/</span><span>'+esc(chapter.title)+'</span>':'<span>The Atlas</span>')+'</div>'+
    (chapter ? '<div class="learn-heading"><h2>'+esc(chapter.title)+'<span>.</span></h2><p>'+esc(chapter.subtitle)+'</p></div>'
      :'<div class="learn-hero"><div><h2>The Atlas<span>.</span></h2><p>A field guide to algorithms and data structures.</p></div><div class="learn-book" aria-hidden="true"></div></div>')+
    '<div class="learn-search"><span>'+icon('search')+'</span><input id="learn-query" type="search" autocomplete="off" placeholder="'+(chapter?'Search '+esc(chapter.title.toLowerCase())+'…':'Search the Atlas…')+'" aria-label="Search '+(chapter?esc(chapter.title):'the Atlas')+'"><button id="learn-clear" type="button" aria-label="Clear search" hidden>×</button></div>';
  }
  function tabs(chapter) {
    return '<div class="learn-tabs" aria-label="Atlas chapters">'+catalog.map((c,i)=>
      '<a href="'+href(c)+'"'+(c===chapter?' aria-current="page"':'')+'>'+esc(labels[i])+'</a>'
    ).join('')+'</div>';
  }
  function resultsList(q) {
    const found=catalog.flatMap(c=>[...c.entries,...noteList(c)].filter(e=>matches(c,e,q)).map(e=>[c,e]));
    return '<p class="learn-result-count" role="status">'+found.length+' matching reference'+(found.length===1?'':'s')+'</p>'+
      (found.length?'<div class="learn-results">'+found.map(([c,e])=>'<a href="'+href(c,e)+'"><span><strong>'+esc(e[1])+'</strong><small>'+esc(c.title)+'</small></span><span>↗</span></a>').join('')+'</div>':'<p>No matches. Try “heap”, “binary” or “HashMap”.</p>');
  }
  function chapterTable(chapter, entries) {
    if(!entries.length)return '<p class="learn-empty">No matching entries.</p>';
    const cols=chapter.columns;
    return '<div class="learn-table-wrap" data-no-swipe><table class="learn-table"><thead><tr>'+cols.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+
      entries.map(entry=>{
        const key=entry[0], desc=entryDescription(chapter,entry), snippet=entryCode(chapter,entry);
        return '<tr id="learn-row-'+key+'"><th scope="row"><button class="learn-expand" data-entry="'+key+'" aria-expanded="false" aria-controls="learn-detail-'+key+'">'+esc(entry[1])+' <span aria-hidden="true">+</span></button></th>'+
          entry.slice(2,cols.length+1).map((value,i)=>'<td data-label="'+esc(cols[i+1])+'">'+esc(value)+'</td>').join('')+'</tr>'+
          '<tr class="learn-detail" id="learn-detail-'+key+'" hidden><td colspan="'+cols.length+'"><div class="learn-explanation"><p>'+esc(desc)+'</p>'+
          (snippet?'<div class="learn-code" data-no-swipe><div><span>Java</span><button type="button" class="learn-copy" data-copy="'+key+'">Copy code</button></div><pre><code>'+esc(snippet)+'</code></pre></div>':'')+
          '<a class="learn-share" href="'+href(chapter,entry)+'">Copy link</a></div></td></tr>';
      }).join('')+'</tbody></table></div>';
  }
  const noteList=c=>c.notes.map(([title,body],i)=>['note-'+i,title,body]);
  function notes(chapter,q='') {
    const selected=noteList(chapter).filter(entry=>matches(chapter,entry,q));
    if(!selected.length)return '';
    return '<section class="learn-notes"><h3>Key concepts</h3>'+selected.map(([key,title,body])=>'<details id="learn-'+key+'"><summary>'+esc(title)+'</summary><p>'+esc(body)+'</p></details>').join('')+'</section>';
  }
  const growth = [
    ['1',n=>0],['log₂ n',n=>Math.log10(Math.log2(n))],['n',n=>Math.log10(n)],
    ['n log₂ n',n=>Math.log10(n*Math.log2(n))],['n²',n=>2*Math.log10(n)],
    ['n³',n=>3*Math.log10(n)],['2ⁿ',n=>n*Math.log10(2)],['n!',n=>{let sum=0;for(let i=2;i<=n;i++)sum+=Math.log10(i);return sum}]
  ];
  function formatGrowth(log) {
    if(log<6){return Math.round(10**log).toLocaleString('en-US')}
    const exponent=Math.floor(log);
    return (10**(log-exponent)).toFixed(2)+' × 10^'+exponent;
  }
  function compare() {
    return '<section class="learn-growth"><h3>Compare growth</h3><p>Illustrative operation counts, not actual runtimes. Bar lengths use a logarithmic scale so large growth rates remain comparable.</p><label for="learn-n">Input size <output id="learn-n-value">'+sampleN+'</output></label><input id="learn-n" type="range" min="2" max="256" step="1" value="'+sampleN+'"><canvas id="growth-curves" width="1200" height="360" style="width:100%;height:auto" aria-label="Growth curves from 2 through the selected input size, on a logarithmic scale"></canvas><div id="learn-growth-bars"></div></section>';
  }
  function plot() {
    const box=root.querySelector('#learn-growth-bars');if(!box)return;
    const values=growth.map(([name,f])=>[name,f(sampleN)]), max=Math.max(...values.map(v=>v[1]),1);
    root.querySelector('#learn-n-value').textContent=sampleN;
    const chart=root.querySelector('#growth-curves'),ctx=chart.getContext('2d');
    const colors=['#898e9d','#5993c0','#3da998','#b99b51','#d67b41','#cf5878','#af74c4','#967ad8'];
    ctx.clearRect(0,0,1200,360);
    ctx.font='21px monospace';ctx.fillStyle=getComputedStyle(root).color;
    for(let i=0;i<=4;i++){
      const y=310-70*i;ctx.globalAlpha=.17;ctx.fillRect(122,y,1040,2);ctx.globalAlpha=1;
      ctx.fillText('10^'+(max*i/4).toFixed(1),4,y+6);
    }
    ctx.fillText('2',120,345);ctx.fillText('n = '+sampleN,1030,345);
    growth.forEach(([,f],i)=>{
      ctx.beginPath();ctx.strokeStyle=colors[i];ctx.lineWidth=4;
      for(let j=0;j<=160;j++){
        const n=Math.round(2+(sampleN-2)*j/160);
        ctx.lineTo(122+6.5*j,310-280*f(n)/max);
      }
      ctx.stroke();
    });
    box.innerHTML=values.map(([name,value],i)=>'<div class="learn-growth-row"><span>'+esc(name)+'</span><div class="learn-track" aria-hidden="true"><i style="background:'+colors[i]+';width:'+Math.max(1,100*value/max).toFixed(2)+'%"></i></div><span>'+esc(formatGrowth(value))+'</span></div>').join('');
  }
  function renderBody() {
    const body=root.querySelector('#learn-body'), q=query.trim().toLowerCase();
    root.querySelector('#learn-clear').hidden=!query;
    if(!currentChapter){body.innerHTML=q?resultsList(q):cards();if(!q)drawDiagrams();return}
    const filtered=currentChapter.entries.filter(e=>matches(currentChapter,e,q));
    const count=filtered.length+noteList(currentChapter).filter(e=>matches(currentChapter,e,q)).length;
    body.innerHTML='<p class="learn-result-count" role="status">'+count+' reference'+(count===1?'':'s')+'</p>'+
      (filtered.length?chapterTable(currentChapter,filtered):'')+notes(currentChapter,q)+(!q?(currentChapter.id==='complexity'?compare():'')+'<div class="learn-practice"><a href="#dsa">Put it into practice <span>↗</span></a></div>':'');
    const growthBox=body.querySelector('.learn-growth');
    if(growthBox)body.prepend(growthBox);
    plot();
  }
  function toggleEntry(key, force) {
    const button=root.querySelector('[data-entry="'+key+'"]'), details=root.querySelector('#learn-detail-'+key);
    if(!button||!details)return;
    const open=force??details.hidden;
    details.hidden=!open;button.setAttribute('aria-expanded',String(open));button.lastElementChild.textContent=open?'−':'+';
  }
  function show() {
    if(document.body.dataset.page!=='atlas')return;
    if(currentHash===location.hash&&root.querySelector('#learn-query')){
      if(currentChapter)document.title=currentChapter.title+' · The Atlas · STARVERSE';
      return;
    }
    currentHash=location.hash;
    const [_, slug, item] = location.hash.slice(1).split('/');
    currentChapter=catalog.find(c=>c.id===slug)||null;
    if(slug&&!currentChapter){history.replaceState(null,'','#atlas');currentHash=location.hash}
    query='';
    root.innerHTML=header(currentChapter)+(currentChapter?tabs(currentChapter)+'<p class="learn-intro">'+esc(currentChapter.intro)+'</p>':'')+'<div id="learn-body"></div>';
    renderBody();
    if(currentChapter){
      document.title=currentChapter.title+' · The Atlas · STARVERSE';
      if(item && noteList(currentChapter).some(e=>e[0]===item)){
        const note=root.querySelector('#learn-'+item);
        note.open=true;
        requestAnimationFrame(()=>note.scrollIntoView({block:'start',behavior:'instant'}));
      } else if(item && currentChapter.entries.some(e=>e[0]===item)){
        toggleEntry(item,true);
        requestAnimationFrame(()=>root.querySelector('#learn-row-'+item)?.scrollIntoView({block:'start',behavior:'instant'}));
      }
    }
  }
  root.addEventListener('input',e=>{
    if(e.target.id==='learn-query'){query=e.target.value;renderBody()}
    if(e.target.id==='learn-n'){sampleN=Number(e.target.value);plot()}
  });
  root.addEventListener('click',async e=>{
    const share=e.target.closest('.learn-share');
    if(share){
      e.preventDefault();
      const url=share.href;
      try{
        await navigator.clipboard.writeText(url);
      }catch{
        const field=document.createElement('input');field.value=url;field.readOnly=true;
        field.setAttribute('aria-label','Entry URL');share.after(field);field.select();
        let ok=false;try{ok=document.execCommand('copy')}catch{}
        if(!ok){share.textContent='Select and copy';field.onblur=()=>{field.remove();share.textContent='Copy link'};return}
        field.remove();
      }
      share.setAttribute('role','status');share.textContent='Link copied ✓';
      setTimeout(()=>share.textContent='Copy link',1800);return;
    }
    const clear=e.target.closest('#learn-clear');
    if(clear){query='';root.querySelector('#learn-query').value='';renderBody();root.querySelector('#learn-query').focus();return}
    const btn=e.target.closest('[data-entry]');
    if(btn){toggleEntry(btn.dataset.entry);return}
    const copy=e.target.closest('[data-copy]');
    if(copy){
      const entry=currentChapter.entries.find(e=>e[0]===copy.dataset.copy), code=entryCode(currentChapter,entry);
      try {
        if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(code);
        else {
          const temp=document.createElement('textarea'); temp.value=code;temp.style.position='fixed';temp.style.opacity='0';document.body.append(temp);temp.select();
          const ok=document.execCommand('copy');temp.remove();if(!ok)throw Error('Copy failed');
        }
        copy.textContent='Copied';setTimeout(()=>{if(copy.isConnected)copy.textContent='Copy code'},1500);
      }catch{copy.textContent='Select code to copy';}
    }
  });
  // showPage() owns the enclosing view and title; this router only owns Atlas content.
  window.starAtlas={show};
  window.addEventListener('hashchange',()=>{if(document.body.dataset.page!=='atlas')currentHash='';else show()});
  show();
})();
