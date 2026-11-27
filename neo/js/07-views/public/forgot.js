/* neo — forgot-password view */
function renderForgot(){
  publicShell(`
    <div class="auth-card">
      <h1>Forgot password?</h1>
      <p class="subtitle">Enter your email. If an account exists, we'll send a reset link.</p>
      <label for="fgEmail">Email</label><input id="fgEmail" type="email" autocomplete="username" placeholder="name@company.com" autofocus>
      <button class="btn" data-act="forgot" style="width:100%">Send reset link</button>
      <div class="link-row"><a href="#/login">Back to login</a></div>
      <div id="fgResult" aria-live="polite"></div>
    </div>
  `);
}
