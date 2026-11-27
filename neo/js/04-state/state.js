/* neo — runtime state + VIEWS/ACT registries */
let db=null,state=null,currentAuthUser=null,cache={},tab=null,screen='top',ui={};
// Filled by 07-views/* and 08-actions/* as those files load.
const VIEWS={},ACT={};
const R=()=>state.rules;
function loadUserIntoState(user){
  if(window._loadedTenant!==user.tenantId){cache={};window._loadedTenant=user.tenantId}   // never reuse another company's (or an empty) cache
  currentAuthUser=user;state=db.tenants[user.tenantId];state.meId=user.employeeId;
}
function demoSwitchEmployee(empId){
  if(!state)return;
  const e=state.employees.find(x=>x.id===empId);if(!e)return;
  state.meId=empId;persist();
  const first=tabsFor(e)[0]||'home';
  tab=first;ui={};
  // Update the URL without re-entering the router, which would reset meId to the login user.
  try{history.replaceState(null,'','#/app/'+first)}catch(_){}
  renderApp();
}
