/* neo — ranking and rank maps */
function ranking(months=[thisMonth()],list=null,key='all'){
  return memo('rk'+months.join()+key,()=>(list||ranked()).map(e=>({e,s:periodStats(e.id,months)})).sort((a,b)=>b.s.score-a.s.score||b.s.green-a.s.green||a.e.name.localeCompare(b.e.name)));
}
const rankMap=m=>memo('rm'+m,()=>{const o={};ranking([m]).forEach((x,i)=>o[x.e.id]=i+1);return o});
