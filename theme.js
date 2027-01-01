// Remember one landscape per mode. The original theme key remains compatible with 2.0.1.
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const worlds = [
    ['light','Japanese Ink','light'],
    ['dark','Midnight Amber','dark'],
    ['celestial','Celestial Night','dark'],
    ['winter','Silent Winter','light'],
    ['tokyo','Rainy Tokyo','dark'],
    ['sakura','Sakura Dreams','light'],
    ['autumn','Crimson Autumn','dark'],
    ['diamond','Black Diamond','dark'],
    ['horizon','Cosmic Horizon','dark'],
    ['localhost','localhost','dark']
  ].map(([id,name,mode]) => ({
    id,name,mode,src:'assets/'+(id===mode ? '' : 'worlds/')+id+'.webp'
  }));
  function read(key) { try { return localStorage.getItem(key); } catch {} }
  function write(key,value) { try { localStorage.setItem(key,value); } catch {} }
  const selected = {};
  for (const mode of ['light','dark']) {
    const old = read('starverse.world.'+mode);
    const saved = old==='wisteria'?'diamond':old;
    selected[mode] = worlds.find(w=>w.id===saved && w.mode===mode) || worlds.find(w=>w.id===(mode==='dark'&&!read('universe-theme')?'horizon':mode));
  }
  const saved = read('universe-theme');
  let explicit = saved==='light' || saved==='dark';
  const preferred = () => system.matches ? 'dark' : 'light';
  function apply(world, persist) {
    const {mode,id,src} = world;
    selected[mode] = world;
    if (persist) {
      explicit = true;
      write('universe-theme',mode);
      write('starverse.world.'+mode,id);
    }
    root.dataset.theme = mode;
    root.dataset.world = id;
    root.toggleAttribute('data-custom',id!==mode);
    root.style.setProperty('--landscape','url("'+src+'")');
    window.dispatchEvent(new Event('universe-theme-change'));
  }
  window.universeTheme = {
    worlds,
    current:()=>selected[root.dataset.theme],
    get:()=>root.dataset.theme,
    set(mode,persist=true) {
      if (mode==='light'||mode==='dark') apply(selected[mode],persist);
    },
    choose(id) {
      const world = worlds.find(w=>w.id===id);
      if (world) apply(world,true);
    }
  };
  apply(selected[explicit?saved:preferred()],false);
  system.addEventListener('change',()=>{ if (!explicit) apply(selected[preferred()],false); });
})();
