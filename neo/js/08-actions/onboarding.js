/* neo — onboarding actions */
ACT.wizNext=()=>{wizardStep=Math.min(5,wizardStep+1);renderOnboarding()};
ACT.wizBack=()=>{wizardStep=Math.max(1,wizardStep-1);renderOnboarding()};
// Departments start WITHOUT a manager (no fake "TBD" people using seats); assign one later with Make dept manager
ACT.wizAddDept=()=>{
  const name=$('wizDeptName').value.trim();if(!name){toast('Please enter a department name.','warn');return}
  if(state.depts[name]){toast('That department already exists.','warn');return}
  state.depts[name]={leaderId:null};persist();renderOnboarding();
};
ACT.wizDelDept=b=>{
  const dept=b.dataset.dept;if(!state.depts[dept])return;
  if(state.employees.some(e=>e.dept===dept)){toast('This department has people in it.','warn');return}
  delete state.depts[dept];persist();renderOnboarding();
};
ACT.wizSendHr=async ()=>{
  const email=$('wizHrEmail').value.trim();
  if(!email){wizardStep=5;return renderOnboarding()}
  if(!EMAIL_RE.test(email)){toast('Please enter a valid email address.','warn');return}
  try{
    const invite=await AuthService.sendInvite({email,role:'hr',invitedBy:currentUser()});
    const url=location.origin+location.pathname+'#/accept-invite?token='+invite.token;
    $('wizardBody').innerHTML=`<h1>Invite sent ✓</h1><p class="subtitle">In production, ${esc(email)} would receive an email. Here's the link to share manually:</p><div class="invite-url">${esc(url)}</div><button class="btn" data-act="wizNext" style="width:100%">Continue →</button>`;
  }catch(e){toast(e.message,'warn')}
};
ACT.wizSkip=()=>{wizardStep=5;renderOnboarding()};
ACT.wizFinish=()=>{
  state.onboardingComplete=true;persist();
  location.hash='#/app/'+defaultTabForUser(currentUser());
};
