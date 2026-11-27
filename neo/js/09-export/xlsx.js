/* neo — Excel workbook export (+ CSV fallback) */
// In the hosted demo, browser downloads are blocked; the platform's "downloads" capability is used instead when present.
let downloadsNS=null;
try{window.claude?.use?.('downloads').then(ns=>downloadsNS=ns).catch(()=>{})}catch(e){}
function downloadBlob(filename,blob){
  try{
    const a=document.createElement('a'),url=URL.createObjectURL(blob);
    a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);return true;
  }catch(e){return false}
}
async function exportXlsx(){
  if(typeof XLSX==='undefined'){ui.xMsg='Spreadsheet library did not load — use the CSV download instead.';return renderApp()}
  const from=ui.xFrom||thisMonth()+'-01',to=ui.xTo||today(),dep=ui.xDept||'';
  const inR=d=>d&&d>=from&&d<=to,inD=id=>!dep||emp(id).dept===dep;
  const months=[...new Set(state.days.filter(d=>inR(d.date)).map(d=>d.date.slice(0,7)))].sort();
  const reg=[['Date','Employee ID','Employee','Department','Shift start','Shift end','Clock in','Clock out','Break (min)','Hours worked','Overtime (h)','Late (min)','Left early (min)','In point','Out point','Break point','Excused','Method']].concat(register(from,to,dep).map(r=>[r.date,r.e.id,r.e.name,r.e.dept,r.e.start,r.e.end,r.in||'',r.out||'',r.brk??'',r.hours??'',r.ot??'',r.late??'',r.early??'',r.pIn||'',r.pOut||'',r.pBrk||'',r.ex?'Yes':'',r.method]));
  const sum=[['Month','Employee ID','Employee','Department','Green','Blue','Black','Red','Tasks on time','Tasks late','Avg rating','Trainings','Recognition pts','Attendance score','Task score','Rating score','Training score','Total score','Company rank']];
  months.forEach(m=>ranking([m]).forEach(({e,s},i)=>{if(inD(e.id))sum.push([m,e.id,e.name,e.dept,s.green,s.blue,s.black,s.red,s.tOn,s.tLate,s.avgRating?+s.avgRating.toFixed(1):'',s.train,s.recog,s.parts.attendance,s.parts.tasks,s.parts.rating,s.parts.training,s.score,i+1])}));
  const tk=[['Employee','Department','Task','Assigned by','Deadline','Completed','Status']].concat(state.tasks.filter(t=>inD(t.empId)&&inR(t.due)).map(t=>[emp(t.empId).name,emp(t.empId).dept,t.title,emp(t.by).name,t.due,t.done||'',t.done?(t.done<=t.due?'On time':'Late'):'Open']));
  tk.push([],['Manager ratings'],['Employee','Month','Stars','Rated by','Comment']);state.ratings.filter(x=>inD(x.empId)&&months.includes(x.month)).forEach(x=>tk.push([emp(x.empId).name,x.month,x.stars,emp(x.by).name,x.note||'']));
  const tr=[['Employee','Department','Course','Source','Date']].concat(state.trainings.filter(t=>inD(t.empId)&&inR(t.date)).map(t=>[emp(t.empId).name,emp(t.empId).dept,t.course,t.source,t.date]));
  const aw=[['Date','Employee','Department','Type','Points','Reason','Given/requested by','Status','Approved by']];
  state.recognitions.filter(x=>inD(x.empId)&&inR(x.date)).forEach(x=>aw.push([x.date,emp(x.empId).name,emp(x.empId).dept,'Recognition',x.pts,x.reason,emp(x.by).name,'Applied','']));
  state.requests.filter(q=>inD(q.empId)&&inR(q.date)).forEach(q=>aw.push([q.date,emp(q.empId).name,emp(q.empId).dept,q.kind,'',q.reason,emp(q.by).name,q.status,q.decidedBy?emp(q.decidedBy).name:'']));
  state.awards.filter(a=>inD(a.empId)&&inR(a.date)&&!state.requests.some(q=>q.empId===a.empId&&q.by===a.by&&q.reason===a.reason)).forEach(a=>aw.push([a.date,emp(a.empId).name,emp(a.empId).dept,a.kind,'',a.reason,emp(a.by).name,a.voided?'Voided':'Applied','']));
  const dsp=[['Submitted','Employee','Department','Black point','Reason','Status','Decided by','Decided on']].concat(state.disputes.filter(d=>inD(d.empId)&&inR(d.date.slice(0,10))).map(d=>[d.date,emp(d.empId).name,emp(d.empId).dept,d.label,d.reason,d.status,d.decidedBy?emp(d.decidedBy).name:'',d.decidedOn||'']));
  const wb=XLSX.utils.book_new();
  [['Attendance register',reg],['Points summary',sum],['Tasks & ratings',tk],['Training',tr],['Point awards & approvals',aw],['Disputes',dsp]].forEach(([n,a])=>{const ws=XLSX.utils.aoa_to_sheet(a);ws['!cols']=a[0].map(h=>({wch:Math.max(10,String(h).length+2)}));XLSX.utils.book_append_sheet(wb,ws,n)});
  const data=XLSX.write(wb,{bookType:'xlsx',type:'array'}),filename=`neo_${dep||'All'}_${from}_to_${to}.xlsx`;
  try{
    if(downloadsNS){await downloadsNS.save({filename,data:new Blob([data])});ui.xMsg='Saved ✓'}   // hosted claude.ai demo
    else if(!downloadBlob(filename,new Blob([data],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})))throw new Error('download blocked');
    else ui.xMsg='Download started.'
  }catch(e){ui.xMsg=e&&e.code==='declined'?'Download cancelled.':'Download is not available here — use CSV.'}
  audit(`Exported register ${from}→${to}`);persist();renderApp();
}
// CSV fallback: no CDN needed, opens in Excel / Numbers / Sheets.
function csvCell(v){const s=String(v??'');return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
function toCsv(rows){return '\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')}
function exportCsv(){
  const from=ui.xFrom||thisMonth()+'-01',to=ui.xTo||today(),dep=ui.xDept||'';
  const rows=register(from,to,dep);
  const aoa=[['Date','Employee ID','Employee','Department','Shift start','Shift end','Clock in','Clock out','Break (min)','Hours worked','Overtime (h)','Late (min)','Left early (min)','In point','Out point','Break point','Excused','Method'],
    ...rows.map(r=>[r.date,r.e.id,r.e.name,r.e.dept,r.e.start,r.e.end,r.in||'',r.out||'',r.brk??'',r.hours??'',r.ot??'',r.late??'',r.early??'',r.pIn||'',r.pOut||'',r.pBrk||'',r.ex?'Yes':'',r.method])];
  const filename=`neo_${dep||'All'}_${from}_to_${to}.csv`;
  const ok=downloadBlob(filename,new Blob([toCsv(aoa)],{type:'text/csv;charset=utf-8'}));
  ui.xMsg=ok?'CSV download started.':'Download is not available here.';
  audit(`Exported CSV ${from}→${to}`);persist();renderApp();
}
ACT.export=()=>exportXlsx();
ACT.exportCsv=()=>exportCsv();
