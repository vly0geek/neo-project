/* neo — Audit log view */
VIEWS.audit=()=>`<div class="card"><h2>Audit log</h2><table><thead><tr><th>Time</th><th>By</th><th>Action</th></tr></thead><tbody>${state.audit.slice().reverse().slice(0,150).map(a=>`<tr><td class="muted">${a.ts}</td><td>${esc(a.by)}</td><td>${esc(a.text)}</td></tr>`).join('')||rowEmpty(3,'🗂️','No actions yet')}</tbody></table></div>`;
