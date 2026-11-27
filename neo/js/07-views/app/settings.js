/* neo — Settings view */
VIEWS.settings=()=>{
  const c=state.company,used=ranked().length,m=c.modules;
  return `<div class="grid"><div class="card"><h2>Company</h2>
    <label>Company name</label><input id="coNameIn" value="${esc(c.name)}">
    <div class="row"><div><label>Licensed seats</label><input type="number" id="coSeats" value="${c.seats}"></div><div><label>Valid until</label><input type="date" id="coUntil" value="${c.validUntil}"></div></div>
    <div class="muted" style="margin-top:10px">Seats used: <b>${used} / ${c.seats}</b></div>
    <div class="bar"><div style="width:${Math.min(100,used/c.seats*100)}%;${used>c.seats?'background:var(--red)':''}"></div></div>
    <button class="btn" data-act="saveCo">Save company</button></div>
    <div class="card"><h2>Modules</h2>
    ${[['attendance','Attendance & points'],['performance','Tasks, ratings & recognition'],['learning','Learning (HR-logged)'],['ldIntegrations','L&D integrations (Udemy, Coursera, Yanfaa) — add-on']].map(([k,l])=>`<label style="display:flex;gap:8px;align-items:center;color:var(--ink)"><input type="checkbox" style="width:auto" data-act="mod" data-k="${k}" ${m[k]?'checked':''}> ${l}</label>`).join('')}
    <div class="note">Clock-in options: QR at door ✓ · Company network ✓ · Kiosk ✓ · Time-clock import (planned)</div></div></div>
    <div class="card mt"><h2>Company snapshot</h2><table><tbody>
    <tr><td>Employees</td><td>${ranked().length}</td></tr>
    <tr><td>Departments</td><td>${deptNames().length}</td></tr>
    <tr><td>Active users with login</td><td>${getUsersForTenant(currentAuthUser?.tenantId||'').length}</td></tr>
    <tr><td>Pending invites</td><td>${getPendingInvites(currentAuthUser?.tenantId||'').length}</td></tr>
    <tr><td>Notifications sent</td><td>${state.notifications.length}</td></tr>
    <tr><td>Audit entries</td><td>${state.audit.length}</td></tr>
    </tbody></table></div>`;
};
