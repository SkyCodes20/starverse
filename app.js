// Icons are small inline vector paths. Artwork is kept separately in assets/.
const icons = {
  down:'<path d="m6 9 6 6 6-6"/>',
  prompt:'<path d="m8 5 7 7-7 7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  stars:'<path d="m5 15 4-8 6 5 5-8m-5 8 3 7"/><circle cx="5" cy="15" r="1.7"/><circle cx="9" cy="7" r="1.6"/><circle cx="15" cy="12" r="2"/><circle cx="20" cy="4" r="1"/><circle cx="18" cy="19" r="1.5"/>',
  play:'<path d="M7 4v16l13-8Z"/>', pause:'<path d="M8 5v14m8-14v14"/>',
  reset:'<path d="M3 12a9 9 0 1 1 3 6.7M3 5v7h7"/>',
  headphones:'<path d="M3 15v-3a9 9 0 0 1 18 0v3M3 14h4v7H5a2 2 0 0 1-2-2zm18 0h-4v7h2a2 2 0 0 0 2-2z"/>',
  folder: '<path d="M2 8V5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8zm0 2h20"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4Z"/>',
  shuffle: '<path d="M2 6h3c6 0 7 12 13 12h4m-4-4 4 4-4 4M2 18h3q2 0 4-3m6-7q1-2 3-2h4m-4-4 4 4-4 4"/>',
  arrow: '<path d="M6 18 18 6M7 6h11v11"/>',
  sketch: '<path d="M10 15c-1.2-1.4-2.8-1.9-4.8-.8C3 15.6 4.5 18 1.7 20.6c5.5 1.1 10-1.1 8.3-5.6ZM7.9 13.6C11 9.4 19.6.5 21.2 2.1s-6.8 11-11 13.4M10 11l3 3"/>',
  torii: '<path d="M1 3q11 3 22 0M2 5q10 2.5 20 0M3 10h18M7 6 5 21M17 6l2 15M12 7v3M4 21h3m10 0h3"/>',
  mountain: '<path d="M2 19 9 7l5 9 3-5 5 8H2Z"/><circle cx="16" cy="5" r="2.2"/>',
  wind: '<path d="M2 8h11a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M2 16h11a3 3 0 1 1-3 3"/>',
  window: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4 0v-7"/>',
  undo: '<path d="M9 4 3 10l6 6M3 10h11a7 7 0 0 1 7 7v3"/>',
  redo: '<path d="m15 4 6 6-6 6m6-6H10a7 7 0 0 0-7 7v3"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18"/>',
  book: '<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
  pen: '<path d="m4 20 4-1 12-12-3-3L5 16Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z"/>',
  expand: '<path d="M13 5h6v6m0-6-6 6M11 19H5v-6m0 6 6-6"/>',
  collapse: '<path d="M19 5l-6 6m0-6v6h6M5 19l6-6m-6 0h6v6"/>',
  sparkles: '<path d="M12 2 9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5L12 2ZM5 3v4M3 5h4"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  terminal: '<rect x="1.5" y="3.5" width="21" height="17" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 10v7m0-10v.1M12 17v-7m0 3a3 3 0 0 1 6 0v4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  leetcode: '<path d="M14 3 6 11a5 5 0 0 0 0 7l2 2a5 5 0 0 0 7 0l2-2M8 9l5-5m-2 10h10"/>',
  github: '<path d="M9 19c-4 1-4-2-6-2m12 5v-4a3 3 0 0 0-1-2.3c3.3-.4 6-1.7 6-6.2a4.9 4.9 0 0 0-1.3-3.4 4.5 4.5 0 0 0-.1-3.4S17.3 2.4 15 4a12 12 0 0 0-6 0C6.7 2.4 5.4 2.7 5.4 2.7a4.5 4.5 0 0 0-.1 3.4A4.9 4.9 0 0 0 4 9.5c0 4.5 2.7 5.8 6 6.2A3 3 0 0 0 9 18v4"/>',
  home: '<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3Z"/>',
  link: '<path d="M10 8 12 6a4 4 0 0 1 6 6l-2 2m-2 2-2 2a4 4 0 0 1-6-6l2-2m1 5 6-6"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>'
};
function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || icons.link) + '</svg>';
}
document.querySelectorAll('[data-icon]').forEach(element => element.innerHTML = icon(element.dataset.icon));

