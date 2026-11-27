/* neo — auth actions */
function afterLogin(user,redirect){
  const tenant=db.tenants[user.tenantId];
  if(!tenant||!tenant.onboardingComplete){location.hash='#/onboarding';return}
  // only internal app paths are accepted as a post-login redirect (no open redirect)
  const clean=String(redirect||'').replace(/^#/,'');
  if(clean==='/onboarding'||clean.startsWith('/app/')){location.hash='#'+clean;return}
  location.hash='#/app/'+defaultTabForUser(user);
}
ACT.login=async b=>{
  const email=$('loginEmail').value.trim(),password=$('loginPassword').value;
  if(!email||!password){toast('Please enter email and password.','warn');return}
  try{
    const result=await AuthService.login(email,password);
    toast('✅ Welcome back');
    afterLogin(result.user,b?.dataset?.redirect||'');
  }catch(e){toast(e.message,'warn')}
};
ACT.quickLogin=async b=>{
  try{
    const result=await AuthService.login(b.dataset.email,'demo123');
    toast('✅ Logged in');
    afterLogin(result.user,b.dataset.redirect||'');
  }catch(e){toast(e.message,'warn')}
};
ACT.logout=()=>{logout()};
ACT.signup=async ()=>{
  const companyName=$('suCompany').value.trim();
  const userName=$('suName').value.trim();
  const email=$('suEmail').value.trim();
  const password=$('suPassword').value;
  const password2=$('suPassword2').value;
  if(!companyName||!userName||!email||!password){toast('Please fill in all fields.','warn');return}
  if(!EMAIL_RE.test(email)){toast('Please enter a valid email address (e.g., name@company.com).','warn');return}
  if(password.length<8){toast('Password must be at least 8 characters.','warn');return}
  if(password!==password2){toast('Passwords do not match.','warn');return}
  try{
    await AuthService.signupCompany({companyName,userName,email,password});
    toast('✅ Welcome to neo');
    try{wizardStep=1}catch(_){}   // a new company must start its onboarding at step 1
    location.hash='#/onboarding';
  }catch(e){toast(e.message,'warn')}
};
ACT.forgot=async ()=>{
  const email=$('fgEmail').value.trim();
  if(!email){toast('Please enter an email.','warn');return}
  if(!EMAIL_RE.test(email)){toast('Please enter a valid email address.','warn');return}
  const token=await AuthService.requestPasswordReset(email);
  // Same neutral message whether or not the account exists. A null token must
  // never become a reset URL with a null token — only render the demo link when we have one.
  let html=`<div class="note">If an account exists for <b>${esc(email)}</b>, a reset link has been sent.</div>`;
  if(token){
    const url=location.origin+location.pathname+'#/reset?token='+encodeURIComponent(token);
    html+=`<div class="note warn"><b>Demo only</b> — there is no email server, so the link is shown here:<div class="invite-url">${esc(url)}</div><a href="#/reset?token=${encodeURIComponent(token)}" class="btn" style="width:100%;margin-top:8px">Open reset link</a></div>`;
  }
  const box=$('fgResult');box.innerHTML=html;box.setAttribute('aria-live','polite');
};
ACT.reset=async ()=>{
  const token=$('rsToken').value,password=$('rsPassword').value,password2=$('rsPassword2').value;
  if(!token){toast('This reset link is invalid. Request a new one.','warn');return}
  if(password!==password2){toast('Passwords do not match.','warn');return}
  try{
    await AuthService.resetPassword(token,password);
    toast('✅ Password updated. Please log in.');
    setTimeout(()=>location.hash='#/login',800);
  }catch(e){toast(e.message,'warn')}
};
ACT.acceptInvite=async ()=>{
  const token=$('aiToken').value,name=$('aiName').value.trim();
  const password=$('aiPassword').value,password2=$('aiPassword2').value;
  if(password!==password2){toast('Passwords do not match.','warn');return}
  try{
    const result=await AuthService.acceptInvite(token,{name,password});
    toast('✅ You joined the team');
    setTimeout(()=>{location.hash='#/app/'+defaultTabForUser(result.user)},600);
  }catch(e){toast(e.message,'warn')}
};
ACT.tryDemo=async ()=>{
  try{
    await AuthService.login('admin@demo.neo','demo123');
    location.hash='#/app/settings';
  }catch(e){
    toast(db.users.some(u=>u.email==='admin@demo.neo')?'Could not open the demo.':'Demo accounts are not available in this browser. Reset demo data to restore them.','warn');
  }
};
