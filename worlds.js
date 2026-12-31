(() => {
  const theme = window.universeTheme;
  const picker = document.getElementById('world-picker');
  const options = document.getElementById('world-options');
  const open = document.getElementById('world-open');
  const weather = document.querySelector('.weather');
  const previous = document.querySelector('.previous');
  let current = theme.current(), fade;
  function refresh() {
    open.title = current.name+' · Choose a world';
    document.querySelector('meta[name=theme-color]').content =
      getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    for(const button of options.children) {
      button.setAttribute('aria-pressed',button.dataset.id===current.id);
    }
    weather.replaceChildren();
    if(current.mode===current.id || !motionEnabled()) return;
    const count = innerWidth<600 ? 13 : 27;
    for(let i=0;i<count;i++) {
      const dot = document.createElement('i');
      dot.style.left=(i*37.29%100)+'%';
      dot.style.setProperty('--rate',(.72+i%7*.11).toFixed(2));
      dot.style.animationDelay=(-i*1.732)+'s';
      if(current.id==='celestial') dot.style.top=(i*7.61%56)+'%';
      weather.append(dot);
    }
  }
  window.addEventListener('universe-theme-change',()=>{
    const before=current;
    current=theme.current();
    refresh();
    if(before===current) return;
    fade?.cancel();
    previous.style.backgroundImage='';
    if(!motionEnabled()) return;
    previous.style.backgroundImage='url("'+before.src+'")';
    fade=previous.animate([{opacity:1},{opacity:0}],{duration:560,easing:'ease-out'});
    fade.onfinish=()=>previous.style.backgroundImage='';
  });
  window.addEventListener('universe-motion-change',refresh);
  refresh();

  function build() {
    for(const world of theme.worlds) {
      const button = document.createElement('button');
      button.dataset.id=world.id;
      button.innerHTML='<img alt="" src="assets/worlds/'+world.id+'-small.webp">'+
        '<span>'+icon(world.mode==='light'?'sun':'moon')+world.name+'</span>';
      button.onclick=async()=>{
        const message=picker.querySelector('small');
        if (world===current) return picker.close();
        message.textContent='Opening '+world.name+'…';
        const image=new Image();
        image.src=world.src;
        const request=++requestId;
        try {
          await image.decode();
          if(request!==requestId || !picker.open) return;
          theme.choose(world.id);
          picker.close();
        } catch {
          if(request===requestId) message.textContent='Couldn’t open this world. Try again.';
        }
      };
      options.append(button);
    }
  }
  let requestId=0;
  open.onclick=()=>{
    requestId++;
    if(!options.children.length) build();
    picker.querySelector('small').textContent='';
    refresh();
    picker.showModal();
  };
  picker.onclose=()=>{ if(!picker.open) requestId++; };
  picker.querySelector('header button').onclick=()=>picker.close();
  picker.onclick=e=>{
    if(e.target!==picker) return;
    const r=picker.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) picker.close();
  };
})();

// Horizontal swipes on the page follow the visible navigation. Leave edge
// gestures, editors, scrollable strips and all modal interactions to the OS.
(() => {
  const order=[...document.querySelectorAll('nav [data-nav]')].map(a=>a.dataset.nav);
  let start;
  const blocked=()=>document.querySelector('dialog[open]') || document.body.classList.contains('looking');
  document.addEventListener('touchstart',e=>{
    start=null;
    if(innerWidth>900 || e.touches.length!==1 || blocked()) return;
    const t=e.touches[0], page=document.body.dataset.page;
    if(t.clientX<32 || t.clientX>innerWidth-32 || !order.includes(page)) return;
    if(e.target.closest('a,button,summary,canvas,input,select,textarea,label,pre,code,[contenteditable],dialog,nav,[role=button]')) return;
    for(let node=e.target;node && node!==document.body;node=node.parentElement) {
      if(node.scrollWidth>node.clientWidth && /auto|scroll/.test(getComputedStyle(node).overflowX)) return;
    }
    start={x:t.clientX,y:t.clientY,at:e.timeStamp,index:order.indexOf(page),hash:location.hash};
  },{passive:true});
  document.addEventListener('touchcancel',()=>start=null,{passive:true});
  document.addEventListener('touchmove',e=>{
    if(start && (e.touches.length!==1 || Math.abs(e.touches[0].clientY-start.y)>45)) start=null;
  },{passive:true});
  document.addEventListener('touchend',e=>{
    const from=start;
    start=null;
    if(!from || blocked() || from.hash!==location.hash || e.timeStamp-from.at>700 || !getSelection().isCollapsed) return;
    const t=e.changedTouches[0], dx=t.clientX-from.x, dy=t.clientY-from.y;
    if(Math.abs(dx)<Math.max(64,innerWidth*.16) || Math.abs(dx)<2.4*Math.abs(dy)) return;
    const page=order[from.index+(dx<0?1:-1)];
    if(page) location.hash=page;
  },{passive:true});
})();
