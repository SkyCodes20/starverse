// Two quiet shortcuts, independent of the main launcher.
(()=>{
  window.drawSprout=(host,state)=>{
    const pet=state.plant||state.trees[0],pct=pet?Buddies.percent(pet):0
    const key=(pet?.species||'')+':'+Math.floor(pct/25)
    const item=host.closest('a')
    if(item?.id==='seed-mark'){item.dataset.percent=pet?pct+'%':'';item.title=pet?Buddies.label(pet)+' · '+pct+'%':'Choose a study partner'}
    if(host.dataset.growth===key)return
    host.dataset.growth=key;host.innerHTML=Buddies.art(pet)
  }
  function update(){
    if(document.body.dataset.page!=='home'||document.hidden)return;
    const s=memories.snapshot(),link=document.querySelector('#letter-mark');
    drawSprout(document.querySelector('#seed-mark span'),s);
    const ready=s.capsules.filter(c=>!c.opened&&c.due<=Date.now()).length;
    link.classList.toggle('unsealed',ready>0);
    link.title=ready?ready+' ready to open':'Time Capsules';
    link.setAttribute('aria-label','Time Capsules'+(ready?', '+link.title:''));
  }
  for(const type of ['pageshow','hashchange','storage','memory-change'])window.addEventListener(type,update);
  document.addEventListener('visibilitychange',update);
  update();setInterval(update,2000);

  // Draw the wordmark once from a seven-row bitmap font.
  const glyphs={S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],A:[14,17,17,31,17,17,17],R:[30,17,17,30,20,18,17],V:[17,17,17,17,17,10,4],E:[31,16,16,30,16,16,31]};
  function init(){
    if(universeTheme.current().id!=='localhost'||document.querySelector('#shell-line'))return;
    let path='';
    Array.from('STARVERSE').forEach((c,i)=>glyphs[c].forEach((row,y)=>{
      for(let j=0;j<5;j++)if(row&(16>>j))path+='M'+(60*i+10*j)+' '+(y*10)+'h9v9h-9Z';
    }));
    const title=document.querySelector('#home h1');
    title.innerHTML='<span>STARVERSE</span><svg class="bit-logo" viewBox="0 0 530 70" aria-hidden="true"><path d="'+path+'" fill="currentColor"/></svg>';
    document.querySelector('#launcher').append(createTile(pages.find(p=>p.url==='#revision')));
    const prompt=document.createElement('form');
    prompt.id='shell-line';
    prompt.innerHTML='<label for="shell-command">guest<span>@</span>localhost:~$</label><input id="shell-command" list="completions" autocomplete="off" spellcheck="false" placeholder="Type a command or click above"><button aria-label="Run command">↵</button><datalist id="completions"></datalist>';
    const completions=['cd atlas','cd dsa','solve 560','revision','focus 25','stars','garden','capsules','help','ls','clear'];
    prompt.querySelector('datalist').innerHTML=completions.map(s=>'<option value="'+s+'"></option>').join('');
    document.querySelector('#utility-launcher').after(prompt);
    const input=prompt.querySelector('input');
    input.onkeydown=e=>{
      if(e.key==='Tab'&&input.value&&!e.shiftKey){
        const match=completions.find(v=>v.startsWith(input.value)&&v!==input.value);
        if(match){input.value=match;e.preventDefault()}
      }
    };
    prompt.onsubmit=e=>{
      e.preventDefault();
      const line=input.value.trim();if(!line)return;
      input.value='';const old=location.hash;runCommand(line);
      if(location.hash===old&&!['clear','view','theme'].includes(line))location.hash='terminal';
    };
  }
  init();window.addEventListener('universe-theme-change',init);
})();
