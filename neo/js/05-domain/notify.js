/* neo — notifications, rank snapshots, audit and commit */
function notifyRaw(st,toId,type,text,date){st.notifications.push({id:st.nid++,toId,type,text,date:date||today(),read:false})}
const notify=(toId,type,text)=>{if(state)notifyRaw(state,toId,type,text,nowStamp())};
function snapshotRanks(st,announce){
  const cur=thisMonth(),list=ranking([cur]),next={};
  list.forEach((x,i)=>{const rk=i+1,top=rk<=20&&x.s.score>0;next[x.e.id]={rk,top};const p=st.lastRanks[x.e.id];if(!announce||!p)return;
    if(top&&!p.top)notify(x.e.id,'rankUp',`You entered the Top 20 — now #${rk} 🎉`);
    else if(!top&&p.top)notify(x.e.id,'rankDown',`You dropped out of the Top 20 (now #${rk}).`);
    else if(p.rk-rk>=15)notify(x.e.id,'rankUp',`You moved up ${p.rk-rk} places to #${rk}`);
    else if(rk-p.rk>=15)notify(x.e.id,'rankDown',`You moved down ${rk-p.rk} places to #${rk}`);
  });
  st.lastRanks=next;
}
function blackAlert(e,why){notify(e.id,'black',`Black point: ${why}. Clear it next month with green arrivals or a training.`);notify(leaderOf(e),'black',`${e.name} received a black point: ${why}`)}
function audit(text){if(state)state.audit.push({ts:nowStamp(),by:me().name,text})}
function commit(text){if(text)audit(text);cache={};snapshotRanks(state,true);cache={};persist();renderApp()}