const appleKeys=/Mac|iPhone|iPad|iPod/i.test(navigator.userAgentData?.platform||navigator.platform);
const shortcut=appleKeys?'⌘ K':'Ctrl K';
const searchButton=document.getElementById('search-open');
searchButton.querySelector('kbd').textContent=shortcut;
searchButton.title='Search ('+shortcut+')';
searchButton.setAttribute('aria-keyshortcuts',appleKeys?'Meta+K':'Control+K');
document.getElementById('desk-switch').title='Switch problem ('+shortcut+')';
const socials = [
  {title:'GitHub', description:'SkyCodes20', icon:'github', url:'https://github.com/SkyCodes20'},
  {title:'LinkedIn', description:'Sarthak Agarwal', icon:'linkedin', url:'https://www.linkedin.com/in/sarthak-agarwal-65b79643a/'},
  {title:'Email', description:'Contact the creator', icon:'mail', url:'mailto:sarthakagarwal.dev@gmail.com'}
];
// One entry per tool, in the same order as the illustrations.
const launcher = [
  {title:'The Atlas',description:'Learn & revise',keywords:'complexity reference cheat sheet sorting searching java collections data structures patterns',icon:'book',url:'#atlas'},
  {title:'DSA Journey', description:'Practice sheets',keywords:'workspace leetcode problems algorithms',icon:'layers',url:'#dsa'},
  {title:'Constellations',description:'Your progress',keywords:'sky stars solved',icon:'stars',url:'#stars'},
  {title:'Study Center',description:'Timer & sound',keywords:'pomodoro focus audio zen break',icon:'clock',url:'#study'},
  {title:'Inkbook',description:'Sketch & draw',keywords:'sketchbook canvas',icon:'sketch',url:'#sketch'},
  {title:'Markdown',description:'Writing playground',keywords:'notes editor preview',icon:'book',url:'#inkpad'},
  {title:'Terminal', description:'Quick commands', icon:'terminal',url:'#terminal'}
];
const pages = [{title:'Home',description:'Back to STARVERSE',icon:'home',url:'#home'},...launcher,
 {title:'Revision Center',icon:'undo',description:'Review solved problems',keywords:'spaced repetition recall',url:'#revision'},
 {title:'Focus Companions',icon:'wind',description:'Friendly virtual study partners',url:'#garden'},
 {title:'Time Capsules',icon:'mail',description:'Letters to your future self',url:'#capsules'}];
const atlasDestinations = [
 ['complexity','Complexity','Big O Omega Theta amortized space growth'],
 ['structures','Data Structures','array linked list stack queue heap graph hash tree'],
 ['sorting','Sorting','merge quick heap insertion selection bubble counting radix'],
 ['searching','Searching','linear binary lower upper bound'],
 ['collections','Java Collections','ArrayList HashMap HashSet TreeMap ArrayDeque PriorityQueue'],
 ['patterns','Algorithmic Patterns','sliding window prefix sum two pointers dynamic programming recursion backtracking greedy BFS DFS']
].map(([slug,title,keywords])=>({title,keywords,description:'The Atlas · Reference',icon:'book',url:'#atlas/'+slug}));
function setDestination(anchor, item) {
  anchor.href = item.url;
  if (item.url.startsWith('https://')) {
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  }
}
function createTile(item) {
  const a = document.createElement('a');
  a.className = 'launch-tile';
  a.dataset.destination = item.url.slice(1);
  setDestination(a, item);
  const symbol = document.createElement('span');
  symbol.className='tile-icon'; symbol.innerHTML=icon(item.icon);
  const copy = document.createElement('span'); copy.className='tile-copy';
  const title = document.createElement('span'); title.className='tile-title'; title.textContent=item.url==='#stars'?'Constellations':item.title;
  const description = document.createElement('span'); description.className='tile-desc'; description.textContent=item.description;
  copy.append(title, description);
  a.append(symbol,copy);
  a.addEventListener('pointermove', event => {
    const bounds=a.getBoundingClientRect();
    a.style.setProperty('--mx', ((event.clientX-bounds.left)/bounds.width*100)+'%');
    a.style.setProperty('--my', ((event.clientY-bounds.top)/bounds.height*100)+'%');
  });
  return a;
}
launcher.forEach((item,i) => document.querySelector(i<4?'#launcher':'#utility-launcher').append(createTile(item)));
socials.forEach(item => {
  const link=document.createElement('a'); setDestination(link,item); link.innerHTML=icon(item.icon); link.setAttribute('aria-label',item.title);
  document.querySelector('#footer-socials').append(link);
  link.title=item.title;
});

