/* neo — accept-invitation view */
function renderAcceptInvite(params){
  const token=params.get('token')||'';
  const invite=findInviteByToken(token);
  if(!invite||invite.status!=='pending'){
    publicShell(`<div class="auth-card"><h1>Invalid invitation</h1><p class="subtitle">This invitation is invalid, expired, or already used. Ask your admin to send a new one.</p><a href="#/login" class="btn" style="width:100%">Go to login</a></div>`);
    return;
  }
  const tenant=db.tenants[invite.tenantId];
  publicShell(`
    <div class="auth-card">
      <h1>Join ${esc(tenant.company.name)}</h1>
      <p class="subtitle">You've been invited as <b>${esc(invite.role)}</b>. Complete your profile to get started.</p>
      <label>Your name</label><input id="aiName" placeholder="Your full name">
      <label>Email</label><input value="${esc(invite.email)}" disabled>
      <label>Set a password</label><input id="aiPassword" type="password" autocomplete="new-password" placeholder="At least 8 characters">
      <label>Confirm password</label><input id="aiPassword2" type="password" autocomplete="new-password">
      <input type="hidden" id="aiToken" value="${esc(token)}">
      <button class="btn" data-act="acceptInvite" style="width:100%">Join ${esc(tenant.company.name)}</button>
    </div>
  `);
}
