/* neo — application shell renderer */
function demoBanner(){
  if(state&&!state.isDemo)return '';
  const reset='<a href="#" data-act="resetDemo">Reset demo data</a>';
  if(state?.isDemo)return `<div class="demo-banner">⚠️ <strong>Demo mode</strong> — front-end only; data stays in this browser. ${reset}</div>`;
  // Public pages: if a real company already exists in this browser, never invite a wipe of it.
  const hasReal=!!db&&Object.values(db.tenants).some(t=>!t.isDemo);
  if(hasReal)return '<div class="demo-banner">⚠️ <strong>Prototype</strong> — front-end only; data stays in this browser.</div>';
  return `<div class="demo-banner">⚠️ <strong>Demo mode</strong> — front-end only; data stays in this browser. ${reset}</div>`;
}
function demoViewAs(){
  if(!state?.isDemo||currentAuthUser?.role!=='admin')return '';   // preview tool for the demo admin only
  const wanted=['admin','director','hr','leader','employee'];
  const seen=new Set(),people=[];
  wanted.forEach(r=>{const e=state.employees.find(x=>x.role===r);if(e&&!seen.has(e.id)){seen.add(e.id);people.push(e)}});
  if(people.length<2)return '';
  return `<label class="viewas">${t('viewAs')}<select data-chg="viewAs">${people.map(e=>`<option value="${e.id}" ${e.id===state.meId?'selected':''}>${esc(e.name)} — ${t('r_'+e.role)||e.role}</option>`).join('')}</select></label>`;
}
function renderApp(){
  const u=me();
  if(!u||!u.role){location.hash='#/';return}
  const tabs=tabsFor(u);if(!tabs.includes(tab))tab=tabs[0];
  applyLangDir();
  document.title=`${t(tab)||'neo'} — neo · ${state.company.name}`;
  const seatsUsed=seatsReservedFor(state,currentAuthUser.tenantId),seatsMax=state.company.seats;
  const seatWarn=seatsUsed>=seatsMax*.9;
  document.body.innerHTML=`
    ${demoBanner()}
    ${seatWarn?`<div class="seats-banner">⚠️ ${seatsUsed} of ${seatsMax} seats used (incl. pending invites). ${seatsUsed>=seatsMax?'No seats left — add more on the Company page.':'Approaching limit.'}</div>`:''}
    <a class="skip" href="#main" data-skip="main">Skip to content</a>
    <header>
      <div class="top">
        <h1>neo <small>— v${APP_VERSION} · <span id="coName">${esc(state.company.name)}</span></small></h1>
        <div class="who">
          ${demoViewAs()}
          <button class="chip" id="langToggle" aria-label="Toggle language">${lang==='ar'?'English':'عربي'}</button>
          <span class="muted">${esc(u.name)} · ${t('r_'+u.role)||u.role}</span>
          <button class="bell" id="themeToggle" title="Switch light / dark" aria-label="Switch light or dark theme">☾</button>
          <button class="bell" id="bell" title="Notifications" aria-label="Notifications"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 19a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><b id="bellN"></b></button>
          <a class="chip" href="#/about" style="text-decoration:none">About</a>
          <button class="chip" data-act="logout">Logout</button>
        </div>
      </div>
      <nav id="nav" aria-label="Main navigation"></nav>
    </header>
    <div id="toasts" role="status" aria-live="polite"></div>
    <main id="main" tabindex="-1">
      <div class="legend" id="legend"></div>
      <div id="view"></div>
    </main>
  `;
  $('legend').innerHTML=[['g','lg_green'],['b','lg_blue'],['k','lg_black'],['r','lg_red'],['x','lg_excused']].map(([c,k])=>`<span><span class="dot ${c}"></span>${t(k)}</span>`).join('');
  const n=unread();
  $('bellN').textContent=n||'';$('bellN').style.display=n?'':'none';
  $('nav').innerHTML=tabs.map(k=>{
    let l=t(k);
    if(k==='approvals'&&pendingFor(u.id))l+=` (${pendingFor(u.id)})`;
    if(k==='disputes'&&disputesFor(u))l+=` (${disputesFor(u)})`;
    if(k==='notif'&&n)l+=` (${n})`;
    return `<button class="${k===tab?'active':''}" data-tab="${k}"${k===tab?' aria-current="page"':''}>${l}</button>`
  }).join('');
  $('view').innerHTML=(VIEWS[tab]||(()=>''))(u);
  if(tab==='notif'){state.notifications.forEach(x=>{if(x.toId===u.id)x.read=true});persist();$('bellN').style.display='none'}
  applyTheme(theme);
}
