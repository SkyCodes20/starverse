// The atlas is a view of DSA Journey. Each distinct problem owns one star,
// assigned to its first sheet in reading order, even if it appears again later.
window.starMap = (() => {
  const view = document.getElementById('stars');
  const $ = key => document.getElementById('sky-' + key);
  const art = name => 'assets/atlas/' + name.toLowerCase() + '.webp';
  const byId = new Map();
  let data, regions, active, selected, filter = 'All';
  const solved = item => !!data.records[item.id]?.solved;
  const saved = item => !!data.records[item.id]?.bookmark;
  const title = item => item.id + '. ' + item.problem.name;
  const count = r => r.items.filter(solved).length;

  // These paths trace the bright joints on each illustration, in image pixels.
  const drawings = [
    ['Crane',480,340,[
      [[90,98],[161,80],[240,122],[315,182],[383,175],[448,146]],
      [[161,80],[193,160],[230,219],[315,182],[350,126],[382,73],[441,60]],
      [[90,98],[193,160],[240,122]],[[230,219],[142,294]],[[230,219],[156,300]],
      [[315,182],[344,234],[383,175],[435,193]],[[193,160],[102,139],[90,98]]]],
    ['Kite',560,290,[
      [[47,21],[179,50],[173,201],[23,132],[47,21],[97,84],[173,201]],
      [[23,132],[97,84],[179,50]],[[173,201],[236,241],[295,202],[381,215],[413,146],[484,151],[534,194],[487,261]],
      [[173,201],[228,185],[295,202],[344,226],[413,146]]]],
    ['Cedar',320,330,[
      [[159,22],[160,83],[160,134],[161,202],[159,304]],
      [[159,22],[113,84],[160,83],[205,84],[159,22]],
      [[160,83],[82,111],[136,103],[49,167],[160,134],[248,169],[187,115],[227,111],[160,83]],
      [[160,134],[101,211],[42,251],[161,202],[253,251],[214,212],[160,134]],
      [[49,167],[101,211],[161,202],[214,212],[248,169]]]],
    ['Whale',620,330,[
      [[28,101],[73,91],[136,124],[179,111],[298,151],[414,140],[469,101],[492,67],[571,39],[549,80],[469,101]],
      [[469,101],[451,48],[414,26],[423,65],[469,101],[406,173],[366,224],[246,210],[146,175],[28,101]],
      [[136,124],[199,157],[283,170],[352,195],[406,173],[414,140]],
      [[179,111],[199,157],[246,210],[318,300],[283,219],[199,157]],
      [[283,170],[298,151]],[[352,195],[366,224]],[[146,175],[124,223],[177,273],[146,175]]]],
    ['Butterfly',462,320,[
      [[231,136],[140,84],[100,47],[49,21],[58,74],[79,120],[135,139],[231,136],[171,172],[143,220],[105,287],[112,216],[135,139],[171,172]],
      [[58,74],[140,84],[135,139]],[[140,84],[49,21]],[[231,136],[171,210],[143,220]],
      [[231,136],[322,84],[362,47],[413,21],[404,74],[383,120],[327,139],[231,136],[291,172],[319,220],[357,287],[350,216],[327,139],[291,172]],
      [[404,74],[322,84],[327,139]],[[322,84],[413,21]],[[231,136],[291,210],[319,220]],
      [[184,41],[231,136],[277,41]],[[231,136],[231,192]]]]
  ];
  const glyphs = {
    back:'M20 12H4m7-7-7 7 7 7', find:'M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0Zm-2 5 6 6',
    world:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM4 12c-8 9 1 8 9 3s12-12 6-10',
    full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6', close:'M6 6l12 12M6 18 18 6',
    less:'M5 12h14', more:'M5 12h14M12 5v14', fit:'M12 1v5m0 12v5M1 12h5m12 0h5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.1',
    list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5', home:'M3 10l9-7 9 7v11h-7v-7h-4v7H3z',
    next:'M9 5l7 7-7 7', external:'M5 19 19 5M6 5h13v13',
    star:'M12 1C13 9 15 11 23 12 15 13 13 15 12 23 11 15 9 13 1 12 9 11 11 9 12 1Z'
  };
  const symbol = key => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+glyphs[key]+'"/></svg>';
  const tool = (key,label,shape=key) => '<button id="sky-'+key+'" title="'+label+'" aria-label="'+label+'">'+symbol(shape)+'</button>';
  function svg(name, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg',name);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    return node;
  }

  // Subdivide the paths with a seeded spread. Keep all points in bounds
  // and use the best spaced candidate so dense sheets remain explorable.
  function plot(r) {
    const {width,height,paths,index} = r;
    const chart = svg('svg',{viewBox:'0 0 '+width+' '+height,'aria-hidden':true});
    {
      const defs=svg('defs',{}),gradient=svg('radialGradient',{id:'sky-flare-'+index});
      for(const [offset,opacity] of [[0,1],[.3,.65],[1,0]])
        gradient.append(svg('stop',{offset,'stop-color':'#ff9d28','stop-opacity':opacity}));
      defs.append(gradient);chart.append(defs);
    }
    const edges=[], vertices=new Map();
    let length=0, seed=17+index;
    const rand=()=> (seed=seed*16807%2147483647)/2147483647;
    for(const path of paths){
      chart.append(svg('polyline',{points:path.join(' ')}));
      path.forEach(([x,y],i)=>{
        vertices.set(x+','+y,[x,y]);
        if(!i)return;
        const [a,b]=path[i-1],size=Math.hypot(x-a,y-b);
        edges.push({a,b,x,y,size,offset:length});
        length+=size;
      });
    }
    const anchors=[...vertices.values()], placed=[];
    r.edges=edges;
    r.items.forEach((p,i)=>{
      const anchor=i<anchors.length;
      let pos=anchors[i];
      if(!anchor){
        const distance=length*(i-anchors.length+.5)/(r.items.length-anchors.length);
        const {a,b,x,y,size,offset}=edges.find(e=>e.offset+e.size>=distance);
        const t=(distance-offset)/size;
        let best=-1;
        for(let trial=0;trial<25;trial++){
          const radius=trial*(index===0?1.45:.92);
          const u=a+t*(x-a)+(rand()*2-1)*radius;
          const v=b+t*(y-b)+(rand()*2-1)*radius;
          if(u<6||v<6||u>width-6||v>height-6) continue;
          let gap=Infinity;
          for(const [px,py] of placed)gap=Math.min(gap,(u-px)**2+(v-py)**2);
          if(gap>best){pos=[u,v];best=gap;}
          if(gap>115)break;
        }
      }
      placed.push(pos);
      [p.x,p.y]=pos;
      const star=svg('circle',{cx:p.x.toFixed(2),cy:p.y.toFixed(2),r:anchor?3.3:1.55,'data-star':p.id});
      star.classList.toggle('joint',anchor);
      p.star=star;
      chart.append(star);
    });
    const node=document.createElement('div');
    node.className='sky-region';
    node.innerHTML='<img alt="" draggable="false" src="'+art(r.name)+'"><button class="sky-caption"><span>'+r.name+'</span><small></small></button>';
    // Transparent WebPs share the exact pixel coordinates of the star paths.
    node.querySelector('img').classList.add('ready');
    node.querySelector('img').decoding='sync';
    node.prepend(chart);
    const caption=node.querySelector('button');
    caption.onclick=()=>enter(r);
    const tab=document.createElement('button');
    tab.innerHTML='<img alt="" src="'+art(r.name)+'">';
    tab.onclick=()=>enter(r);
    $('rail').append(tab);
    $('map').append(node);
    Object.assign(r,{chart,node,caption,tab,score:caption.querySelector('small')});
  }

  let zoom=1, dx=0, dy=0;
  const compact=()=>innerWidth<740 && innerHeight>innerWidth;
  function paint(){
    const w=$('field').clientWidth,h=$('field').clientHeight;
    if(!w||!h)return;
    $('tip').hidden=true;
    const portrait=h>w*1.02;
    // x, y and maximum width/height fractions including room for the label.
    const slots=portrait?[
      [.26,.155,.48,.26],[.75,.155,.46,.22],[.5,.46,.4,.245],
      [.25,.723,.47,.23],[.76,.723,.46,.25]
    ]:[
      [.205,.235,.28,.39],[.505,.215,.26,.34],[.805,.23,.225,.38],
      [.345,.695,.32,.355],[.675,.685,.30,.39]
    ];
    if(!active&&!portrait&&h<420){
      for(const slot of slots){slot[1]-=.04;slot[3]*=.82;}
    }
    for(const r of regions){
      r.node.hidden=!!active && active!==r;
      if(r.node.hidden)continue;
      const {width,height,node}=r;
      let [cx,cy,sw,sh]=slots[r.index];
      if(active){
        cx=cy=.5;sw=.9;sh=.88;
        dx=Math.max(-(zoom-1)*w/2,Math.min(dx,(zoom-1)*w/2));
        dy=Math.max(-(zoom-1)*h/2,Math.min(dy,(zoom-1)*h/2));
      }
      const scale=Math.min(w*sw/width,h*sh/height)*zoom;
      const x=w*cx+dx-width*scale/2,y=h*cy+dy-height*scale/2;
      r.box={x,y,scale};
      node.style.width=width*scale+'px';
      node.style.height=height*scale+'px';
      node.style.left=x+'px';node.style.top=y+'px';
      node.style.setProperty('--dot',Math.max(.8,Math.min(2.4,1/scale)));
      node.style.setProperty('--size',Math.max(.35,Math.min(2,1/scale)));
    }
    $('minus').disabled=zoom<=1;
    $('plus').disabled=zoom>=6;
  }
  function magnify(value,x=0,y=0){
    const next=Math.max(1,Math.min(6,value));
    dx=x-(x-dx)*next/zoom;
    dy=y-(y-dy)*next/zoom;
    zoom=next;
    paint();
  }
  function fit(){zoom=1;dx=dy=0;paint();}
  // Test the actual screen distance to each star. Empty space never selects
  // whichever problem happens to be closest on the opposite side of a figure.
  function hit(event){
    const box=$('field').getBoundingClientRect();
    const x=event.clientX-box.left,y=event.clientY-box.top;
    let radius=event.pointerType==='touch'?14:7, nearest=null;
    for(const r of active?[active]:regions){
      const {x:left,y:top,scale}=r.box;
      if(x<left-radius||x>left+r.width*scale+radius||y<top-radius||y>top+r.height*scale+radius)continue;
      for(const p of r.items){
        const d=Math.hypot(x-left-p.x*scale,y-top-p.y*scale);
        if(d<=radius){nearest=p;radius=d;}
      }
    }
    return nearest;
  }
  // An illustrated line between stars can open its sheet. It must never
  // advertise or launch a distant problem as if the pointer were on a star.
  function lineAt(e){
    if(active)return null;
    const b=$('field').getBoundingClientRect();
    return regions.find(r=>{
      const {x,y,scale}=r.box;
      const u=(e.clientX-b.left-x)/scale,v=(e.clientY-b.top-y)/scale;
      if(u<0||u>r.width||v<0||v>r.height)return false;
      return r.edges.some(({a,b,x,y,size})=>{
        const t=Math.min(1,Math.max(0,((u-a)*(x-a)+(v-b)*(y-b))/(size*size)));
        return Math.hypot(u-a-t*(x-a),v-b-t*(y-b))*scale<11;
      });
    });
  }
  function hover(e){
    const item=hit(e),tip=$('tip');
    $('field').classList.toggle('pointing',!!item||!!lineAt(e));
    tip.hidden=!item;
    if(!item)return;
    tip.textContent=title(item)+' · '+(solved(item)?'Solved':item.problem.level);
    tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-8,e.clientX+12))+'px';
    tip.style.top=Math.max(6,e.clientY-tip.offsetHeight-12)+'px';
  }

  function refresh(){
    let total=0;
    for(const r of regions){
      const n=count(r);
      total+=n;
      const text=r.name+' · '+r.book.name+' · '+n+' of '+r.items.length+' solved';
      r.caption.setAttribute('aria-label',text);
      r.tab.setAttribute('aria-label',text);
      r.tab.title=text;
      r.score.textContent=n+' / '+r.items.length;
      const award=data.awards[r.book.num];
      r.node.classList.toggle('complete',!!award);
      if(award){
        const earned='Unlocked '+new Date(award.date).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});
        r.caption.title=earned;
        r.tab.title+=' · '+earned;
        r.score.textContent+=' ✦';
        r.caption.setAttribute('aria-label',text+' · '+earned);
      }
      for(const p of r.items){
        p.star.classList.toggle('lit',solved(p));
        if(solved(p)&&!p.halo){
          p.halo=svg('circle',{class:'halo',cx:p.x,cy:p.y,fill:'url(#sky-flare-'+r.index+')'});
          p.star.before(p.halo);
        }else if(!solved(p)&&p.halo){
          p.halo.remove();p.halo=null;
        }
      }
    }
    $('total').textContent=total+' / '+byId.size;
    $('warning').hidden=!data.warning;
    $('warning').textContent=data.warning;
  }

  function list(){
    const fragment=document.createDocumentFragment();
    for(const p of active.items){
      if(filter==='Saved'&&!saved(p)||filter==='Unsolved'&&solved(p)||filter==='Solved'&&!solved(p))continue;
      const row=document.createElement('button');
      row.dataset.id=p.id;
      row.className='sky-row';
      row.setAttribute('aria-current',p===selected?'true':'false');
      const mark=document.createElement('span');
      mark.textContent=solved(p)?'✓':'○';
      mark.classList.toggle('done',solved(p));
      mark.setAttribute('aria-label',solved(p)?'Solved':'Unsolved');
      row.append(mark,document.createTextNode(title(p)));
      fragment.append(row);
    }
    if(!fragment.childNodes.length)fragment.append(filter==='Saved'?'No bookmarks in this figure.':filter==='Solved'?'No solved problems here yet.':'Every star here is lit.');
    $('choices').replaceChildren(fragment);
    for(const btn of $('filters').children)btn.setAttribute('aria-pressed',btn.textContent===filter);
  }
  function highlight(p,scroll=true){
    selected?.star.classList.remove('picked');
    selected=p;
    $('map').querySelector('.cursor')?.remove();
    p.region.chart.append(svg('circle',{class:'cursor',cx:p.x,cy:p.y}));
    p.star.classList.add('picked');
    const box=$('choices');
    let row=box.querySelector('[data-id="'+p.id+'"]');
    if(!row){filter='All';list();row=box.querySelector('[data-id="'+p.id+'"]');}
    box.querySelector('[aria-current=true]')?.setAttribute('aria-current','false');
    row.setAttribute('aria-current','true');
    if(scroll)box.scrollTop=row.offsetTop-(box.clientHeight-row.offsetHeight)/2;
    $('topic').textContent=p.topic.name+' ↗';
    $('topic').href='#dsa/'+p.region.book.num+'/'+p.topic.num;
    $('detail').textContent=p.problem.level+' · '+(solved(p)?'Solved':'Unsolved');
    $('problem').textContent=title(p);
    $('problem').title=title(p);
    $('problem').scrollTop=0;
    $('problem').href='https://leetcode.com/problems/'+p.problem.slug+'/';
    $('next').disabled=!active.items.some(i=>!solved(i)&&i!==p);
    if(zoom>1&&scroll){
      const {scale}=active.box;
      dx=(active.width/2-p.x)*scale;
      dy=(active.height/2-p.y)*scale;
      paint();
    }
  }
  function panel(open){
    $('card').hidden=!open;
    $('list').setAttribute('aria-expanded',String(open));
    view.classList.toggle('with-card',open);
    paint();
    if(open)window.dispatchEvent(new Event('star-selected'));
  }
  function enter(r,item){
    const changed=active!==r;
    active=r;
    view.classList.add('exploring');
    for(const region of regions)region.tab.setAttribute('aria-pressed',String(region===r));
    $('heading').textContent=r.name;
    $('subtitle').textContent='Sheet 0'+r.book.num+' · '+r.book.name;
    $('progress').textContent=count(r)+' / '+r.items.length+' lit';
    $('back').title='All constellations';
    $('back').setAttribute('aria-label','All constellations');
    if(changed){filter='All';fit();}
    if(changed)$('card').scrollTop=0;
    const pick=item || (selected?.region===r?selected:null) || r.items.find(p=>!solved(p)) || r.items[0];
    panel(true);
    list();
    highlight(pick);
  }
  function overview(){
    const previous=active;
    active=null;
    view.classList.remove('exploring','with-card');
    $('card').hidden=true;
    $('heading').textContent='Constellations';
    $('subtitle').textContent='DSA Journey';
    $('back').title='Back to DSA Journey';
    $('back').setAttribute('aria-label','Back to DSA Journey');
    selected?.star.classList.remove('picked');
    $('map').querySelector('.cursor')?.remove();
    fit();
    if(previous){
      previous.caption.focus({preventScroll:true});
      $('card').style.left=$('card').style.top='';view.classList.remove('floating');
    }
  }

  function mapControls(){
    const field=$('field'),points=new Map();
    let start,drag=false;
    field.onpointerdown=e=>{
      if(e.button!==0||e.target.closest('button'))return;
      const pos=[e.clientX,e.clientY];
      if(!points.size){start=pos;drag=false;}
      else drag=true;
      points.set(e.pointerId,pos);
      field.setPointerCapture(e.pointerId);
      $('tip').hidden=true;
    };
    field.onpointermove=e=>{
      if(!points.has(e.pointerId)){
        if(e.pointerType==='mouse'&&!e.buttons&&!e.target.closest('button'))hover(e);
        else $('tip').hidden=true;
        return;
      }
      const [x,y]=points.get(e.pointerId),a=e.clientX,b=e.clientY;
      if(!drag&&Math.hypot(a-start[0],b-start[1])<5)return;
      drag=true;
      if(!active)return;
      if(points.size===2){
        const [u,v]=[...points.entries()].find(([k])=>k!==e.pointerId)[1],rect=field.getBoundingClientRect();
        magnify(zoom*Math.hypot(a-u,b-v)/Math.max(1,Math.hypot(x-u,y-v)),
          (x+u-rect.width)/2-rect.left,(y+v-rect.height)/2-rect.top);
        dx+=(a-x)/2;dy+=(b-y)/2;
      }else{dx+=a-x;dy+=b-y;}
      points.set(e.pointerId,[a,b]);paint();
    };
    field.onpointerup=e=>{
      if(!points.delete(e.pointerId)||drag)return;
      const item=hit(e);
      if(!item){
        const r=lineAt(e);
        if(r)enter(r);
        return;
      }
      if(active){
        panel(true);
        highlight(item);
      }else enter(item.region,item);
    };
    field.onpointercancel=field.onlostpointercapture=e=>points.delete(e.pointerId);
    field.onpointerleave=()=>{$('tip').hidden=true;field.classList.remove('pointing');};
    field.addEventListener('wheel',e=>{
      if(!active||e.ctrlKey)return;
      e.preventDefault();
      const box=field.getBoundingClientRect();
      magnify(zoom*Math.exp(-e.deltaY*.002),e.clientX-box.left-box.width/2,e.clientY-box.top-box.height/2);
    },{passive:false});
    $('plus').onclick=()=>magnify(zoom*1.5);
    $('minus').onclick=()=>magnify(zoom/1.5);
    $('fit').onclick=fit;
    new ResizeObserver(paint).observe(field);
  }

  function cardControls(){
    const card=$('card'),grip=$('grip');
    let handle;
    function dock(){
      card.style.left=card.style.top=card.style.height='';
      view.style.removeProperty('--sheet');
      view.classList.remove('floating');
      paint();
    }
    grip.onpointerdown=e=>{
      if(e.button||e.target.closest('button'))return;
      grip.setPointerCapture(e.pointerId);
      const b=card.getBoundingClientRect();
      handle={x:e.clientX-b.left,y:e.clientY-b.top,h:b.height};
    };
    grip.onpointermove=e=>{
      if(!handle)return;
      if(compact()){
        card.style.height=Math.min(innerHeight*.62,Math.max(206,innerHeight-e.clientY+handle.y-12))+'px';
        view.style.setProperty('--sheet',card.style.height);
      }else{
        view.classList.add('floating');
        card.style.left=Math.max(6,Math.min(innerWidth-card.offsetWidth-6,e.clientX-handle.x))+'px';
        card.style.top=Math.max(6,Math.min(innerHeight-handle.h-6,e.clientY-handle.y))+'px';
      }
    };
    grip.onlostpointercapture=()=>handle=null;
    grip.ondblclick=dock;
    $('dismiss').onclick=()=>{panel(false);$('list').focus();};
    $('list').onclick=()=>{
      if(card.hidden){dock();panel(true);highlight(selected);}
      else panel(false);
    };
    $('choices').onclick=e=>{
      const row=e.target.closest('[data-id]');
      if(row)highlight(byId.get(+row.dataset.id),zoom>1);
    };
    $('filters').onclick=e=>{
      if(e.target.tagName!=='BUTTON')return;
      filter=e.target.textContent;list();$('choices').scrollTop=0;
      const first=$('choices').firstElementChild;
      if(first&&!$('choices').querySelector('[aria-current=true]'))highlight(byId.get(+first.dataset.id));
    };
    $('open').onclick=()=>data.launch(selected.id,$('open'));
    $('next').onclick=()=>{
      const items=active.items,start=items.indexOf(selected)+1;
      const next=items.slice(start).concat(items.slice(0,start)).find(p=>!solved(p));
      if(next)highlight(next);
    };
    window.addEventListener('resize',()=>{
      dock();
    });
  }

  function controls(){
    mapControls();cardControls();
    const input=$('find'),matches=$('matches'),search=$('search');
    const clearQuery=$('clear-query');
    clearQuery.onclick=()=>{input.value='';results();input.focus()};
    function results(){
      clearQuery.hidden=!input.value;
      const q=input.value.toLowerCase().trim().replace(/^(lc\s*|#)(?=\d)/,'');
      matches.replaceChildren();
      const found=[...byId.values()].filter(p=>(''+p.id+' '+p.problem.name).toLowerCase().includes(q));
      found.sort((a,b)=>Number(b.id==q)-Number(a.id==q));
      if(!found.length)matches.textContent='No matching problems';
      for(const p of found.slice(0,9)){
        const btn=document.createElement('button');
        btn.textContent=title(p)+' · '+p.region.name;
        btn.onclick=()=>{search.hidden=true;enter(p.region,p);$('open').focus({preventScroll:true});};
        matches.append(btn);
      }
    }
    function toggleSearch(){
      search.hidden=!search.hidden;
      if(search.hidden){$('lookup').focus();return;}
      input.value='';results();input.focus();
    }
    $('lookup').onclick=toggleSearch;
    $('cancel').onclick=toggleSearch;
    input.oninput=results;
    search.onkeydown=e=>{
      if(e.key==='Enter'&&e.target===input)matches.firstElementChild?.click();
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){
        e.preventDefault();
        const next=e.target.parentNode===matches?
          (e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling):matches.firstElementChild;
        (next||input).focus();
      }
    };
    document.addEventListener('pointerdown',e=>{
      if(!search.hidden&&!search.contains(e.target)&&!$('lookup').contains(e.target))search.hidden=true;
    });
    document.addEventListener('keydown',e=>{
      if(view.hidden||document.querySelector('dialog[open]'))return;
      if(e.key==='Escape'){
        if(!search.hidden)toggleSearch();
        else if(active)overview();
      }
      if(e.key==='/'&&search.hidden&&!e.ctrlKey&&!e.metaKey){e.preventDefault();toggleSearch();}
    });
    $('back').onclick=()=>{if(active)overview();else location.hash='dsa';};
    $('overview').onclick=overview;
    $('world').onclick=()=>{
      document.getElementById('world-open').click();
      document.getElementById('world-picker').addEventListener('close',()=>{
        if(!view.hidden)$('world').focus({preventScroll:true});
      },{once:true});
    };
    $('scenery').onclick=()=>{
      const on=view.classList.toggle('local-sky');
      $('scenery').setAttribute('aria-pressed',String(on));
      $('scenery').title=on?'Restore observatory sky':'Use current world as backdrop';
      $('scenery').setAttribute('aria-label',$('scenery').title);
    };
    window.addEventListener('universe-theme-change',()=>{
      if(!view.hidden&&!view.classList.contains('local-sky'))$('scenery').click();
    });
    // Request the document so dialogs opened from the atlas stay available.
    if(!document.fullscreenEnabled)$('full').hidden=true;
    $('full').onclick=async()=>{
      try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
      catch{$('full').hidden=true;}
    };
    document.addEventListener('fullscreenchange',()=>{
      $('full').title=document.fullscreenElement?'Exit full screen':'Full screen';
      $('full').setAttribute('aria-label',$('full').title);
    });
    window.addEventListener('hashchange',()=>{
      if(view.hidden){search.hidden=$('tip').hidden=true;}
    });
  }

  function build(){
    view.dataset.noSwipe='';
    view.innerHTML=`
      <div class="sky-shower" aria-hidden="true"><i></i><i></i></div>
      <header class="atlas-bar">
        <div class="sky-cluster">${tool('back','Back to DSA Journey')}
          <a class="sky-home" href="#home" aria-label="Home" title="Home">${symbol('home')}</a>
        </div>
        <div class="sky-name"><div id="sky-subtitle"></div><h2 id="sky-heading"></h2></div>
        <div class="sky-cluster">${tool('lookup','Find a problem (/)','find')}${tool('full','Full screen')}</div>
      </header>
      <div id="sky-field"><div id="sky-map" role="group" aria-label="Choose a constellation"></div></div>
      <div id="sky-rail" class="sky-detail-only" role="group" aria-label="Switch constellation"></div>
      <div id="sky-tools" class="sky-detail-only">
        ${tool('list','Toggle problem list')}${tool('plus','Zoom in','more')}${tool('minus','Zoom out','less')}${tool('fit','Reset zoom')}
      </div>
      <footer class="atlas-foot">
        <div class="sky-key"><span>Unsolved</span><span>Solved</span></div>
        <div class="sky-tally"><div class="sky-ornament">${symbol('star')}</div>
          <span id="sky-total"></span> stars lit
        </div>
        <button id="sky-overview" class="sky-detail-only">${symbol('back')} Overview</button>
        <div class="sky-cluster">${tool('scenery','Use current world as backdrop','star')}${tool('world','Choose world')}</div>
      </footer>
      <aside id="sky-card" aria-label="Constellation problems" hidden>
        <div id="sky-grip" title="Drag to move · Double-click to reset">
          <span id="sky-progress"></span><i aria-hidden="true"></i>${tool('dismiss','Hide problem list','close')}
        </div>
        <div id="sky-selection" aria-live="polite">
          <a id="sky-problem" target="_blank" rel="noopener noreferrer"></a>
          <div><a id="sky-topic"></a><span id="sky-detail"></span></div>
        </div>
        <div class="sky-actions"><button id="sky-open">Open workspace ${symbol('next')}</button>
          <button id="sky-next">Next unsolved</button></div>
        <div id="sky-filters"><button>All</button><button>Unsolved</button><button>Solved</button><button>Saved</button></div>
        <div id="sky-choices"></div>
      </aside>
      <div id="sky-tip" hidden></div>
      <div id="sky-search" hidden>
        <div>${symbol('find')}<input id="sky-find" type="text" role="searchbox" placeholder="Search by name or number" aria-label="Find a problem" autocomplete="off"><button type="button" id="sky-clear-query" hidden>Clear</button>${tool('cancel','Close search','close')}</div>
        <div id="sky-matches"></div>
      </div>
      <div id="sky-warning" role="alert" hidden></div>`;
    regions=data.sheets.map((book,index)=>{
      const [name,width,height,paths]=drawings[index];
      const r={book,index,name,width,height,paths,items:[]};
      for(const topic of book.topics)for(const group of topic.patterns)for(const id of group.ids){
        if(byId.has(id))continue;
        const item={id,region:r,topic,problem:data.problems[id]};
        r.items.push(item);byId.set(id,item);
      }
      plot(r);
      return r;
    });
    controls();
    overview();
  }

  // Claim only on a visible map, before starting the sequence. Navigating
  // away cancels transient effects and leaves the earned figure intact.
  let sequence=null;
  function dismissAward(){
    if(!sequence)return;
    clearTimeout(sequence.timer);
    sequence.layer.remove();
    sequence.figure.classList.remove('rising');
    sequence=null;
  }
  function celebrate(){
    if(!regions || sequence || view.hidden || document.hidden || document.querySelector('dialog[open]'))return;
    const r=regions.find(region=>data.awards[region.book.num]?.seen===false);
    if(!r||!data.claim(r.book.num))return;
    if(active && active!==r)overview();
    const layer=document.createElement('div');
    layer.className='earned-sky';
    layer.setAttribute('role','status');
    const name=document.createElement('strong');
    name.textContent='✦  '+r.name+' awakened';
    const date=document.createElement('small');
    date.textContent=new Date(data.awards[r.book.num].date).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'});
    layer.append(name,date);
    view.append(layer);
    sequence={layer,figure:r.node};
    const motion=motionEnabled()&&!reducedMotion.matches;
    if(motion){
      r.node.classList.add('rising');
      const box=r.node.getBoundingClientRect();
      const x=box.left+box.width*.5,y=box.top+box.height*.5;
      const colors=['#ffce76','#80fbff','#a4ffc3','#82caff','#ffc0ff'];
      // Different trajectories for each figure. No continuous drawing loop.
      for(let i=0;i<48;i++){
        const star=document.createElement('i');
        const u=i/47, a=Math.PI*2*u, side=i%2?1:-1;
        const [dx,dy,delay]=[
          [side*(.12+u*.7),-Math.sin(u*Math.PI)*.69+u*.1,400*u],
          [Math.cos(13*u)*.23+u*.56-.35,.65-u*1.35,u*850],
          [Math.sin(21*u)*(.65-u*.47),.41-u*1.21,u*810],
          [Math.cos(a)*.78,Math.sin(a)*.4-.15*Math.sin(3*a),u*530],
          [Math.sin(a)*Math.cos(2*a)*.94,Math.cos(a)*Math.cos(2*a)*.75,500*Math.sin(a)**2]
        ][r.index];
        star.style.left=x+'px';star.style.top=y+'px';star.style.color=colors[r.index];
        layer.append(star);
        const transform='translate('+dx*box.width+'px,'+dy*box.height+'px)';
        star.animate([
          {transform:'scale(0)',opacity:0},
          {transform,opacity:1,offset:.57},
          {transform:transform+' translateY(-24px) scale(.1)',opacity:0}
        ],{duration:2300,delay:200+delay,easing:'cubic-bezier(.2,.6,.45,1)',fill:'both'});
      }
    }
    sequence.timer=setTimeout(()=>{dismissAward();celebrate();},motion?3900:2300);
  }
  window.addEventListener('hashchange',()=>{if(view.hidden)dismissAward();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)celebrate();});
  document.addEventListener('close',()=>setTimeout(celebrate,0),true);
  window.addEventListener('universe-motion-change',dismissAward);

  function show(id){
    if(document.body.dataset.page!=='stars')return;
    data=window.starProgress?.();
    if(!data)return;
    if(!regions)build();
    refresh();
    if(id&&byId.has(id)){
      const p=byId.get(id);
      enter(p.region,p);
      $('open').focus({preventScroll:true});
    }else if(active){
      $('progress').textContent=count(active)+' / '+active.items.length+' lit';
      list();highlight(selected);
    }
    paint();
    requestAnimationFrame(celebrate);
  }
  return {show};
})();
