/* neo — DOM event wiring and boot */
// Tabs live in the URL (#/app/<tab>) so Refresh and Back keep you on the same tab.
function goTab(name){
  const h='#/app/'+name;
  if(location.hash===h){tab=name;ui={};renderApp()}else location.hash=h;
}
document.addEventListener('click',e=>{
  const skip=e.target.closest('[data-skip]');
  if(skip){e.preventDefault();const target=$(skip.dataset.skip);if(target){target.focus();target.scrollIntoView()}return}
  const tabBtn=e.target.closest('[data-tab]');
  if(tabBtn)return goTab(tabBtn.dataset.tab);
  if(e.target.closest('#themeToggle'))return toggleTheme();
  if(e.target.closest('#langToggle'))return toggleLang();
  if(e.target.closest('#bell'))return goTab('notif');
  const a=e.target.closest('[data-act]');
  if(a&&a.tagName==='A')e.preventDefault();   // e.g. "Reset demo data" link must not jump to #
  if(!(a&&ACT[a.dataset.act]&&a.tagName!=='INPUT'))return;
  const name=a.dataset.act;
  if(NO_TOAST.has(name))return ACT[name](a);
  runWithToast(name,()=>ACT[name](a));
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.act==='mod')return runWithToast('mod',()=>ACT.mod(t));
  if(t.dataset.actChg==='role')return runWithToast('role',()=>ACT.role(t));
  if(t.dataset.actChg==='dept')return runWithToast('moveDept',()=>ACT.moveDept(t));
  if(t.dataset.chg==='viewAs')return demoSwitchEmployee(+t.value);
  if(t.dataset.chg==='uq'||t.dataset.chg==='hdq')return;
  if(t.dataset.chg){ui[t.dataset.chg]=t.value;if(t.dataset.chg==='rEmp')ui.stars=null;if(t.dataset.chg==='gEmp'||t.dataset.chg==='gKind')ui.gMsg='';renderApp()}
});
document.addEventListener('input',e=>{
  const k=e.target.dataset.chg;if(k!=='uq'&&k!=='hdq')return;
  ui[k]=e.target.value;clearTimeout(window._uq);
  window._uq=setTimeout(()=>{renderApp();const i=document.querySelector(`[data-chg=${k}]`);if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},250);
});
// Enter submits the main action of an auth card (login / signup / forgot / reset / invite).
document.addEventListener('keydown',e=>{
  if(e.key!=='Enter'||!e.target.matches||!e.target.matches('.auth-card input'))return;
  const card=e.target.closest('.auth-card');
  const btn=card&&card.querySelector('[data-act="login"],[data-act="signup"],[data-act="forgot"],[data-act="reset"],[data-act="acceptInvite"]');
  if(btn){e.preventDefault();btn.click()}
});

(function boot(){
  db=loadDb();
  if(!db||!Object.keys(db.tenants).length){
    const migrated=migrateFromV05();
    if(!migrated)seedDb();
  }
  // Small read-only hook for debugging / automated smoke tests.
  window.NEO={version:APP_VERSION,get db(){return db},get state(){return state},get user(){return currentAuthUser}};
  window.addEventListener('hashchange',router);
  if(!location.hash)location.hash='#/';
  router();
})();
