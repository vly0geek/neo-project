/* neo — Departments view */
VIEWS.departments=()=>{
  const depts=deptNames();
  return `<div class="card"><h2>Departments</h2>
    <p class="muted">Each department has one direct manager, who approves points given to their team by people outside it. Until a manager is assigned, approvals go to the Director (or the Admin). Assign one in <b>Users & invites → Make dept manager</b>.</p>
    <table><thead><tr><th>Department</th><th>Manager</th><th>Headcount</th><th></th></tr></thead><tbody>
      ${depts.map(d=>{
        const headcount=ranked().filter(e=>e.dept===d).length;
        return `<tr><td>${esc(d)}</td><td>${managerCell(d)}</td><td>${headcount}</td><td>${headcount?`<span class="muted">Move its people out to delete</span>`:`<button class="btn ghost sm" data-act="deleteDept" data-dept="${esc(d)}">Delete</button>`}</td></tr>`;
      }).join('')||rowEmpty(4,'🏢','No departments yet','Add your first one below.')}
    </tbody></table>
    <div class="row" style="margin-top:16px">
      <input id="newDeptName" placeholder="New department name" style="flex:2">
      <button class="btn" data-act="addDept">Add department</button>
    </div>
  </div>`;
};
