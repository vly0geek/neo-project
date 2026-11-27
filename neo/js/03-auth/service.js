/* neo — auth service (demo localStorage backend) */
const AuthService={
  async login(email,password){
    const user=getUserByEmail(email);
    // Same message for unknown email and wrong password, so nobody can test which emails have accounts
    if(!user||user.passwordHash!==demoHash(password))throw new Error('Email or password is incorrect.');
    const token=uid();
    db.session={token,userId:user.id,issuedAt:Date.now(),expiresAt:Date.now()+7*24*3600*1000};
    saveDb();return {user,token};
  },
  async logout(){db.session=null;saveDb()},
  getCurrentUser(){
    if(!db.session)return null;
    if(Date.now()>db.session.expiresAt){db.session=null;saveDb();return null}
    return db.users.find(u=>u.id===db.session.userId)||null;
  },
  async signupCompany({companyName,userName,email,password}){
    if(!companyName||!userName||!email||!password)throw new Error('All fields required.');
    if(!EMAIL_RE.test(email))throw new Error('Please enter a valid email address.');
    if(password.length<8)throw new Error('Password must be at least 8 characters.');
    if(getUserByEmail(email))throw new Error('Email already registered.');
    const tenantId=newTenantId();
    const adminEmpId=ADMIN_ID;
    const tenant={
      company:{name:companyName,seats:50,validUntil:shiftDate(today(),365),modules:{attendance:true,performance:true,learning:true,ldIntegrations:false}},
      rules:{...DEFAULT_RULES},
      employees:[{id:adminEmpId,name:userName,dept:'—',role:'admin',start:'09:00',end:'17:00'}],
      depts:{},days:[],tasks:[],ratings:[],recognitions:[],awards:[],requests:[],trainings:[],disputes:[],notifications:[],audit:[],lastRanks:{},meId:adminEmpId,nid:1,
      isDemo:false,onboardingComplete:false,demoEmpId:null
    };
    db.tenants[tenantId]=tenant;
    const user={id:newUserId(),tenantId,email,passwordHash:demoHash(password),role:'admin',employeeId:adminEmpId,verified:true,createdAt:nowStamp()};
    db.users.push(user);
    const token=uid();
    db.session={token,userId:user.id,issuedAt:Date.now(),expiresAt:Date.now()+7*24*3600*1000};
    saveDb();return {user,token};
  },
  async requestPasswordReset(email){
    const user=getUserByEmail(email);
    if(!user)return null;            // caller always shows the same neutral message
    const token=uid();
    user.resetToken=token;user.resetExpires=Date.now()+60*60*1000;
    saveDb();return token;
  },
  async resetPassword(token,newPassword){
    if(newPassword.length<8)throw new Error('Password must be at least 8 characters.');
    const user=db.users.find(u=>u.resetToken===token);
    if(!user||Date.now()>user.resetExpires)throw new Error('Reset link expired or invalid.');
    user.passwordHash=demoHash(newPassword);
    delete user.resetToken;delete user.resetExpires;
    saveDb();return user;
  },
  async sendInvite({email,role,dept,invitedBy}){
    if(!email||!role)throw new Error('Email and role required.');
    const tn=db.tenants[invitedBy.tenantId];
    if(seatsReservedFor(tn,invitedBy.tenantId)>=tn.company.seats)throw new Error(`No seats left (${tn.company.seats} licensed). Revoke an invite or add seats in Settings.`);
    if(!EMAIL_RE.test(email))throw new Error('Please enter a valid email address.');
    if(getUserByEmail(email))throw new Error('That email is already registered.');
    if(getPendingInvites(invitedBy.tenantId).some(i=>i.email.toLowerCase()===email.toLowerCase()))
      throw new Error('An invite is already pending for that email.');
    const invite={id:newInviteId(),token:uid(),email,role,dept:dept||null,tenantId:invitedBy.tenantId,invitedBy:invitedBy.id,status:'pending',createdAt:nowStamp(),expiresAt:Date.now()+7*24*3600*1000};
    db.invites.push(invite);saveDb();return invite;
  },
  async acceptInvite(token,{name,password}){
    if(!name||!password)throw new Error('All fields required.');
    if(password.length<8)throw new Error('Password must be at least 8 characters.');
    const invite=findInviteByToken(token);
    if(!invite||invite.status!=='pending')throw new Error('This invitation is invalid or already used.');
    if(Date.now()>invite.expiresAt)throw new Error('This invitation has expired.');
    if(getUserByEmail(invite.email))throw new Error('Email already registered.');
    const tenant=db.tenants[invite.tenantId];
    if(rankedOf(tenant).length>=tenant.company.seats)throw new Error('This company has no free seats. Ask your admin to add seats.');
    const maxId=Math.max(0,...tenant.employees.filter(e=>e.id<DIRECTOR_ID).map(e=>e.id));
    const empId=maxId+1;
    let dept=invite.dept&&tenant.depts[invite.dept]?invite.dept:Object.keys(tenant.depts)[0];
    if(!dept){dept='General';tenant.depts[dept]={leaderId:null}}   // never create an employee in a department the tenant doesn't have
    const empRole=invite.role==='hr'?'hr':'employee';              // one source of truth: derive the login role from the employee role
    tenant.employees.push({id:empId,name,dept,role:empRole,start:'09:00',end:'17:00'});
    const user={id:newUserId(),tenantId:invite.tenantId,email:invite.email,passwordHash:demoHash(password),role:empRole,employeeId:empId,verified:true,createdAt:nowStamp()};
    db.users.push(user);
    invite.status='accepted';invite.acceptedAt=nowStamp();
    const tk=uid();
    db.session={token:tk,userId:user.id,issuedAt:Date.now(),expiresAt:Date.now()+7*24*3600*1000};
    saveDb();return {user,token:tk,invite};
  },
  async revokeInvite(inviteId){
    const inv=db.invites.find(i=>i.id===inviteId);
    if(inv){inv.status='revoked';saveDb()}
  }
};
