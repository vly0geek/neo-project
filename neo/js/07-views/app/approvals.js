/* neo — Approvals view */
VIEWS.approvals=u=>{
  const mine=state.requests.filter(q=>q.approverId===u.id),sent=state.requests.filter(q=>q.by===u.id);
  const row=(q,act)=>`<tr><td>${q.date}</td><td>${esc(emp(q.by).name)}</td><td>${esc(emp(q.empId).name)}</td><td>${pill(q.kind)}</td><td>${esc(q.reason)}</td><td>${q.status==='pending'&&act?`<button class="btn ok sm" data-act="decide" data-id="${q.id}" data-v="1">Approve</button> <button class="btn no sm" data-act="decide" data-id="${q.id}" data-v="0">Reject</button>`:`<span class="pill">${q.status}</span>`}</td></tr>`;
  const head='<thead><tr><th>Date</th><th>By</th><th>Employee</th><th>Point</th><th>Reason</th><th></th></tr></thead>';
  return `<div class="card"><h2>Requests for your team</h2><table>${head}<tbody>${mine.map(q=>row(q,true)).join('')||rowEmpty(6,'✅','All caught up!')}</tbody></table></div><div class="card mt"><h2>Requests you sent</h2><table>${head}<tbody>${sent.map(q=>row(q,false)).join('')||rowEmpty(6,'📭','Nothing sent')}</tbody></table></div>`;
};
