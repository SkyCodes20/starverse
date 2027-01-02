// Both boards use logical coordinates so a diagram survives zoom, rotation
// and export. Old DSA lines are arrays, new marks can also carry pressure.
window.Ink = (() => {
  const $ = id => document.getElementById(id);
  const tools = {
    pen:['Pen','M4 20l4-1 12-12-3-3L5 16Z'],
    line:['Line','M5 19 19 5'],
    node:['Ellipse · Drag to size, Shift for a circle','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0'],
    box:['Box','M3 5h18v14H3z'],
    arrow:['Arrow','M4 20 20 4M8 4h12v12'],
    text:['Text','M5 7V4h14v3m-7-3v16m-4 0h8'],
    eraser:['Eraser','M3 14 14 3l7 7-10 10H9zm4-4 7 7m-3 3h10']
  };
  function validate(lines,home=false) {
    const ok=value=>{if(!value) throw Error('Invalid sketch');};
    ok(Array.isArray(lines));
    for(const line of lines) {
      const legacy=Array.isArray(line);
      ok(line && typeof line==='object');
      const type=legacy?line[0]:line.type,ink=legacy?line[1]:line.ink;
      const points=legacy?line.slice(2):line.points;
      ok(Array.isArray(points));
      if(!legacy)ok(Object.keys(line).every(k=>['type','ink','points','text','width','weights'].includes(k)));
      ok(typeof type==='string' && Object.hasOwn(tools,type) && Number.isInteger(ink) && ink>=0 && ink<(home?5:4));
      ok(points.length>=2 && points.length%2===0);
      if(['box','line','arrow'].includes(type)) ok(points.length===4);
      if(['node','text'].includes(type)) ok(points.length===2);
      points.forEach((n,i)=>ok(Number.isInteger(n)&&n>=0&&n<=(i%2?900:home?1500:1440)));
      if(legacy) ok(['line','node','pen','eraser'].includes(type));
      else {
        ok(Array.isArray(line.points) && Number.isFinite(line.width)&&line.width>0&&line.width<=100);
        if(type==='text') ok(typeof line.text==='string'&&line.text.length<=80);
        else ok(line.text===undefined);
        if(line.weights!==undefined)ok(type==='pen');
        if(line.weights!==undefined) ok(Array.isArray(line.weights)&&line.weights.length*2===points.length&&
          line.weights.every(n=>Number.isFinite(n)&&n>0&&n<=120));
      }
    }
    return lines;
  }

  // Keep the standalone notebook out of the numeric LeetCode record store.
  let db, current=[], revision=0, state='Opening drawing…';
  function status(message) {
    state=message;
    $('pad-status').textContent=message;
  }
  const error='Drawing only in memory. Export JSON before leaving.';
  const ready=new Promise(resolve=>{
    const fail=()=>{db=null;status(error);resolve();};
    try {
      const req=indexedDB.open('starverse-sketchbook',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('drawings');
      req.onerror=req.onblocked=fail;
      req.onsuccess=()=>{
        db=req.result;
        db.onversionchange=()=>{db.close();fail();};
        const read=db.transaction('drawings').objectStore('drawings').get('home');
        read.onerror=fail;
        read.onsuccess=()=>{
          try { current=validate(read.result||[],true);status('Saved locally');resolve(); }
          catch { fail(); }
        };
      };
    } catch { fail(); }
  });
  let lastSave=Promise.resolve();
  function saveHome(lines) {
    current=lines;
    const token=++revision;
    status('Saving…');
    try {
      const tx=db.transaction('drawings','readwrite');
      lastSave=new Promise(resolve=>{
        tx.oncomplete=()=>{if(token===revision)status('Saved locally');resolve();};
        tx.onabort=()=>{if(token===revision)status(error);resolve();};
      });
      tx.objectStore('drawings').put(lines,'home');
    } catch { status(error); }
  }
  function mergeHome(lines) {
    if(!lines?.length) return 0;
    if(current.length) return Number(JSON.stringify(current)!==JSON.stringify(lines));
    saveHome(lines);
    window.dispatchEvent(new Event('sketch-import'));
    return 0;
  }

  const dialog=$('ink-dialog'), label=$('ink-label');
  dialog.querySelector('button[value=cancel]').onclick=()=>dialog.close('cancel');
  function ask(clear,apply) {
    $('ink-heading').textContent=clear?'Clear this drawing?':'Add text';
    label.hidden=clear;label.required=!clear;label.value='';
    $('ink-apply').textContent=clear?'Clear drawing':'Add text';
    dialog.returnValue='cancel';
    dialog.onclose=()=>{ if(dialog.returnValue==='apply' && (clear||label.value.trim())) apply(label.value.trim()); };
    dialog.showModal();
    (clear?dialog.querySelector('button'):label).focus();
  }

  // Only store colour indices in the drawing. The active surface supplies the colours.
  const surfaceKey='starverse.canvas.surface';
  const surfaces={auto:'Auto',paper:'Paper',light:'Light',dark:'Dark'};
  const nightPaper={
    dark:'#241f1b',celestial:'#171d32',tokyo:'#191d2e',autumn:'#281d1b',
    diamond:'#18191d',horizon:'#121929',localhost:'#10221b'
  };
  const nightAccent={dark:'#ffba79',celestial:'#c9abff',tokyo:'#ff9ecd',autumn:'#ff976e',
    diamond:'#f0b0de',horizon:'#c5adff',localhost:'#56f397'};
  let surface='auto';
  try {
    const saved=localStorage.getItem(surfaceKey);
    if(Object.hasOwn(surfaces,saved))surface=saved;
  }catch{}
  function board({canvas,bar,hint,undo,redo,clear,png,palette,save,home=false,filename}) {
    const ctx=canvas.getContext('2d'), width=home?1500:1440, height=900;
    let paper,inks;
    const picker=document.createElement('select');
    picker.className='ink-surface';
    picker.setAttribute('aria-label','Canvas appearance');
    picker.title='Canvas appearance for all sketchboards';
    for(const [mode,name] of Object.entries(surfaces))picker.add(new Option(name,mode));
    picker.onchange=()=>{
      surface=picker.value;
      try{localStorage.setItem(surfaceKey,surface)}catch{}
      window.dispatchEvent(new Event('ink-surface-change'));
    };
    function colors(){
      const {theme,world}=document.documentElement.dataset;
      const mode=surface==='auto'?(theme==='dark'?'dark':'paper'):surface;
      const dark=mode==='dark';
      paper=dark?(nightPaper[world]||'#182027'):(mode==='light'?'#fafbfd':'#fcf4e4');
      picker.value=surface;
      const host=canvas.parentElement;
      host.style.setProperty('--sheet-tone',paper);
      host.style.setProperty('--sheet-hint',dark?'#acbbbe':'#736352');
      host.classList.add('ink-sheet');
      const light=home?palette:['#242326','#ad3723','#255e98','#256640'];
      const bright=home?['#e2ebe7','#ff9681','#88c3ff','#89daa7','#f1c56f']:
        ['#e2ebe7',nightAccent[world]||'#ffab80','#88c3ff','#9bd493'];
      const result=dark?bright:light;
      if(home){
        [...$('swatches').children].forEach((b,i)=>b.style.background=result[i]);
      }else{
        bar.parentElement.querySelectorAll('[data-ink]').forEach(b=>b.style.setProperty('--ink',result[b.dataset.ink]));
      }
      return result;
    }
    function refresh(){inks=colors();draw()}
    window.addEventListener('ink-surface-change',refresh);
    window.addEventListener('universe-theme-change',refresh);
    let selected=0, tool='pen', penOnly=false, lines=[], future=[], past=[];
    let stroke,pointer,stamp,version=0;
    function select(kind,index=selected) {
      tool=kind; selected=index;
      for(const b of bar.querySelectorAll('[data-tool]')) b.setAttribute('aria-pressed',b.dataset.tool===kind);
      canvas.style.cursor=kind==='text'?'text':'crosshair';
    }
    for(const [key,[name,path]] of Object.entries(tools)) {
      const b=document.createElement('button');
      b.title=name; b.setAttribute('aria-label',name); b.dataset.tool=key;
      b.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+path+'"/></svg>';
      b.onclick=()=>select(key);
      bar.append(b);
    }
    const pen=document.createElement('button');
    pen.className='pen-only';pen.textContent='Pen only';
    pen.title='Ignore fingers and mouse on the canvas';
    pen.setAttribute('aria-pressed','false');
    pen.onclick=()=>{ penOnly=!penOnly;pen.setAttribute('aria-pressed',penOnly); };
    bar.append(pen,picker);
    select('pen');

    function paint(mark,start=0) {
      const old=Array.isArray(mark);
      const type=old?mark[0]:mark.type;
      const points=old?mark.slice(2):mark.points;
      const [x,y,u,v]=points;
      ctx.globalCompositeOperation=type==='eraser'?'destination-out':'source-over';
      ctx.lineJoin=ctx.lineCap='round';
      ctx.lineWidth=old?(type==='eraser'?52:5):mark.width;
      ctx.strokeStyle=ctx.fillStyle=inks[old?mark[1]:mark.ink];
      ctx.beginPath();
      if(type==='text') {
        ctx.font='500 44px system-ui,sans-serif';
        const size=Math.min(width-20,ctx.measureText(mark.text).width);
        ctx.fillText(mark.text,Math.min(x,width-size-10),Math.min(height-12,Math.max(46,y)),width-20);
        return;
      }
      if(type==='node'){
        if(points.length===2)ctx.arc(x,y,51,0,Math.PI*2);
        else ctx.ellipse((x+u)/2,(y+v)/2,Math.abs(x-u)/2,Math.abs(y-v)/2,0,0,Math.PI*2);
      }
      else if(type==='box') ctx.rect(x,y,u-x,v-y);
      else if(type==='arrow') {
        const angle=Math.atan2(v-y,u-x),head=Math.min(40,Math.hypot(v-y,u-x)*.4);
        ctx.moveTo(x,y);ctx.lineTo(u,v);
        for(const a of [angle+.51,angle-.51]) {
          ctx.moveTo(u,v);ctx.lineTo(u-head*Math.cos(a),v-head*Math.sin(a));
        }
      } else if(mark.weights) {
        for(let i=start;i<points.length;i+=2) {
          const j=Math.max(0,i-2);
          ctx.beginPath();ctx.lineWidth=mark.weights[i/2];
          ctx.moveTo(points[j],points[j+1]);ctx.lineTo(points[i]+.01,points[i+1]);ctx.stroke();
        }
        return;
      } else {
        ctx.moveTo(points[start],points[start+1]);
        if(points.length===2) ctx.lineTo(x+.1,y);
        for(let i=start+2;i<points.length;i+=2) ctx.lineTo(points[i],points[i+1]);
      }
      ctx.stroke();
    }
    function controls() {
      hint.hidden=!!lines.length||!!stroke;
      undo.disabled=!past.length&&!lines.length;
      redo.disabled=!future.length;
      clear.disabled=png.disabled=!lines.length;
    }
    function draw() {
      ctx.clearRect(0,0,width,height);
      for(const mark of lines) paint(mark);
      if(stroke) paint(stroke);
      controls();
    }
    function resize() {
      if(!canvas.clientWidth)return;
      const ratio=Math.max(1,Math.min(3,canvas.clientWidth*(devicePixelRatio||1)/width));
      const w=Math.round(width*ratio),h=Math.round(height*ratio);
      if(canvas.width!==w||canvas.height!==h) {
        canvas.width=w;canvas.height=h;ctx.setTransform(w/width,0,0,h/height,0,0);draw();
      }
    }
    const observer=new ResizeObserver(resize);observer.observe(canvas);
    window.addEventListener('resize',resize);
    function apply(next) {lines=next;save(lines);draw();}
    function change(next) {
      past.push(lines);if(past.length>100) past.shift();
      future=[];apply(next);
    }
    undo.onclick=()=>{finish();if(lines.length||past.length){future.push(lines);apply(past.pop()||lines.slice(0,-1));}};
    redo.onclick=()=>{finish();if(future.length){past.push(lines);apply(future.pop());}};
    clear.onclick=()=>{
      finish();
      const key=version;
      ask(true,()=>{if(key===version)change([]);});
    };
    png.onclick=()=>{
      const copy=document.createElement('canvas');
      copy.width=canvas.width;copy.height=canvas.height;
      const out=copy.getContext('2d');
      out.fillStyle=paper;
      out.fillRect(0,0,copy.width,copy.height);out.drawImage(canvas,0,0);
      const a=document.createElement('a');
      a.download=filename||(home?'ink-sketch.png':'starverse-'+$('desk-id').textContent.slice(3)+'.png');
      a.href=copy.toDataURL('image/png');a.click();
    };
    function point(e) {
      const r=canvas.getBoundingClientRect();
      const fit=(n,max)=>Math.max(0,Math.min(max,Math.round(n*max)));
      return [fit((e.clientX-r.left)/r.width,width),fit((e.clientY-r.top)/r.height,height)];
    }
    function pressure(e,speed=0) {
      const scale=e.pointerType==='pen'?(.22+1.8*e.pressure):(.22+1/(1+speed*.26));
      return Math.round(stroke.width*scale*100)/100;
    }
    canvas.onpointerdown=e=>{
      if(stroke||e.button!==0||(penOnly&&e.pointerType!=='pen'))return;
      const points=point(e);
      const size=home?Number($('brush').value):5;
      if(tool==='text') {
        const key=version;
        const ink=selected;
        ask(false,text=>{if(key===version) change([...lines,{type:'text',points,text,width:size,ink}]);});
        return;
      }
      pointer=e.pointerId;
      canvas.setPointerCapture(pointer);
      stroke={type:tool,ink:selected,width:tool==='eraser'?52:size,points};
      if(['line','box','arrow','node'].includes(tool)) points.push(...points);
      if(tool==='pen'&&(home||e.pointerType==='pen'))stroke.weights=[pressure(e)];
      stamp=e.timeStamp;
      draw();
    };
    function move(e) {
      let [x,y]=point(e);
      const p=stroke.points;
      if(stroke.type==='node' && e.shiftKey){
        const sx=x<p[0]?-1:1, sy=y<p[1]?-1:1;
        const side=Math.min(Math.max(Math.abs(x-p[0]),Math.abs(y-p[1])),
          sx>0?width-p[0]:p[0],sy>0?height-p[1]:p[1]);
        x=p[0]+sx*side;y=p[1]+sy*side;
      }
      if(['line','arrow','box','node'].includes(stroke.type)){
        p[p.length-2]=x;p[p.length-1]=y;draw();return;
      }
      const d=Math.hypot(p.at(-2)-x,p.at(-1)-y);
      if(d<1)return;
      const start=p.length;
      p.push(x,y);
      if(stroke.weights) {
        const w=pressure(e,d/Math.max(1,e.timeStamp-stamp));
        stroke.weights.push(Math.round((stroke.weights.at(-1)*.68+w*.32)*100)/100);
        stamp=e.timeStamp;
      }
      paint(stroke,stroke.weights?start:start-2);
    }
    canvas.onpointermove=e=>{
      if(!stroke||e.pointerId!==pointer)return;
      const batch=stroke.weights&&e.getCoalescedEvents?.();
      if(batch?.length)batch.forEach(move);else move(e);
    };
    function finish(e) {
      if(!stroke||(e&&e.pointerId!==pointer))return;
      const mark=stroke;stroke=null;
      if(mark.type==='node'){
        // Commit a closed vector path supported by every existing backup reader.
        const [x,y,u,v]=mark.points,rx=Math.abs(u-x)/2,ry=Math.abs(v-y)/2;
        if(rx<1||ry<1||e?.type==='pointercancel'){draw();return}
        const count=Math.max(32,Math.ceil(Math.PI*Math.max(rx,ry)/4)*4);
        const points=[];
        for(let i=0;i<count;i++){
          const a=2*Math.PI*i/count;
          const px=Math.round((x+u)/2+rx*Math.cos(a)),py=Math.round((y+v)/2+ry*Math.sin(a));
          if(px!==points.at(-2)||py!==points.at(-1))points.push(px,py);
        }
        points.push(points[0],points[1]);
        mark.type='pen';mark.points=points;
      }
      change([...lines,mark]);
    }
    canvas.onpointerup=e=>{if(stroke&&e.pointerId===pointer)move(e);finish(e);};
    canvas.onpointercancel=canvas.onlostpointercapture=finish;
    const pagehide=()=>finish(),visibility=()=>{if(document.hidden)finish()};
    window.addEventListener('pagehide',pagehide);
    document.addEventListener('visibilitychange',visibility);
    function load(items) {
      version++;lines=items;past=[];future=[];stroke=null;inks=colors();resize();draw();
    }
    load([]);
    return {load,finish,destroy(){finish();window.removeEventListener('ink-surface-change',refresh);window.removeEventListener('universe-theme-change',refresh);observer.disconnect();window.removeEventListener('resize',resize);window.removeEventListener('pagehide',pagehide);document.removeEventListener('visibilitychange',visibility);version++;},refresh,color(i){select(tool==='eraser'?'pen':tool,i);}};
  }
  return {board,validate,ready,saveHome,mergeHome,settled:()=>lastSave,home:()=>current,warning:()=>state===error?error:''};
})();
