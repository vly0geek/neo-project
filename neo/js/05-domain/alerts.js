/* neo — pattern alerts for human review */
function patternAlerts(scope){
  if(!state)return[];
  const r=R(),cur=thisMonth(),pm=prevMonth(cur),ids=new Set(scope.map(e=>e.id)),out=[];
  const rc=rankMap(cur),rp=rankMap(pm),midMonth=+today().slice(8)>=15;
  scope.forEach(e=>{
    const ds=(byEmp().get(e.id)||[]).filter(d=>d.date.slice(0,7)===cur);
    const early=ds.filter(d=>d.inDiff<=-r.aEarlyMin).length;
    if(early>=r.aEarlyCount)out.push({e,sev:'med',type:'Unusual early arrivals',text:`Clocked in ${r.aEarlyMin}+ minutes early ${early} times this month.`});
    const blacks=ds.filter(d=>d.pIn==='black');
    if(blacks.length>=r.aLateCount)out.push({e,sev:'high',type:'Repeated lateness',text:`Late ${blacks.length} times this month.`});
    const wd={};blacks.forEach(d=>{const w=new Date(d.date+'T12:00').getDay();wd[w]=(wd[w]||0)+1});
    Object.entries(wd).forEach(([w,c])=>{if(c>=r.aWeekday)out.push({e,sev:'med',type:'Same-weekday lateness',text:`Late on ${c} ${DAYN[w]}s this month — may be recurring.`})});
    const reds=ds.filter(d=>d.pOut==='red').length+ds.filter(d=>d.pBrk==='red').length;
    if(reds>=r.aRedCount)out.push({e,sev:'med',type:'Early leaving / short breaks',text:`${reds} red points this month.`});
    if(midMonth&&rp[e.id]&&rc[e.id]-rp[e.id]>=r.aRankDrop)out.push({e,sev:'low',type:'Sharp rank drop',text:`Fell from #${rp[e.id]} to #${rc[e.id]} vs last month.`});
  });
  const pairs={};state.recognitions.filter(x=>x.date.slice(0,7)===cur).forEach(x=>{const k=x.by+'>'+x.empId;pairs[k]=(pairs[k]||0)+1});
  Object.entries(pairs).forEach(([k,c])=>{const[by,to]=k.split('>').map(Number);if(c>=r.aRecogConc&&ids.has(to))out.push({e:emp(to),sev:'low',type:'Recognition concentration',text:`${emp(by).name} recognized them ${c} times this month.`})});
  const bp={};state.awards.filter(a=>a.kind==='black'&&a.date.slice(0,7)===cur).forEach(a=>{const k=a.by+'>'+a.empId;bp[k]=(bp[k]||0)+1});
  Object.entries(bp).forEach(([k,c])=>{const[by,to]=k.split('>').map(Number);if(c>=2&&ids.has(to))out.push({e:emp(to),sev:'high',type:'Repeated manual black points',text:`${emp(by).name} gave them ${c} manual black points — review for targeting.`})});
  const dc={};state.disputes.filter(d=>d.date.slice(0,7)===cur).forEach(d=>dc[d.empId]=(dc[d.empId]||0)+1);
  Object.entries(dc).forEach(([id,c])=>{if(c>=3&&ids.has(+id))out.push({e:emp(+id),sev:'med',type:'Frequent disputes',text:`${c} disputes this month.`})});
  const o={high:0,med:1,low:2};return out.sort((a,b)=>o[a.sev]-o[b.sev]);
}
