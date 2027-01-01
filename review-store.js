// Only the Revision Center writes this key. Original problem solutions stay in the desk store.
window.reviewStore=(()=>{
  const key='starverse.review.v1';
  const fresh=()=>({version:1,goal:1,period:'day',attempts:[],drafts:{},prefs:{count:3,level:'All levels',topic:'All topics'},session:null});
  const check=valid=>{if(!valid)throw Error('Invalid revision data')};
  function validate(s){
    check(s?.version===1&&['day','week'].includes(s.period)&&Number.isInteger(s.goal)&&s.goal>=1&&s.goal<=5);
    check(Array.isArray(s.attempts)&&s.drafts&&typeof s.drafts==='object'&&!Array.isArray(s.drafts));
    const ids=new Set(), drafts={};
    function work(id,row){
      check(Number.isInteger(id)&&Object.hasOwn(window.practiceData.problems,id));
      check(typeof row.code==='string'&&row.code.length<=60000&&typeof row.note==='string'&&row.note.length<=10000);
      const lang=row.lang||'Java';check(Workbench.supports(lang));
      return {lang,codes:Workbench.sources(row,60000),code:row.code,note:row.note,lines:Ink.validate(row.lines||[])};
    }
    for(const [id,row] of Object.entries(s.drafts)){check(String(Number(id))===id);drafts[id]=work(+id,row)}
    const attempts=s.attempts.map(a=>{
      check(typeof a.uid==='string'&&/^[a-z0-9-]{5,90}$/i.test(a.uid)&&!ids.has(a.uid));ids.add(a.uid);
      check(Number.isInteger(a.grade)&&a.grade>=0&&a.grade<4&&[1,3,7,14,30].includes(a.interval));
      check(Number.isSafeInteger(a.at)&&a.at>0&&a.at<8639990000000000);
      return {...work(a.id,a),uid:a.uid,id:a.id,at:a.at,grade:a.grade,interval:a.interval};
    }).sort((a,b)=>b.at-a.at);
    const prefs=s.prefs||{count:3,level:'All levels',topic:'All topics'};
    check(Number.isInteger(prefs.count)&&prefs.count>=1&&prefs.count<=5&&['All levels','Easy','Medium','Hard'].includes(prefs.level)&&typeof prefs.topic==='string'&&prefs.topic.length<=150);
    let session=null;
    if(s.session){
      const q=s.session;
      check(Array.isArray(q.ids)&&q.ids.length>=1&&q.ids.length<=5&&new Set(q.ids).size===q.ids.length&&q.ids.every(id=>Number.isInteger(id)&&Object.hasOwn(window.practiceData.problems,id)));
      check(Number.isInteger(q.cursor)&&q.cursor>=0&&q.cursor<=q.ids.length&&Array.isArray(q.results)&&q.results.length===q.cursor&&q.results.every(x=>x===null||Number.isInteger(x)&&x>=0&&x<4));
      session={ids:q.ids,cursor:q.cursor,results:q.results};
    }
    return {version:1,goal:s.goal,period:s.period,attempts,drafts,prefs:{...prefs},session};
  }
  function backup(){
    const raw=localStorage.getItem(key);return raw===null?fresh():validate(JSON.parse(raw));
  }
  function change(fn){
    const s=backup();fn(s);localStorage.setItem(key,JSON.stringify(validate(s)));
  }
  function merge(data){
    const first=localStorage.getItem(key)===null;
    change(s=>{
      if(first){s.goal=data.goal;s.period=data.period;s.prefs=data.prefs;s.session=data.session}
      const known=new Set(s.attempts.map(a=>a.uid));
      for(const a of data.attempts)if(!known.has(a.uid))s.attempts.push(a);
      if(!s.session&&data.session)s.session=data.session;
      for(const [key,work] of Object.entries(data.drafts)){
        if(!s.drafts[key])s.drafts[key]=work;
        else s.drafts[key].codes={...work.codes,...s.drafts[key].codes};
      }
    });
  }
  return {backup,validate,merge,change};
})();
