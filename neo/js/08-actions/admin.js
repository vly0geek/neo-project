/* neo — user, role and rule administration actions */
ACT.addUser=()=>{
  const n=$('nName').value.trim(),dept=$('nDept')?.value;if(!n)return;
  if(!dept)throw new Error('Add a department first (Departments tab).');
  if(seatsReservedFor(state,currentAuthUser.tenantId)>=state.company.seats)throw new Error(`No seats left (${state.company.seats} licensed). Add seats in Settings.`);
  const id=Math.max(0,...state.employees.filter(e=>e.id<DIRECTOR_ID).map(e=>e.id))+1;
  state.employees.push({id,name:n,dept,start:$('nStart').value,end:$('nEnd').value,role:'employee'});commit(`Added employee ${n}`)};
ACT.makeLeader=b=>{
  const e=emp(+b.dataset.id),d=state.depts[e.dept];if(!d)return;
  const old=d.leaderId!=null?state.employees.find(x=>x.id===d.leaderId):null;
  if(old&&old.id!==e.id){old.role=old.dept==='HR'?'hr':'employee';delete old.title;syncLogin(old)}   // old HR Manager stays HR (bug #3)
  const prevApprover=old?old.id:findDirectorOrAdmin();
  d.leaderId=e.id;
  if(e.dept==='HR'){e.role='hr';e.title='HR Manager'}else{e.role='leader';e.title=e.dept+' Team Leader'}
  syncLogin(e);
  // pending requests for this department's people move to the new manager
  state.requests.filter(q=>q.status==='pending'&&q.approverId===prevApprover&&emp(q.empId).dept===e.dept&&q.empId!==e.id).forEach(q=>q.approverId=e.id);
  commit(`${e.name} is now ${e.dept} direct manager`);
};
ACT.role=b=>{
  const u=emp(+b.dataset.id);
  if(isLeaderId(u.id)){renderApp();throw new Error('Make someone else the department manager first.')}
  u.role=b.value;syncLogin(u);commit(`${u.name} role → ${b.value==='hr'?'HR staff':b.value}`)};
// Move a person to another department (needed before an emptied department can be deleted)
ACT.moveDept=b=>{
  const u=emp(+b.dataset.id),to=b.value,from=u.dept;if(!state.depts[to]||to===from)return;
  if(state.depts[from]?.leaderId===u.id){state.depts[from].leaderId=null;delete u.title}   // they stop managing the old department
  u.dept=to;
  if(u.role==='leader')u.role='employee';
  if(u.role==='hr'&&to!=='HR'&&!u.title)u.role='employee';
  syncLogin(u);commit(`${u.name} moved from ${from} to ${to}`)};
ACT.saveRules=()=>{RULEF.forEach(([,k])=>state.rules[k]=+$('rule_'+k).value);state.rules.redConv=Math.max(1,state.rules.redConv);state.days.forEach(d=>classifyDay(d,emp(d.empId)));commit('Rules updated')};
