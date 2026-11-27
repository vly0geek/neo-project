/* neo — Disputes view */
VIEWS.disputes=u=>{
  const mineToDo=state.disputes.filter(d=>canResolve(u,d));
  // Who sees which other disputes: Director all; HR the ones routed to HR; everyone their own and the ones they were/are the approver of
  const others=state.disputes.filter(d=>!canResolve(u,d)&&(u.role==='director'||(u.role==='hr'&&d.approver==='hr')||d.empId===u.id||d.approver===u.id||d.decidedBy===u.id));
  const row=(d,act)=>`<tr><td>${d.date.slice(0,10)}</td><td>${esc(emp(d.empId).name)}<div class="muted">${esc(emp(d.empId).dept)}</div></td><td>${esc(d.label)}</td><td>${esc(d.reason)}</td><td>${act?`<button class="btn ok sm" data-act="resolveDispute" data-id="${d.id}" data-v="1">Approve</button> <button class="btn no sm" data-act="resolveDispute" data-id="${d.id}" data-v="0">Reject</button>`:`<span class="pill">${d.status}</span>${d.decidedBy?`<div class="muted">by ${esc(emp(d.decidedBy).name)}</div>`:d.status==='pending'?`<div class="muted">awaiting ${approverLabel(d.approver)}</div>`:''}`}</td></tr>`;
  const head='<thead><tr><th>Submitted</th><th>Employee</th><th>Black point</th><th>Reason</th><th></th></tr></thead>';
  return `<div class="card"><h2>Disputes for you to decide</h2><p class="muted">Approving excuses the black point. You can't decide your own dispute.</p><table>${head}<tbody>${mineToDo.map(d=>row(d,true)).join('')||rowEmpty(5,'✅','All caught up!','No pending disputes.')}</tbody></table></div><div class="card mt"><h2>All other disputes</h2><table>${head}<tbody>${others.slice().reverse().map(d=>row(d,false)).join('')||rowEmpty(5,'📭','No other disputes yet')}</tbody></table></div>`;
};
