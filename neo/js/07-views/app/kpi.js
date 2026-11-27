/* neo — Tasks & ratings view */
VIEWS.kpi=u=>{
  const team=teamOf(u);
  if(team.length===0)return `<div class="card">${blockEmpty('👥','No team members','You are not a manager of any department, or your department has no employees yet.')}</div>`;
  const rs=+(ui.rEmp||team[0]?.id),ex=state.ratings.find(x=>x.empId===rs&&x.month===thisMonth());
  if(ui.stars==null)ui.stars=ex?ex.stars:0;
  const tasks=state.tasks.filter(t=>team.some(e=>e.id===t.empId)).sort((a,b)=>(!!a.done-!!b.done)||b.due.localeCompare(a.due)).slice(0,80);
  return `<div class="grid"><div class="card"><h2>Assign task</h2><label>Employee</label><select id="kEmp">${empOpts(team)}</select><label>Task</label><input id="kTitle"><label>Deadline</label><input type="date" id="kDue" value="${shiftDate(today(),7)}"><button class="btn" data-act="assign">Assign</button></div><div class="card"><h2>Monthly rating — ${monthName(thisMonth())}</h2><label>Employee</label><select id="rEmp" data-chg="rEmp">${empOpts(team,rs)}</select><label>Rating</label><div class="stars">${[1,2,3,4,5].map(n=>`<button class="${n<=ui.stars?'on':''}" data-act="star" data-n="${n}">★</button>`).join('')}</div><label>Comment</label><input id="rNote" value="${esc(ex?.note||'')}"><button class="btn" data-act="rate">Save rating</button></div></div><div class="card mt"><h2>Team tasks</h2><div class="scroll"><table><thead><tr><th>Employee</th><th>Task</th><th>Deadline</th><th>Status</th></tr></thead><tbody>${tasks.map(t=>`<tr><td>${esc(emp(t.empId).name)}</td><td>${esc(t.title)}</td><td>${t.due}</td><td>${taskStatus(t)}</td></tr>`).join('')||rowEmpty(4,'📋','No tasks yet')}</tbody></table></div></div>`;
};
