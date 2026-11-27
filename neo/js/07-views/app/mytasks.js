/* neo — My tasks view */
VIEWS.mytasks=u=>{
  const t=state.tasks.filter(x=>x.empId===u.id).sort((a,b)=>(!!a.done-!!b.done)||a.due.localeCompare(b.due));
  return `<div class="card"><h2>My tasks</h2><table><thead><tr><th>Task</th><th>Assigned by</th><th>Deadline</th><th>Status</th><th></th></tr></thead><tbody>${t.map(x=>`<tr><td>${esc(x.title)}</td><td>${esc(emp(x.by).name)}</td><td>${x.due}</td><td>${taskStatus(x)}</td><td>${x.done?'':`<button class="btn sm" data-act="doneTask" data-id="${x.id}">Mark done</button>`}</td></tr>`).join('')||rowEmpty(5,'📋','No tasks assigned','New tasks will appear here.')}</tbody></table></div>`;
};
