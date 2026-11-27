/* neo — organisation helpers (roles, teams, seats, login sync) */
const nameOf=(st,id)=>(st.employees.find(e=>e.id===id)||{name:'—'}).name;
const emp=id=>state?state.employees.find(e=>e.id===id)||{name:'—',dept:'—'}:{name:'—',dept:'—'};
const ranked=()=>state?state.employees.filter(e=>e.role!=='admin'&&e.role!=='director'):[];
const ledDept=u=>state?Object.keys(state.depts).find(d=>state.depts[d].leaderId===u.id):null;
const isLeaderId=id=>state?Object.values(state.depts).some(d=>d.leaderId===id):false;
const me=()=>emp(state?.meId);
function findDirectorOrAdmin(){
  if(!state)return ADMIN_ID;
  const dir=state.employees.find(e=>e.role==='director');
  if(dir)return dir.id;
  const adm=state.employees.find(e=>e.role==='admin');
  return adm?adm.id:ADMIN_ID;
}
function leaderOf(e){
  if(!state)return ADMIN_ID;
  if(!e||e.role==='admin')return ADMIN_ID;
  if(e.role==='director')return ADMIN_ID;
  const d=state.depts[e.dept];if(!d||d.leaderId==null)return findDirectorOrAdmin();   // department without a manager yet
  return d.leaderId!==e.id?d.leaderId:findDirectorOrAdmin();
}
const rankedOf=tn=>tn.employees.filter(e=>e.role!=='admin'&&e.role!=='director');
// Seats = ranked employees + pending invites (an invite reserves a seat)
const seatsReservedFor=(tn,tenantId)=>rankedOf(tn).length+getPendingInvites(tenantId).length;
// Keep the login account's role identical to the employee record (one source of truth: the employee).
// Called on every role mutation: make dept manager, role change, department move.
function syncLogin(e){
  const tnId=currentAuthUser?.tenantId||Object.keys(db.tenants).find(t=>db.tenants[t].employees.some(x=>x.id===e.id));
  if(!tnId)return false;
  let changed=false;
  db.users.filter(x=>x.tenantId===tnId&&x.employeeId===e.id).forEach(x=>{if(x.role!==e.role){x.role=e.role;changed=true}});
  return changed;
}
const teamOf=u=>{
  if(!state)return[];
  if(u.role==='director')return ranked().filter(e=>isLeaderId(e.id));
  const d=ledDept(u);
  return d?ranked().filter(e=>e.dept===d&&e.id!==u.id):[];
};
