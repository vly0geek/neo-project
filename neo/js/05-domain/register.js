/* neo — attendance register (hours, overtime) */
function register(from,to,dept){
  if(!state)return[];
  return state.days.filter(d=>d.date>=from&&d.date<=to&&(!dept||emp(d.empId).dept===dept)).map(d=>{
    const e=emp(d.empId),worked=d.in&&d.out?Math.max(0,toMin(d.out)-toMin(d.in)-(d.brk||0)):null,h=worked==null?null:+(worked/60).toFixed(2);
    return{...d,e,hours:h,ot:h==null?null:+Math.max(0,h-R().stdHours).toFixed(2),late:d.in?Math.max(0,d.inDiff):null,early:d.out?Math.max(0,toMin(e.end)-toMin(d.out)):null};
  }).sort((a,b)=>a.date.localeCompare(b.date)||a.e.name.localeCompare(b.e.name));
}
