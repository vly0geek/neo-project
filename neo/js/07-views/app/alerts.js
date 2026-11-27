/* neo — Pattern alerts view */
VIEWS.alerts=u=>{
  const wide=u.role==='hr'||u.role==='director'||u.role==='admin',scope=wide?ranked():teamOf(u),a=patternAlerts(scope);
  return `<div class="card"><h2>Pattern alerts — ${monthName(thisMonth())} ${wide?'(company-wide)':'(your team)'}</h2><p class="muted">Human review only — nothing is applied automatically.</p>${a.map(x=>`<div class="alert ${x.sev}"><b>${esc(x.type)}</b> — ${esc(x.e.name)} (${esc(x.e.dept)})<div>${esc(x.text)}</div></div>`).join('')||blockEmpty('✅','No unusual patterns','Nothing needs a check-in this month.')}</div>`;
};
