/* neo — period statistics and score parts */
const byEmp=()=>memo('byEmp',()=>{const m=new Map();if(!state)return m;state.days.forEach(d=>{if(!m.has(d.empId))m.set(d.empId,[]);m.get(d.empId).push(d)});return m});
function periodStats(id,months){
  return memo('ps'+id+months.join(),()=>{
    const r=R(),ms=new Set(months),inP=d=>d&&ms.has(d.slice(0,7));
    const ds=(byEmp().get(id)||[]).filter(d=>inP(d.date));
    let green=0,blue=0,red=0,black=0;const perM={};
    const pm=m=>perM[m]=perM[m]||{k:0,r:0};
    ds.forEach(d=>{const x=pm(d.date.slice(0,7));if(d.pIn==='green')green++;else if(d.pIn==='blue')blue++;else if(d.pIn==='black')x.k++;if(d.pOut==='red'){x.r++;red++}if(d.pBrk==='red'){x.r++;red++}});
    state.awards.filter(a=>a.empId===id&&!a.voided&&inP(a.date)).forEach(a=>{if(a.kind==='green')green++;else pm(a.date.slice(0,7)).k++});
    Object.values(perM).forEach(x=>black+=x.k+Math.floor(x.r/r.redConv));
    const done=state.tasks.filter(t=>t.empId===id&&inP(t.done)),tOn=done.filter(t=>t.done<=t.due).length,tLate=done.length-tOn;
    const rts=state.ratings.filter(x=>x.empId===id&&ms.has(x.month)),stars=rts.reduce((a,x)=>a+x.stars,0);
    const train=state.trainings.filter(t=>t.empId===id&&inP(t.date)).length;
    const recog=state.recognitions.filter(x=>x.empId===id&&inP(x.date)).reduce((a,x)=>a+x.pts,0);
    const parts={attendance:green*r.wG+blue*r.wB-black*r.wK,tasks:tOn*r.wTo+tLate*r.wTl,rating:stars*r.wR,training:train*r.wT,recognition:recog};
    return{green,blue,red,black,tOn,tLate,avgRating:rts.length?stars/rts.length:null,train,recog,parts,score:Object.values(parts).reduce((a,b)=>a+b,0)};
  });
}
const monthStats=(id,m)=>periodStats(id,[m]);
