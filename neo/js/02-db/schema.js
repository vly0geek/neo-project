/* neo — DB ids and tenant lookups */
function newTenantId(){const id='T-'+uid();db.nextTenantId=(db.nextTenantId||1)+1;return id}
function newUserId(){const id='U-'+uid();db.nextUserId=(db.nextUserId||1)+1;return id}
function newInviteId(){return 'I-'+uid()}
function getUserByEmail(email){return db.users.find(u=>u.email.toLowerCase()===email.toLowerCase())}
function getUsersForTenant(tenantId){return db.users.filter(u=>u.tenantId===tenantId)}
function getInvitesForTenant(tenantId){return db.invites.filter(i=>i.tenantId===tenantId)}
function getPendingInvites(tenantId){return getInvitesForTenant(tenantId).filter(i=>i.status==='pending')}
function findInviteByToken(token){return db.invites.find(i=>i.token===token)}
