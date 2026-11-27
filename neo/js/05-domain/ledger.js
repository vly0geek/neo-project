/* neo — black-point ledger and clearing rules */
function ledger(id){
  return memo('lg'+id,()=>{
    const r=R(),cur=thisMonth();
    const mine=(byEmp().get(id)||[]).slice().sort((a,b)=>a.date.localeCompare(b.date));
    const debits=[],reds={};
    mine.forEach(d=>{
      if(d.pIn==='black')debits.push({date:d.date,src:`Late arrival (${d.in})`,ref:'day:'+d.date});
      [d.pOut,d.pBrk].forEach(p=>{if(p!=='red')return;const m=d.date.slice(0,7);reds[m]=(reds[m]||0)+1;if(reds[m]%r.redConv===0)debits.push({date:d.date,src:`${r.redConv} red points`,ref:'red:'+d.date})});
    });
    state.awards.filter(a=>a.empId===id&&a.kind==='black'&&!a.voided).forEach(a=>debits.push({date:a.date.slice(0,10),src:`Manual black: ${a.reason}`,ref:'award:'+a.id}));
    debits.sort((a,b)=>a.date.localeCompare(b.date));
    const greens=mine.filter(d=>d.pIn==='green').map(d=>d.date).concat(state.awards.filter(a=>a.empId===id&&a.kind==='green'&&!a.voided).map(a=>a.date.slice(0,10))).sort();
    const trains=state.trainings.filter(x=>x.empId===id).slice().sort((a,b)=>a.date.localeCompare(b.date));
    const usedG=new Set(),usedT=new Set();
    const rows=debits.map(d=>{
      const bm=d.date.slice(0,7),g=[];
      for(let i=0;i<greens.length&&g.length<r.greensToClear;i++)if(!usedG.has(i)&&greens.at(i).slice(0,7)>bm)g.push(i);
      const gDate=g.length===r.greensToClear?greens.at(g.at(-1)):null;
      const ti=trains.findIndex((x,i)=>!usedT.has(i)&&x.date.slice(0,7)>bm),tDate=ti>=0?trains.at(ti).date:null;
      if(tDate&&(!gDate||tDate<=gDate)){usedT.add(ti);return{...d,status:'cleared',by:`Training: ${trains.at(ti).course}`,on:tDate}}
      if(gDate){g.forEach(i=>usedG.add(i));return{...d,status:'cleared',by:`${r.greensToClear} green arrivals`,on:gDate}}
      return{...d,status:'open',current:bm===cur};
    });
    const open=rows.filter(x=>x.status==='open');
    return{rows,open:open.length,prevOpen:open.filter(x=>!x.current).length,curB:open.filter(x=>x.current).length};
  });
}
const blackBalance=ledger;
