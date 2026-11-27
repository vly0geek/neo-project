/* neo — shared helpers (dates, escaping, demo hash) */
const $=id=>document.getElementById(id);
const toMin=t=>{const[h,m]=t.split(':').map(Number);return h*60+m};
const fromMin=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(((m%60)+60)%60).padStart(2,'0');
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const today=()=>iso(new Date());
const thisMonth=()=>today().slice(0,7);
const prevMonth=m=>{const d=new Date(m+'-15T12:00');d.setMonth(d.getMonth()-1);return iso(d).slice(0,7)};
const monthName=m=>new Date(m+'-15T12:00').toLocaleString(lang==='ar'?'ar-EG':'en',{month:'long',year:'numeric'});
const shiftDate=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return iso(x)};
const quarterMonths=q=>{const[y,n]=q.split('-Q').map(Number);return[1,2,3].map(i=>`${y}-${String((n-1)*3+i).padStart(2,'0')}`)};
const nowStamp=()=>new Date().toISOString().slice(0,16).replace('T',' ');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function memo(k,f){return k in cache?cache[k]:(cache[k]=f())}
const plain=h=>{const d=document.createElement('div');d.innerHTML=h||'';return d.textContent.trim()};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// NOT SECURE — demo only. This just disguises the password (it decodes back). The real backend must hash with bcrypt/argon2.
function demoHash(pw,salt='neo-demo-v1'){try{return btoa(unescape(encodeURIComponent(salt+'|'+pw+'|'+salt)))}catch(e){return null}}
