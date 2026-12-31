(async()=>{
  const $=id=>document.getElementById(id);
  await Ink.ready;
  const colors={Ink:'#25211e',Vermilion:'#a33320',Indigo:'#2d5069',Moss:'#606846',Ochre:'#bf7c28'};
  const board=Ink.board({
    canvas:$('pad'),bar:$('pad-tools'),hint:$('pad').nextElementSibling,
    undo:$('undo'),redo:$('redo'),clear:$('clear-pad'),png:$('save-drawing'),
    palette:Object.values(colors),save:Ink.saveHome,home:true
  });
  Object.entries(colors).forEach(([name,value],i)=>{
    const button=document.createElement('button');
    button.title=name;button.setAttribute('aria-label',name);button.style.background=value;
    button.setAttribute('aria-pressed',i===0);
    button.onclick=()=>{
      board.color(i);
      for(const other of $('swatches').children)other.setAttribute('aria-pressed',other===button);
    };
    $('swatches').append(button);
  });
  board.load(Ink.home());
  window.addEventListener('sketch-import',()=>board.load(Ink.home()));
  window.addEventListener('hashchange',()=>board.finish());
  document.addEventListener('keydown',e=>{
    if($('sketch').hidden||document.querySelector('dialog[open]')||$('main').inert)return;
    if((e.metaKey||e.ctrlKey)&&['z','y'].includes(e.key.toLowerCase())){
      e.preventDefault();$(e.shiftKey||e.key.toLowerCase()==='y'?'redo':'undo').click();
    }
  });
})();
