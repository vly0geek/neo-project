/* neo — attendance classification (green/blue/black/red/excused) */
function classifyDay(day,e){
  const r=state.rules;
  if(day.in){const diff=toMin(day.in)-toMin(e.start);day.inDiff=diff;day.pIn=(day.ex||day.inExcused)?'excused':diff<=-r.earlyMin?'green':diff<=r.graceMin?'blue':'black'}
  if(day.out){const early=toMin(e.end)-toMin(day.out);day.pOut=day.ex?'excused':early>r.leaveMin?'red':'ok'}
  if(day.brk!=null&&day.brkLogged!==false){day.pBrk=day.ex?'excused':day.brk<r.minBreak?'red':'ok'}
  return day;
}
