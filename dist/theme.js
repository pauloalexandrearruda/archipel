(()=>{
 const key='archipel-theme-v1',system=matchMedia('(prefers-color-scheme: dark)');
 let saved=null;try{saved=localStorage.getItem(key)}catch{}
 let theme=saved==='light'||saved==='dark'?saved:(system.matches?'dark':'light');
 const apply=()=>{document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;document.querySelectorAll('[data-theme-toggle]').forEach(button=>{button.textContent=theme==='dark'?'☀':'☾';button.setAttribute('aria-pressed',String(theme==='dark'));button.setAttribute('aria-label',theme==='dark'?'Activer le mode clair':'Activer le mode sombre');button.title=theme==='dark'?'Mode clair':'Mode sombre'})};
 apply();
 document.addEventListener('DOMContentLoaded',apply);
 document.addEventListener('click',event=>{if(event.target.closest('[data-theme-toggle]')){theme=theme==='dark'?'light':'dark';saved=theme;try{localStorage.setItem(key,theme)}catch{}apply()}});
 system.addEventListener('change',event=>{if(saved!=='light'&&saved!=='dark'){theme=event.matches?'dark':'light';apply()}});
})();
function themeToggleMarkup(){const dark=document.documentElement.dataset.theme==='dark';return `<button type="button" class="quiz-theme-toggle" data-theme-toggle aria-pressed="${dark}" aria-label="${dark?'Activer le mode clair':'Activer le mode sombre'}">${dark?'☀':'☾'}</button>`}
