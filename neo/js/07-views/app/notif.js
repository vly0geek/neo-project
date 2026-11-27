/* neo — Notifications view */
VIEWS.notif=u=>{
  const l=state.notifications.filter(n=>n.toId===u.id).slice().reverse();
  return `<div class="card"><h2>Notifications</h2>${l.map(n=>`<div class="notif ${n.read?'':'unread'}"><div class="ic">${NICON[n.type]||'🔔'}</div><div>${esc(n.text)}<div class="muted">${n.date}</div></div></div>`).join('')||blockEmpty('🔔','No notifications yet','Recognition, ratings and approvals will show up here.')}</div>`;
};
