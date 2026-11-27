/* neo — hash router */
function router(){
  const hash=location.hash.slice(1)||'/';
  const[path,qs]=hash.split('?');
  const params=new URLSearchParams(qs||'');
  ui={};
  const user=currentUser();
  if(path==='/'||path==='')return renderLanding();
  if(path==='/signup')return renderSignup();
  if(path==='/login')return renderLogin(params);
  if(path==='/forgot')return renderForgot();
  if(path==='/reset')return renderReset(params);
  if(path==='/about')return renderAbout();
  if(path==='/accept-invite')return renderAcceptInvite(params);
  if(!user){location.hash='#/login?redirect='+encodeURIComponent(hash);return}
  const tenant=db.tenants[user.tenantId];
  if(!tenant){AuthService.logout();state=null;location.hash='#/login?inactive=1';return}
  loadUserIntoState(user);
  if(!state.employees.some(e=>e.id===user.employeeId)){   // login whose employee record no longer exists
    AuthService.logout();state=null;location.hash='#/login?inactive=1';return;
  }
  if(!tenant.onboardingComplete&&path!=='/onboarding'){location.hash='#/onboarding';return}
  if(path==='/onboarding')return renderOnboarding();
  if(path==='/app'||path==='/app/'){location.hash='#/app/'+defaultTabForUser(user);return}
  if(path.startsWith('/app/')){
    const tabName=path.slice(5)||defaultTabForUser(user);
    if(!tabsFor(me()).includes(tabName)){location.hash='#/app/'+defaultTabForUser(user);return}
    tab=tabName;
    window.scrollTo(0,0);
    renderApp();return;
  }
  location.hash='#/';
}