// Hash navigation keeps pages bookmarkable and supports browser Back / Forward.
const views = [...document.querySelectorAll('.view')];
function showPage() {
  if(/^#(studio|journal|markdown)(\/|$)/.test(location.hash)){history.replaceState(null,'','#inkpad')}
  if(location.hash==='#main'){document.querySelector('main').focus();return}
  document.body.classList.remove('looking');
  document.querySelector('.vista').hidden=true;
  document.querySelector('main').inert=false;
  const requested = location.hash.slice(1).split('/')[0] || 'home';
  document.body.dataset.page=requested;
  const page = views.find(view => view.id === requested) || views[0];
  if (requested !== page.id) history.replaceState(null,'','#home');
  document.body.dataset.page=page.id;
  const pane=document.querySelector('.window'), toggle=document.getElementById('expand-window');
  let wide=false;
  try {wide=localStorage.getItem('starverse.wide.'+page.id)==='1';} catch {}
  pane.classList.toggle('expanded',wide);
  toggle.innerHTML=icon(wide?'collapse':'expand');
  toggle.title=wide?'Restore window':'Expand window';
  toggle.setAttribute('aria-label',toggle.title);
  toggle.setAttribute('aria-pressed',String(wide));
  document.querySelectorAll('[data-nav]').forEach(link => {
    if(link.dataset.nav===page.id) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
  });
  document.querySelector('[aria-controls="practice-menu"]').classList.toggle('active',['dsa','revision'].includes(page.id));
  document.querySelector('[aria-controls="tools-menu"]').classList.toggle('active', ['study','garden','capsules','sketch','inkpad','terminal'].includes(page.id));
  views.forEach(view => view.hidden = view !== page);
  document.querySelector('#window-title').textContent=page.dataset.title;
  document.title = page.id === 'home' ? 'STARVERSE · A little universe for curious minds' : page.dataset.title+' · STARVERSE';
  if (window.scrollY>0) window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange', showPage);
showPage();

// Theme toggle uses the shared controller from theme.js.
const themeButton=document.querySelector('#theme-toggle');
function updateTheme() {
  const dark=window.universeTheme.get()==='dark';
  themeButton.setAttribute('aria-label', dark?'Switch to light theme':'Switch to dark theme');
  themeButton.setAttribute('aria-pressed', String(dark));
  document.querySelector('meta[name="theme-color"]').content=dark?'#121212':'#F8F7F4';
}
themeButton.addEventListener('click',()=>window.universeTheme.set(window.universeTheme.get()==='dark'?'light':'dark'));
window.addEventListener('universe-theme-change',updateTheme);
updateTheme();

// Expand the window independently of the background and navigation.
const expand=document.querySelector('#expand-window');
const pane=document.querySelector('.window');
let zooms=[];
function stopZoom(){
  for(const zoom of zooms){zoom.onfinish=null;zoom.cancel();}
  zooms=[];
}
window.addEventListener('hashchange',stopZoom);
window.addEventListener('universe-motion-change',stopZoom);
window.addEventListener('resize',stopZoom);
expand.addEventListener('click',()=>{
  const before=pane.getBoundingClientRect();
  stopZoom();
  const expanded=pane.classList.toggle('expanded');
  try {localStorage.setItem('starverse.wide.'+document.body.dataset.page,expanded?'1':'0');} catch {}
  if(motionEnabled() && !reducedMotion.matches && pane.animate){
    const after=pane.getBoundingClientRect();
    const sx=before.width/after.width, sy=before.height/after.height;
    const x=before.left-after.left, y=before.top-after.top;
    // Resize once, then move the final layout from the old rectangle.
    // Long documents stay anchored to their top edge.
    if(after.width && after.height && (Math.abs(sx-1)>.001 || Math.abs(sy-1)>.001)){
      const timing={duration:380,easing:'cubic-bezier(.22,.72,.2,1)'};
      const height=after.height>innerHeight*1.4 ? 1 : sy;
      const initial='translate('+x+'px,'+y+'px) scale('+sx+','+height+')';
      zooms.push(pane.animate([{transform:initial},{transform:'none'}],timing));
      // Keep short labels legible while the card backgrounds resize.
      const counter=Array.from({length:7},(_,i)=>{
        const t=i/6;
        return {transform:'scale('+1/(sx+(1-sx)*t)+','+1/(height+(1-height)*t)+')'};
      });
      pane.querySelectorAll('#window-title,.window-dots,#expand-window,#home:not([hidden]) :is(.tile-copy,.tile-icon,.intro h1,.intro-copy,.study-links a,.home-bottom>*)')
        .forEach(node=>zooms.push(node.animate(counter,timing)));
      zooms[0].onfinish=()=>{zooms=[];};
    }
  }
  expand.innerHTML=icon(expanded?'collapse':'expand');
  expand.setAttribute('aria-label',expanded?'Restore window':'Expand window');
  expand.setAttribute('aria-pressed',String(expanded));
  expand.title=expanded?'Restore window':'Expand window';
});

// Motion preferences are shared with atmosphere.js. Default to system motion preferences.
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const worldLayer=document.querySelector('.world');
let savedMotion;
try { savedMotion=localStorage.getItem('universe-motion'); } catch {}
let motion=savedMotion?savedMotion==='on':!reducedMotion.matches;
const motionButton=document.querySelector('#ambient-toggle');
function motionEnabled(){return motion}
function updateMotion(){
  const enabled=motionEnabled();
  document.body.classList.toggle('motion-off',!enabled);
  motionButton.setAttribute('aria-pressed',String(enabled));
  motionButton.lastElementChild.textContent=enabled?'Motion on':'Motion off';

  motionButton.title='Toggle ambient animations';
  if(!enabled){
    worldLayer.style.setProperty('--world-x','0px');
    worldLayer.style.setProperty('--world-y','0px');
  }
  window.dispatchEvent(new Event('universe-motion-change'));
}
motionButton.addEventListener('click',()=>{
  motion=!motion;
  try{localStorage.setItem('universe-motion',motion?'on':'off')}catch{}
  updateMotion();
});
reducedMotion.addEventListener('change',()=>{motion=!reducedMotion.matches;updateMotion()});
updateMotion();

// Pause background activity in hidden tabs. Pointer parallax uses at most one frame.
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('tab-hidden',document.hidden));
let pointerFrame=0,px=0,py=0;
window.addEventListener('pointermove',event=>{
  if(!motionEnabled()||document.hidden||event.pointerType==='touch'||event.buttons)return;
  px=event.clientX;py=event.clientY;
  if(pointerFrame)return;
  pointerFrame=requestAnimationFrame(()=>{
    pointerFrame=0;
    if(!motionEnabled()||document.hidden||zooms.length||document.querySelector('dialog[open]'))return;
    worldLayer.style.setProperty('--world-x',((px/innerWidth-.5)*13)+'px');
    worldLayer.style.setProperty('--world-y',((py/innerHeight-.5)*11)+'px');
  });
});
// Search is local: it indexes the existing pages and verified profile links.
const dialog=document.querySelector('#search-dialog');
const searchInput=document.querySelector('#search-input');
const results=document.querySelector('#search-results');
let selection=0;
function renderSearch(){
  const query=searchInput.value.trim().toLowerCase();
  const items=[...pages,{title:'Switch world',description:'Explore ten worlds',keywords:'themes background scenery choose world',icon:'sparkles',url:'#worlds'},...(query?atlasDestinations:[]),...socials].filter(item=>(item.title+' '+item.description+' '+(item.keywords||'')).toLowerCase().includes(query));
  results.replaceChildren();
  selection=0;
  for(const [index,item] of items.entries()){
    const a=document.createElement('a'); a.className='search-result'+(index===0?' selected':'');setDestination(a,item);
    const symbol=document.createElement('span');symbol.innerHTML=icon(item.icon);
    const copy=document.createElement('span');copy.textContent=item.title;
    const desc=document.createElement('span');desc.className='result-desc';desc.textContent=item.description;copy.append(desc);
    a.append(symbol,copy);a.addEventListener('click',e=>{dialog.close();if(item.url==='#worlds'){e.preventDefault();document.getElementById('world-open').click()}});results.append(a);
  }
  if(!items.length){const p=document.createElement('p');p.className='search-empty';p.textContent='No matching pages or links.';results.append(p)}
}
function openSearch(){if(dialog.open)return;searchInput.value='';renderSearch();dialog.showModal();searchInput.focus()}
document.querySelector('#search-open').addEventListener('click',openSearch);
document.querySelector('#search-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
searchInput.addEventListener('input',renderSearch);
window.addEventListener('keydown',event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();if(!dialog.open && document.querySelector('dialog[open]'))return;dialog.open?dialog.close():openSearch()}
});
searchInput.addEventListener('keydown',event=>{
  const entries=[...results.querySelectorAll('.search-result')];
  if(!entries.length)return;
  if(event.key==='ArrowDown'||event.key==='ArrowUp'){
    event.preventDefault();selection=(selection+(event.key==='ArrowDown'?1:-1)+entries.length)%entries.length;
    entries.forEach((entry,index)=>entry.classList.toggle('selected',index===selection));entries[selection].scrollIntoView({block:'nearest'});
  }else if(event.key==='Enter'){event.preventDefault();entries[selection].click()}
});

