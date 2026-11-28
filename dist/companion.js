/* Le widget rejoint le dialogue actif pour rester utilisable dans la couche modale. */
const companion=document.createElement('aside');
companion.id='floating-companion';companion.className='companion';companion.hidden=true;companion.dataset.expanded='false';
companion.innerHTML=`<section id="companion-panel" class="companion-panel" aria-labelledby="companion-title" hidden>
 <div class="companion-header"><span class="companion-portrait" aria-hidden="true"></span><div><span class="companion-eyebrow">TON COUP DE PATTE</span><h3 id="companion-title" tabindex="-1"></h3></div><button type="button" id="companion-close" class="companion-close" aria-label="Fermer l’aide">×</button></div>
 <div class="companion-scroll"><div id="companion-context" class="companion-context"></div><div id="companion-response" class="companion-response" aria-live="polite" aria-atomic="true"></div><div id="companion-actions" class="companion-actions" aria-label="Choisir une aide"></div></div>
 <div class="companion-bottom"><span>Aide guidée · À ton rythme</span><button type="button" id="companion-read" class="companion-read">🔊 Écouter l’aide</button></div>
 </section><span class="companion-tooltip">Un coup de patte ?</span><button type="button" id="companion-launcher" class="companion-launcher" aria-controls="companion-panel" aria-expanded="false"><span class="companion-face" aria-hidden="true"></span><span class="companion-question-mark" aria-hidden="true">?</span></button>`;
