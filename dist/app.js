const $=id=>document.getElementById(id);
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GEO_SVGS={
 quad:{alt:'Un quadrilatère à quatre côtés droits.',svg:'<rect x="35" y="24" width="110" height="66" rx="3" fill="#ffedd5" stroke="#ff7b00" stroke-width="5"/>'},
 pentagon:{alt:'Un polygone fermé à cinq côtés droits.',svg:'<polygon points="90,14 142,50 122,102 58,102 38,50" fill="#fef3c7" stroke="#d97706" stroke-width="5" stroke-linejoin="round"/>'},
 hexagon:{alt:'Un polygone fermé à six côtés droits.',svg:'<polygon points="90,14 138,38 138,80 90,104 42,80 42,38" fill="#dbeafe" stroke="#0284c7" stroke-width="5" stroke-linejoin="round"/>'},
 rhombus:{alt:'Un losange ayant quatre côtés de même longueur.',svg:'<polygon points="90,14 142,58 90,102 38,58" fill="#fce7f3" stroke="#d91b6b" stroke-width="5" stroke-linejoin="round"/>'},
 trapezoid:{alt:'Un trapèze avec deux côtés horizontaux parallèles.',svg:'<polygon points="56,24 124,24 148,94 32,94" fill="#ede9fe" stroke="#6d28d9" stroke-width="5" stroke-linejoin="round"/>'},
 parallel:{alt:'Deux droites parallèles qui gardent toujours le même écart.',svg:'<line x1="26" y1="40" x2="154" y2="40" stroke="#0ea5e9" stroke-width="6" stroke-linecap="round"/><line x1="26" y1="78" x2="154" y2="78" stroke="#0ea5e9" stroke-width="6" stroke-linecap="round"/>'},
 perp:{alt:'Deux droites qui se croisent en formant un angle droit marqué par un petit carré.',svg:'<line x1="28" y1="62" x2="152" y2="62" stroke="#10b981" stroke-width="6" stroke-linecap="round"/><line x1="90" y1="16" x2="90" y2="104" stroke="#10b981" stroke-width="6" stroke-linecap="round"/><rect x="90" y="46" width="16" height="16" fill="none" stroke="#ff477e" stroke-width="3.5"/>'},
 'right-angle':{alt:'Un angle droit avec son symbole de petit carré.',svg:'<polyline points="56,20 56,94 134,94" fill="none" stroke="#5b3df5" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="56" y="74" width="20" height="20" fill="#fde68a" stroke="#d97706" stroke-width="3.5"/>'},
 'acute-angle':{alt:'Un angle aigu, plus petit qu’un angle droit.',svg:'<polyline points="122,22 46,94 142,94" fill="none" stroke="#ff477e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M84,94 A38,38 0 0 0 74,67" fill="none" stroke="#f59e0b" stroke-width="4"/>'},
 'obtuse-angle':{alt:'Un angle obtus, plus grand qu’un angle droit.',svg:'<polyline points="34,30 88,92 152,92" fill="none" stroke="#0ea5e9" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M122,92 A34,34 0 0 0 65,66" fill="none" stroke="#ff477e" stroke-width="4"/>'},
 cube:{alt:'Un cube en trois dimensions avec ses faces carrées.',svg:'<polygon points="56,42 110,42 110,96 56,96" fill="#fde68a" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/><polygon points="56,42 78,22 132,22 110,42" fill="#fef3c7" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/><polygon points="110,42 132,22 132,76 110,96" fill="#f59e0b" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/>'},
 pyramid:{alt:'Une pyramide à base carrée avec ses faces triangulaires.',svg:'<polygon points="90,16 44,90 108,98" fill="#fed7aa" stroke="#c2410c" stroke-width="4" stroke-linejoin="round"/><polygon points="90,16 108,98 140,78" fill="#fb923c" stroke="#c2410c" stroke-width="4" stroke-linejoin="round"/>'},
 symmetry:{alt:'Une figure symétrique traversée au centre par un axe de symétrie en pointillés.',svg:'<path d="M90,34 C72,12 40,26 42,52 C44,74 72,88 90,102 C108,88 136,74 138,52 C140,26 108,12 90,34 Z" fill="#fce7f3" stroke="#ec4899" stroke-width="4"/><line x1="90" y1="12" x2="90" y2="108" stroke="#5b3df5" stroke-width="3.5" stroke-dasharray="6 5"/>'},
 'square-sym':{alt:'Un carré pour compter ses axes de symétrie.',svg:'<rect x="52" y="20" width="76" height="76" fill="#dcfce7" stroke="#059669" stroke-width="5"/><line x1="90" y1="10" x2="90" y2="106" stroke="#10b981" stroke-width="2.5" stroke-dasharray="5 5" opacity=".7"/>'},
 cartesian:{alt:'Un plan cartésien gradué avec un axe horizontal et un axe vertical.',svg:'<g stroke="#cbd5e1" stroke-width="1.5"><line x1="60" y1="20" x2="60" y2="96"/><line x1="84" y1="20" x2="84" y2="96"/><line x1="108" y1="20" x2="108" y2="96"/><line x1="132" y1="20" x2="132" y2="96"/><line x1="36" y1="76" x2="146" y2="76"/><line x1="36" y1="56" x2="146" y2="56"/><line x1="36" y1="36" x2="146" y2="36"/></g><line x1="36" y1="96" x2="152" y2="96" stroke="#1e293b" stroke-width="3.5"/><line x1="36" y1="96" x2="36" y2="14" stroke="#1e293b" stroke-width="3.5"/><circle cx="108" cy="56" r="6.5" fill="#ff477e"/><text x="26" y="109" font-size="11" font-family="sans-serif" font-weight="700" fill="#475569">0</text><text x="104" y="109" font-size="11" font-family="sans-serif" font-weight="700" fill="#0369a1">3</text><text x="22" y="60" font-size="11" font-family="sans-serif" font-weight="700" fill="#0369a1">2</text>'}
};
function renderQuestionVisual(q){
 if(!q.visual)return '';
 if(q.visual==='🧭')return '<figure class="question-visual compass-visual"><img src="compass.svg" width="164" height="148" alt="Rose des vents : N en haut, E à droite, S en bas et O à gauche."><figcaption>Rose des vents</figcaption></figure>';
 if(String(q.visual).startsWith('geo:')){const g=GEO_SVGS[q.visual.slice(4)];if(g)return `<div class="question-visual geo-visual"><svg viewBox="0 0 180 116" role="img" aria-label="${escapeHTML(g.alt)}">${g.svg}</svg></div>`}
 return q.visualAlt?`<div class="question-visual" role="img" aria-label="${escapeHTML(q.visualAlt)}">${escapeHTML(q.visual)}</div>`:`<div class="question-visual" aria-hidden="true">${escapeHTML(q.visual)}</div>`;
}
const STORAGE_KEY='archipel-explorateurs-v1';
const DIFFICULTY_ICONS={easy:'🌱',normal:'⛵',hard:'🚀'};
let state=migrateState(null);
try{const raw=localStorage.getItem(STORAGE_KEY);if(raw){const parsed=JSON.parse(raw);state=migrateState(parsed);if(parsed?.schemaVersion!==STATE_SCHEMA_VERSION)localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}}catch{}
let editingId=null,pendingSubject=null,pendingRewards=false,quiz=null,audioContext=null,toastTimeout,confirmingParentDeleteId=null;
const currentPlayer=()=>state.players.find(p=>p.id===state.currentId);
const getRecord=(p,subject,difficulty=p?.difficulty)=>p?.progress?.[`${subject}:${difficulty}`]||{stars:0,best:0,plays:0};
const starCount=p=>Object.values(p?.progress||{}).reduce((sum,r)=>sum+(Number.isFinite(r?.stars)?Math.max(0,Math.min(3,r.stars)):0),0);
function persist(){state.schemaVersion=STATE_SCHEMA_VERSION;state.updatedAt=new Date().toISOString();try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}catch{notify('Le navigateur ne peut pas sauvegarder ici. Tu peux quand même jouer.')}}
function saveActiveQuiz(){
 if(!quiz)return;
 const p=state.players.find(pl=>pl.id===quiz.playerId);if(!p)return;
 if(quiz.finished){delete p.activeQuiz;persist();return}
 p.activeQuiz={
  subjectId:quiz.subject.id,
  difficulty:quiz.difficulty,
  questions:quiz.questions,
  index:quiz.index,
  correct:quiz.correct,
  results:quiz.results.slice(),
  answered:quiz.answered,
  selectedAnswer:quiz.selectedAnswer??null,
  savedAt:new Date().toISOString()
 };
 persist();
}
function notify(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>$('toast').classList.remove('show'),3500)}
function stopVoice(){if('speechSynthesis'in window)window.speechSynthesis.cancel()}
function foxSVG(){return `<svg viewBox="0 0 120 130" aria-hidden="true"><ellipse cx="60" cy="119" rx="35" ry="7" fill="#fde68a"/><path d="M76 99q39 14 32-23c-6 15-18 5-23-2" fill="#f97316"/><path d="M99 90q12-4 9-14c-3 7-8 6-12 5" fill="#fff7ed"/><ellipse cx="61" cy="95" rx="25" ry="25" fill="#fb923c"/><ellipse cx="60" cy="98" rx="14" ry="18" fill="#fff7ed"/><path d="m30 41-4-34 28 20m35 13 4-33-27 18" fill="#f97316"/><path d="m33 30-2-15 15 13m37 2 4-15-15 13" fill="#ea580c"/><path d="M25 41q36-38 70 0l-8 29-27 17-27-17Z" fill="#fb923c"/><path d="M27 45q17 3 33 23 16-20 33-23l-7 24-26 17-26-17Z" fill="#fff7ed"/><path d="m54 67 12 0-6 8Z" fill="#312e81"/><ellipse cx="44" cy="50" rx="3.4" ry="4.5" fill="#1e1b3a"/><ellipse cx="76" cy="50" rx="3.4" ry="4.5" fill="#1e1b3a"/><circle cx="43" cy="49" r="1.2" fill="white"/><circle cx="75" cy="49" r="1.2" fill="white"/><ellipse cx="36" cy="61" rx="5.5" ry="2.8" fill="#fda4af"/><ellipse cx="83" cy="61" rx="5.5" ry="2.8" fill="#fda4af"/><path d="m49 78 11 7 13-7-6 12-10-2Z" fill="#10b981"/><path d="M41 112v9m38-9v9" stroke="#c2410c" stroke-width="9" stroke-linecap="round"/></svg>`}
function tree(x,y,scale=1,color='#22c55e',trunk='#a16207'){return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M0-9v28" stroke="${trunk}" stroke-width="5" stroke-linecap="round"/><path d="M-18 0 0-41 18 0Z" fill="${color}"/><path d="M-15-15 0-50 15-15Z" fill="${color}"/></g>`}
function roundTree(x,y,scale=1,color='#ff5da2'){return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M0-3v25" stroke="#a16207" stroke-width="5"/><path d="m0 8-9-10m9 3 10-13" stroke="#a16207" stroke-width="3"/><path d="M-19-13c-6-13 3-26 14-24 6-20 31-9 28 4 19 6 12 30-2 30-8 12-34 6-40-10" fill="${color}"/><circle cx="-13" cy="-23" r="3.5" fill="#fff" opacity=".45"/></g>`}
function ground(top='#65d457',side='#3eab3f'){return `<ellipse cx="125" cy="155" rx="98" ry="17" fill="#0c4a6e" opacity=".18"/><path d="M26 121 42 146 68 155 112 167 156 156 192 148 219 124 196 107 47 108Z" fill="${side}"/><path d="m49 140 8 12 18 6 12-7 15 11 12 5 14-10 18-1 12-9 19 5 15-11 17-7" stroke="#0f172a" stroke-width="2" opacity=".14" fill="none"/><path d="M29 115q-3-14 24-20l18-15 39-8 32 6 30 6 30 17q30 1 19 23l-27 14-46 7-33 5-37-7-32-7q-31 0-17-21Z" fill="${top}"/><path d="M49 125q18-10 37-7m75 16 23-5m-60 9 12-2" fill="none" stroke="white" opacity=".36" stroke-width="3" stroke-linecap="round"/>`}
function islandSVG(id){let art='',base='';
 if(id==='french'){base=ground('#65d457','#3ea342');art=`${roundTree(55,89,.9,'#ff4f9a')}${roundTree(185,86,1.1,'#ff7eb6')}${roundTree(166,111,.55,'#d91b6b')}<path d="M88 84q18-10 38 1 19-11 38-1v44q-21-10-38-1-20-9-38-1Z" fill="#e11d74"/><path d="M84 79q20-9 42 1 20-10 40-1v42q-18-10-40-1-22-9-42-1Z" fill="#fffdf5"/><path d="M126 81v40" stroke="#f9a8d4" stroke-width="2"/><path d="m93 91 23 1m-23 8 23 1m-23 8 23 1m19-9 20-4m-20 12 20-4" stroke="#f472b6" stroke-width="2.2"/><text x="137" y="93" font-family="Georgia,serif" font-weight="bold" font-size="17" fill="#d91b6b">A</text><g transform="rotate(-14 118 47)"><rect x="98" y="25" width="39" height="36" rx="9" fill="#ffe0ee" stroke="#ff4f9a" stroke-width="2"/><text x="107" y="50" font-family="Georgia,serif" font-size="25" font-weight="bold" fill="#c81e6b">a</text></g><path d="m71 110 5-10 3 7 6-3-1 12Z" fill="#22c55e"/><circle cx="182" cy="131" r="3.5" fill="#ff4f9a"/><circle cx="76" cy="137" r="3.5" fill="#ffbe0b"/>`}
 if(id==='math'){base=ground('#ffd147','#e59819');art=`<path d="m67 104 37-80 40 80Z" fill="#10b981"/><path d="m89 56 15-32 17 35-13-7-9 7Z" fill="#ffffff"/><path d="m116 112 39-65 42 65Z" fill="#34d399"/><path d="m143 68 12-21 14 22-12-5-7 7Z" fill="#ffffff"/>${tree(51,111,.55,'#16a34a')}<g transform="rotate(-6 95 111)"><rect x="78" y="80" width="62" height="42" rx="7" fill="#ff7b00"/><rect x="83" y="85" width="52" height="32" rx="4" fill="#fffbeb"/><path d="M88 95h43m-43 10h43" stroke="#f59e0b" stroke-width="2"/><path d="M95 90v11m8-11v11m14-11v11m-5 0v10m9-10v10m-18-10v10" stroke="#ff477e" stroke-width="5" stroke-linecap="round"/></g><g transform="rotate(9 166 48)"><rect x="149" y="24" width="30" height="33" rx="8" fill="#ffbe0b" stroke="#fff" stroke-width="2"/><text x="157" y="48" fill="#7c2d12" font-size="23" font-family="Arial" font-weight="bold">3</text></g><text x="61" y="63" fill="#ff477e" font-family="Arial" font-weight="bold" font-size="27">+</text><path d="m157 124 10 3m-51 7 8 2" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>`}
 if(id==='english'){base=ground('#34d399','#059669');art=`${roundTree(60,101,.85,'#10b981')}${tree(177,91,1,'#16a34a')}<path d="m115 116 7-67h26l8 67Z" fill="#fffdf4"/><path d="m120 63 29 8 2 15-33-9m-2 15 37 10 1 13-40-10" fill="#ef4444"/><path d="M119 48h33v10h-33Z" fill="#0284c7"/><path d="M123 37h24v13h-24Z" fill="#ffbe0b"/><path d="m118 38 17-16 17 16Z" fill="#dc2626"/><path d="M133 103h8v14h-8Z" fill="#1e293b"/><g><path d="M75 24h41q9 0 9 9v14q0 9-9 9H99l-10 8v-8H75q-9 0-9-9V33q0-9 9-9" fill="#ffffff" stroke="#10b981" stroke-width="2"/><text x="78" y="46" fill="#0b7a4b" font-family="Arial" font-weight="bold" font-size="18">Hi!</text></g><path d="m174 119 19 7 12-9-11-2Z" fill="#f59e0b"/><path d="M191 96v21h-15Z" fill="#ffffff"/><path d="m77 125 17-4" stroke="#047857" stroke-width="3" stroke-linecap="round"/>`}
 if(id==='history'){base=ground('#f6bd60','#d9822b');art=`<path d="M81 81h89v44H81Z" fill="#f59e0b"/><path d="M86 82h14v-9h16v10h15V72h16v11h18" fill="none" stroke="#b45309" stroke-width="2.5"/><rect x="65" y="61" width="29" height="64" rx="2" fill="#fbbf24"/><path d="m61 64 18-30 20 30Z" fill="#ef4444"/><rect x="157" y="61" width="29" height="64" rx="2" fill="#fbbf24"/><path d="m151 64 20-30 20 30Z" fill="#ef4444"/><path d="M103 126v-19a16 16 0 0 1 32 0v19Z" fill="#9a3412"/><path d="M107 126v-17a12 12 0 0 1 24 0v17" fill="#c2410c"/><path d="M120 111v15M74 82h9v15h-9m83-15h9v15h-9" fill="#7c2d12"/><path d="M79 35V18m92 17V18" stroke="#7c2d12" stroke-width="2.5"/><path d="m80 18 19 5-19 7m92-12 19 5-19 7" fill="#ff477e"/>${tree(46,116,.6,'#22c55e')}${roundTree(204,107,.65,'#fb923c')}<path d="m113 131-8 13h30l-9-13" fill="#fef3c7"/><circle cx="59" cy="138" r="3.5" fill="#ef4444"/>`}
 if(id==='science'){base=ground('#76e068','#45b548');art=`${roundTree(66,96,.9,'#a855f7')}${roundTree(186,105,.75,'#38bdf8')}<path d="M117 48v26l-26 43q-4 10 10 11h53q14-1 9-11l-27-43V48" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/><path d="m112 48 28 0" stroke="#6d28d9" stroke-width="5.5" stroke-linecap="round"/><path d="M110 91 97 115q-4 7 6 7h48q10-1 6-7l-14-24Z" fill="#8b5cf6"/><path d="m105 101 44 2" stroke="#e9d5ff" stroke-width="2.5"/><circle cx="121" cy="112" r="4.5" fill="#fde047"/><circle cx="139" cy="112" r="2.8" fill="#f0abfc"/><circle cx="125" cy="77" r="4.5" fill="#c084fc"/><circle cx="134" cy="33" r="5.5" fill="#ec4899"/><circle cx="119" cy="21" r="3.5" fill="#38bdf8"/><path d="M75 126v-14m0 7-8-4m8 1 7-8M170 131v-19m0 11 9-6" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/><circle cx="74" cy="110" r="6" fill="#ff477e"/><circle cx="176" cy="111" r="6" fill="#ffbe0b"/><path d="M49 130h17m-8-8v18" stroke="#8b5cf6" stroke-width="4" stroke-linecap="round"/>`}
 if(id==='geography'){base=ground('#4ade80','#16a34a');art=`${tree(53,99,.9,'#15803d')}${tree(188,109,.9,'#16a34a')}<path d="M125 93v26m-19 5h38" stroke="#b45309" stroke-width="7" stroke-linecap="round"/><path d="M141 33q29 17 11 49-16 24-43 8" fill="none" stroke="#f59e0b" stroke-width="4.5"/><circle cx="125" cy="60" r="33" fill="#0ea5e9"/><path d="m103 36 12 2 4 10-9 8 5 11-9 8-13-13 2-15m42-19 12 8 8 13-12 5-2 15-9 11-10-13 7-12-11-9 9-12m-9 41-8 8 1 7 17-5" fill="#84cc16"/><path d="M94 57q31 19 62 0m-30-29q-22 32 0 65m0-65q23 31 0 65" fill="none" stroke="#bae6fd" stroke-width="1.3" opacity=".55"/><path d="m63 128 17-24 19 24Z" fill="#ffbe0b"/><path d="m80 104 2 24h17Z" fill="#f97316"/><path d="m80 114-6 14h12Z" fill="#7c2d12"/><path d="M169 133v-26m-13 1h27l-3-12h-24Z" fill="#fb923c" stroke="#c2410c" stroke-width="2"/><path d="m161 102 12 0" stroke="#fff7ed" stroke-width="2.5"/>`}
 if(id==='problems'){base=ground('#a3e635','#65a30d');art=`${roundTree(54,96,.85,'#14b8a6')}${roundTree(192,99,.8,'#f43f5e')}<g transform="translate(124 72)"><path d="M-34 52V10h16a8 8 0 1 1 16 0h18v16a8 8 0 1 1 0 16v10Z" fill="#0d9488" stroke="#0f766e" stroke-width="2.5"/><path d="M-24 10v-32h22v12a8 8 0 1 0 16 0v-12h20v32H18a8 8 0 1 0-16 0Z" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/><circle cx="38" cy="-14" r="22" fill="#e0f2fe" stroke="#0f766e" stroke-width="6"/><path d="M53 2 69 18" stroke="#92400e" stroke-width="8" stroke-linecap="round"/><path d="M29-22a11 11 0 0 1 14-2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="-38" cy="-14" r="14" fill="#fde047" stroke="#f59e0b" stroke-width="2"/><path d="M-43-1h10m-8 4h6" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/><path d="M-38-36v-6m-16 8-4-4m36 4 4-4" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/><text x="-11" y="40" fill="#ffffff" font-family="Arial" font-weight="bold" font-size="22">?</text><text x="31" y="-6" fill="#0f766e" font-family="Arial" font-weight="bold" font-size="21">!</text></g><rect x="64" y="109" width="26" height="17" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2"/><path d="M64 115h26m-13-6v17" stroke="#fde047" stroke-width="2.5"/><circle cx="174" cy="131" r="4" fill="#fbbf24"/><circle cx="88" cy="136" r="3.5" fill="#14b8a6"/>`}
 return `<svg class="island-art" viewBox="0 0 250 180" aria-hidden="true">${base}${art}</svg>`;
}
function renderMap(){const p=currentPlayer();$('islands').innerHTML=SUBJECTS.map(s=>{const rec=getRecord(p,s.id);return `<button class="island" data-subject="${s.id}" style="--island-color:${s.color}" aria-label="Explorer ${s.name}, ${rec.stars} étoiles sur 3">${islandSVG(s.id)}<span class="island-label"><span class="subject-symbol">${s.symbol}</span>${s.name}</span><span class="island-stars" aria-hidden="true">${[1,2,3].map(n=>`<span class="${n<=rec.stars?'earned':''}">★</span>`).join('')}</span></button>`}).join('');document.querySelectorAll('[data-subject]').forEach(el=>el.addEventListener('click',()=>startAdventure(el.dataset.subject)))}
function renderResumeBanner(){
 const banner=$('resume-banner');if(!banner)return;
 const p=currentPlayer(),saved=sanitizeActiveQuiz(p?.activeQuiz);
 if(!p||!saved){banner.hidden=true;banner.innerHTML='';return}
 const subject=SUBJECTS.find(s=>s.id===saved.subjectId);
 if(!subject){banner.hidden=true;banner.innerHTML='';return}
 const step=Math.min(saved.index+1,saved.questions.length);
 banner.hidden=false;
 banner.innerHTML=`<div class="resume-copy"><span class="resume-icon" aria-hidden="true">${subject.symbol}</span><div><strong>Partie en pause · ${escapeHTML(subject.name)}</strong><span>${DIFFICULTIES[saved.difficulty]} · Défi ${step} / ${saved.questions.length}</span></div></div><div class="resume-actions"><button type="button" id="resume-saved-quiz" class="primary-button resume-button">Reprendre ma partie</button><button type="button" id="discard-saved-quiz" class="text-button">Abandonner</button></div>`;
 $('resume-saved-quiz').onclick=resumeSavedAdventure;
 $('discard-saved-quiz').onclick=()=>{delete p.activeQuiz;persist();renderPlayer();notify('La partie en pause a été retirée.')};
}
function renderPlayer(){const p=currentPlayer(),stars=starCount(p),maxStars=SUBJECTS.length*Object.keys(DIFFICULTIES).length*3,diff=p?.difficulty||'normal';$('header-name').textContent=p?p.name:'Mon profil';$('header-avatar').textContent=p?p.avatar:'🦊';$('welcome-title').textContent=p?`En route pour l’aventure, ${p.name} !`:'En route pour l’aventure !';$('difficulty-name').textContent=DIFFICULTIES[diff];if($('difficulty-icon'))$('difficulty-icon').textContent=DIFFICULTY_ICONS[diff]||'⛵';$('total-stars').textContent=`${stars} ✦`;$('treasure-fill').style.width=`${Math.min(100,stars/maxStars*100)}%`;const unlockedCount=typeof getUnlockedRewardGames==='function'?getUnlockedRewardGames(p,state.rewardsUnlockedAll).length:1;if($('rewards-count-badge'))$('rewards-count-badge').textContent=`${unlockedCount}/${REWARD_GAMES.length}`;const nextReward=typeof getNextLockedRewardGame==='function'?getNextLockedRewardGame(p,state.rewardsUnlockedAll):null;$('treasure-text').textContent=stars?(nextReward?`${stars} étoile${stars>1?'s':''} ! Encore ${nextReward.starsRequired-stars} ✦ pour « ${nextReward.name} ».`:`${stars} étoile${stars>1?'s':''} · Tous les mini-jeux sont débloqués !`):'Ta première étoile t’attend ! 1 mini-jeu cadeau t’attend déjà.';$('sound').setAttribute('aria-pressed',String(state.sound));$('sound').setAttribute('aria-label',state.sound?'Désactiver les sons':'Activer les sons');$('sound').querySelector('.sound-off').hidden=state.sound;renderResumeBanner();renderMap();if(typeof syncCompanion==='function')syncCompanion()}
function removePlayerProfile(playerId){
 const result=deletePlayerProfile(state,playerId);
 if(!result.removed)return null;
 state=result.state;
 if(quiz&&quiz.playerId===playerId){
  stopVoice();
  if($('quit-dialog').open)$('quit-dialog').close();
  if($('quiz-dialog').open)$('quiz-dialog').close();
  quiz=null;
 }
 persist();
 renderPlayer();
 return result.removed;
}
function renderDeleteProfileArea(){
 const area=$('delete-profile-area'),btn=$('delete-profile-button'),box=$('delete-profile-confirm'),msg=$('delete-profile-message');
 if(!area||!btn||!box||!msg)return;
 const p=state.players.find(pl=>pl.id===editingId);
 box.hidden=true;
 if(!p){area.hidden=true;return}
 area.hidden=false;
 btn.hidden=false;
 btn.textContent=`Supprimer le profil de ${p.name}`;
 const stars=starCount(p),runs=p.runs||0;
 msg.textContent=stars||runs?`Supprimer le profil de ${p.name} et toute sa progression (${stars} étoile${stars>1?'s':''}, ${runs} partie${runs>1?'s':''}) ? Cette action est définitive.`:`Supprimer le profil de ${p.name} de cet appareil ? Cette action est définitive.`;
}
function openProfile(){editingId=currentPlayer()?.id||null;fillProfile(currentPlayer());renderSavedPlayers();$('profile-dialog').showModal()}
function fillProfile(p){$('player-name').value=p?.name||'';const avatarInput=document.querySelector(`#profile-form input[name="avatar"][value="${p?.avatar||'🦊'}"]`);if(avatarInput)avatarInput.checked=true;const diffInput=document.querySelector(`#profile-form input[name="difficulty"][value="${p?.difficulty||'normal'}"]`);if(diffInput)diffInput.checked=true}
function renderSavedPlayers(){const container=$('saved-players');container.innerHTML=state.players.length?`<div class="saved-players">${state.players.map(p=>`<button type="button" class="player-switch ${editingId===p.id?'active':''}" data-player="${escapeHTML(p.id)}">${p.avatar} ${escapeHTML(p.name)}</button>`).join('')}<button type="button" class="player-switch" id="new-player">＋ Nouveau</button></div>`:'';container.querySelectorAll('[data-player]').forEach(b=>b.onclick=()=>{editingId=b.dataset.player;fillProfile(state.players.find(p=>p.id===editingId));renderSavedPlayers()});if($('new-player'))$('new-player').onclick=()=>{editingId=null;fillProfile(null);renderSavedPlayers();$('player-name').focus()};renderDeleteProfileArea()}
$('profile-form').addEventListener('submit',e=>{e.preventDefault();const name=$('player-name').value.trim().replace(/\s+/g,' ').slice(0,24);if(!name){$('player-name').setCustomValidity('Écris ton prénom pour commencer.');$('player-name').reportValidity();return}const data=new FormData(e.currentTarget),now=new Date().toISOString();let p=state.players.find(p=>p.id===editingId);if(!p){p={id:globalThis.crypto?.randomUUID?.()||`p${Date.now()}${Math.random().toString(36).slice(2)}`,name,progress:{},rewards:{},runs:0,recentQuestions:{},createdAt:now,updatedAt:now};state.players.push(p)}p.name=name;p.avatar=data.get('avatar');p.difficulty=data.get('difficulty');p.updatedAt=now;state.currentId=p.id;persist();renderPlayer();const goRewards=pendingRewards;pendingRewards=false;$('profile-dialog').close();notify(`Bienvenue dans ton aventure, ${name} !`);if(pendingSubject){const subject=pendingSubject;pendingSubject=null;startAdventure(subject)}else if(goRewards&&typeof openRewards==='function'){openRewards()}});
$('delete-profile-button')?.addEventListener('click',()=>{$('delete-profile-button').hidden=true;$('delete-profile-confirm').hidden=false;$('delete-profile-no').focus()});
$('delete-profile-no')?.addEventListener('click',()=>{$('delete-profile-confirm').hidden=true;$('delete-profile-button').hidden=false;$('delete-profile-button').focus()});
$('delete-profile-yes')?.addEventListener('click',()=>{
 const removed=removePlayerProfile(editingId);
 if(!removed)return;
 editingId=currentPlayer()?.id||null;
 fillProfile(currentPlayer());
 renderSavedPlayers();
 notify(`Le profil de ${removed.name} a été supprimé.`);
 if(!editingId)$('player-name').focus();
 else document.querySelector('#saved-players .player-switch.active')?.focus();
});
$('player-name').addEventListener('input',()=> $('player-name').setCustomValidity(''));
$('profile-dialog').addEventListener('close',()=>{pendingSubject=null;pendingRewards=false;if($('delete-profile-confirm'))$('delete-profile-confirm').hidden=true});
function openQuizDialog(subject){
 const dlg=$('quiz-dialog');
 dlg.style.setProperty('--quiz-color',subject.color);
 dlg.style.setProperty('--quiz-accent',subject.accent||subject.color);
 dlg.style.setProperty('--quiz-bg',subject.bg);
 if(!dlg.open)dlg.showModal();
}
function resumeSavedAdventure(){
 const p=currentPlayer();if(!p){openProfile();return}
 const saved=sanitizeActiveQuiz(p.activeQuiz);
 if(!saved){delete p.activeQuiz;persist();renderPlayer();return}
 const subject=SUBJECTS.find(s=>s.id===saved.subjectId);
 if(!subject){delete p.activeQuiz;persist();renderPlayer();return}
 stopVoice();if($('journal-dialog').open)$('journal-dialog').close();
 quiz={subject,difficulty:saved.difficulty,playerId:p.id,playerName:p.name,avatar:p.avatar,questions:saved.questions,index:saved.index,correct:saved.correct,results:saved.results.slice(),answered:false,selectedAnswer:null,finished:false,hintOpen:false,quitting:false};
 openQuizDialog(subject);
 if(saved.answered&&saved.index===saved.questions.length-1){finishQuiz();return}
 renderQuestion();
 if(saved.selectedAnswer!==null){
  const q=quiz.questions[quiz.index];
  if(q.type==='choice')selectAnswer(saved.selectedAnswer);
  else if($('numeric-answer')){$('numeric-answer').value=saved.selectedAnswer;quiz.selectedAnswer=saved.selectedAnswer;$('confirm-answer').disabled=!/^\d+$/.test(saved.selectedAnswer)}
 }
}
function startAdventure(subjectId){
 if(!currentPlayer()){pendingSubject=subjectId;openProfile();return}
 const p=currentPlayer();
 if(p.activeQuiz&&p.activeQuiz.subjectId===subjectId&&p.activeQuiz.difficulty===p.difficulty){resumeSavedAdventure();return}
 stopVoice();if($('journal-dialog').open)$('journal-dialog').close();
 quiz={subject:SUBJECTS.find(s=>s.id===subjectId),difficulty:p.difficulty,playerId:p.id,playerName:p.name,avatar:p.avatar,questions:getQuestions(subjectId,p.difficulty,p.recentQuestions?.[`${subjectId}:${p.difficulty}`]),index:0,correct:0,results:[],answered:false,selectedAnswer:null,finished:false,hintOpen:false,quitting:false};
 p.recentQuestions=p.recentQuestions&&typeof p.recentQuestions==='object'&&!Array.isArray(p.recentQuestions)?p.recentQuestions:{};
 p.recentQuestions[`${subjectId}:${p.difficulty}`]=quiz.questions.map(q=>q.prompt);
 saveActiveQuiz();
 openQuizDialog(quiz.subject);
 renderQuestion();
}
function renderProgressSteps(){
 const total=quiz.questions.length;
 return Array.from({length:total},(_,i)=>{
  const res=quiz.results[i];
  const cls=res==='good'?'done-good':res==='try'?'done-try':i===quiz.index?'current':'';
  return `<span class="quiz-step ${cls}" aria-hidden="true"></span>`;
 }).join('');
}
function renderQuestion(){
 stopVoice();quiz.answered=false;quiz.selectedAnswer=null;quiz.hintOpen=false;quiz.quitting=false;
 const q=quiz.questions[quiz.index],total=quiz.questions.length;
 const companionInfo=(typeof COMPANIONS!=='undefined'&&COMPANIONS[quiz.avatar])||{name:'Milo'};
 $('quiz-content').innerHTML=`<div class="quiz-top"><span class="quiz-subject"><span>${quiz.subject.symbol}</span>${quiz.subject.title}</span><div class="quiz-tools">${themeToggleMarkup()}<button class="quiz-exit" id="quit-quiz">Quitter</button></div></div><div class="quiz-progress-row"><div class="quiz-bar" role="progressbar" aria-label="Questions terminées" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${quiz.results.length}">${renderProgressSteps()}</div><span class="quiz-count">Défi ${quiz.index+1} / ${total}</span></div><div class="quiz-main"><div class="quiz-greeting"><span>${quiz.avatar} À toi de jouer, ${escapeHTML(quiz.playerName)} !</span><button id="read-question" class="read-button">🔊 Écouter</button></div>${q.bonus?'<span class="bonus-tag">✦ Bonus · Découverte du monde</span>':''}${renderQuestionVisual(q)}<h2 class="question-text" id="quiz-title" tabindex="-1">${escapeHTML(q.prompt)}${q.type==='number'&&q.prompt==='Combien cela fait-il ?'?`<span class="sr-only"> ${escapeHTML(q.visual)}</span>`:''}</h2>${q.type==='choice'?`<div class="answers" role="group" aria-label="Choisis une réponse avant de confirmer">${q.options.map((v,i)=>`<button type="button" class="answer" data-answer="${i}" aria-pressed="false"><span class="answer-index">${i+1}</span><span>${escapeHTML(v)}</span></button>`).join('')}</div><div class="answer-confirmation"><p id="selection-note" class="selection-note" aria-live="polite">Choisis une réponse, puis confirme ton choix.</p><button id="confirm-answer" class="primary-button" type="button" disabled>Confirmer ma réponse</button></div>`:`<form id="numeric-form" class="numeric-form"><label class="sr-only" for="numeric-answer">Ta réponse en chiffres</label><input id="numeric-answer" type="text" inputmode="numeric" pattern="[0-9]+" maxlength="6" placeholder="Ta réponse" autocomplete="off" required><button id="confirm-answer" class="primary-button" type="submit" disabled>Confirmer ma réponse</button></form><p class="numeric-tip">✏️ Astuce : tu peux utiliser une feuille brouillon pour calculer !</p>`}<button id="hint-button" class="hint-button">💡 Demander un indice à ${escapeHTML(companionInfo.name)}</button><div id="hint-area"></div><div id="feedback-area" aria-live="polite"></div></div>`;
 $('quit-quiz').onclick=confirmQuit;$('read-question').onclick=readQuestion;
 $('hint-button').onclick=()=>{quiz.hintOpen=!quiz.hintOpen;$('hint-area').innerHTML=quiz.hintOpen?`<div class="hint-box">${escapeHTML(q.hint)}</div>`:'';$('hint-button').textContent=quiz.hintOpen?'Masquer l’indice':`💡 Demander un indice à ${companionInfo.name}`};
 if(q.type==='choice'){
  document.querySelectorAll('[data-answer]').forEach(button=>button.onclick=()=>selectAnswer(q.options[Number(button.dataset.answer)]));
  $('confirm-answer').onclick=()=>{if(quiz.selectedAnswer!==null)submitAnswer(quiz.selectedAnswer)};
 }else{
  $('numeric-answer').oninput=()=>{const raw=$('numeric-answer').value.trim();$('confirm-answer').disabled=!/^\d+$/.test(raw);quiz.selectedAnswer=/^\d+$/.test(raw)?raw:null;saveActiveQuiz()};
  $('numeric-form').onsubmit=event=>{event.preventDefault();const raw=$('numeric-answer').value.trim();if(/^\d+$/.test(raw))submitAnswer(Number(raw))};
 }
 $('quiz-title').focus({preventScroll:true});$('quiz-content').querySelector('.quiz-main').scrollTop=0;
}
function selectAnswer(value){
 if(!quiz||quiz.answered||quiz.finished||quiz.quitting)return;
 quiz.selectedAnswer=value;
 document.querySelectorAll('[data-answer]').forEach(button=>{const selected=quiz.questions[quiz.index].options[Number(button.dataset.answer)]===value;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected))});
 $('selection-note').textContent=`Ton choix : ${value}. Tu peux le changer avant de confirmer.`;
 $('confirm-answer').disabled=false;
 saveActiveQuiz();
}
function submitAnswer(value){
 if(!quiz||quiz.answered||quiz.finished||quiz.quitting)return;
 quiz.answered=true;
 const q=quiz.questions[quiz.index],correct=String(value)===String(q.answer),total=quiz.questions.length;
 quiz.results[quiz.index]=correct?'good':'try';
 if(correct){quiz.correct++;playTone(true)}else playTone(false);
 saveActiveQuiz();
 document.querySelectorAll('.answer').forEach(button=>{const answer=q.options[Number(button.dataset.answer)];button.disabled=true;if(answer===q.answer)button.classList.add('correct');else if(answer===value)button.classList.add('incorrect')});
 if($('numeric-form'))Array.from($('numeric-form').elements).forEach(element=>element.disabled=true);
 $('confirm-answer').disabled=true;$('confirm-answer').hidden=true;
 if($('selection-note'))$('selection-note').hidden=true;
 $('hint-button').hidden=true;
 const progress=$('quiz-content').querySelector('[role=progressbar]');progress.setAttribute('aria-valuenow',String(quiz.results.length));progress.innerHTML=renderProgressSteps();
 $('feedback-area').innerHTML=`<div class="feedback ${correct?'':'gentle'}"><h3>${correct?`${quiz.avatar} Bravo, ${escapeHTML(quiz.playerName)} !`:`${quiz.avatar} On apprend ensemble !`}</h3><p>${!correct?`La bonne réponse : <strong>${escapeHTML(q.answer)}</strong>.<br>`:''}${escapeHTML(q.explanation)}</p><button id="next-question" class="primary-button">${quiz.index===total-1?'Découvrir mon trésor ✨':'Continuer l’exploration →'}</button></div>`;
 $('next-question').onclick=()=>{if(quiz.index<total-1){quiz.index++;quiz.answered=false;quiz.selectedAnswer=null;saveActiveQuiz();renderQuestion()}else finishQuiz()};
 $('next-question').focus({preventScroll:true});$('feedback-area').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest'});
}
function finishQuiz(){if(quiz.finished)return;stopVoice();quiz.finished=true;const p=state.players.find(p=>p.id===quiz.playerId),beforeStars=starCount(p),stars=starsForScore(quiz.correct);if(p){delete p.activeQuiz;recordGame(p,quiz.subject.id,quiz.difficulty,quiz.correct);persist()}const afterStars=starCount(p),newlyUnlocked=!state.rewardsUnlockedAll&&typeof getNewlyUnlockedRewardGames==='function'?getNewlyUnlockedRewardGames(beforeStars,afterStars):[];renderPlayer();const unlockHtml=newlyUnlocked.length?`<div class="result-reward-unlock"><strong>🎁 Nouveau${newlyUnlocked.length>1?'x':''} mini-jeu${newlyUnlocked.length>1?'x':''} débloqué${newlyUnlocked.length>1?'s':''} !</strong><span>${newlyUnlocked.map(g=>`${g.icon} ${escapeHTML(g.name)}`).join(' · ')}</span></div>`:'';$('quiz-content').innerHTML=`<div class="result"><div class="result-mascot"><span class="result-avatar" aria-hidden="true">${quiz.avatar}</span></div><span class="dialog-kicker">UNE NOUVELLE ÎLE EXPLORÉE</span><h2 id="quiz-title" tabindex="-1">${quiz.correct/quiz.questions.length>=.6?'Super travail':'Merci pour ta curiosité'}, ${escapeHTML(quiz.playerName)} !</h2><div class="result-stars" aria-label="${stars} étoiles sur 3">${[1,2,3].map(i=>`<span style="color:${i<=stars?'#ffbe0b':'#cbd5e1'}">★</span>`).join('')}</div><p>${quiz.correct/quiz.questions.length>=.6?escapeHTML(quiz.subject.cheer):'Chaque essai te fait progresser. Ton compagnon est prêt à réessayer avec toi !'}<br>Ta meilleure récolte reste dans ton carnet.</p><div class="result-score">${quiz.correct} / ${quiz.questions.length} bonnes réponses · ${DIFFICULTIES[quiz.difficulty]}</div>${unlockHtml}<div class="result-actions"><button id="back-map" class="primary-button">Retrouver ma carte</button><button id="open-rewards-after-quiz" class="rewards-action-button">🎁 ${newlyUnlocked.length?`Essayer ${escapeHTML(newlyUnlocked[0].name)}`:'Zone récompenses'}</button><button id="play-again" class="secondary-button">Rejouer cette île</button></div></div>`;$('back-map').onclick=closeQuiz;$('play-again').onclick=()=>startAdventure(quiz.subject.id);$('open-rewards-after-quiz').onclick=()=>{const targetGame=newlyUnlocked[0]?.id||null;closeQuiz();if(typeof openRewards==='function')openRewards(targetGame)};$('quiz-title').focus({preventScroll:true});if(stars>0)confetti();playTone(true)}
function closeQuiz(){stopVoice();const paused=quiz&&!quiz.finished;if(paused)saveActiveQuiz();if($('quit-dialog').open)$('quit-dialog').close();$('quiz-dialog').close();quiz=null;if(paused)renderPlayer()}
function resumeQuiz(){if(!quiz)return;quiz.quitting=false;$('quit-dialog').close()}
function confirmQuit(){stopVoice();if(quiz.finished){closeQuiz();return}if(quiz.quitting)return;quiz.quitting=true;$('resume-quiz').onclick=resumeQuiz;$('confirm-quit').onclick=closeQuiz;$('quit-dialog').showModal()}
$('quit-dialog').addEventListener('cancel',event=>{event.preventDefault();resumeQuiz()});
$('quiz-dialog').addEventListener('cancel',e=>{e.preventDefault();if(quiz?.quitting){$('resume-quiz').click()}else if(quiz)confirmQuit()});
function openJournal(){const p=currentPlayer();if(!p){openProfile();return}const visited=SUBJECTS.filter(s=>Object.entries(p.progress).some(([key,r])=>key.startsWith(`${s.id}:`)&&r.plays>0)).length;$('journal-title').textContent=`Le carnet de ${p.name}`;$('journal-intro').textContent=`${p.avatar} Chaque petite découverte compte. Voici tes trésors au niveau ${DIFFICULTIES[p.difficulty]}.`;$('journal-content').innerHTML=`<div class="journal-summary"><div><strong>${starCount(p)} ✦</strong><small>étoiles au total</small></div><div><strong>${visited} / ${SUBJECTS.length}</strong><small>îles explorées</small></div><div><strong>${p.runs||0}</strong><small>parties terminées</small></div></div>${SUBJECTS.map(s=>{const r=getRecord(p,s.id);return `<div class="journal-item"><div class="journal-icon" style="--subject-bg:${s.bg};--subject-color:${s.color}">${s.symbol}</div><div><h3>${s.name} <span style="color:#f59e0b">${'★'.repeat(r.stars||0)}</span></h3><p>${r.plays?`Meilleur résultat : ${r.best}/${r.total||5} · ${r.plays} exploration${r.plays>1?'s':''}`:'Une île à découvrir'}</p></div><button class="journal-play" data-journal-subject="${s.id}">Explorer</button></div>`}).join('')}`;document.querySelectorAll('[data-journal-subject]').forEach(b=>b.onclick=()=>startAdventure(b.dataset.journalSubject));$('journal-dialog').showModal()}
function cleanSpeechText(text){return String(text).replace(/_{2,}/g,'... ').replace(/\+/g,' plus ').replace(/−/g,' moins ').replace(/×/g,' fois ').replace(/÷/g,' divisé par ')}
function speakSegment(text,lang,voices){const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=.85;const prefix=lang.slice(0,2);const voice=voices.find(v=>v.lang===lang)||voices.find(v=>v.lang.startsWith(prefix));if(voice)u.voice=voice;u.onerror=()=>notify('La voix n’est pas disponible pour le moment.');window.speechSynthesis.speak(u)}
function readQuestion(){
 if(!('speechSynthesis'in window)){notify('La lecture vocale n’est pas disponible dans ce navigateur.');return}
 stopVoice();
 const q=quiz.questions[quiz.index],voices=window.speechSynthesis.getVoices();
 const promptText=cleanSpeechText(q.prompt)+(q.type==='number'&&q.prompt==='Combien cela fait-il ?'?`. ${cleanSpeechText(q.visual)}`:'');
 if(quiz.subject.id==='english'&&/«[^»]+»/.test(promptText)){
  const parts=promptText.split(/(«[^»]+»)/g).filter(Boolean);
  parts.forEach(part=>{
   if(part.startsWith('«')&&part.endsWith('»'))speakSegment(part.slice(1,-1),'en-CA',voices);
   else if(part.trim())speakSegment(part,'fr-CA',voices);
  });
 }else{
  speakSegment(promptText,'fr-CA',voices);
 }
 (q.options||[]).forEach((x,i)=>{
  const looksEnglish=quiz.subject.id==='english'&&/^[A-Za-z0-9 ’'.,!?-]+$/.test(x)&&!/[éèêëàâçîïôùûüœ]/i.test(x);
  if(looksEnglish){speakSegment(`Réponse ${i+1}.`,'fr-CA',voices);speakSegment(x,'en-CA',voices)}
  else speakSegment(`Réponse ${i+1}. ${cleanSpeechText(x)}`,'fr-CA',voices);
 });
}
function playNote(freq,duration=.22,type='triangle',volume=.055){if(!state.sound)return;try{audioContext=audioContext||new(window.AudioContext||window.webkitAudioContext)();audioContext.resume();const t=audioContext.currentTime,osc=audioContext.createOscillator(),g=audioContext.createGain();osc.type=type;osc.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+duration);osc.connect(g);g.connect(audioContext.destination);osc.start(t);osc.stop(t+duration+.02)}catch{}}
function playTone(success){if(!state.sound)return;try{audioContext=audioContext||new(window.AudioContext||window.webkitAudioContext)();audioContext.resume();const t=audioContext.currentTime;const notes=success?[523.25,659.25,783.99,1046.5]:[392,329.63];notes.forEach((freq,i)=>{const d=i*(success?.09:.14),osc=audioContext.createOscillator(),g=audioContext.createGain();osc.type=success?'triangle':'sine';osc.frequency.value=freq;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(success?.055:.04,t+d+.02);g.gain.exponentialRampToValueAtTime(.001,t+d+.26);osc.connect(g);g.connect(audioContext.destination);osc.start(t+d);osc.stop(t+d+.28)})}catch{}}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const colors=['#ff477e','#ffbe0b','#0ea5e9','#10b981','#8b5cf6','#ff6b35'];$('confetti').innerHTML=Array.from({length:70},(_,i)=>`<i class="confetti-piece" style="left:${Math.random()*100}%;background:${colors[i%colors.length]};animation-delay:${Math.random()*.6}s;animation-duration:${2+Math.random()}s;rotate:${Math.random()*180}deg"></i>`).join('');setTimeout(()=>$('confetti').replaceChildren(),3800)}
$('surprise').onclick=()=>startAdventure(shuffle(SUBJECTS)[0].id);
$('profile-button').onclick=openProfile;$('difficulty-button').onclick=openProfile;
$('journal-nav').onclick=openJournal;$('treasure-open').onclick=openJournal;
$('rewards-nav')?.addEventListener('click',()=>{if(typeof openRewards==='function')openRewards()});
$('rewards-open')?.addEventListener('click',()=>{if(typeof openRewards==='function')openRewards()});
$('parents-unlock-rewards')?.addEventListener('change',e=>{state.rewardsUnlockedAll=Boolean(e.target.checked);persist();renderPlayer();notify(state.rewardsUnlockedAll?'Mode découverte activé : les 10 mini-jeux sont débloqués !':'Les mini-jeux se débloquent maintenant au fil des étoiles.')});
$('buddy-card').onclick=()=>{if(!currentPlayer())openProfile();else if(typeof openCompanion==='function')openCompanion()};
$('map-nav').onclick=()=>{document.querySelector('main').scrollIntoView({behavior:'smooth'});$('map-title').setAttribute('tabindex','-1');$('map-title').focus({preventScroll:true})};
function setBackupStatus(message,isError=false){
 const el=$('backup-status');if(!el)return;
 el.textContent=message;el.classList.toggle('error',isError);el.hidden=!message;
}
function renderParentsProfiles(){
 const panel=$('parents-profiles-panel'),list=$('parents-profiles-list');
 if(!panel||!list)return;
 if(!state.players.length){
  confirmingParentDeleteId=null;
  panel.hidden=true;
  list.innerHTML='';
  $('erase-progress').hidden=true;
  $('erase-confirm').hidden=true;
  return;
 }
 panel.hidden=false;
 if($('erase-confirm').hidden)$('erase-progress').hidden=false;
 list.innerHTML=state.players.map(p=>{
  const stars=starCount(p),runs=p.runs||0,isCurrent=p.id===state.currentId,confirming=confirmingParentDeleteId===p.id;
  return `<div class="parent-profile-row ${confirming?'confirming':''}"><div class="parent-profile-info"><span class="parent-profile-avatar" aria-hidden="true">${p.avatar}</span><div><strong>${escapeHTML(p.name)}${isCurrent?' <span class="parent-profile-badge">actif</span>':''}</strong><small>${stars} ✦ · ${runs} partie${runs>1?'s':''}</small></div></div><div class="parent-profile-actions">${confirming?`<button type="button" class="danger-button parent-confirm-yes" data-parent-confirm="${escapeHTML(p.id)}">Confirmer</button><button type="button" class="secondary-button parent-confirm-no" data-parent-cancel="${escapeHTML(p.id)}">Annuler</button>`:`<button type="button" class="text-button danger" data-parent-delete="${escapeHTML(p.id)}" aria-label="Supprimer le profil de ${escapeHTML(p.name)}">Supprimer</button>`}</div></div>`;
 }).join('');
 list.querySelectorAll('[data-parent-delete]').forEach(btn=>btn.onclick=()=>{
  confirmingParentDeleteId=btn.dataset.parentDelete;
  $('erase-confirm').hidden=true;
  renderParentsProfiles();
  list.querySelector('[data-parent-cancel]')?.focus();
 });
 list.querySelectorAll('[data-parent-cancel]').forEach(btn=>btn.onclick=()=>{
  const id=btn.dataset.parentCancel;
  confirmingParentDeleteId=null;
  renderParentsProfiles();
  Array.from(list.querySelectorAll('[data-parent-delete]')).find(el=>el.dataset.parentDelete===id)?.focus();
 });
 list.querySelectorAll('[data-parent-confirm]').forEach(btn=>btn.onclick=()=>{
  const removed=removePlayerProfile(btn.dataset.parentConfirm);
  confirmingParentDeleteId=null;
  renderParentsProfiles();
  if(removed)notify(`Le profil de ${removed.name} a été supprimé.`);
 });
}
$('parents-button').onclick=()=>{confirmingParentDeleteId=null;$('erase-confirm').hidden=true;$('erase-progress').hidden=!state.players.length;if($('parents-unlock-rewards'))$('parents-unlock-rewards').checked=Boolean(state.rewardsUnlockedAll);setBackupStatus('');renderParentsProfiles();const ver=document.querySelector('meta[name="app-version"]')?.content;if($('app-version')&&ver)$('app-version').textContent=ver;$('parents-dialog').showModal()};
$('export-progress')?.addEventListener('click',()=>{
 if(!state.players.length){setBackupStatus('Aucun profil à exporter pour le moment.',true);return}
 try{
  const payload=createBackupPayload(state);
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;a.download=`archipel-sauvegarde-${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  const msg=`Sauvegarde exportée (${state.players.length} profil${state.players.length>1?'s':''}).`;
  setBackupStatus(msg);notify(msg);
 }catch{setBackupStatus('Impossible de créer le fichier de sauvegarde ici.',true)}
});
$('import-progress')?.addEventListener('click',()=>$('import-file')?.click());
$('import-file')?.addEventListener('change',async event=>{
 const file=event.target.files?.[0];event.target.value='';
 if(!file)return;
 try{
  const text=await file.text();
  const parsed=JSON.parse(text);
  const result=mergeStates(state,parsed);
  if(!result.totalImported){setBackupStatus('Ce fichier ne contient aucun profil à importer.',true);return}
  state=result.state;persist();renderPlayer();renderParentsProfiles();
  const parts=[];
  if(result.added)parts.push(`${result.added} profil${result.added>1?'s':''} ajouté${result.added>1?'s':''}`);
  if(result.updated)parts.push(`${result.updated} profil${result.updated>1?'s':''} fusionné${result.updated>1?'s':''}`);
  const msg=`Importation réussie : ${parts.join(' et ')}.`;
  setBackupStatus(msg);notify(msg);
 }catch(err){setBackupStatus(err?.message||'Impossible de lire ce fichier de sauvegarde.',true)}
});
$('sound').onclick=()=>{state.sound=!state.sound;persist();renderPlayer();playTone(true);if(!state.sound)stopVoice()};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('erase-progress').onclick=()=>{confirmingParentDeleteId=null;$('erase-confirm').hidden=false;$('erase-progress').hidden=true;renderParentsProfiles();$('erase-no').focus()};$('erase-no').onclick=()=>{$('erase-confirm').hidden=true;$('erase-progress').hidden=!state.players.length;$('erase-progress').focus()};$('erase-yes').onclick=()=>{state.players=[];state.currentId=null;confirmingParentDeleteId=null;persist();renderPlayer();renderParentsProfiles();$('parents-dialog').close();notify('Les profils et les résultats de cet appareil ont été effacés.')};
document.addEventListener('keydown',e=>{
 if(!$('quiz-dialog').open||!quiz||quiz.finished||quiz.quitting||/input|textarea/i.test(document.activeElement?.tagName))return;
 if(!quiz.answered&&quiz.questions[quiz.index].type==='choice'){
  const index=Number(e.key)-1;
  if(index>=0&&index<4){e.preventDefault();document.querySelector(`[data-answer="${index}"]`)?.click();return}
  if(e.key==='Enter'&&quiz.selectedAnswer!==null&&document.activeElement?.id!=='confirm-answer'){e.preventDefault();$('confirm-answer')?.click()}
 }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice()});
$('buddy').innerHTML=foxSVG();renderPlayer();
