/* neo — dispute actions */
ACT.dispute=b=>{
  const u=me(),ref=b.dataset.ref,x=(ui.ledgerRows||[]).find(r=>r.ref===ref);
  const reason=($('dr_'+b.dataset.i)||{}).value?.trim();
  if(!x)return;
  if(!reason){ui.dMsg='Please write a reason.';return renderApp()}
  if(state.disputes.some(d=>d.empId===u.id&&d.ref===ref)){ui.dMsg='Already disputed.';return renderApp()}
  const approver=disputeApproverFor(u),id=Math.max(0,...state.disputes.map(d=>d.id))+1;
  state.disputes.push({id,empId:u.id,ref,label:`${x.src} on ${x.date}`,reason,status:'pending',approver,date:nowStamp()});
  if(approver==='hr')state.employees.filter(e=>e.role==='hr'&&e.id!==u.id).forEach(h=>notify(h.id,'dispute',`${u.name} disputed: ${x.src} on ${x.date}`));
  else notify(approver,'dispute',`${u.name} disputed: ${x.src} on ${x.date}`);   // the real Director, or the Admin (bug #5)
  ui.dMsg=`⚖️ Dispute sent to ${approverLabel(approver)}.`;
  commit(`Dispute filed: ${x.src} ${x.date}`);
};
ACT.resolveDispute=b=>{
  const u=me(),d=state.disputes.find(x=>x.id==b.dataset.id),ok=b.dataset.v==='1';
  if(!d||!canResolve(u,d))return;
  d.status=ok?'approved':'rejected';d.decidedBy=u.id;d.decidedOn=nowStamp();
  if(ok){const[kind,key]=d.ref.split(':');if(kind==='day'){const day=state.days.find(x=>x.empId===d.empId&&x.date===key);if(day){day.inExcused=true;classifyDay(day,emp(d.empId))}}if(kind==='award'){const a=state.awards.find(x=>x.id==key);if(a)a.voided=true}}
  notify(d.empId,'dispute',`Your dispute (${d.label}) was ${d.status} by ${u.name}${ok?' — the black point is now excused':''}`);
  notify(leaderOf(emp(d.empId)),'dispute',`${emp(d.empId).name}'s dispute (${d.label}) was ${d.status}`);
  commit(`Dispute ${d.status}: ${emp(d.empId).name}`);
};
