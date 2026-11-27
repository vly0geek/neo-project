/* neo — award, request and approval actions */
function applyAward(empId,kind,reason,by){
  const e=emp(empId),id=Math.max(0,...state.awards.map(a=>a.id||0))+1;
  state.awards.push({id,empId,kind,reason,by,date:today()});
  if(kind==='black')blackAlert(e,`${reason} (from ${emp(by).name})`);
  else notify(empId,'point',`You received a green point from ${emp(by).name}: "${reason}"`);
}
ACT.give=()=>{
  const u=me(),t=emp(+$('gEmp').value),kind=$('gKind').value,reason=$('gReason').value.trim();
  if(!reason){ui.gMsg='Please add a reason.';return renderApp()}
  if(kind==='recognition'){const pts=Math.max(1,+($('gPts')?.value||5));state.recognitions.push({empId:t.id,by:u.id,date:today(),reason,pts});notify(t.id,'recognition',`${u.name} recognized you: "${reason}" (+${pts})`);ui.gMsg=`🎉 Recognition sent.`;return commit(`Recognition +${pts} to ${t.name}`)}
  if(leaderOf(t)===u.id){applyAward(t.id,kind,reason,u.id);ui.gMsg=`${kind==='green'?'Green':'Black'} point applied.`;return commit(`${kind} point to ${t.name}`)}
  const appr=leaderOf(t),id=Math.max(0,...state.requests.map(q=>q.id))+1;
  state.requests.push({id,by:u.id,empId:t.id,kind,reason,approverId:appr,status:'pending',date:today()});
  notify(appr,'request',`${u.name} requested a ${kind} point for ${t.name}`);
  ui.gMsg=`📝 Sent to ${esc(emp(appr).name)} for approval.`;
  commit(`Requested ${kind} for ${t.name}`);
};
ACT.decide=b=>{
  const q=state.requests.find(x=>x.id==b.dataset.id),ok=b.dataset.v==='1';
  if(!q||q.status!=='pending')return;   // double-click / stale button guard
  q.status=ok?'approved':'rejected';q.decidedBy=state.meId;
  if(ok)applyAward(q.empId,q.kind,q.reason,q.by);
  notify(q.by,'decision',`${me().name} ${q.status} your ${q.kind} point request for ${emp(q.empId).name}`);
  commit(`${q.status} ${q.kind} request for ${emp(q.empId).name}`);
};
