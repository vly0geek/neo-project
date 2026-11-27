/* neo — tab / quick-action navigation actions */
ACT.screen=b=>{screen=b.dataset.s;renderApp()};
ACT.qaClose=()=>{ui.qa=null;renderApp()};
ACT.qaOpen=b=>{const id=+b.dataset.id,m=b.dataset.mode;ui.qa=(ui.qa&&ui.qa.id===id&&ui.qa.mode===m)?null:{id,mode:m};renderApp();const f=document.querySelector(ui.qa?.mode==='point'?'#gReason':'#kTitle');if(f)f.focus()};
