/* neo — localStorage persistence */
// Reject a corrupted/partial backup instead of booting into a half-broken app.
function dbShapeOk(d){return !!(d&&typeof d==='object'&&d.tenants&&typeof d.tenants==='object'&&Array.isArray(d.users)&&Array.isArray(d.invites))}
function loadDb(){try{const d=JSON.parse(localStorage.getItem(KEY_DB));return dbShapeOk(d)?d:null}catch(e){return null}}
function saveDb(){try{localStorage.setItem(KEY_DB,JSON.stringify(db));return true}catch(e){if(!window._quotaWarned){window._quotaWarned=true;try{toast('⚠️ Storage full — recent changes are in memory only. Export or reset.','warn')}catch(_){}};console.error('neo quota',e);return false}}
function persist(){return saveDb()}
