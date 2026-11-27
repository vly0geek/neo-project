/* neo — role → tab map and approval routing */
// Agreed scopes (spec):
//   Admin    → company setup only: settings, users, departments, rules, audit — no personal performance data.
//              Also the approver of last resort (Director's points; HR disputes when there is no Director).
//   Director → company overview, approvals for department managers, HR staff disputes. Not ranked, so no personal tabs.
//   HR       → HR tabs + personal tabs; team/approvals/kpi only for the HR Manager (who manages the HR department)
//   Leader   → their team + personal tabs
//   Employee → personal tabs
const ROLE_TABS={
  admin:['settings','users','departments','rules','audit','approvals','disputes','screens','notif'],
  director:['team','approvals','disputes','give','kpi','alerts','hrdash','learning','reports','screens','notif'],
  hr:['hrdash','alerts','disputes','give','learning','reports'],          // + manager tabs + personal tabs, see tabsFor()
  leader:['team','approvals','give','kpi','alerts','home','mytasks','clock','screens','notif'],
  employee:['home','mytasks','clock','screens','notif']
};
function tabsFor(u){
  if(!u||!u.role)return ROLE_TABS.employee;
  if(u.role==='hr')return[...ROLE_TABS.hr,...(ledDept(u)?['team','approvals','kpi']:[]),'home','mytasks','clock','screens','notif'];
  return ROLE_TABS[u.role]||ROLE_TABS.employee;
}
const unread=()=>state?state.notifications.filter(n=>n.toId===state.meId&&!n.read).length:0;
const pendingFor=id=>state?state.requests.filter(q=>q.approverId===id&&q.status==='pending').length:0;
// Disputes: an employee's go to HR ('hr'); an HR person's go to the Director, or the Admin when the company has no Director
// (approver stored as that person's id). Nobody decides their own.
const canResolve=(u,d)=>d.status==='pending'&&u.id!==d.empId&&(
  (d.approver==='hr'&&u.role==='hr')||(typeof d.approver==='number'&&u.id===d.approver));
function disputeApproverFor(u){
  const otherHr=state.employees.filter(e=>e.role==='hr'&&e.id!==u.id);
  return (u.role==='hr'||!otherHr.length)?findDirectorOrAdmin():'hr';
}
const approverLabel=a=>a==='hr'?'HR':emp(a).role==='admin'?'the Admin':'the Director';
const disputesFor=u=>state?state.disputes.filter(d=>canResolve(u,d)).length:0;
function defaultTabForUser(user){
  const tenant=db.tenants[user.tenantId];
  const employee=tenant.employees.find(e=>e.id===user.employeeId);
  const tabs=tabsFor(employee);
  return tabs[0]||'home';
}
