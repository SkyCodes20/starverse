// Animated scenery: one DOM layer follows the exact size and placement of the
// background artwork. Its percentages refer to coordinates inside the picture.
// No video, animation library, or continuous JavaScript render loop is needed.
(function () {
  const container = document.querySelector('#atmosphere');
  const frame = document.querySelector('#scene-frame');
  const light = document.querySelector('#scene-light');
  const dark = document.querySelector('#scene-dark');
  const compact=window.matchMedia('(max-aspect-ratio:6/5)');
  const pictureRatio=1672/941;

  function alignToArtwork(){
    const w=container.clientWidth, h=container.clientHeight;
    const width=Math.max(w,h*pictureRatio*.94);
    const height=Math.max(h,width/pictureRatio);
    const crop=compact.matches?.947:.5;
    document.documentElement.style.setProperty('--art-width',width+'px');
    document.documentElement.style.setProperty('--art-height',height+'px');
    document.documentElement.style.setProperty('--art-crop',100*crop+'%');
    frame.style.width=width+'px';
    frame.style.height=height+'px';
    frame.style.left=(w-width)*crop+'px';
    frame.style.top=(h-height)/2+'px';
  }
  const observer=new ResizeObserver(alignToArtwork);
  observer.observe(container);
  const world=document.querySelector('.world');
  function fitScene(){
    const room=Math.min(62,Math.max(0,innerHeight-document.querySelector('.footer').offsetTop));
    world.style.setProperty('--footroom',(document.body.classList.contains('looking')?0:room)+'px');
  }
  new ResizeObserver(fitScene).observe(document.querySelector('.stage'));
  new MutationObserver(fitScene).observe(document.body,{attributes:true,attributeFilter:['class']});
  window.addEventListener('resize',fitScene);
  fitScene();
  compact.addEventListener('change',alignToArtwork);
  alignToArtwork();

  // Create a small number of detailed maple silhouettes. Each leaf is a tiny
  // vector shape animated by transform and opacity on the compositor.
  const leafSvg='<svg viewBox="0 0 50 50" aria-hidden="true"><path d="M25 2 28 15 36 8 34 21 47 16 42 27 49 32 33 34 36 42 26 39 25 49 23 39 12 43 15 34 2 31 8 25 3 16 16 21 14 8 22 15Z" fill="currentColor"/><path d="M25 7v34M25 28l-12-7m12 7 12-7m-12 13-9 4m9-4 9 4" fill="none" stroke="#6f271d" stroke-width="1" opacity=".6"/></svg>';
  const shades=['#b93b24','#973020','#cd5730','#be492e','#9b381f'];
  for(let i=0;i<13;i++){
    const leaf=document.createElement('span');
    leaf.className='maple-leaf';
    if(i>=7)leaf.classList.add('desktop-detail');
    leaf.innerHTML=leafSvg;
    leaf.style.setProperty('--start-x',[91,79,95,83,89,75,98,5,16,32,51,21,63][i]+'%');
    leaf.style.setProperty('--fall-size',(12+i%5*3)+'px');
    leaf.style.setProperty('--fall-time',(12+i%7*1.8)+'s');
    leaf.style.setProperty('--fall-delay',(-i*2.17)+'s');
    leaf.style.setProperty('--fall-drift',((i%2?1:-1)*(65+i%5*20))+'px');
    leaf.style.setProperty('--fall-angle',(i%2?310:-270)+'deg');
    leaf.style.color=shades[i%shades.length];
    light.append(leaf);
  }

  // Wings are separate paths; CSS flaps them as each bird crosses the sky.
  const birdSvg='<svg viewBox="0 0 40 18" aria-hidden="true"><path class="wing-left" d="M20 10Q10 2 1 5Q12 7 20 13Z"/><path class="wing-right" d="M20 10Q30 2 39 5Q28 7 20 13Z"/><path d="M18 10h4l-2 6Z"/></svg>';
  for(let i=0;i<5;i++){
    const bird=document.createElement('span');
    bird.className='sky-bird';bird.innerHTML=birdSvg;
    if(i>=3)bird.classList.add('desktop-detail');
    bird.style.setProperty('--bird-y',(14+(i%3)*3.7)+'%');
    bird.style.setProperty('--bird-size',(17+i%3*4)+'px');
    bird.style.setProperty('--bird-delay',(-5-i*1.3)+'s');
    bird.style.setProperty('--wing-delay',(-i*.19)+'s');
    light.append(bird);
  }

  // Thin blurred curls rise from each mug. The anchors match the image.
  const steamSvg='<svg viewBox="0 0 64 112" aria-hidden="true"><path d="M32 110C9 84 52 68 30 48S18 20 39 2" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M35 109C48 88 14 69 34 48S49 26 31 3" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity=".5"/></svg>';
  document.querySelectorAll('.steam').forEach(steam=>{
    for(let i=0;i<3;i++){
      const curl=document.createElement('span');curl.className='steam-curl';curl.innerHTML=steamSvg;
      curl.style.setProperty('--steam-delay',(-i*2.6)+'s');
      curl.style.setProperty('--steam-drift',((i-1)*12)+'px');
      steam.append(curl);
    }
  });
  // Warm dust is visible around the lamp and window, with fewer on small screens.
  for(let i=0;i<18;i++){
    const mote=document.createElement('span');mote.className='amber-dust';
    if(i>=8)mote.classList.add('desktop-detail');
    mote.style.setProperty('--dust-x',(8+i*19.7%84)+'%');
    mote.style.setProperty('--dust-y',(25+i*11.6%60)+'%');
    mote.style.setProperty('--dust-size',(2+i%3)+'px');
    mote.style.setProperty('--dust-time',(8+i%6*1.9)+'s');
    mote.style.setProperty('--dust-delay',(-i*1.8)+'s');
    dark.append(mote);
  }
})();
