/* neo — company signup view */
function renderSignup(){
  publicShell(`
    <div class="auth-card">
      <h1>Start your free trial</h1>
      <p class="subtitle">Create your company account. You'll be the Company Admin — you can invite your team after setup.</p>
      <label>Company name</label><input id="suCompany" placeholder="e.g., Acme Corp">
      <label>Your name</label><input id="suName" placeholder="Your full name">
      <label>Work email</label><input id="suEmail" type="email" autocomplete="username">
      <label>Password</label><input id="suPassword" type="password" autocomplete="new-password" placeholder="At least 8 characters">
      <label>Confirm password</label><input id="suPassword2" type="password" autocomplete="new-password">
      <button class="btn" data-act="signup" style="width:100%">Create account</button>
      <div class="link-row">Already have an account? <a href="#/login">Log in</a></div>
    </div>
  `);
}
