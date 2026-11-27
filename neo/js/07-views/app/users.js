/* neo — Users & invites view */
VIEWS.users=()=>{
  const q=(ui.uq||'').toLowerCase();
  const allEmps=ranked().filter(e=>!q||e.name.toLowerCase().includes(q)||e.dept.toLowerCase().includes(q));
  const tenantId=currentAuthUser?.tenantId||'';
  const pendingInvites=getPendingInvites(tenantId);
  const usersWithLogin=getUsersForTenant(tenantId);
  return `<div class="grid"><div class="card"><h2>Invite someone</h2>
    <label>Email</label><input id="invEmail" type="email" placeholder="name@company.com">
    <div class="row"><div><label>Role</label><select id="invRole"><option value="employee">Employee</option><option value="hr">HR staff</option></select></div>
    <div><label>Department</label><select id="invDept">${deptNames().map(d=>`<option>${esc(d)}</option>`).join('')||'<option value="">— add a department first —</option>'}</select></div></div>
    <button class="btn" data-act="sendInvite">Send invitation</button>
    <p class="muted">Seats: <b>${seatsReservedFor(state,tenantId)} / ${state.company.seats}</b> used (pending invites reserve a seat). To make someone a team leader or HR Manager, use <b>Make dept manager</b> once they've joined.</p>
    <div id="invResult"></div></div>
    <div class="card"><h2>Roles at a glance</h2><p class="muted"><b>Admin</b> — company setup: settings, users, departments, rules, audit. Approver of last resort; sees no personal performance data.<br><b>Director</b> — company overview, approves points for department managers, decides HR staff disputes. Not ranked.<br><b>HR</b> — HR dashboard, alerts, disputes, learning, reports, plus their own standing. The HR Manager also manages the HR team.<br><b>Team leader</b> — the department's direct manager: team, approvals, tasks, ratings, plus their own standing.<br><b>Employee</b> — own standing, tasks, clock-in, disputes, notifications.</p></div></div>
    <div class="card mt"><h2>Pending invitations (${pendingInvites.length})</h2>
    <table><thead><tr><th>Email</th><th>Role</th><th>Sent</th><th>Action</th></tr></thead><tbody>
      ${pendingInvites.map(i=>`<tr><td>${esc(i.email)}</td><td>${i.role}</td><td>${i.createdAt}</td><td><button class="btn ghost sm" data-act="copyInvite" data-id="${i.id}">Copy link</button> <button class="btn ghost sm" data-act="revokeInvite" data-id="${i.id}">Revoke</button></td></tr>`).join('')||rowEmpty(4,'📭','No pending invitations')}
    </tbody></table></div>
    <div class="card mt"><div class="row" style="align-items:center"><h2 style="margin:0">Users & employees (${ranked().length})</h2><input placeholder="Search name or department" value="${esc(ui.uq||'')}" data-chg="uq" style="max-width:280px"></div>
    <div class="scroll mt"><table><thead><tr><th>Name</th><th>Department</th><th>Shift</th><th>Role</th><th>Direct manager</th><th>Login</th><th></th></tr></thead><tbody>
      ${allEmps.map(e=>{
        const hasLogin=usersWithLogin.some(u=>u.employeeId===e.id);
        const isMgr=isLeaderId(e.id);
        return `<tr><td>${esc(e.name)}${e.title?`<span class="rolebadge">${esc(e.title)}</span>`:''}</td>
          <td><select data-act-chg="dept" data-id="${e.id}" style="width:auto">${deptNames().map(d=>`<option ${e.dept===d?'selected':''}>${esc(d)}</option>`).join('')}</select></td><td>${e.start}–${e.end}</td>
          <td>${isMgr?`<span class="pill">${e.dept==='HR'?'HR Manager':'Dept manager'}</span>`:`<select data-act-chg="role" data-id="${e.id}" style="width:auto">${[['employee','employee'],['hr','HR staff']].map(([r,l])=>`<option value="${r}" ${e.role===r?'selected':''}>${l}</option>`).join('')}</select>`}</td>
          <td>${esc(emp(leaderOf(e)).name)}</td>
          <td>${hasLogin?'<span class="pill"><span class="dot g"></span>active</span>':'<span class="muted">no login</span>'}</td>
          <td>${state.depts[e.dept]?.leaderId===e.id?'':`<button class="btn ghost sm" data-act="makeLeader" data-id="${e.id}">Make dept manager</button>`}</td>
        </tr>`;
      }).join('')}
    </tbody></table></div></div>
    <div class="card mt"><h2>Add employee manually</h2>
    <div class="row"><div><label>Name</label><input id="nName"></div><div><label>Department</label><select id="nDept">${deptNames().map(d=>`<option>${d}</option>`).join('')}</select></div></div>
    <div class="row"><div><label>Shift start</label><input type="time" id="nStart" value="09:00"></div><div><label>Shift end</label><input type="time" id="nEnd" value="17:00"></div></div>
    <button class="btn" data-act="addUser">Add employee</button></div>`;
};
