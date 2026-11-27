/* neo — legacy v0.5 migration + demo data seeding */
function migrateFromV05(){
  const old=localStorage.getItem(KEY_OLD);if(!old)return false;
  try{
    const oldState=JSON.parse(old);if(!oldState.days)return false;
    oldState.isDemo=true;oldState.onboardingComplete=true;
    if(!oldState.disputes)oldState.disputes=[];
    const tenantId='T-demo';
    const hash=demoHash('demo123');
    db={
      tenants:{[tenantId]:oldState},
      users:[
        {id:'U-admin',tenantId,email:'admin@demo.neo',passwordHash:hash,role:'admin',employeeId:ADMIN_ID,verified:true,createdAt:nowStamp()},
        {id:'U-director',tenantId,email:'director@demo.neo',passwordHash:hash,role:'director',employeeId:DIRECTOR_ID,verified:true,createdAt:nowStamp()},
        {id:'U-hr',tenantId,email:'hr@demo.neo',passwordHash:hash,role:'hr',employeeId:oldState.depts.HR.leaderId,verified:true,createdAt:nowStamp()},
        {id:'U-leader',tenantId,email:'leader@demo.neo',passwordHash:hash,role:'leader',employeeId:oldState.depts.CRM.leaderId,verified:true,createdAt:nowStamp()},
        {id:'U-emp',tenantId,email:'employee@demo.neo',passwordHash:hash,role:'employee',employeeId:oldState.demoEmpId,verified:true,createdAt:nowStamp()}
      ],
      invites:[],session:null,nextTenantId:2,nextUserId:6
    };
    saveDb();return true;
  }catch(e){console.error('migration failed',e);return false}
}

