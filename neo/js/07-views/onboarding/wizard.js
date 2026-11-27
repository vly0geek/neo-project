/* neo — first-run onboarding wizard */
let wizardStep=1;
function renderOnboarding(){
  const tenant=state;
  applyLangDir();
  window.scrollTo(0,0);
  document.title='Set up your company — neo';
  const u=me();
  if(!u||u.role!=='admin'){
    document.title='Setup in progress — neo';
    document.body.innerHTML=`
      ${demoBanner()}
      <div class="public-shell">
        <div class="public-header"><h1>neo</h1><div class="links"><button class="chip" data-act="logout">Logout</button></div></div>
        <div class="auth-card">
          <h1>Setup in progress</h1>
          <p class="subtitle"><b>${esc(tenant.company.name)}</b> is still being set up by its company admin. Your account is ready — please log in again once setup is finished.</p>
          <button class="btn" data-act="logout" style="width:100%">Log out</button>
        </div>
      </div>
      <div id="toasts" role="status" aria-live="polite"></div>`;
    return;
  }
  document.body.innerHTML=`
    ${demoBanner()}
    <div class="public-shell">
      <div class="public-header">
        <h1>neo</h1>
        <div class="links"><button class="chip" data-act="logout">Logout</button></div>
      </div>
      <div class="wizard">
        <div class="wizard-progress">
          ${['Welcome','Departments','Rules','Invite HR','Done'].map((label,i)=>{
            const n=i+1,cls=n===wizardStep?'active':n<wizardStep?'done':'';
            return `<div class="wizard-step ${cls}">${n}. ${label}</div>`
          }).join('')}
        </div>
        <div class="wizard-card" id="wizardBody">${wizardContent()}</div>
      </div>
    </div>
    <div id="toasts"></div>
  `;
}
function wizardContent(){
  const tenant=state;
  if(wizardStep===1) return `
    <h1>Welcome, ${esc(emp(state.meId).name)}</h1>
    <p class="subtitle">You're setting up <b>${esc(tenant.company.name)}</b>. This takes about two minutes. You can skip anything and change it later from Settings.</p>
    <div class="note">Steps: 1) Confirm company → 2) Add departments → 3) Set scoring rules → 4) Invite your HR Manager → 5) Done.</div>
    <div class="wizard-actions"><span class="spacer"></span><button class="btn" data-act="wizNext">Next →</button></div>
  `;
  if(wizardStep===2){
    const depts=Object.keys(tenant.depts);
    return `
      <h1>Departments</h1>
      <p class="subtitle">Add the teams that make up ${esc(tenant.company.name)}. You can edit or add more later.</p>
      <table><thead><tr><th>Department</th><th>Manager</th><th></th></tr></thead><tbody>
        ${depts.map(d=>`<tr><td>${esc(d)}</td><td>${managerCell(d)}</td><td><button class="btn ghost sm" data-act="wizDelDept" data-dept="${esc(d)}">Remove</button></td></tr>`).join('')||rowEmpty(3,'🏢','No departments yet','Add your first one below.')}
      </tbody></table>
      <div class="row" style="margin-top:16px">
        <input id="wizDeptName" placeholder="New department name" style="flex:2">
        <button class="btn" data-act="wizAddDept">Add department</button>
      </div>
      <div class="wizard-actions"><button class="btn ghost" data-act="wizBack">← Back</button><button class="btn" data-act="wizNext">Next →</button></div>
    `;
  }
  if(wizardStep===3){
    return `
      <h1>Scoring rules</h1>
      <p class="subtitle">These weights control how points are calculated. The defaults work for most companies. You can fine-tune any time from Settings → Rules.</p>
      <table><tbody>
        <tr><td>Green (early arrival)</td><td><b>+${tenant.rules.wG}</b></td></tr>
        <tr><td>Blue (on time)</td><td><b>+${tenant.rules.wB}</b></td></tr>
        <tr><td>Black (late)</td><td><b>−${tenant.rules.wK}</b></td></tr>
        <tr><td>Task on time</td><td><b>+${tenant.rules.wTo}</b></td></tr>
        <tr><td>Task late</td><td><b>+${tenant.rules.wTl}</b></td></tr>
        <tr><td>Training completed</td><td><b>+${tenant.rules.wT}</b></td></tr>
        <tr><td>Manager rating (per star)</td><td><b>+${tenant.rules.wR}</b></td></tr>
        <tr><td>Reds per black</td><td><b>${tenant.rules.redConv}</b></td></tr>
        <tr><td>Greens to clear a past black</td><td><b>${tenant.rules.greensToClear}</b></td></tr>
      </tbody></table>
      <div class="wizard-actions"><button class="btn ghost" data-act="wizBack">← Back</button><button class="btn" data-act="wizNext">Next →</button></div>
    `;
  }
  if(wizardStep===4){
    return `
      <h1>Invite your HR Manager</h1>
      <p class="subtitle">The HR Manager sees the full company dashboard, runs reports, and manages disputes. You can also do this later from Users & invites.</p>
      <label>HR Manager email</label>
      <input id="wizHrEmail" type="email" placeholder="hr@yourcompany.com">
      <p class="muted" style="margin-top:12px">They'll receive an invitation link. Once they set a password, they'll appear in your team.</p>
      <div class="wizard-actions">
        <button class="btn ghost" data-act="wizBack">← Back</button>
        <button class="btn ghost" data-act="wizSkip">Skip for now</button>
        <button class="btn" data-act="wizSendHr">Send invite & continue →</button>
      </div>
    `;
  }
  if(wizardStep===5){
    return `
      <h1>You're ready 🎉</h1>
      <p class="subtitle"><b>${esc(tenant.company.name)}</b> is set up. Here's what to do next:</p>
      <ul style="line-height:1.9;padding-inline-start:20px">
        <li>Invite your team from <b>Users & invites</b></li>
        <li>Configure scoring weights in <b>Rules</b> if needed</li>
        <li>Check the <b>HR dashboard</b> once your team starts clocking in</li>
      </ul>
      <div class="wizard-actions"><span class="spacer"></span><button class="btn" data-act="wizFinish">Open dashboard →</button></div>
    `;
  }
}
