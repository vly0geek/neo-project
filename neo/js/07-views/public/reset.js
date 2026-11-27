/* neo — reset-password view */
function renderReset(params){
  const token=params.get('token')||'';
  if(!token){
    publicShell(`<div class="auth-card"><h1>Reset link missing</h1><p class="subtitle">This page needs a valid reset token. Request a new link and try again.</p><a href="#/forgot" class="btn" style="width:100%">Request a new link</a><div class="link-row"><a href="#/login">Back to login</a></div></div>`);
    return;
  }
  publicShell(`
    <div class="auth-card">
      <h1>Set a new password</h1>
      <p class="subtitle">Choose a strong password, at least 8 characters.</p>
      <label for="rsPassword">New password</label><input id="rsPassword" type="password" autocomplete="new-password" autofocus>
      <label for="rsPassword2">Confirm new password</label><input id="rsPassword2" type="password" autocomplete="new-password">
      <input type="hidden" id="rsToken" value="${esc(token)}">
      <button class="btn" data-act="reset" style="width:100%">Set password</button>
      <div class="link-row"><a href="#/login">Back to login</a></div>
    </div>
  `);
}
