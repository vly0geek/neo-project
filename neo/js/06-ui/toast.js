/* neo — toasts, confirm modal, action feedback runner */
function toast(msg,kind='ok'){
  msg=String(msg??'').replace(/^✅\s*/,'').replace(/^⚠️\s*/,'');   // the toast already shows an icon
  const box=$('toasts');if(!box){console.log('[toast]',msg);return}
  const el=document.createElement('div');el.className='toast'+(kind==='warn'?' warn':'');
  const icon=document.createElement('span'),text=document.createElement('span');
  icon.textContent=kind==='warn'?'!':'✓';text.textContent=msg;   // textContent: never inject user data as HTML
  el.append(icon,text);
  box.appendChild(el);while(box.children.length>3)box.firstChild.remove();
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),300)},kind==='warn'?4500:3000);
}
function askConfirm(message,okLabel='Delete'){
  return new Promise(resolve=>{
    const prevFocus=document.activeElement;
    const bg=document.createElement('div');bg.className='modal-bg';
    bg.innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="neoConfirmText"><p id="neoConfirmText">${esc(message)}</p><div class="modal-actions"><button class="btn ghost" data-m="0">Cancel</button><button class="btn no" data-m="1">${esc(okLabel)}</button></div></div>`;
    document.body.appendChild(bg);
    let settled=false;
    const done=v=>{
      if(settled)return;settled=true;
      bg.remove();document.removeEventListener('keydown',onKey);
      try{if(prevFocus&&prevFocus.focus)prevFocus.focus()}catch(_){}
      resolve(v);
    };
    const onKey=e=>{if(e.key==='Escape')done(false)};
    document.addEventListener('keydown',onKey);
    bg.addEventListener('click',e=>{if(e.target===bg)return done(false);const m=e.target.closest('[data-m]');if(m)done(m.dataset.m==='1')});
    bg.querySelector('[data-m="1"]').focus();
  });
}
const TOAST_OK={rate:'Rating saved',assign:'Task assigned',doneTask:'Task marked as done',train:'Training logged',saveCo:'Company settings saved',addUser:'User added',makeLeader:'Department manager updated',saveRules:'Rules saved',mod:'Module updated',role:'Role updated',sendInvite:'Invitation sent',revokeInvite:'Invitation revoked',saveDept:'Department saved',deleteDept:'Department deleted',login:'Welcome back',signup:'Welcome to neo'};
const TOAST_EMPTY={assign:'Please enter a task title',rate:'Please pick a star rating first',addUser:'Please enter a name',sendInvite:'Please enter an email'};
const WARN_RE=/please|already|cancel|not available|did not load|required|invalid|expired|incorrect|must be/i;
const NO_TOAST=new Set(['screen','star','qaOpen','qaClose']);
async function runWithToast(name,fn){
  ui.cMsg=ui.gMsg=ui.xMsg=ui.dMsg=ui.eMsg='';
  const before=state?state.audit.length:0;
  try{await fn()}catch(e){ui.eMsg=e.message;toast(e.message,'warn');return}
  const msg=plain(ui.gMsg||ui.dMsg||ui.xMsg||ui.cMsg||ui.eMsg),did=state&&state.audit.length>before;
  ui.cMsg=ui.gMsg=ui.xMsg=ui.dMsg='';
  if(did){
    if((name==='give'||name==='assign')&&ui.qa){ui.qa=null;renderApp()}
    const fromAudit=plain(state.audit.at(-1).text);
    toast(msg&&!WARN_RE.test(msg)?msg:(TOAST_OK[name]||fromAudit.charAt(0).toUpperCase()+fromAudit.slice(1)),msg&&WARN_RE.test(msg)?'warn':'ok');
  }else if(msg)toast(msg,'warn');
  else if(TOAST_EMPTY[name])toast(TOAST_EMPTY[name],'warn');
}
