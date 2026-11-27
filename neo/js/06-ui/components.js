/* neo — shared HTML components + public shell */
const managerCell=d=>{const id=state.depts[d]?.leaderId;return id!=null&&state.employees.some(e=>e.id===id)?esc(emp(id).name):'<span class="muted">Not assigned yet</span>'};
const pill=p=>!p||p==='ok'?'<span class="muted">—</span>':`<span class="pill"><span class="dot ${PCLS[p]}"></span>${p}</span>`;
const blockEmpty=(icon,title,sub='')=>`<div class="empty"><div class="ei">${icon}</div><b>${title}</b>${sub}</div>`;
const rowEmpty=(cols,icon,title,sub='')=>`<tr><td colspan="${cols}">${blockEmpty(icon,title,sub)}</td></tr>`;
const empOpts=(list,sel)=>list.map(e=>`<option value="${e.id}" ${e.id==sel?'selected':''}>${esc(e.name)} — ${esc(e.dept)}</option>`).join('');
const deptNames=()=>state?Object.keys(state.depts):[];
const taskStatus=t=>t.done?(t.done<=t.due?'<span class="pill"><span class="dot g"></span>on time</span>':'<span class="pill"><span class="dot k"></span>late</span>'):(t.due<today()?'<span class="pill"><span class="dot r"></span>overdue</span>':'<span class="pill">open</span>');
// Clipboard with an execCommand fallback for file:// / older browsers.
async function copyToClipboard(text){
  try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return true}}catch(_){}
  try{
    const ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');
    ta.style.cssText='position:fixed;top:-1000px;opacity:0';document.body.appendChild(ta);ta.select();
    const ok=document.execCommand('copy');ta.remove();return ok;
  }catch(_){return false}
}

function publicShell(content){
  applyLangDir();
  const here=location.hash.slice(1).split('?')[0]||'/';
  const titles={'/':'neo — HR & Points','/about':'About neo','/login':'Log in — neo','/signup':'Start free trial — neo','/forgot':'Forgot password — neo','/reset':'Set a new password — neo','/accept-invite':'Join your team — neo'};
  document.title=titles[here]||'neo — HR & Points';
  const nav=(href,label)=>`<a href="#${href}" class="${here===href?'on':''}"${here===href?' aria-current="page"':''}>${label}</a>`;
  document.body.innerHTML=`
    ${demoBanner()}
    <div class="public-shell">
      <div class="public-header">
        <a href="#/" class="lp-logo" aria-label="neo home"><span class="lp-mark" aria-hidden="true"><i class="g"></i><i class="b"></i><i class="k"></i></span>neo</a>
        <div class="links">
          ${nav('/','Home')}${nav('/about','About')}${nav('/login','Log in')}
          <a href="#/signup" class="btn" style="margin:0">Start free trial</a>
        </div>
      </div>
      ${content}
    </div>
    <footer class="lp-footer"><div class="public-shell lp-foot-in">
      <span>© ${new Date().getFullYear()} neo. All rights reserved. · v${APP_VERSION} prototype</span>
      <span><a href="#/about">About</a> · <a href="#/login">Log in</a> · <a href="#" data-act="tryDemo">Try the demo</a></span>
    </div></footer>
    <div id="toasts" role="status" aria-live="polite"></div>
  `;
  window.scrollTo(0,0);
}
// The five point colours with the live default weights, used on Home and About
function pointChips(){
  const r=DEFAULT_RULES;
  return [['g','Green','Early arrival',`+${r.wG}`],['b','Blue','On time',`+${r.wB}`],['k','Black','Late',`−${r.wK}`],
          ['r','Red','Left early / short break',`${r.redConv} reds = 1 black`],['x','Excused','Approved absence','0']]
    .map(([c,n,w,v])=>`<div class="lp-chip"><div class="lp-chip-top"><span class="dot ${c}"></span><b>${n}</b></div><em>${v}</em><span>${w}</span></div>`).join('');
}
