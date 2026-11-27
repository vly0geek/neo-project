/* neo — training log actions */
ACT.train=()=>{const e=+$('tEmp').value,c=$('tCourse').value||'Training';if(!e)return;state.trainings.push({empId:e,course:c,source:$('tSource').value,date:$('tDate').value||today(),by:state.meId});notify(e,'point',`Training logged: "${c}"`);commit(`Training logged for ${emp(e).name}`)};
