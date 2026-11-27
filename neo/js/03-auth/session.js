/* neo — session helpers and logout */
function currentUser(){return AuthService.getCurrentUser()}
function requireAuth(redirect='#/login'){if(!currentUser()){location.hash=redirect;return false}return true}
function logout(){
  AuthService.logout();
  state=null;currentAuthUser=null;cache={};ui={};tab=null;screen='top';window._loadedTenant=null;
  try{wizardStep=1}catch(_){}
  location.hash='#/';
}
