// Icons are small inline vector paths. Artwork is kept separately in assets/.
const icons = {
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

// Add real external profiles here. Unconfigured profiles are simply omitted.
const socials = [
  {title:'LinkedIn', description:'Connect with me', icon:'linkedin', url:'https://www.linkedin.com/in/sarthak-agarwal-65b79643a/'},
  {title:'GitHub', description:'SkyCodes20', icon:'github', url:'https://github.com/SkyCodes20'},
  {title:'LeetCode', description:'My problem-solving journey', icon:'leetcode', url:'https://leetcode.com/u/SarthakAgarwal19/'},
  {title:'Email', description:'Get in touch', icon:'mail', url:'mailto:sarthakagarwal.dev@gmail.com'}
];
const pages = [
  {title:'Home', description:'Back to the universe', icon:'home', url:'#home'},
  {title:'About', description:'A little about me', icon:'user', url:'#about'},
  {title:'Terminal', description:'A little command space', icon:'terminal', url:'#terminal'},
  {title:'Connect', description:'Find me elsewhere', icon:'link', url:'#connect'}
];
pages.push({title:'Journal',description:'Notes and articles',icon:'book',url:'#journal'},{title:'Markdown Playground',keywords:'ink pad write editor',description:'Write and preview Markdown locally',icon:'pen',url:'#inkpad'});
pages.push({title:'Sketchbook',description:'Draw with ink',icon:'sketch',url:'#sketch'});
pages.push(
  {title:'Projects',description:'What I’m building',keywords:'search engine portfolio',icon:'folder',url:'#projects'},
  {title:'DSA Journey',description:'Practice by pattern',keywords:'leetcode arrays strings trees graphs stacks linked lists problems sheets',icon:'layers',url:'#dsa'}
);
const launcher = ['about','projects','dsa','journal','sketch','terminal'].map(key=>pages.find(page=>page.url==='#'+key));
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
  setDestination(a, item);
  const symbol = document.createElement('span');
  symbol.className='tile-icon'; symbol.innerHTML=icon(item.icon);
  const copy = document.createElement('span'); copy.className='tile-copy';
  const title = document.createElement('span'); title.className='tile-title'; title.textContent=item.title;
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
launcher.forEach(item => document.querySelector('#launcher').append(createTile(item)));
socials.forEach(item => {
  document.querySelector('#social-list').append(createTile(item));
  const link=document.createElement('a'); setDestination(link,item); link.innerHTML=icon(item.icon); link.setAttribute('aria-label',item.title);
  document.querySelector('#footer-socials').append(link);
  const label=link.cloneNode(false);
  label.textContent=item.title+' ↗';
  document.querySelector('#home-socials').append(label);
});

// Hash navigation keeps pages bookmarkable and supports browser Back / Forward.
const views = [...document.querySelectorAll('.view')];
function showPage() {
  if(location.hash==='#studio'){history.replaceState(null,'','#inkpad')}
  if(location.hash==='#main'){document.querySelector('main').focus();return}
  document.body.classList.remove('looking');
  document.querySelector('.vista').hidden=true;
  document.querySelector('main').inert=false;
  const requested = location.hash.slice(1).split('/')[0] || 'home';
  document.body.dataset.page=requested;
  const page = views.find(view => view.id === requested) || views[0];
  if (requested !== page.id) history.replaceState(null,'','#home');
  views.forEach(view => view.hidden = view !== page);
  document.querySelector('#window-title').textContent=page.dataset.title;
  document.querySelectorAll('[data-nav]').forEach(link => {
    if(link.dataset.nav===(page.id==="inkpad"?"journal":page.id)) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
  });
  document.title = page.id === 'home' ? 'STARVERSE · Sarthak Agarwal' : page.dataset.title+' · STARVERSE';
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
expand.addEventListener('click',()=>{
  const expanded=document.querySelector('.window').classList.toggle('expanded');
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
let pointerFrame=0;
window.addEventListener('pointermove',event=>{
  if(!motionEnabled()||document.hidden||event.pointerType==='touch'||document.querySelector('dialog[open]'))return;
  if(pointerFrame)cancelAnimationFrame(pointerFrame);
  pointerFrame=requestAnimationFrame(()=>{
    pointerFrame=0;
    if(!motionEnabled()||document.hidden)return;
    worldLayer.style.setProperty('--world-x',((event.clientX/innerWidth-.5)*13)+'px');
    worldLayer.style.setProperty('--world-y',((event.clientY/innerHeight-.5)*11)+'px');
  });
});
// Search is local: it indexes the existing pages and verified profile links.
const dialog=document.querySelector('#search-dialog');
const searchInput=document.querySelector('#search-input');
const results=document.querySelector('#search-results');
let selection=0;
function renderSearch(){
  const query=searchInput.value.trim().toLowerCase();
  const posts=window.universePosts.map(p=>({title:p.title,description:'Journal · '+p.type,keywords:p.tags.join(' ')+' '+p.body,icon:'book',url:'#journal/'+encodeURIComponent(p.id)}));
  const items=[...pages,...socials,...posts].filter(item=>(item.title+' '+item.description+' '+(item.keywords||'')).toLowerCase().includes(query));
  results.replaceChildren();
  selection=0;
  for(const [index,item] of items.entries()){
    const a=document.createElement('a'); a.className='search-result'+(index===0?' selected':'');setDestination(a,item);
    const symbol=document.createElement('span');symbol.innerHTML=icon(item.icon);
    const copy=document.createElement('span');copy.textContent=item.title;
    const desc=document.createElement('span');desc.className='result-desc';desc.textContent=item.description;copy.append(desc);
    a.append(symbol,copy);a.addEventListener('click',()=>dialog.close());results.append(a);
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
  const paragraph=document.createElement('p');paragraph.textContent=line;if(command)paragraph.className='terminal-command';output.append(paragraph);output.scrollTop=output.scrollHeight;
}
print('Welcome to My Little Universe.\nType help to explore.');
const commands={
  help:()=>print('help       List commands\nwhoami     Meet Sarthak\nskills     What I’m learning\nls         List site pages\nopen NAME  Open a page or social link\ntheme      Toggle light/dark\njournal    Read the journal\nprojects   See my projects\ndsa        Open practice sheets\nmarkdown   Open Markdown Playground\nsketch     Open the sketchbook\nview       Explore the landscape\ndate       Current local date\necho TEXT  Print text\nclear      Clear terminal\nexit       Return home'),
  whoami:()=>print('Sarthak Agarwal — computer science undergraduate, learning software engineering.'),
  skills:()=>print('Java · Python · HTML · CSS · JavaScript · DSA'),
  ls:()=>print([...pages,...socials].map(item=>item.title.toLowerCase()).join('    ')),
  open:arg=>{
    const item=[...pages,...socials].find(entry=>[entry.title.toLowerCase(),entry.url.slice(1)].includes(arg.toLowerCase()));
    if(!item){print('Unknown destination. Try ls.');return}
    if(item.url.startsWith('#'))location.hash=item.url;else window.open(item.url,'_blank','noopener,noreferrer');
  },
  theme:arg=>{const next=arg|| (window.universeTheme.get()==='dark'?'light':'dark');if(!['light','dark'].includes(next)){print('Usage: theme [light|dark]');return;}window.universeTheme.set(next);print('Theme: '+next)},
  journal:()=>location.hash='journal',
  dsa:()=>location.hash='dsa',
  projects:()=>location.hash='projects',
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
  print('❯ '+value,true);
  const [command,...args]=value.split(/\s+/);
  const handler=Object.hasOwn(commands,command.toLowerCase())?commands[command.toLowerCase()]:null;
  if(handler)handler(args.join(' '));else print('Command not found: '+command+'. Try help.');
}
document.querySelector('#terminal-form').addEventListener('submit',event=>{event.preventDefault();runCommand(terminalInput.value);terminalInput.value='';terminalInput.focus()});
terminalInput.addEventListener('keydown',event=>{
  if(event.key==='ArrowUp'){event.preventDefault();historyIndex=Math.max(0,historyIndex-1);terminalInput.value=historyList[historyIndex]||''}
  if(event.key==='ArrowDown'){event.preventDefault();historyIndex=Math.min(historyList.length,historyIndex+1);terminalInput.value=historyList[historyIndex]||''}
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
  async function loadTools() {
    const view=document.body.dataset.page;
    try {
      if(view==='sketch' || view==='dsa') {
        await Promise.all([load('ink.js'),load('ink.css')]);
      }
      if(view==='sketch') await load('sketch.js');
      if(view==='dsa') {
        await Promise.all(['workspace.css','study-store.js','practice-data.js'].map(load));
        await load('study-clock.js');
        await load('workspace.js');
        await Promise.all(['focus-audio.js','practice.js'].map(load));
      }
    } catch {
      const box=document.getElementById(view);
      if(box.querySelector('.load-retry'))return;
      const retry=document.createElement('button');
      retry.className='soft-link load-retry';
      retry.textContent='Couldn’t load tools. Retry';
      retry.onclick=()=>{retry.remove();loadTools();};
      box.prepend(retry);
    }
  }
  window.addEventListener('hashchange',loadTools);
  loadTools();
})();
