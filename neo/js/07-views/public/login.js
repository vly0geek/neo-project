/* neo — login view */
function renderLogin(params){
  const redirect=params.get('redirect')||'';
  publicShell(`
    <div class="auth-card">
      <h1>Log in</h1>
      <p class="subtitle">Enter your credentials to continue.</p>
      ${params.get('inactive')?'<div class="seats-banner">This account is no longer active in its company. Ask your admin.</div>':''}
      <label for="loginEmail">Email</label><input id="loginEmail" type="email" autocomplete="username" placeholder="name@company.com" autofocus>
      <label for="loginPassword">Password</label><input id="loginPassword" type="password" autocomplete="current-password" placeholder="Your password">
      <button class="btn" data-act="login" data-redirect="${esc(redirect)}" style="width:100%">Log in</button>
      <div class="link-row"><a href="#/forgot">Forgot password?</a> · New company? <a href="#/signup">Start free trial</a></div>
      <div class="demo-accounts">
        <h3>Demo accounts (password: demo123)</h3>
        <button data-act="quickLogin" data-redirect="${esc(redirect)}" data-email="admin@demo.neo">Admin — company setup, users & rules</button>
        <button data-act="quickLogin" data-redirect="${esc(redirect)}" data-email="director@demo.neo">Director — overview, approvals & HR disputes</button>
        <button data-act="quickLogin" data-redirect="${esc(redirect)}" data-email="hr@demo.neo">HR Manager — company-wide HR</button>
        <button data-act="quickLogin" data-redirect="${esc(redirect)}" data-email="leader@demo.neo">Team Leader — CRM team</button>
        <button data-act="quickLogin" data-redirect="${esc(redirect)}" data-email="employee@demo.neo">Employee — personal view</button>
      </div>
    </div>
  `);
}
