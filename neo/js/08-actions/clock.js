/* neo — clock actions */
ACT.clock=b=>{
  const u=me(),date=$('cDate').value,time=$('cTime').value,ev=b.dataset.ev;
  if(!date||!time){ui.cMsg='Please pick a date and time.';return renderApp()}
  ui.cDate=date;
  let d=state.days.find(x=>x.empId===u.id&&x.date===date);
  if(!d){d={empId:u.id,date,method:$('cMethod').value,ex:false};state.days.push(d)}
  if(ev==='in')d.in=time;if(ev==='out')d.out=time;if(ev==='break')d.brk=+$('cBreak').value;
  classifyDay(d,u);
  const p=ev==='in'?d.pIn:ev==='out'?d.pOut:d.pBrk;
  if(p==='black')blackAlert(u,`late arrival on ${date}`);
  cache={};   // the day just changed: recompute the month's red count before converting reds to a black
  if(p==='red'){const reds=monthStats(u.id,date.slice(0,7)).red;if(reds>0&&reds%R().redConv===0)blackAlert(u,`${R().redConv} red points this month`)}
  ui.cMsg=`${pill(p)} recorded at ${time}`;
  commit(`${u.name}: ${ev} ${date} ${time}`);
};