document.body.appendChild(companion);
let companionOpen=false,companionAction=null,companionIdentity='',companionPhase='';
function companionContext(){const p=currentPlayer(),active=quiz&&$('quiz-dialog').open?quiz:null;return{player:p,quiz:active,question:active?.questions[active.index],avatar:active?.avatar||p?.avatar||'🦊',name:active?.playerName||p?.name||'',subject:active?.subject.id}}
function companionMessage(mode,context){
 const {quiz:active,question:q,name,subject}=context;
 if(!q){
  if(mode==='play')return{title:'Une île, dix petits défis',text:`${name}, choisis une île sur la carte. Lis une question, prends le temps de réfléchir, puis choisis une réponse et confirme ton choix. Je suis là si tu bloques !`};
  if(mode==='stars')return{title:'Tes découvertes deviennent des étoiles',text:'Une partie donne une étoile pour 1 à 5 bonnes réponses, deux étoiles pour 6 à 9 et trois étoiles pour 10. Ton carnet garde ta meilleure récolte pour chaque île et chaque difficulté.'};
  if(mode==='resources')return{title:'De belles pistes pour apprendre',text:'Choisis une matière pour explorer ses ressources. Dans une partie, je te proposerai des références liées au défi.',resources:Object.values(LEARNING_RESOURCES).flat()};
  return{title:`Bonjour, ${name} !`,text:'Je suis ton compagnon d’exploration. Choisis une île et je pourrai t’expliquer les consignes, te donner un indice ou te montrer un exemple. Tu peux avancer à ton rythme.'};
 }
 const help=getQuestionSupport(q,subject);
 if(mode==='rephrase')return{title:'La question, autrement',text:help.rephrase};
 if(mode==='hint')return{title:'Un petit indice pour avancer',text:help.hint};
 if(mode==='example')return{title:help.conceptLabel||'On essaie avec un exemple',text:help.example};
 if(mode==='resources')return{title:'Pour aller un peu plus loin',text:help.generalResources?'Voici un portail de cette matière. Cherche la notion avec un adulte au besoin. Le lien s’ouvre dans un nouvel onglet.':'Voici une leçon liée à cette notion. Le lien s’ouvre dans un nouvel onglet.',resources:help.resources};
 if(mode==='explain'&&(active.answered||active.finished))return{title:'Comprenons la réponse',text:help.explanation,answer:String(q.answer)};
 return{title:`On réfléchit ensemble, ${name} ?`,text:active.answered?'Tu as essayé ! On peut maintenant revoir le raisonnement ou explorer une référence.':'Une consigne te mélange ? Je peux la dire autrement, te donner un indice ou te montrer un exemple. Choisis ce qui t’aiderait.'};
}
function renderCompanionPanel(){
 const context=companionContext(),q=context.question,info=COMPANIONS[context.avatar]||COMPANIONS['🦊'];
 companion.style.setProperty('--companion-color',info.color);companion.style.setProperty('--companion-bg',info.background);
 companion.querySelector('.companion-face').textContent=context.avatar;companion.querySelector('.companion-portrait').textContent=context.avatar;
 $('companion-title').textContent=`${info.name}, ${info.animal}`;
 $('companion-launcher').setAttribute('aria-label',`Demander de l’aide à ${info.name}, ${info.animal}`);
 $('companion-launcher').setAttribute('aria-expanded',String(companionOpen));
 $('profile-button').setAttribute('aria-label',`Changer le profil de ${context.name||'l’explorateur'}`);
 companion.dataset.expanded=String(companionOpen);$('companion-panel').hidden=!companionOpen;
 $('companion-context').innerHTML=q?`<span>${context.quiz.subject.name} · ${context.quiz.index+1} / ${context.quiz.questions.length}</span><p>${escapeHTML(q.prompt)}${q.type==='number'&&q.prompt==='Combien cela fait-il ?'?` ${escapeHTML(q.visual)}`:''}</p>`:`<span>L’ARCHIPEL DE ${escapeHTML(context.name.toLocaleUpperCase('fr-CA'))}</span><p>Chaque petite découverte compte.</p>`;
 const message=companionMessage(companionAction,context);
 $('companion-response').innerHTML=`<span class="companion-message-title" tabindex="-1">${escapeHTML(message.title)}</span>${message.answer!==undefined?`<div class="companion-answer">La bonne réponse : <strong>${escapeHTML(message.answer)}</strong></div>`:''}<p>${escapeHTML(message.text)}</p>${message.resources?`<ul class="companion-resources">${message.resources.map(r=>`<li><a href="${escapeHTML(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(r.title)}<span class="sr-only"> (nouvel onglet)</span></a><p>${escapeHTML(r.description)}</p></li>`).join('')}</ul>`:''}`;
 const actions=q?[
  ['rephrase','💬','Explique la question'],['hint','💡','Un petit indice'],['example','🧩','Montre un exemple'],['resources','📚','Des références'],['explain','✨','Pourquoi cette réponse ?']
 ]:[['play','⛵','Comment jouer ?'],['stars','✦','Mes étoiles'],['resources','📚','Des références']];
 $('companion-actions').innerHTML=actions.map(([action,icon,label])=>`<button type="button" data-help-action="${action}" ${action==='explain'&&!context.quiz?.answered&&!context.quiz?.finished?'disabled title="Disponible après avoir validé ta réponse"':''} class="companion-action ${companionAction===action?'selected':''}"><span aria-hidden="true">${icon}</span>${label}</button>`).join('');
 $('companion-actions').querySelectorAll('[data-help-action]').forEach(button=>button.onclick=()=>{companionAction=button.dataset.helpAction;stopVoice();renderCompanionPanel();$('companion-response').querySelector('.companion-message-title').focus({preventScroll:true})});
 companion.querySelector('.companion-scroll').scrollTop=0;
}
function syncCompanion(){
 const context=companionContext(),active=context.quiz;
 const visible=!!context.player&&!active?.quitting&&!document.querySelector('dialog[open]:not(#quiz-dialog)');
 companion.hidden=!visible;
 const parent=active?$('quiz-dialog'):document.body;if(companion.parentNode!==parent)parent.appendChild(companion);
 const identity=`${context.player?.id||''}:${context.avatar}:${context.name}:${active?`${active.subject.id}:${active.index}`:'map'}`;
 const phase=`${identity}:${active?.answered||false}:${active?.finished||false}:${visible}`;
 if(identity!==companionIdentity){companionAction=null;companionIdentity=identity}
 if(phase!==companionPhase){companionPhase=phase;renderCompanionPanel()}
 if(context.player){const info=COMPANIONS[context.avatar]||COMPANIONS['🦊'];$('buddy').innerHTML=`<span class="sidebar-companion" aria-hidden="true">${context.avatar}</span>`;document.querySelector('.buddy-name').textContent=`${info.name.toLocaleUpperCase('fr-CA')}, ${(info.role||'ton coéquipier').toLocaleUpperCase('fr-CA')}`;$('buddy-message').textContent='« Besoin d’aide ? Clique sur moi ! »'}
 else{companionOpen=false;$('buddy').innerHTML=foxSVG();document.querySelector('.buddy-name').textContent='MILO, TON COÉQUIPIER';$('buddy-message').textContent='« Les erreurs aussi nous font grandir ! »'}
}
function openCompanion(action=null){syncCompanion();if(companion.hidden)return;companionOpen=true;companionAction=action;renderCompanionPanel();$('companion-title').focus({preventScroll:true})}
function closeCompanion(){companionOpen=false;stopVoice();renderCompanionPanel();$('companion-launcher').focus({preventScroll:true})}
$('companion-launcher').onclick=()=>companionOpen?closeCompanion():openCompanion();$('companion-close').onclick=closeCompanion;
$('companion-read').onclick=()=>{if(!('speechSynthesis'in window)){notify('La lecture vocale n’est pas disponible dans ce navigateur.');return}stopVoice();const utterance=new SpeechSynthesisUtterance($('companion-response').innerText);utterance.lang='fr-CA';utterance.rate=.84;const voices=window.speechSynthesis.getVoices(),voice=voices.find(v=>v.lang==='fr-CA')||voices.find(v=>v.lang.startsWith('fr'));if(voice)utterance.voice=voice;utterance.onerror=()=>notify('La voix n’est pas disponible pour le moment.');window.speechSynthesis.speak(utterance)};
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&companionOpen&&!companion.hidden){event.preventDefault();event.stopImmediatePropagation();closeCompanion()}},true);
$('quiz-content').addEventListener('click',event=>{if(event.target.closest('#hint-button')){event.preventDefault();event.stopImmediatePropagation();openCompanion('hint')}},true);
const companionObserver=new MutationObserver(syncCompanion);
companionObserver.observe($('quiz-content'),{childList:true,subtree:true});
companionObserver.observe($('header-name'),{childList:true,subtree:true});
companionObserver.observe($('header-avatar'),{childList:true,subtree:true});
document.querySelectorAll('dialog').forEach(dialog=>companionObserver.observe(dialog,{attributes:true,attributeFilter:['open']}));
syncCompanion();
