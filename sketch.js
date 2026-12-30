// The canvas has a fixed export resolution. Strokes use canvas coordinates.
(() => {
  const $=id=>document.getElementById(id), canvas=$('pad'), ctx=canvas.getContext('2d');
  const colors={Ink:'#25211e',Vermilion:'#a33320',Indigo:'#2d5069',Moss:'#606846',Ochre:'#bf7c28'};
  let color=colors.Ink, stroke, pointer;
  const done=[], undone=[];
  for(const [name,value] of Object.entries(colors)){
    const button=document.createElement('button');
    button.title=name;button.setAttribute('aria-label',name);button.style.background=value;
    button.setAttribute('aria-pressed',value===color);
    button.onclick=()=>{
      color=value;
      for(const other of $('swatches').children)other.setAttribute('aria-pressed',other===button);
    };
    $('swatches').append(button);
  }
  function sync(){
    $('undo').disabled=!done.length;$('redo').disabled=!undone.length;
    const empty=!done.length||done.at(-1).clear;
    $('clear-pad').disabled=$('save-drawing').disabled=empty;
    canvas.nextElementSibling.hidden=!empty;
  }
  function paper(){ctx.fillStyle='#fcf4e4';ctx.fillRect(0,0,canvas.width,canvas.height)}
  function paint(a,b,ink){
    ctx.strokeStyle=ctx.fillStyle=ink;ctx.lineWidth=(a.width+b.width)/2;ctx.lineCap='round';ctx.beginPath();
    if(a===b){ctx.arc(a.x,a.y,a.width/2,0,Math.PI*2);ctx.fill()}
    else{ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
  }
  function redraw(){
    paper();
    for(const line of done){
      if(line.clear){paper();continue}
      line.points.forEach((pt,i)=>paint(line.points[i-1]||pt,pt,line.color));
    }
    sync();
  }
  function mark(e){
    const bounds=canvas.getBoundingClientRect();
    const x=(e.clientX-bounds.left)*canvas.width/bounds.width, y=(e.clientY-bounds.top)*canvas.height/bounds.height;
    const before=stroke.points.at(-1);
    const speed=before?Math.hypot(x-before.x,y-before.y)/Math.max(1,e.timeStamp-before.time):0;
    const pressure=e.pointerType==='pen'?e.pressure*1.8:1/(1+speed*.26);
    const target=Number($('brush').value)*(.22+pressure);
    const next={x,y,time:e.timeStamp,width:before?before.width*.68+target*.32:target};
    stroke.points.push(next);paint(before||next,next,stroke.color);
  }
  canvas.onpointerdown=e=>{
    if(stroke||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);pointer=e.pointerId;
    stroke={color,points:[]};done.push(stroke);undone.length=0;mark(e);sync();
  };
  canvas.onpointermove=e=>{
    if(!stroke||pointer!==e.pointerId)return;
    const samples=e.getCoalescedEvents?.();
    if(samples?.length)samples.forEach(mark);else mark(e);
  };
  canvas.onlostpointercapture=e=>{if(pointer===e.pointerId)stroke=null};
  $('clear-pad').onclick=()=>{done.push({clear:true});undone.length=0;redraw()};
  $('undo').onclick=()=>{if(done.length)undone.push(done.pop());redraw()};
  $('redo').onclick=()=>{if(undone.length)done.push(undone.pop());redraw()};
  $('save-drawing').onclick=()=>{
    const a=document.createElement('a');a.download='ink-sketch.png';a.href=canvas.toDataURL('image/png');a.click();
  };
  document.addEventListener('keydown',e=>{
    if($('sketch').hidden||$('search-dialog').open||document.querySelector('.stage').inert)return;
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
  });
  redraw();
})();
