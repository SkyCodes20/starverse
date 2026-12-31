// Animate only while the tab is visible. Hover holds the signature open.
(() => {
  const $=id=>document.getElementById(id);
  const brand=document.querySelector('.brand'), stage=document.querySelector('.stage');
  const vista=document.querySelector('.vista'), lamp=$('light-source'), frame=$('scene-frame');
  const night=()=>universeTheme.get()==='dark';
  const words=brand.querySelectorAll('.fold span');
  const measure=()=>words.forEach(word=>word.parentElement.style.setProperty('--length',word.getBoundingClientRect().width+'px'));
  new ResizeObserver(measure).observe(brand);
  measure();
  let timer,hover=false;
  function cycle(open=true,ms=600){
    clearTimeout(timer);
    if(!motionEnabled()||document.hidden||hover)return;
    timer=setTimeout(()=>{
      brand.classList.toggle('signed',open);
      cycle(!open,open?3900:6000);
    },ms);
  }
  function reset(){
    if(!motionEnabled())brand.classList.remove('signed');
    $('wind').hidden=!motionEnabled();
    cycle();
  }
  brand.onpointerenter=e=>{
    if(e.pointerType==='touch')return;
    hover=true; clearTimeout(timer);brand.classList.add('signed');
  };
  brand.onpointerleave=e=>{
    if(e.pointerType==='touch')return;
    hover=false;
    if(!motionEnabled())brand.classList.remove('signed');
    cycle(false,700);
  };
  brand.onclick=e=>{
    brand.classList.add('signed');
    if(!hover){
      if(motionEnabled())cycle(false,3500);
      else timer=setTimeout(()=>brand.classList.remove('signed'),3000);
    }
    scatter(e.clientX||80,e.clientY||40,9);
  };
  document.addEventListener('visibilitychange',reset);
  window.addEventListener('universe-motion-change',reset);
  reset();
  document.querySelectorAll('#launcher a').forEach((a,i)=>a.style.setProperty('--delay',(.11+i*.058)+'s'));
  const bird=document.querySelector('.sky-bird svg');
  for(let i=0;i<3;i++)document.querySelector('.flock').append(bird.cloneNode(true));

  function scatter(x,y,count=18){
    if(!motionEnabled()||document.hidden||document.querySelectorAll('.burst').length>44)return;
    const leaves=document.querySelectorAll('.maple-leaf');
    for(let i=0;i<count;i++){
      const particle=document.createElement('span');
      particle.className='burst';particle.setAttribute('aria-hidden','true');
      const source=leaves[i%leaves.length];
      if(document.documentElement.hasAttribute('data-custom')) particle.classList.add('world-spark');
      else if(!night())particle.append(source.firstElementChild.cloneNode(true));
      const width=night()?3+Math.random()*4:10+Math.random()*15;
      Object.assign(particle.style,{top:y+'px',left:x+'px',color:source.style.color,width:width+'px'});
      document.body.append(particle);
      const dx=(Math.random()-.42)*Math.min(510,innerWidth*.72),dy=50+Math.random()*160;
      const angle=Math.random()*320;
      const fly=particle.animate([
        {transform:'translate(-50%,0) scale(.2)',opacity:0},
        {transform:'translate('+dx*.4+'px,'+(-dy*.6)+'px) rotate('+angle+'deg)',opacity:1,offset:.28},
        {transform:'translate('+dx+'px,'+(night()?-dy*1.5:dy)+'px) rotate('+(angle+240)+'deg) scale(.48)',opacity:0}
      ],{duration:1300+Math.random()*1400,easing:'cubic-bezier(.15,.53,.44,1)'});
      fly.onfinish=()=>particle.remove();
    }
  }
  function positionLamp(){
    if(vista.hidden)return;
    if(document.documentElement.hasAttribute('data-custom')) {lamp.hidden=true;return;}
    const r=frame.getBoundingClientRect();
    const x=r.x+r.width*(night()?.2:.071),y=r.y+r.height*(night()?.56:.79);
    lamp.hidden=x<15||x>innerWidth-15||y>innerHeight-28;
    lamp.style.left=x+'px';lamp.style.top=y+'px';
    lamp.title=(document.body.classList.contains('lights-dim')?'Brighten':'Dim')+(night()?' the lamp':' the lantern');
    lamp.setAttribute('aria-label',lamp.title);
  }
  function minimize(close=false){
    if(close&&location.hash&&location.hash!=='#home'){
      history.pushState(null,'','#home');showPage();
    }
    window.scrollTo(0,0);
    document.body.classList.add('looking');
    stage.inert=true;vista.hidden=false;
    $('restore').lastElementChild.textContent=close?'Open home':'Restore window';
    $('restore').focus({preventScroll:true});
    positionLamp();scatter(innerWidth*.47,innerHeight*.54,22);
  }
  function restore(){
    if(vista.hidden)return;
    document.body.classList.remove('looking');stage.inert=false;vista.hidden=true;
    stage.focus({preventScroll:true});
  }
  function change(){
    measure();
    document.body.classList.remove('lights-dim');
    $('wind').lastElementChild.textContent=night()?'Fireflies':'Stir the wind';positionLamp();
  }
  $('scenery').onclick=()=>minimize();
  $('minimize-window').onclick=()=>minimize();
  $('close-window').onclick=()=>minimize(true);
  $('zoom-window').onclick=()=>$('expand-window').click();
  $('restore').onclick=restore;
  lamp.onclick=()=>{document.body.classList.toggle('lights-dim');positionLamp()};
  $('wind').onclick=()=>{scatter(innerWidth*.32,innerHeight*.56);scatter(innerWidth*.64,innerHeight*.42)};
  vista.onclick=e=>{if(e.target===vista)scatter(e.clientX,e.clientY)};
  document.addEventListener('click',e=>{
    if(e.target.closest('a[href^="#"]'))restore();
    if(e.target===stage)scatter(e.clientX,e.clientY);
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))restore()});
  new ResizeObserver(positionLamp).observe(frame);
  window.addEventListener('resize',()=>requestAnimationFrame(positionLamp));
  window.addEventListener('universe-theme-change',change);
  change();
})();
