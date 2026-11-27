/* neo — theme and language toggles */
const sysDark=()=>window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
function applyLangDir(){document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.documentElement.lang=lang}
function applyTheme(th){
  if(th)document.documentElement.dataset.theme=th;else delete document.documentElement.dataset.theme;
  const dark=th?th==='dark':sysDark();
  const btn=$('themeToggle');
  if(btn){btn.textContent=dark?'☀':'☾';btn.title=dark?'Switch to light mode':'Switch to dark mode'}
}
let theme=(()=>{try{return localStorage.getItem('neo_theme')}catch(e){return null}})();
applyTheme(theme);
try{window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(!theme)applyTheme(null)})}catch(e){}
function toggleTheme(){const dark=theme?theme==='dark':sysDark();theme=dark?'light':'dark';try{localStorage.setItem('neo_theme',theme)}catch(e){}applyTheme(theme)}
function toggleLang(){lang=lang==='en'?'ar':'en';try{localStorage.setItem('neo_lang',lang)}catch(e){}applyLangDir();if(state)renderApp();else router()}
