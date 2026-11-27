/* neo — task and rating actions */
ACT.assign=()=>{
  const t=$('kTitle').value.trim(),e=+$('kEmp').value;
  if(!t||!e)return;
  const due=$('kDue').value||shiftDate(today(),7);
  state.tasks.push({id:Math.max(0,...state.tasks.map(x=>x.id))+1,empId:e,by:state.meId,title:t,due,done:null});
  notify(e,'task',`New task: "${t}"`);commit(`Task assigned to ${emp(e).name}: ${t}`);
};
ACT.doneTask=b=>{
  const t=state.tasks.find(x=>x.id==b.dataset.id);if(!t||t.done)return;
  t.done=today();notify(t.by,'task',`${emp(t.empId).name} completed "${t.title}"`);commit(`Task completed: ${t.title}`);
};
ACT.star=b=>{ui.stars=+b.dataset.n;renderApp()};
ACT.rate=()=>{if(!ui.stars)return;const e=+$('rEmp').value,m=thisMonth();state.ratings=state.ratings.filter(x=>!(x.empId===e&&x.month===m));state.ratings.push({empId:e,month:m,by:state.meId,stars:ui.stars,note:$('rNote').value});notify(e,'rating',`${me().name} rated your ${monthName(m)} performance ${'★'.repeat(ui.stars)}`);commit(`Rated ${emp(e).name} ${ui.stars}★`)};