// The terminal is a small command interpreter, not a real system shell.
// Only the commands below can run. User input is rendered as text, never HTML.
const output=document.querySelector('#terminal-output');
const terminalInput=document.querySelector('#terminal-input');
const historyList=[];
let historyIndex=0;
function print(line,command=false){
  const paragraph=document.createElement('p');paragraph.textContent=line;if(command)paragraph.className='terminal-command';if(command){const mark=document.createElement('span');mark.innerHTML=icon('prompt');paragraph.prepend(mark)}
  output.append(paragraph);output.scrollTop=output.scrollHeight;
}
print('Welcome to STARVERSE.\nType help to explore.');
const commands={
  help:()=>print('cd NAME    Open a destination\nsolve ID   Open a problem\nrevision   Revision Center\nfocus MIN  Start a session\ngarden     Focus Companions\ncapsules   Time Capsules\nhelp       Show commands\nls         List destinations\nopen NAME  Open a tool or creator link\ntheme      Toggle light/dark\natlas      Learning reference\ndsa        Practice sheets and workspace\nstudy      Focus timer and sounds\nstars      Explore your progress\nmarkdown   Markdown Playground\ninkbook    Open the drawing canvas\nview       View scenery\ndate       Local date\necho TEXT  Print text\nclear      Clear terminal\nexit       Return home'),
  whoami:()=>print('visitor@starverse'),
  ls:()=>print([...pages,...socials].map(item=>item.title.toLowerCase()).join('    ')),
  open:arg=>{
    const item=[...pages,...socials].find(entry=>[entry.title.toLowerCase(),entry.url.slice(1)].includes(arg.toLowerCase()));
    if(!item){print('Unknown destination. Try ls.');return}
    if(item.url.startsWith('#'))location.hash=item.url;else window.open(item.url,'_blank','noopener,noreferrer');
  },
  theme:arg=>{const next=arg|| (window.universeTheme.get()==='dark'?'light':'dark');if(!['light','dark'].includes(next)){print('Usage: theme [light|dark]');return;}window.universeTheme.set(next);print('Theme: '+next)},
  inkbook:()=>location.hash='sketch',
  revision:()=>location.hash='revision',
  cd:arg=>commands.open(arg.replace(/^\.\//,'').replace(/\/$/,'')),
  solve:arg=>{if(/^\d+$/.test(arg))location.hash='dsa/solve/'+arg;else print('Usage: solve 560')},
  focus:arg=>{if(/^\d+$/.test(arg)&&+arg>=1&&+arg<=180){window.focusRequest=Number(arg);location.hash='study'}else print('Usage: focus 25 (1–180 minutes)')},
  garden:()=>location.hash='garden', capsules:()=>location.hash='capsules',
  atlas:()=>location.hash='atlas',
  dsa:()=>location.hash='dsa', study:()=>location.hash='study', stars:()=>location.hash='stars',
  markdown:()=>location.hash='inkpad',
  write:()=>location.hash='inkpad',
  sketch:()=>location.hash='sketch',
  view:()=>document.querySelector('#scenery').click(),
  date:()=>print(new Date().toLocaleString()),
  echo:arg=>print(arg),
  clear:()=>output.replaceChildren(),
  exit:()=>location.hash='home'
};
function runCommand(raw){
  const value=raw.trim();if(!value)return;
  historyList.push(value);historyIndex=historyList.length;
  if(historyList.length>100){historyList.shift();historyIndex=historyList.length}
  pendingCommand='';print(value,true);
  const [command,...args]=value.split(/\s+/);
  const handler=Object.hasOwn(commands,command.toLowerCase())?commands[command.toLowerCase()]:null;
  if(handler)handler(args.join(' '));else print('Command not found: '+command+'. Try help.');
}
document.querySelector('#terminal-form').addEventListener('submit',event=>{event.preventDefault();runCommand(terminalInput.value);terminalInput.value='';terminalInput.focus()});
let pendingCommand='';
terminalInput.addEventListener('keydown',event=>{
  if(event.isComposing || !['ArrowUp','ArrowDown'].includes(event.key) || !historyList.length)return;
  event.preventDefault();event.stopPropagation();
  if(historyIndex===historyList.length)pendingCommand=terminalInput.value;
  const step=event.key==='ArrowUp'?-1:1;
  historyIndex=Math.max(0,Math.min(historyList.length,historyIndex+step));
  terminalInput.value=historyList[historyIndex]??pendingCommand;
  const end=terminalInput.value.length;
  terminalInput.setSelectionRange(end,end);
});
document.querySelectorAll('[data-command]').forEach(button=>button.addEventListener('click',()=>{runCommand(button.dataset.command);terminalInput.focus()}));

// Keep editor and study bundles off the homepage. Ordered classic scripts
// preserve the same globals and still support a plain static file server.
(() => {
  const resources = new Map();
  function load(file) {
    if (resources.has(file)) return resources.get(file);
    const css = file.endsWith('.css');
    const node = document.createElement(css ? 'link' : 'script');
    if (css) { node.rel='stylesheet'; node.href=file; }
    else { node.async=false; node.src=file; }
    const result = new Promise((resolve,reject)=>{
      node.onload=resolve;
      node.onerror=()=>{ resources.delete(file); node.remove(); reject(new Error(file)); };
    });
    resources.set(file,result);
    document.head.append(node);
    return result;
  }
  window.loadPracticeCards=()=>load('questions.js');
  // Keep the originating page mounted, including its drafts and scroll position.
  document.addEventListener('click',async event=>{
    const link=event.target.closest('a[href="#dsa/backups"]');
    if(!link||event.defaultPrevented||event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    const origin=location.hash;
    await loadTools(true);
    if(location.hash===origin && link.isConnected)window.openProgressBackups?.(link);
  });
  async function loadTools(backupsOnly=false) {
    const view=document.body.dataset.page;
    try {
      const practice=backupsOnly||view==='revision'||view==='dsa'||view==='stars';
      if(view==='capsules'||view==='garden'||view==='study'){
        await load('garden.js');
        if(document.body.dataset.page===view)window.renderMemories();
      }
      if(view==='atlas'){
        await Promise.all([load('atlas.css'),load('atlas-data.js')]);
        await load('atlas.js');
        if(document.body.dataset.page==='atlas')window.starAtlas.show();
      }
      if(view==='sketch'){
        await Promise.all([load('ink.js'),load('ink.css')]);
        await load('sketch.js');
      }
      if(practice || view==='study'||view==='garden'){
        const shared=['workspace.css','ink.css','study-store.js','ink.js'];
        if(practice)shared.push('practice-data.js');
        if(view!=='dsa')shared.push('observatory.css');
        await Promise.all(shared.map(load));
        await window.studyStore.open();
        await load('study-clock.js');
        await load('focus-audio.js');
        if(practice){
          await load('workspace.js');
          if(view==='stars')await load('stars.js');
          await load('practice.js');
          if(backupsOnly)return;
          if(view==='revision'){
            await Promise.all([load('revision.js'),load('questions.js')]);
            await window.practiceReady;
            if(document.body.dataset.page==='revision')window.renderRevision();
          }
          if(view==='stars')window.starMap.show();
        } else {await load('study.js');window.renderMemories();
          if(view==='study' && document.body.dataset.page===view && window.focusRequest){
            window.studyClock.startFocus(window.focusRequest);window.focusRequest=null;
          }}
      }
    } catch {
      const box=document.getElementById(view);
      if(box.querySelector('.load-retry'))return;
      const retry=document.createElement('button');
      retry.className='soft-link load-retry';
      retry.textContent='Couldn’t load tools. Retry';
      retry.onclick=()=>{retry.remove();loadTools();};
      const loading=box.querySelector('.tool-loading');
      if(loading)loading.textContent='';
      box.prepend(retry);
    }
  }
  window.addEventListener('hashchange',()=>loadTools());
  loadTools();
})();

// Disclosure navigation keeps links native and keyboard reachable.
document.querySelectorAll('.nav-group').forEach(group=>{
  const trigger=group.querySelector('button'), menu=group.querySelector('.nav-menu');
  function close(restore=false) {
    if(menu.hidden)return;
    menu.hidden=true;trigger.setAttribute('aria-expanded','false');
    if(restore)trigger.focus();
  }
  trigger.addEventListener('click',()=> {
    if(!menu.hidden){close();return}
    menu.hidden=false;trigger.setAttribute('aria-expanded','true');
  });
  trigger.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();menu.hidden=false;trigger.setAttribute('aria-expanded','true');menu.querySelector('a').focus()}
  });
  group.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){e.preventDefault();e.stopPropagation();close(true)}});
  document.addEventListener('pointerdown',e=>{if(!group.contains(e.target))close()});
  group.addEventListener('focusout',e=>{if(e.relatedTarget&&!group.contains(e.relatedTarget))close()});
  menu.addEventListener('click',e=>{if(e.target.closest('a')){close();trigger.focus()}});
  window.addEventListener('hashchange',()=>close());
});
Workbench.split(document.getElementById('split'),'markdown');
