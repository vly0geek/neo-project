/* neo — company / department / invite actions */
ACT.saveCo=()=>{Object.assign(state.company,{name:$('coNameIn').value,seats:+$('coSeats').value,validUntil:$('coUntil').value});commit('Updated company settings')};
ACT.mod=b=>{state.company.modules[b.dataset.k]=b.checked;commit(`Module ${b.dataset.k} ${b.checked?'enabled':'disabled'}`)};
ACT.addDept=()=>{
  const name=$('newDeptName').value.trim();if(!name)throw new Error('Please enter a department name.');
  if(state.depts[name])throw new Error('That department already exists.');
  state.depts[name]={leaderId:null};
  commit(`Added department ${name}`);
};
// Only EMPTY departments can be deleted: people's attendance history must be kept (labour-law registers),
// so they are moved, never deleted together with a department.
ACT.deleteDept=async b=>{
  const dept=b.dataset.dept;if(!state.depts[dept])return;
  const n=state.employees.filter(e=>e.dept===dept).length;
  if(n)throw new Error(`Move the ${n} ${n===1?'person':'people'} in ${dept} to another department first (Users & invites).`);
  if(!await askConfirm(`Delete the empty department “${dept}”?`,'Delete'))return;
  delete state.depts[dept];commit(`Deleted department ${dept}`);
};
ACT.sendInvite=async ()=>{
  const email=$('invEmail').value.trim(),role=$('invRole').value,dept=$('invDept')?.value||null;
  if(!email)throw new Error('Please enter an email.');               // thrown errors become one warning toast
  if(!EMAIL_RE.test(email))throw new Error('Please enter a valid email address.');
  const invite=await AuthService.sendInvite({email,role,dept,invitedBy:currentUser()});
  audit(`Invited ${email} (${role}, ${dept||'no dept'})`);persist();
  const url=location.origin+location.pathname+'#/accept-invite?token='+encodeURIComponent(invite.token);
  renderApp();   // refresh the pending list FIRST, then show the link so it stays on screen
  const box=$('invResult');
  if(box)box.innerHTML=`<div class="note"><b>Invite created (demo mode).</b> Share this link with ${esc(email)}:<div class="invite-url">${esc(url)}</div><button class="btn ghost sm" data-act="copyText" data-text="${esc(url)}">Copy link</button></div>`;
};
ACT.copyInvite=async b=>{
  const inv=db.invites.find(i=>i.id===b.dataset.id);if(!inv)return;
  const url=location.origin+location.pathname+'#/accept-invite?token='+encodeURIComponent(inv.token);
  const ok=await copyToClipboard(url);
  toast(ok?'✅ Link copied':'Copy failed — select the URL manually.',ok?'ok':'warn');
};
ACT.revokeInvite=async b=>{
  const inv=db.invites.find(i=>i.id===b.dataset.id);if(!inv)return;
  if(!await askConfirm(`Revoke the invitation for ${inv.email}?`,'Revoke'))return;
  await AuthService.revokeInvite(b.dataset.id);commit('Invitation revoked');
};
ACT.copyText=async b=>{const ok=await copyToClipboard(b.dataset.text);toast(ok?'✅ Copied':'Copy failed — select the text manually.',ok?'ok':'warn')};
ACT.resetDemo=async()=>{
  if(!await askConfirm('Reset all demo data? Everything you changed in this browser will be lost.','Reset'))return;
  try{localStorage.removeItem(KEY_DB)}catch(e){}
  state=null;currentAuthUser=null;cache={};ui={};tab=null;screen='top';window._loadedTenant=null;
  try{wizardStep=1}catch(_){}
  seedDb();location.hash='#/';router();toast('Demo data reset');
};
ACT.resetRules=async()=>{
  if(!await askConfirm('Restore the default scoring rules? Existing points will be recalculated.','Restore'))return;
  Object.assign(state.rules,{...DEFAULT_RULES});
  state.days.forEach(d=>classifyDay(d,emp(d.empId)));
  commit('Rules restored to defaults');
};
