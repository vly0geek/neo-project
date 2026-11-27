/* neo — My standing view (+ black-point ledger card) */
VIEWS.home=u=>{
  if(u.role==='admin'||u.role==='director')return '<div class="card">Admin and Director are not ranked. Use Team or HR dashboard to see company performance.</div>';
  const r=R(),rk=ranking(),idx=rk.findIndex(x=>x.e.id===u.id),s=rk[idx]?.s;
  if(!s)return '<div class="card">Not enough data yet.</div>';
  const cut=rk[Math.min(19,rk.length-1)].s.score,inTop=idx<20&&s.score>0;
  const gap=Math.max(cut,0)-s.score+1,bal=blackBalance(u.id),p=s.parts;
  const tips=[];
  if(!inTop)tips.push(`About <b>${Math.ceil(gap/r.wG)} early arrivals</b> or <b>${Math.ceil(gap/r.wTo)} tasks on time</b> would get you into the Top 20.`);
  if(bal.prevOpen)tips.push(`Complete <b>${bal.prevOpen} training${bal.prevOpen>1?'s':''}</b> to clear older black points (+${r.wT} each).`);
  if(s.red%r.redConv)tips.push(`${s.red} red point${s.red>1?'s':''} this month — ${r.redConv-(s.red%r.redConv)} more becomes a black.`);
  tips.push(`Green +${r.wG} · blue +${r.wB} · task on time +${r.wTo} · training +${r.wT} · rating star +${r.wR} · black −${r.wK}.`);
  return `<div class="grid">
    <div class="card"><div class="muted">This month's rank</div><div class="bigstat">#${idx+1}</div><div class="muted">${inTop?'You are on the Top 20 screen 🎉':'Only you, your leader and HR see this'}</div></div>
    <div class="card"><div class="muted">This month's score</div><div class="bigstat">${s.score}</div><div class="bar"><div style="width:${Math.max(3,Math.min(100,s.score/Math.max(rk[0].s.score,1)*100))}%"></div></div><div class="muted" style="margin-top:6px">${inTop?(idx?`${rk[idx-1].s.score-s.score+1} points to pass #${idx}`:'You lead the company'):`${gap} points to enter the Top 20`}</div></div>
    <div class="card"><div class="muted">Open black points</div><div class="bigstat">${bal.open}</div><div class="muted">${bal.prevOpen} from previous months · ${bal.curB} this month</div></div></div>
  <div class="grid mt"><div class="card"><h2>Score breakdown — ${monthName(thisMonth())}</h2><table>${[['Attendance',p.attendance,`${s.green} green · ${s.blue} blue · ${s.black} black · ${s.red} red`],['Tasks',p.tasks,`${s.tOn} on time · ${s.tLate} late`],['Manager rating',p.rating,s.avgRating?s.avgRating.toFixed(1)+' ★':'not rated yet'],['Learning',p.training,`${s.train} completed`],['Recognition',p.recognition,'']].map(([a,b,c])=>`<tr><td>${a}<div class="muted">${c}</div></td><td style="text-align:right"><b>${b>0?'+':''}${b}</b></td></tr>`).join('')}</table></div>
    <div class="card"><h2>How to move up</h2><ul style="margin:0;padding-inline-start:18px">${tips.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
  ${blackLedgerCard(u)}`;
};
function blackLedgerCard(u){
  const L=ledger(u.id),since=shiftDate(today(),-60);
  const rows=L.rows.filter(x=>x.date>=since).slice().reverse();
  const disputeOf=ref=>state.disputes.find(d=>d.empId===u.id&&d.ref===ref);
  const statusCell=x=>x.status==='cleared'?`<span class="pill"><span class="dot g"></span>cleared</span><div class="muted">${esc(x.by)} · ${x.on}</div>`:`<span class="pill"><span class="dot k"></span>open</span><div class="muted">${x.current?'this month — clearable from next month':'clear with a training or '+R().greensToClear+' green arrivals'}</div>`;
  const action=(x,i)=>{const d=disputeOf(x.ref);if(d)return `<span class="pill">⚖️ dispute ${d.status}</span>`;if(x.ref.startsWith('red:'))return '<span class="muted">not disputable</span>';return `<div class="row" style="flex-wrap:nowrap"><input id="dr_${i}" placeholder="Reason (required)" style="min-width:160px"><button class="btn ghost sm" data-act="dispute" data-i="${i}" data-ref="${esc(x.ref)}" style="flex:0 0 auto">Dispute</button></div>`};
  ui.ledgerRows=rows;
  return `<div class="card mt"><h2>My black points — last 60 days</h2><p class="muted">Open: <b>${L.open}</b> (${L.prevOpen} earlier, ${L.curB} this month). A dispute goes to ${approverLabel(disputeApproverFor(u))}.</p><table><thead><tr><th>Date</th><th>Black point</th><th>Status</th><th>Dispute</th></tr></thead><tbody>${rows.map((x,i)=>`<tr><td>${x.date}</td><td>${esc(x.src)}</td><td>${statusCell(x)}</td><td>${action(x,i)}</td></tr>`).join('')||rowEmpty(4,'✅','No black points in the last 60 days','Keep it up!')}</tbody></table></div>`;
}