function generateDemoTenant(){
  let s=17;const rnd=()=>(s=(s*9301+49297)%233280)/233280;
  const rules={...DEFAULT_RULES},employees=[],depts={};
  employees.push({id:ADMIN_ID,name:'Account Admin',dept:'—',role:'admin',start:'09:00',end:'17:00'});
  employees.push({id:DIRECTOR_ID,name:'Hany Soliman',title:'Director / CEO',dept:'Executive',role:'director',start:'09:00',end:'17:00'});
  let id=1;
  DEPTS.forEach(([d,n,st,en])=>{for(let k=0;k<n;k++){const i=id-1;const e={id,name:FIRST[i%40]+' '+LAST[(i+Math.floor(i/40)*11)%30],dept:d,start:st,end:en,role:d==='HR'?'hr':'employee'};if(k===0){depts[d]={leaderId:id};e.role=d==='HR'?'hr':'leader';e.title=d==='HR'?'HR Manager':d+' Team Leader'}employees.push(e);id++}});
  const st={company:{name:'neo Health Services (demo)',seats:300,validUntil:'2027-10-31',modules:{attendance:true,performance:true,learning:true,ldIntegrations:false}},rules,employees,depts,days:[],tasks:[],ratings:[],recognitions:[],awards:[],requests:[],trainings:[],disputes:[],notifications:[],audit:[],lastRanks:{},meId:null,nid:1,isDemo:true,onboardingComplete:true};
  const saveState=state;state=st;
  const R2=employees.filter(e=>e.role!=='admin'&&e.role!=='director');
  const cur=thisMonth(),pm=prevMonth(cur),start=new Date(pm+'-01T12:00'),end=new Date();
  for(let d=new Date(start);d<=end;d.setDate(d.getDate()+1)){
    if([5,6].includes(d.getDay()))continue;
    const date=iso(d),m=date.slice(0,7);
    R2.forEach(e=>{
      let habit=(e.id%9)/9;if(m===cur&&e.id%5===0)habit+=0.35;
      const r=rnd()*0.9+habit*0.45;
      let inDiff=r>0.85?-(12+Math.floor(rnd()*15)):r>0.12?-Math.floor(rnd()*6)+2:8+Math.floor(rnd()*22);
      if(e.id%37===0&&m===cur&&rnd()<0.6)inDiff=-(50+Math.floor(rnd()*25));
      if(e.id%41===3&&d.getDay()===0)inDiff=15+Math.floor(rnd()*20);
      const brk=rnd()<0.015?15:30+Math.floor(rnd()*3)*15;
      const outDiff=rnd()<0.015?-(30+Math.floor(rnd()*30)):Math.floor(rnd()*rnd()*150);
      const day={empId:e.id,date,in:fromMin(toMin(e.start)+inDiff),out:fromMin(toMin(e.end)+outDiff),brk,method:rnd()<0.6?'QR code at door':'Company network (laptop)',ex:rnd()<0.012};
      classifyDay(day,e);st.days.push(day);
    });
  }
  const titles=['Weekly report','Payer follow-up batch','Credential file review','Claims denial cleanup','Process documentation','Ticket backlog cleanup','Month-end reconciliation','Client callback list'];
  let tid=1;
  R2.forEach(e=>{
    [pm,cur].forEach(m=>{for(let i=0;i<2;i++){const due=`${m}-${String(8+i*12).padStart(2,'0')}`,fut=due>today(),late=rnd()<0.22;st.tasks.push({id:tid++,empId:e.id,by:leaderOf(e),title:titles[Math.floor(rnd()*titles.length)],due,done:fut?null:shiftDate(due,late?3:-1)})}});
    st.ratings.push({empId:e.id,month:pm,by:leaderOf(e),stars:Math.min(5,Math.max(2,Math.round(2.4+(e.id%9)/3+rnd()))),note:''});
    if(rnd()<0.15)st.trainings.push({empId:e.id,course:'Time management essentials',source:'Logged by company HR',date:shiftDate(today(),-Math.floor(rnd()*20)),by:depts.HR.leaderId});
  });
  const crmL=depts.CRM.leaderId,crmTeam=R2.filter(e=>e.dept==='CRM'&&e.id!==crmL);
  for(let i=0;i<3;i++)st.recognitions.push({empId:crmTeam[2].id,by:crmL,date:shiftDate(today(),-i*3),reason:'Great client feedback',pts:5});
  R2.forEach(e=>{if(rnd()<0.12){const by=leaderOf(e);st.recognitions.push({empId:e.id,by,date:shiftDate(today(),-Math.floor(rnd()*25)),reason:'Covered an extra shift',pts:5})}});
  const hrM=depts.HR.leaderId;
  st.requests.push({id:1,by:hrM,empId:crmTeam[5].id,kind:'green',reason:'Volunteered for the open-enrollment help desk',approverId:crmL,status:'pending',date:today()});
  const itL=depts.IT.leaderId,rcmEmp=R2.find(e=>e.dept==='RCM'&&e.role==='employee');
  st.requests.push({id:2,by:itL,empId:rcmEmp.id,kind:'black',reason:'Missed scheduled system training without notice',approverId:depts.RCM.leaderId,status:'pending',date:today()});
  st.requests.push({id:3,by:hrM,empId:crmL,kind:'green',reason:'Ran the payer onboarding workshop for all teams',approverId:DIRECTOR_ID,status:'pending',date:today()});
  const recentBlack=dept=>{const ids=new Set(R2.filter(e=>e.dept===dept&&e.role!=='leader'&&e.id!==hrM).map(e=>e.id));return st.days.filter(d=>ids.has(d.empId)&&d.pIn==='black').sort((a,b)=>b.date.localeCompare(a.date))[0]};
  const db1=recentBlack('CRM');
  const db2=st.days.filter(d=>d.empId===hrM&&d.pIn==='black').sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(db1)st.disputes.push({id:1,empId:db1.empId,ref:'day:'+db1.date,label:`Late arrival ${db1.date} (${db1.in})`,reason:'QR scanner at main door was down',status:'pending',approver:'hr',date:today()});
  if(db2)st.disputes.push({id:2,empId:hrM,ref:'day:'+db2.date,label:`Late arrival ${db2.date} (${db2.in})`,reason:'Approved doctor appointment',status:'pending',approver:DIRECTOR_ID,date:today()});
  st.nid=4;
  st.recognitions.forEach(x=>notifyRaw(st,x.empId,'recognition',`${nameOf(st,x.by)} recognized you: "${x.reason}" (+${x.pts})`,x.date));
  st.ratings.forEach(x=>notifyRaw(st,x.empId,'rating',`Your ${monthName(x.month)} rating: ${'★'.repeat(x.stars)}`,x.month+'-28'));
  st.requests.forEach(q=>notifyRaw(st,q.approverId,'request',`${nameOf(st,q.by)} requested a ${q.kind} point for ${nameOf(st,q.empId)}`,q.date));
  st.disputes.forEach(d=>notifyRaw(st,d.approver==='hr'?hrM:DIRECTOR_ID,'dispute',`${nameOf(st,d.empId)} disputed: ${d.label}`,d.date));
  st.days.filter(d=>d.pIn==='black'&&d.date>=shiftDate(today(),-6)).forEach(d=>notifyRaw(st,d.empId,'black',`Black point: late arrival on ${d.date}`,d.date));
  st.demoEmpId=crmTeam[2].id;
  st.notifications.sort((a,b)=>a.date.localeCompare(b.date));
  st.meId=depts.CRM.leaderId;
  cache={};snapshotRanks(st,false);   // must run while state=st, or an empty ranking gets cached (bug #1)
  state=saveState;cache={};
  return {tenantState:st,ids:{hr:hrM,leader:crmL,employee:crmTeam[2].id}};
}
function seedDb(){
  const {tenantState,ids}=generateDemoTenant();
  const tenantId='T-demo';
  const hash=demoHash('demo123');
  db={
    tenants:{[tenantId]:tenantState},
    users:[
      {id:'U-admin',tenantId,email:'admin@demo.neo',passwordHash:hash,role:'admin',employeeId:ADMIN_ID,verified:true,createdAt:nowStamp()},
      {id:'U-director',tenantId,email:'director@demo.neo',passwordHash:hash,role:'director',employeeId:DIRECTOR_ID,verified:true,createdAt:nowStamp()},
      {id:'U-hr',tenantId,email:'hr@demo.neo',passwordHash:hash,role:'hr',employeeId:ids.hr,verified:true,createdAt:nowStamp()},
      {id:'U-leader',tenantId,email:'leader@demo.neo',passwordHash:hash,role:'leader',employeeId:ids.leader,verified:true,createdAt:nowStamp()},
      {id:'U-emp',tenantId,email:'employee@demo.neo',passwordHash:hash,role:'employee',employeeId:ids.employee,verified:true,createdAt:nowStamp()}
    ],
    invites:[],session:null,nextTenantId:2,nextUserId:6
  };
  saveDb();return db;
}
