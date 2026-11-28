/* Zone récompenses — 10 mini-jeux calmes et amusants pour les enfants de L’Archipel */
(()=>{
 if(typeof document==='undefined')return;

 let activeCleanup=null;
 let currentRewardGameId=null;

 function cleanupActiveRewardGame(){
  if(typeof activeCleanup==='function'){
   try{activeCleanup()}catch{}
  }
  activeCleanup=null;
 }

 function createTimerBag(){
  const timers=new Set(),intervals=new Set(),listeners=[];
  return{
   timeout(fn,ms){const id=setTimeout(()=>{timers.delete(id);fn()},ms);timers.add(id);return id},
   interval(fn,ms){const id=setInterval(fn,ms);intervals.add(id);return id},
   on(target,event,fn,opts){target.addEventListener(event,fn,opts);listeners.push([target,event,fn,opts])},
   clearAll(){
    timers.forEach(clearTimeout);timers.clear();
    intervals.forEach(clearInterval);intervals.clear();
    listeners.forEach(([t,e,f,o])=>t.removeEventListener(e,f,o));
    listeners.length=0;
   }
  };
 }

 function safePlayNote(freq,duration=.2,type='triangle',volume=.055){
  if(typeof playNote==='function')playNote(freq,duration,type,volume);
 }

 function saveRewardOutcome(gameId,won,score=null){
  const p=currentPlayer();if(!p)return;
  recordRewardPlay(p,gameId,won,score);
  persist();
  renderPlayer();
 }

 function renderWinBanner(container,{won=true,title,text,onReplay}){
  const banner=document.createElement('div');
  banner.className=`game-win-banner${won?'':' gentle'}`;
  banner.innerHTML=`<h3>${escapeHTML(title)}</h3><p>${escapeHTML(text)}</p><div class="game-win-actions"><button type="button" class="primary-button" data-reward-replay>Rejouer</button><button type="button" class="secondary-button" data-reward-hub>Autres mini-jeux</button></div>`;
  banner.querySelector('[data-reward-replay]').onclick=onReplay;
  banner.querySelector('[data-reward-hub]').onclick=renderRewardsHub;
  container.replaceChildren(banner);
  if(won){confetti();playTone(true)}
  else playTone(false);
 }

 function formatStat(game,rec){
  if(!rec||!rec.plays)return '<span class="reward-stat">Nouveau jeu !</span>';
  const winsText=rec.wins?`🏆 ${rec.wins} victoire${rec.wins>1?'s':''}`:`${rec.plays} partie${rec.plays>1?'s':''}`;
  const bestText=rec.best!==undefined?` · Record : ${rec.best} ${game.bestUnit}`:'';
  return `<span class="reward-stat${rec.wins?' won':''}">${winsText}${bestText}</span>`;
 }

 function renderRewardsHub(){
  cleanupActiveRewardGame();
  currentRewardGameId=null;
  const p=currentPlayer();if(!p){openProfile();return}
  const dlg=$('rewards-dialog');
  dlg.style.removeProperty('--reward-color');
  dlg.style.removeProperty('--reward-accent');
  dlg.style.removeProperty('--reward-bg');

  const stars=starCount(p);
  const unlockAll=Boolean(state.rewardsUnlockedAll);
  const unlocked=getUnlockedRewardGames(p,unlockAll);
  const nextLocked=getNextLockedRewardGame(p,unlockAll);
  const pct=Math.round(unlocked.length/REWARD_GAMES.length*100);
  const progressMsg=unlockAll
   ?'Mode découverte activé par un adulte : les 10 mini-jeux sont ouverts !'
   :nextLocked
    ?`Prochain jeu à débloquer : ${nextLocked.icon} ${nextLocked.name} (encore ${nextLocked.starsRequired-stars} ✦ sur les îles !)`
    :'Incroyable ! Tu as débloqué les 10 mini-jeux de L’Archipel !';

  $('rewards-content').innerHTML=`
   <div class="rewards-top">
    <div class="rewards-top-left">
     <div class="rewards-title-wrap">
      <span class="dialog-kicker">ESPACE DÉTENTE · 10 MINI-JEUX</span>
      <h2 id="rewards-title" tabindex="-1">🎁 Zone récompenses</h2>
     </div>
    </div>
    <div class="rewards-top-actions">
     <span class="rewards-star-pill" title="Tes étoiles d’exploration">${p.avatar} ${stars} ✦</span>
     ${themeToggleMarkup()}
     <button type="button" class="rewards-close-btn" id="rewards-close" aria-label="Fermer la zone récompenses">×</button>
    </div>
   </div>
   <div class="rewards-body">
    <div class="rewards-progress-banner">
     <div class="rewards-progress-head">
      <strong>Bravo ${escapeHTML(p.name)} !</strong>
      <span>${unlocked.length} / ${REWARD_GAMES.length} jeux débloqués</span>
     </div>
     <div class="rewards-progress-bar" role="progressbar" aria-label="Mini-jeux débloqués" aria-valuemin="0" aria-valuemax="${REWARD_GAMES.length}" aria-valuenow="${unlocked.length}"><div style="width:${pct}%"></div></div>
     <p>${escapeHTML(progressMsg)}</p>
    </div>
    <div class="rewards-grid">
     ${REWARD_GAMES.map(game=>{
      const open=isRewardGameUnlocked(game,stars,unlockAll);
      const rec=p.rewards?.[game.id];
      const missing=Math.max(0,game.starsRequired-stars);
      return `<button type="button" class="reward-card${open?'':' locked'}" data-reward-game="${game.id}" style="--card-color:${game.color};--card-bg:${game.bg}" aria-label="${escapeHTML(game.name)}${open?'':`, verrouillé, nécessite ${game.starsRequired} étoiles`}">
       <div class="reward-card-head">
        <span class="reward-card-icon" aria-hidden="true">${game.icon}</span>
        <div class="reward-card-badges">
         <span class="reward-category">${escapeHTML(game.category)}</span>
         ${open?(game.starsRequired===0?'<span class="reward-gift-pill">🎁 Offert</span>':''):`<span class="reward-lock-pill">🔒 ${game.starsRequired} ✦</span>`}
        </div>
       </div>
       <h3>${escapeHTML(game.name)}</h3>
       <p>${escapeHTML(game.description)}</p>
       <div class="reward-card-foot">
        ${open?formatStat(game,rec):`<span class="reward-stat">Encore ${missing} ✦ sur les îles</span>`}
        <span class="reward-play-cta">${open?'Jouer →':'Verrouillé'}</span>
       </div>
      </button>`;
     }).join('')}
    </div>
   </div>`;

  $('rewards-close').onclick=()=>$('rewards-dialog').close();
  $('rewards-content').querySelectorAll('[data-reward-game]').forEach(btn=>{
   btn.onclick=()=>{
    const id=btn.dataset.rewardGame,game=REWARD_GAME_MAP[id];
    if(!game)return;
    if(!isRewardGameUnlocked(game,starCount(currentPlayer()),Boolean(state.rewardsUnlockedAll))){
     const missing=Math.max(0,game.starsRequired-starCount(currentPlayer()));
     notify(`Explore une île pour gagner ${missing} étoile${missing>1?'s':''} et débloquer « ${game.name} » !`);
     playTone(false);
     return;
    }
    launchRewardGame(id);
   };
  });
  $('rewards-title')?.focus({preventScroll:true});
 }

 function launchRewardGame(gameId){
  const p=currentPlayer(),game=REWARD_GAME_MAP[gameId];
  if(!p||!game)return renderRewardsHub();
  if(!isRewardGameUnlocked(game,starCount(p),Boolean(state.rewardsUnlockedAll)))return renderRewardsHub();

  cleanupActiveRewardGame();
  currentRewardGameId=gameId;
  const dlg=$('rewards-dialog');
  dlg.style.setProperty('--reward-color',game.color);
  dlg.style.setProperty('--reward-accent',game.accent||game.color);
  dlg.style.setProperty('--reward-bg',game.bg);

  $('rewards-content').innerHTML=`
   <div class="rewards-top stage-top">
    <div class="rewards-top-left">
     <button type="button" class="rewards-back-btn" id="reward-back">← Tous les jeux</button>
     <div class="rewards-title-wrap">
      <span class="dialog-kicker">${escapeHTML(game.category.toLocaleUpperCase('fr-CA'))}</span>
      <h2 id="rewards-title" tabindex="-1">${game.icon} ${escapeHTML(game.name)}</h2>
     </div>
    </div>
    <div class="rewards-top-actions">
     <button type="button" class="rewards-restart-btn" id="reward-restart">↻ Rejouer</button>
     ${themeToggleMarkup()}
     <button type="button" class="rewards-close-btn" id="rewards-close" aria-label="Fermer">×</button>
    </div>
   </div>
   <div class="rewards-body">
    <div id="reward-stage" class="reward-stage"></div>
   </div>`;

  $('reward-back').onclick=renderRewardsHub;
  $('reward-restart').onclick=()=>launchRewardGame(gameId);
  $('rewards-close').onclick=()=>$('rewards-dialog').close();

  const stage=$('reward-stage');
  const mounters={
   'memory':mountMemoryGame,
   'tictactoe':mountTicTacToeGame,
   'simon':mountSimonGame,
   'star-catcher':mountStarCatcherGame,
   'sliding-puzzle':mountSlidingPuzzleGame,
   'odd-one-out':mountOddOneOutGame,
   'pattern-match':mountPatternMatchGame,
   'word-flower':mountWordFlowerGame,
   'maze':mountMazeGame,
   'bubble-pop':mountBubblePopGame
  };
  const mount=mounters[gameId];
  if(mount)activeCleanup=mount(stage,game,p)||null;
  $('rewards-title')?.focus({preventScroll:true});
 }

 /* =========================================================================
    1. MÉMO DES ANIMAUX (Memory Match)
    ========================================================================= */
 function mountMemoryGame(stage,game){
  const bag=createTimerBag();
  const animals=['🦊','🐼','🐸','🐱','🦉','🦄','🐙','🦋'];
  let pairCount=6;

  function start(){
   bag.clearAll();
   const deck=shuffle([...animals.slice(0,pairCount),...animals.slice(0,pairCount)]).map((emoji,idx)=>({id:idx,emoji,matched:false}));
   let flipped=[],tries=0,matchedPairs=0,locked=false;

   stage.innerHTML=`
    <div class="game-hud">
     <div class="game-hud-stats">
      <span class="game-hud-chip">✨ Paires : <strong id="mem-pairs">0 / ${pairCount}</strong></span>
      <span class="game-hud-chip">🎯 Essais : <strong id="mem-tries">0</strong></span>
     </div>
     <div class="game-mode-switch" role="group" aria-label="Taille de la grille">
      <button type="button" class="mode-pill ${pairCount===6?'active':''}" data-pairs="6">6 paires</button>
      <button type="button" class="mode-pill ${pairCount===8?'active':''}" data-pairs="8">8 paires</button>
     </div>
    </div>
    <p class="game-status" id="mem-status">Retourne deux cartes pour trouver une paire !</p>
    <div class="memory-grid" id="mem-grid"></div>
    <div id="mem-end"></div>`;

   stage.querySelectorAll('[data-pairs]').forEach(btn=>{
    btn.onclick=()=>{pairCount=Number(btn.dataset.pairs);start()};
   });

   const grid=$('mem-grid');
   grid.innerHTML=deck.map((card,i)=>`<button type="button" class="memory-card" data-card="${i}" aria-label="Carte ${i+1}, face cachée" aria-pressed="false"><span class="card-back" aria-hidden="true">✦</span><span class="card-front" aria-hidden="true">${card.emoji}</span></button>`).join('');

   grid.querySelectorAll('[data-card]').forEach(btn=>{
    btn.onclick=()=>{
     const idx=Number(btn.dataset.card);
     if(locked||deck[idx].matched||flipped.includes(idx))return;
     flipped.push(idx);
     btn.classList.add('flipped');
     btn.setAttribute('aria-pressed','true');
     btn.setAttribute('aria-label',`Carte ${idx+1} : ${deck[idx].emoji}`);
     safePlayNote(440+idx*16,.12);

     if(flipped.length===2){
      tries++;
      $('mem-tries').textContent=String(tries);
      const[a,b]=flipped;
      const elA=grid.querySelector(`[data-card="${a}"]`),elB=grid.querySelector(`[data-card="${b}"]`);
      if(deck[a].emoji===deck[b].emoji){
       deck[a].matched=deck[b].matched=true;
       matchedPairs++;
       elA.classList.add('matched');elB.classList.add('matched');
       elA.disabled=true;elB.disabled=true;
       $('mem-pairs').textContent=`${matchedPairs} / ${pairCount}`;
       $('mem-status').textContent=`Bravo ! Tu as trouvé la paire ${deck[a].emoji} !`;
       safePlayNote(659.25,.16);
       flipped=[];
       if(matchedPairs===pairCount){
        saveRewardOutcome(game.id,true,tries);
        renderWinBanner($('mem-end'),{
         won:true,
         title:'🎉 Super mémoire !',
         text:`Tu as retrouvé les ${pairCount} paires en ${tries} essais.`,
         onReplay:start
        });
       }
      }else{
       locked=true;
       $('mem-status').textContent='Pas encore... retiens bien où elles se cachent !';
       bag.timeout(()=>{
        elA.classList.remove('flipped');elB.classList.remove('flipped');
        elA.setAttribute('aria-pressed','false');elB.setAttribute('aria-pressed','false');
        elA.setAttribute('aria-label',`Carte ${a+1}, face cachée`);elB.setAttribute('aria-label',`Carte ${b+1}, face cachée`);
        flipped=[];locked=false;
       },780);
      }
     }
    };
   });
  }

  start();
  return ()=>bag.clearAll();
 }

 /* =========================================================================
    2. MORPION DU LAGON (Tic-Tac-Toe)
    ========================================================================= */
 function mountTicTacToeGame(stage,game,player){
  const bag=createTimerBag();
  const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const playerMark=player.avatar||'🦊';
  let aiLevel='gentle';
  let sessionWins=0;

  function rivalMark(){return aiLevel==='smart'?(playerMark==='🐙'?'🐢':'🐙'):(playerMark==='🦀'?'🐢':'🦀')}

  function findWinner(board){
   for(const line of LINES){
    const[a,b,c]=line;
    if(board[a]&&board[a]===board[b]&&board[a]===board[c])return{mark:board[a],line};
   }
   return null;
  }

  function pickAiMove(board,ai,human){
   const empty=board.map((v,i)=>v===null?i:-1).filter(i=>i>=0);
   if(!empty.length)return -1;
   const tryWin=(mark)=>{
    for(const idx of empty){
     const copy=board.slice();copy[idx]=mark;
     if(findWinner(copy)?.mark===mark)return idx;
    }
    return -1;
   };
   if(aiLevel==='gentle'){
    if(Math.random()<0.45){
     const win=tryWin(ai);if(win>=0)return win;
     const block=tryWin(human);if(block>=0)return block;
    }
    return empty[Math.floor(Math.random()*empty.length)];
   }
   const win=tryWin(ai);if(win>=0)return win;
   const block=tryWin(human);if(block>=0)return block;
   if(Math.random()<0.18)return empty[Math.floor(Math.random()*empty.length)];
   if(board[4]===null)return 4;
   const corners=[0,2,6,8].filter(i=>board[i]===null);
   if(corners.length)return corners[Math.floor(Math.random()*corners.length)];
   return empty[Math.floor(Math.random()*empty.length)];
  }

  function start(){
   bag.clearAll();
   const board=Array(9).fill(null);
   const ai=rivalMark();
   let turn='player',over=false;

   stage.innerHTML=`
    <div class="game-hud">
     <div class="game-hud-stats">
      <span class="game-hud-chip">Toi : <strong>${playerMark}</strong></span>
      <span class="game-hud-chip">Ami : <strong>${ai}</strong></span>
      <span class="game-hud-chip">🏆 Victoires : <strong id="ttt-wins">${sessionWins}</strong></span>
     </div>
     <div class="game-mode-switch" role="group" aria-label="Niveau de l’adversaire">
      <button type="button" class="mode-pill ${aiLevel==='gentle'?'active':''}" data-ai="gentle">🦀 Doux</button>
      <button type="button" class="mode-pill ${aiLevel==='smart'?'active':''}" data-ai="smart">🐙 Malin</button>
     </div>
    </div>
    <p class="game-status" id="ttt-status">À toi de jouer, ${escapeHTML(player.name)} !</p>
    <div class="ttt-board" id="ttt-board" role="grid" aria-label="Grille de morpion"></div>
    <div id="ttt-end"></div>`;

   stage.querySelectorAll('[data-ai]').forEach(btn=>{
    btn.onclick=()=>{aiLevel=btn.dataset.ai;start()};
   });

   const boardEl=$('ttt-board');
   function renderBoard(winLine=null){
    boardEl.innerHTML=board.map((mark,i)=>`<button type="button" class="ttt-cell${mark?' filled':''}${winLine?.includes(i)?' win':''}" data-cell="${i}" ${mark||over||turn!=='player'?'disabled':''} aria-label="Case ${i+1}${mark?`, occupée par ${mark}`:', libre'}">${mark||''}</button>`).join('');
    boardEl.querySelectorAll('[data-cell]').forEach(btn=>{
     btn.onclick=()=>handlePlayerMove(Number(btn.dataset.cell));
    });
   }

   function finish(result){
    over=true;
    renderBoard(result?.line||null);
    if(result?.mark===playerMark){
     sessionWins++;
     $('ttt-wins').textContent=String(sessionWins);
     $('ttt-status').textContent='Trois alignés ! Magnifique !';
     const totalWins=(currentPlayer()?.rewards?.[game.id]?.wins||0)+1;
     saveRewardOutcome(game.id,true,totalWins);
     renderWinBanner($('ttt-end'),{won:true,title:`🎉 Bravo ${player.name} !`,text:'Tu as aligné trois compagnons sur le lagon !',onReplay:start});
    }else if(result?.mark===ai){
     $('ttt-status').textContent=`${ai} a réussi un alignement !`;
     saveRewardOutcome(game.id,false,null);
     renderWinBanner($('ttt-end'),{won:false,title:`Bien joué à ${ai} !`,text:'Tu étais tout près. Prends ta revanche !',onReplay:start});
    }else{
     $('ttt-status').textContent='Match nul ! Quelle belle défense !';
     saveRewardOutcome(game.id,false,null);
     renderWinBanner($('ttt-end'),{won:false,title:'🤝 Match nul !',text:'Personne ne cède sur le lagon. On recommence ?',onReplay:start});
    }
   }

   function handlePlayerMove(idx){
    if(over||turn!=='player'||board[idx])return;
    board[idx]=playerMark;
    safePlayNote(523.25,.14);
    const win=findWinner(board);
    if(win){finish(win);return}
    if(board.every(Boolean)){finish(null);return}
    turn='ai';
    $('ttt-status').textContent=`${ai} réfléchit...`;
    renderBoard();
    bag.timeout(()=>{
     const move=pickAiMove(board,ai,playerMark);
     if(move>=0){
      board[move]=ai;
      safePlayNote(392,.14);
     }
     const aiWin=findWinner(board);
     if(aiWin){finish(aiWin);return}
     if(board.every(Boolean)){finish(null);return}
     turn='player';
     $('ttt-status').textContent=`À ton tour, ${player.name} !`;
     renderBoard();
    },420);
   }

   renderBoard();
  }

  start();
  return ()=>bag.clearAll();
 }

 /* =========================================================================
    3. SIMON DES ÉTOILES (Color & Sound Sequence)
    ========================================================================= */
 function mountSimonGame(stage,game){
  const bag=createTimerBag();
  const PADS=[
   {symbol:'★',label:'Rose',freq:261.63},
   {symbol:'♥',label:'Soleil',freq:329.63},
   {symbol:'◆',label:'Océan',freq:392.00},
   {symbol:'●',label:'Forêt',freq:523.25}
  ];
  const TARGET=5;
  let sequence=[],step=0,playingBack=false,wonRecorded=false,gameEnded=false;

  stage.innerHTML=`
   <div class="game-hud">
    <div class="game-hud-stats">
     <span class="game-hud-chip">🎵 Suite : <strong id="simon-level">0</strong></span>
     <span class="game-hud-chip">🏆 Objectif : <strong>${TARGET} notes</strong></span>
    </div>
    <div class="simon-controls">
     <button type="button" class="mode-pill" id="simon-replay-seq" disabled>👀 Revoir la suite</button>
    </div>
   </div>
   <p class="game-status" id="simon-status">Appuie sur « Commencer » et regarde les couleurs s’illuminer !</p>
   <div class="simon-board" id="simon-board">
    ${PADS.map((pad,i)=>`<button type="button" class="simon-pad" data-pad="${i}" disabled aria-label="${pad.label} ${pad.symbol}"><span aria-hidden="true">${pad.symbol}</span><small>${pad.label}</small></button>`).join('')}
   </div>
   <div id="simon-action"><button type="button" class="primary-button" id="simon-start">✨ Commencer la mélodie</button></div>
   <div id="simon-end"></div>`;

  const padEls=[...stage.querySelectorAll('[data-pad]')];
  const setPadsDisabled=disabled=>padEls.forEach(b=>b.disabled=disabled);

  function flashPad(idx,duration=420){
   const el=padEls[idx];if(!el)return;
   el.classList.add('lit');
   safePlayNote(PADS[idx].freq,duration/1000+.05,'triangle',.065);
   bag.timeout(()=>el.classList.remove('lit'),duration);
  }

  function playSequence(){
   playingBack=true;
   setPadsDisabled(true);
   $('simon-replay-seq').disabled=true;
   $('simon-status').textContent='Regarde et écoute bien la suite...';
   sequence.forEach((padIdx,i)=>{
    bag.timeout(()=>flashPad(padIdx,420),420+i*620);
   });
   bag.timeout(()=>{
    playingBack=false;
    step=0;
    setPadsDisabled(false);
    $('simon-replay-seq').disabled=false;
    $('simon-status').textContent=sequence.length===1?'À toi ! Répète la note.':`À toi ! Répète les ${sequence.length} notes.`;
   },520+sequence.length*620);
  }

  function nextRound(){
   sequence.push(Math.floor(Math.random()*4));
   $('simon-level').textContent=String(sequence.length);
   playSequence();
  }

  function startNew(){
   bag.clearAll();
   sequence=[];step=0;playingBack=false;wonRecorded=false;gameEnded=false;
   $('simon-end').replaceChildren();
   $('simon-action').innerHTML='';
   nextRound();
  }

  $('simon-start').onclick=startNew;
  $('simon-replay-seq').onclick=()=>{if(!playingBack&&!gameEnded&&sequence.length)playSequence()};

  padEls.forEach(btn=>{
   btn.onclick=()=>{
    if(playingBack||gameEnded)return;
    const idx=Number(btn.dataset.pad);
    flashPad(idx,240);
    if(idx===sequence[step]){
     step++;
     if(step===sequence.length){
      setPadsDisabled(true);
      $('simon-replay-seq').disabled=true;
      const completed=sequence.length;
      if(completed>=TARGET&&!wonRecorded){
       wonRecorded=true;
       saveRewardOutcome(game.id,true,completed);
       confetti();
       $('simon-status').textContent=`🏆 Bravo ! Objectif de ${TARGET} notes réussi ! Continue pour battre ton record !`;
      }else{
       if(wonRecorded)saveRewardOutcome(game.id,true,completed);
       $('simon-status').textContent='Parfait ! Voici une nouvelle note...';
      }
      bag.timeout(nextRound,900);
     }
    }else{
     gameEnded=true;
     setPadsDisabled(true);
     $('simon-replay-seq').disabled=true;
     const achieved=Math.max(0,sequence.length-1);
     if(!wonRecorded)saveRewardOutcome(game.id,false,achieved);
     renderWinBanner($('simon-end'),{
      won:wonRecorded,
      title:wonRecorded?'🎵 Super musicien des étoiles !':'Oups ! Presque !',
      text:wonRecorded
       ?`Tu as retenu une superbe mélodie de ${achieved} note${achieved>1?'s':''} !`
       :`Tu as réussi ${achieved} note${achieved>1?'s':''}. Réessaie pour atteindre ${TARGET} notes !`,
      onReplay:startNew
     });
    }
   };
  });

  return ()=>bag.clearAll();
 }

 /* =========================================================================
    4. ATTRAPE-ÉTOILES (Gentle Whack-a-Star)
    ========================================================================= */
 function mountStarCatcherGame(stage,game){
  const bag=createTimerBag();
  const GOAL=15;

  function start(){
   bag.clearAll();
   let caught=0,streak=0,bestStreak=0,finished=false;
   const slots=Array(9).fill(null);

   stage.innerHTML=`
    <div class="game-hud">
     <div class="game-hud-stats">
      <span class="game-hud-chip">⭐ Bocal : <strong id="sc-count">0 / ${GOAL}</strong></span>
      <span class="game-hud-chip">✨ Série : <strong id="sc-streak">0</strong></span>
     </div>
    </div>
    <div class="star-jar-bar" role="progressbar" aria-label="Étoiles attrapées" aria-valuemin="0" aria-valuemax="${GOAL}" aria-valuenow="0"><div class="star-jar-fill" id="sc-fill" style="width:0%"></div></div>
    <p class="game-status" id="sc-status">Touche les ⭐ (+1) et les 🌟 (+2) ! Laisse passer les nuages ☁️.</p>
    <div class="catcher-grid" id="sc-grid">
     ${Array.from({length:9},(_,i)=>`<button type="button" class="catcher-hole" data-hole="${i}" aria-label="Case du ciel ${i+1}"></button>`).join('')}
    </div>
    <div id="sc-end"></div>`;

   const holeEls=[...stage.querySelectorAll('[data-hole]')];

   function clearSlot(idx){
    slots[idx]=null;
    const el=holeEls[idx];if(!el)return;
    el.textContent='';
    el.className='catcher-hole';
    el.setAttribute('aria-label',`Case du ciel ${idx+1}, vide`);
   }

   function spawnOne(){
    if(finished)return;
    const free=slots.map((v,i)=>v===null?i:-1).filter(i=>i>=0);
    if(!free.length)return;
    const idx=free[Math.floor(Math.random()*free.length)];
    const r=Math.random();
    const kind=r<0.2?'bonus':r<0.36?'cloud':'star';
    const icon=kind==='bonus'?'🌟':kind==='cloud'?'☁️':'⭐';
    const token=Symbol();
    slots[idx]={kind,token};
    const el=holeEls[idx];
    el.textContent=icon;
    el.className=`catcher-hole active-${kind}`;
    el.setAttribute('aria-label',kind==='bonus'?'Étoile bonus à attraper':kind==='cloud'?'Petit nuage à laisser passer':'Étoile à attraper');
    bag.timeout(()=>{if(slots[idx]?.token===token)clearSlot(idx)},kind==='bonus'?1550:1800);
   }

   holeEls.forEach((el,idx)=>{
    el.onclick=()=>{
     if(finished||!slots[idx])return;
     const {kind}=slots[idx];
     clearSlot(idx);
     if(kind==='cloud'){
      streak=0;
      $('sc-streak').textContent='0';
      $('sc-status').textContent='Hihi ! C’est un nuage tout doux ☁️. Attrape plutôt les étoiles !';
      safePlayNote(293.66,.12,'sine',.04);
      return;
     }
     const gain=kind==='bonus'?2:1;
     caught=Math.min(GOAL,caught+gain);
     streak++;
     bestStreak=Math.max(bestStreak,streak);
     el.textContent='✨';
     el.classList.add('popped');
     bag.timeout(()=>{if(!slots[idx]){el.textContent='';el.classList.remove('popped')}},220);
     safePlayNote(kind==='bonus'?880:659.25,.16);
     $('sc-count').textContent=`${caught} / ${GOAL}`;
     $('sc-streak').textContent=String(streak);
     $('sc-fill').style.width=`${Math.round(caught/GOAL*100)}%`;
     stage.querySelector('.star-jar-bar').setAttribute('aria-valuenow',String(caught));
     $('sc-status').textContent=kind==='bonus'?'🌟 Super étoile bonus (+2) !':'⭐ Bien attrapée !';

     if(caught>=GOAL){
      finished=true;
      bag.clearAll();
      holeEls.forEach((_,i)=>clearSlot(i));
      saveRewardOutcome(game.id,true,bestStreak);
      renderWinBanner($('sc-end'),{
       won:true,
       title:'🌟 Bocal rempli d’étoiles !',
       text:`Bravo ! Tu as attrapé ${GOAL} étoiles avec une meilleure série de ${bestStreak} !`,
       onReplay:start
      });
     }
    };
   });

   spawnOne();
   bag.interval(()=>{
    spawnOne();
    if(Math.random()<0.45)bag.timeout(spawnOne,360);
   },920);
  }

  start();
  return ()=>bag.clearAll();
 }

 /* =========================================================================
    5. TAQUIN DES ÎLES (3x3 Sliding Puzzle)
    ========================================================================= */
 function mountSlidingPuzzleGame(stage,game){
  const bag=createTimerBag();
  const TILES={1:'🌴',2:'⛵',3:'🐚',4:'🦀',5:'🐠',6:'🦜',7:'🧭',8:'💎'};
  let scrambleSteps=14;

  function neighbors(index){
   const r=Math.floor(index/3),c=index%3,list=[];
   if(r>0)list.push(index-3);
   if(r<2)list.push(index+3);
   if(c>0)list.push(index-1);
   if(c<2)list.push(index+1);
   return list;
  }

  function isSolved(board){
   for(let i=0;i<8;i++)if(board[i]!==i+1)return false;
   return board[8]===0;
  }

  function createSolvableBoard(steps){
   const board=[1,2,3,4,5,6,7,8,0];
   let empty=8,lastEmpty=-1;
   for(let s=0;s<steps;s++){
    const opts=neighbors(empty).filter(n=>n!==lastEmpty);
    const pick=opts[Math.floor(Math.random()*opts.length)];
    board[empty]=board[pick];board[pick]=0;
    lastEmpty=empty;empty=pick;
   }
   if(isSolved(board)){board[8]=board[7];board[7]=0}
   return board;
  }

  function start(){
   bag.clearAll();
   const board=createSolvableBoard(scrambleSteps);
   let moves=0,won=false;

   stage.innerHTML=`
    <div class="game-hud">
     <div class="game-hud-stats">
      <span class="game-hud-chip">🧩 Coups : <strong id="tq-moves">0</strong></span>
     </div>
     <div class="game-mode-switch" role="group" aria-label="Mélange du taquin">
      <button type="button" class="mode-pill ${scrambleSteps===14?'active':''}" data-scramble="14">🌱 Doux</button>
      <button type="button" class="mode-pill ${scrambleSteps===30?'active':''}" data-scramble="30">🚀 Classique</button>
     </div>
    </div>
    <p class="game-status" id="tq-status">Clique sur une tuile près de la case vide pour la faire glisser !</p>
    <div class="taquin-wrap">
     <div class="taquin-board" id="tq-board"></div>
     <div class="taquin-goal">Ordre à reconstituer : 1 🌴 · 2 ⛵ · 3 🐚 · 4 🦀 · 5 🐠 · 6 🦜 · 7 🧭 · 8 💎</div>
    </div>
    <div id="tq-end"></div>`;

   stage.querySelectorAll('[data-scramble]').forEach(btn=>{
    btn.onclick=()=>{scrambleSteps=Number(btn.dataset.scramble);start()};
   });

   function slide(index){
    if(won)return;
    const empty=board.indexOf(0);
    if(!neighbors(empty).includes(index))return;
    board[empty]=board[index];board[index]=0;
    moves++;
    $('tq-moves').textContent=String(moves);
    safePlayNote(520,.09,'sine',.045);
    if(isSolved(board)){
     won=true;
     renderBoard();
     $('tq-status').textContent='Toutes les îles sont bien rangées !';
     saveRewardOutcome(game.id,true,moves);
     renderWinBanner($('tq-end'),{
      won:true,
      title:'🧩 Taquin réussi !',
      text:`Bravo ! Tu as remis les 8 tuiles dans l’ordre en ${moves} coups.`,
      onReplay:start
     });
    }else renderBoard();
   }

   function renderBoard(){
    const empty=board.indexOf(0),adj=neighbors(empty);
    const el=$('tq-board');
    el.innerHTML=board.map((val,i)=>{
     if(val===0)return '<div class="taquin-empty" aria-hidden="true"></div>';
     const canMove=!won&&adj.includes(i);
     return `<button type="button" class="taquin-tile${canMove?' movable':''}" data-tile="${i}" ${canMove?'':'disabled'} aria-label="Tuile ${val} ${TILES[val]}"><span class="tile-emoji" aria-hidden="true">${TILES[val]}</span><span class="tile-num">${val}</span></button>`;
    }).join('');
    el.querySelectorAll('[data-tile]').forEach(btn=>btn.onclick=()=>slide(Number(btn.dataset.tile)));
   }

   renderBoard();
  }

  start();
  return ()=>bag.clearAll();
 }

 /* =========================================================================
    6. CHASSE À L'INTRUS (Odd One Out)
    ========================================================================= */
 function mountOddOneOutGame(stage,game){
  const bag=createTimerBag();
  const PAIRS=[
   ['🍎','🍓'],['🐱','🐯'],['🦊','🐶'],['🌻','🌼'],['🐳','🐬'],['🐸','🐢'],
   ['🍪','🍩'],['🚗','🚕'],['⭐','🌟'],['🦋','🐝'],['🎈','🪀'],['🌙','☀️'],
   ['🍄','🌵'],['🐧','🦉'],['🧁','🍰'],['🐙','🦀']
  ];
  const TOTAL_ROUNDS=6;

  function start(){
   bag.clearAll();
   const rounds=shuffle(PAIRS).slice(0,TOTAL_ROUNDS);
   let round=0,perfect=0,roundHadMistake=false,locked=false;

   stage.innerHTML=`
    <div class="game-hud">
     <div class="game-hud-stats">
      <span class="game-hud-chip">🔍 Manche : <strong id="odd-round">1 / ${TOTAL_ROUNDS}</strong></span>
      <span class="game-hud-chip">✨ Du 1er coup : <strong id="odd-perfect">0</strong></span>
     </div>
    </div>
    <p class="game-status" id="odd-status">Trouve le seul dessin différent dans la grille !</p>
    <div class="odd-grid cols-3" id="odd-grid"></div>
    <div id="odd-end"></div>`;

   function renderRound(){
    locked=false;roundHadMistake=false;
    const[main,odd]=rounds[round];
    const count=round<2?9:round<4?12:16;
    const cols=round<2?3:4;
    const oddIndex=Math.floor(Math.random()*count);
    $('odd-round').textContent=`${round+1} / ${TOTAL_ROUNDS}`;
    $('odd-status').textContent='Ouvre grand les yeux et touche l’intrus !';
    const grid=$('odd-grid');
    grid.className=`odd-grid cols-${cols}`;
    grid.innerHTML=Array.from({length:count},(_,i)=>{
     const emoji=i===oddIndex?odd:main;
     return `<button type="button" class="odd-cell" data-odd="${i===oddIndex?'1':'0'}" aria-label="Case ${i+1} : ${emoji}">${emoji}</button>`;
    }).join('');

    grid.querySelectorAll('.odd-cell').forEach(btn=>{
     btn.onclick=()=>{
      if(locked)return;
      if(btn.dataset.odd==='1'){
       locked=true;
       btn.classList.add('found');
       if(!roundHadMistake)perfect++;
       $('odd-perfect').textContent=String(perfect);
       $('odd-status').textContent=`Bravo ! Tu as repéré ${odd} !`;
       safePlayNote(783.99,.18);
       bag.timeout(()=>{
        round++;
        if(round>=TOTAL_ROUNDS){
         saveRewardOutcome(game.id,true,perfect);
         renderWinBanner($('odd-end'),{
          won:true,
          title:'🔍 Œil de lynx !',
          text:`Tu as débusqué les ${TOTAL_ROUNDS} intrus (${perfect} du premier coup) !`,
          onReplay:start
         });
        }else renderRound();
       },650);
      }else{
       roundHadMistake=true;
       btn.classList.add('wrong-shake');
       $('odd-status').textContent='Regarde encore bien, l’intrus se cache ailleurs !';
       safePlayNote(311,.14,'sine',.04);
       bag.timeout(()=>btn.classList.remove('wrong-shake'),360);
      }
     };
    });
   }

   renderRound();
  }

  start();
  return ()=>bag.clearAll();
 }

 /* =========================================================================
    7. SUITES MAGIQUES (Visual Pattern Completion)
    ========================================================================= */
 function mountPatternMatchGame(stage,game){
  const bag=createTimerBag();
  const THEMES=[
   ['🔴','🔵','🟡','🟢'],
   ['🍎','🍌','🍇','🍓'],
   ['⭐','🌙','☀️','☁️'],
   ['🐟','🐙','🦀','🐢'],
   ['🌸','🌻','🌷','🍀'],
   ['🦊','🐼','🐸','🐱'],
   ['🧁','🍩','🍪','🍭'],
   ['⛵','🚀','🚂','🚲']
  ];
  const TEMPLATES=[
   {seq:[0,1,0,1,0,1],ans:0},
   {seq:[0,0,1,1,0,0],ans:1},
   {seq:[0,1,2,0,1,2],ans:0},
   {seq:[0,0,1,0,0,1],ans:0},
   {seq:[0,1,1,0,1,1],ans:0},
   {seq:[0,1,2,3,0,1],ans:2}
  ];
  const TOTAL_ROUNDS=6;

  function start(){
   bag.clearAll();
   const themes=shuffle(THEMES).slice(0,TOTAL_ROUNDS);
   const templates=shuffle(TEMPLATES);
   let round=0,perfect=0,roundHadMistake=false,locked=false;

   stage.innerHTML=`
    <div class="game-hud">
     <div class="game-hud-stats">
      <span class="game-hud-chip">🌈 Collier : <strong id="pat-round">1 / ${TOTAL_ROUNDS}</strong></span>
      <span class="game-hud-chip">✨ Du 1er coup : <strong id="pat-perfect">0</strong></span>
     </div>
    </div>
    <p class="game-status" id="pat-status">Quel symbole continue la suite magique ?</p>
    <div class="pattern-garland" id="pat-garland"></div>
    <div class="pattern-choices" id="pat-choices"></div>
    <div id="pat-end"></div>`;

   function renderRound(){
    locked=false;roundHadMistake=false;
    const symbols=shuffle(themes[round]);
    const tpl=templates[round];
    const items=tpl.seq.map(i=>symbols[i]);
    const answer=symbols[tpl.ans];
    const choices=shuffle(symbols.slice());

    $('pat-round').textContent=`${round+1} / ${TOTAL_ROUNDS}`;
    $('pat-status').textContent='Observe l’ordre des perles et choisis la suivante !';
    $('pat-garland').innerHTML=`${items.map(sym=>`<span class="pattern-bead" aria-hidden="true">${sym}</span>`).join('')}<span class="pattern-bead mystery" id="pat-mystery" aria-label="Symbole manquant">?</span>`;
    $('pat-choices').innerHTML=choices.map((sym,i)=>`<button type="button" class="pattern-choice" data-choice="${i}" aria-label="Choisir ${sym}">${sym}</button>`).join('');

    $('pat-choices').querySelectorAll('[data-choice]').forEach(btn=>{
     btn.onclick=()=>{
      if(locked)return;
      const chosen=choices[Number(btn.dataset.choice)];
      if(chosen===answer){
       locked=true;
       if(!roundHadMistake)perfect++;
       $('pat-perfect').textContent=String(perfect);
       const m=$('pat-mystery');
       m.textContent=answer;m.classList.remove('mystery');m.classList.add('solved');
       $('pat-status').textContent=`Bravo ! ${answer} complète parfaitement la suite !`;
       safePlayNote(659.25,.18);
       bag.timeout(()=>{
        round++;
        if(round>=TOTAL_ROUNDS){
         saveRewardOutcome(game.id,true,perfect);
         renderWinBanner($('pat-end'),{
          won:true,
          title:'🌈 Maître des suites magiques !',
          text:`Tu as complété les ${TOTAL_ROUNDS} colliers (${perfect} du premier coup) !`,
          onReplay:start
         });
        }else renderRound();
       },700);
      }else{
       roundHadMistake=true;
       btn.disabled=true;
       btn.style.opacity='.45';
       $('pat-status').textContent='Pas celui-là ! Relis le début de la suite à voix haute.';
       safePlayNote(311,.14,'sine',.04);
      }
     };
    });
   }

   renderRound();
  }

  start();
  return ()=>bag.clearAll();
 }

 /* =========================================================================
    8. FLEUR MYSTÈRE (Kid-Friendly French Word Guessing)
    ========================================================================= */
 function mountWordFlowerGame(stage,game){
  const bag=createTimerBag();
  const WORDS=[
   {word:'RENARD',emoji:'🦊',clue:'Animal rusé à la queue touffue'},
   {word:'PANDA',emoji:'🐼',clue:'Ours noir et blanc qui aime le bambou'},
   {word:'BALEINE',emoji:'🐋',clue:'Grand géant bleu de l’océan'},
   {word:'TORTUE',emoji:'🐢',clue:'Elle transporte sa carapace'},
   {word:'DAUPHIN',emoji:'🐬',clue:'Nageur joueur qui saute hors de l’eau'},
   {word:'HIBOU',emoji:'🦉',clue:'Oiseau sage qui veille la nuit'},
   {word:'LICORNE',emoji:'🦄',clue:'Cheval magique à une corne'},
   {word:'CASTOR',emoji:'🦫',clue:'Bâtisseur de barrages au Québec'},
   {word:'ORIGNAL',emoji:'🫎',clue:'Grand roi des forêts du Québec'},
   {word:'PAPILLON',emoji:'🦋',clue:'Insecte aux ailes colorées'},
   {word:'PINGOUIN',emoji:'🐧',clue:'Oiseau qui adore glisser sur la glace'},
   {word:'KOALA',emoji:'🐨',clue:'Petit animal gris qui aime les arbres'},
   {word:'TIGRE',emoji:'🐯',clue:'Grand félin rayé orange et noir'},
   {word:'DRAGON',emoji:'🐉',clue:'Créature légendaire qui vole'},
   {word:'SOLEIL',emoji:'☀️',clue:'Il éclaire et réchauffe nos journées'},
   {word:'NUAGE',emoji:'☁️',clue:'Il flotte doucement dans le ciel'},
   {word:'PLAGE',emoji:'🏖️',clue:'Endroit plein de sable près de la mer'},
   {word:'BATEAU',emoji:'⛵',clue:'Il vogue d’une île à l’autre'},
   {word:'PIRATE',emoji:'🏴‍☠️',clue:'Aventurier qui cherche des trésors'},
   {word:'VOLCAN',emoji:'🌋',clue:'Montagne remplie de lave chaude'},
   {word:'FORET',emoji:'🌲',clue:'Endroit rempli de grands arbres'},
   {word:'POMME',emoji:'🍎',clue:'Fruit croquant qu’on cueille en automne'},
   {word:'FRAISE',emoji:'🍓',clue:'Petit fruit rouge très sucré'},
   {word:'CERISE',emoji:'🍒',clue:'Petit fruit rouge qui pousse par deux'},
   {word:'NEIGE',emoji:'❄️',clue:'Flocons blancs qui tombent en hiver'},
   {word:'BOUSSOLE',emoji:'🧭',clue:'Objet qui indique toujours le nord'},
   {word:'ETOILE',emoji:'⭐',clue:'Elle scintille dans le ciel la nuit'},
   {word:'PLANETE',emoji:'🪐',clue:'Elle tourne autour du soleil'}
  ];
  const ALPHABET='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const MAX_PETALS=7;

  function flowerSVG(petalsLeft){
   const colors=['#ff477e','#ff7b00','#ffbe0b','#10b981','#0ea5e9','#8b5cf6','#ec4899'];
   const petals=colors.map((col,i)=>{
    const angle=(i*(360/MAX_PETALS)).toFixed(1);
    const fallen=i>=petalsLeft;
    return `<g transform="rotate(${angle} 70 70)"><ellipse class="flower-petal${fallen?' fallen':''}" cx="70" cy="27" rx="14" ry="23" fill="${col}"/></g>`;
   }).join('');
   const face=petalsLeft>0
    ?'<circle cx="62" cy="66" r="3" fill="#422006"/><circle cx="78" cy="66" r="3" fill="#422006"/><path d="M61 76q9 8 18 0" fill="none" stroke="#422006" stroke-width="3" stroke-linecap="round"/>'
    :'<path d="M58 67q4 3 8 0m8 0q4 3 8 0" fill="none" stroke="#422006" stroke-width="2.5" stroke-linecap="round"/><path d="M64 78q6-3 12 0" fill="none" stroke="#422006" stroke-width="2.5" stroke-linecap="round"/>';
   return `<svg class="flower-svg" viewBox="0 0 140 140" role="img" aria-label="Fleur avec ${petalsLeft} pétales sur ${MAX_PETALS}">${petals}<circle cx="70" cy="70" r="22" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>${face}</svg>`;
  }

  function start(){
   bag.clearAll();
   const entry=WORDS[Math.floor(Math.random()*WORDS.length)];
   const guessed=new Set();
   let petalsLeft=MAX_PETALS,hintUsed=false,finished=false;

   function isWordFound(){return entry.word.split('').every(ch=>guessed.has(ch))}

   function render(){
    stage.innerHTML=`
     <div class="game-hud">
      <div class="game-hud-stats">
       <span class="game-hud-chip">🌸 Pétales : <strong>${petalsLeft} / ${MAX_PETALS}</strong></span>
      </div>
      <div class="game-mode-switch">
       <button type="button" class="mode-pill" id="wf-hint" ${hintUsed||finished?'disabled':''}>💡 Révéler 1 lettre</button>
      </div>
     </div>
     <div class="flower-stage">
      <div class="flower-top-row">
       ${flowerSVG(petalsLeft)}
       <div class="flower-clue-box">
        <span class="flower-clue-emoji" aria-hidden="true">${entry.emoji}</span>
        <span class="flower-clue-text">${escapeHTML(entry.clue)}</span>
       </div>
      </div>
      <div class="word-slots" aria-label="Lettres du mot mystère">
       ${entry.word.split('').map(ch=>{
        const show=guessed.has(ch)||finished;
        return `<span class="word-slot${show?' revealed':''}">${show?ch:''}</span>`;
       }).join('')}
      </div>
      <p class="game-status" id="wf-status">${finished?'':'Choisis une lettre pour deviner le mot !'}</p>
      <div class="word-keyboard" id="wf-kb">
       ${ALPHABET.map(ch=>{
        const used=guessed.has(ch);
        const cls=used?(entry.word.includes(ch)?' good':' miss'):'';
        return `<button type="button" class="letter-key${cls}" data-letter="${ch}" ${used||finished?'disabled':''}>${ch}</button>`;
       }).join('')}
      </div>
      <div id="wf-end"></div>
     </div>`;

    $('wf-hint').onclick=()=>{
     if(hintUsed||finished)return;
     const remaining=entry.word.split('').filter(ch=>!guessed.has(ch));
     if(!remaining.length)return;
     hintUsed=true;
     guess(remaining[0],true);
    };
    stage.querySelectorAll('[data-letter]').forEach(btn=>btn.onclick=()=>guess(btn.dataset.letter,false));
   }

   function guess(letter,fromHint){
    if(finished||guessed.has(letter))return;
    guessed.add(letter);
    const hit=entry.word.includes(letter);
    if(hit){
     safePlayNote(659.25,.15);
    }else{
     petalsLeft=Math.max(0,petalsLeft-1);
     safePlayNote(329.63,.16,'sine',.045);
    }
    const won=isWordFound();
    const lost=!won&&petalsLeft===0;
    if(won||lost)finished=true;
    render();
    if(won){
     saveRewardOutcome(game.id,true,petalsLeft);
     renderWinBanner($('wf-end'),{
      won:true,
      title:`🌸 Bravo ! Le mot était ${entry.word} !`,
      text:`Ta fleur garde ${petalsLeft} pétale${petalsLeft>1?'s':''} tout fleuris !`,
      onReplay:start
     });
    }else if(lost){
     saveRewardOutcome(game.id,false,0);
     renderWinBanner($('wf-end'),{
      won:false,
      title:`La fleur s’endort... C’était ${entry.word} ${entry.emoji}`,
      text:'Bien essayé ! Un nouveau mot mystère t’attend.',
      onReplay:start
     });
    }else if($('wf-status')){
     $('wf-status').textContent=fromHint?`💡 Indice : la lettre ${letter} est dans le mot !`:hit?`Super ! La lettre ${letter} y est !`:`Pas de ${letter}... essaie une autre lettre !`;
    }
   }

   bag.on(document,'keydown',e=>{
    if(finished||!$('rewards-dialog').open||currentRewardGameId!=='word-flower')return;
    const key=e.key.toUpperCase();
    if(/^[A-Z]$/.test(key)){e.preventDefault();guess(key,false)}
   });

   render();
  }

  start();
  return ()=>bag.clearAll();
 }

 /* =========================================================================
    9. LABYRINTHE DU TRÉSOR (Interactive Generated Maze)
    ========================================================================= */
 function mountMazeGame(stage,game,player){
  const bag=createTimerBag();
  let size=9;

  function generateMaze(n){
   const grid=Array.from({length:n},()=>Array(n).fill(1));
   const stack=[[1,1]];
   grid[1][1]=0;
   while(stack.length){
    const[r,c]=stack[stack.length-1];
    const dirs=shuffle([[-2,0],[2,0],[0,-2],[0,2]]).filter(([dr,dc])=>{
     const nr=r+dr,nc=c+dc;
     return nr>0&&nr<n-1&&nc>0&&nc<n-1&&grid[nr][nc]===1;
    });
    if(dirs.length){
     const[dr,dc]=dirs[0];
     grid[r+dr/2][c+dc/2]=0;
     grid[r+dr][c+dc]=0;
     stack.push([r+dr,c+dc]);
    }else stack.pop();
   }
   return grid;
  }

  function start(){
   bag.clearAll();
   const grid=generateMaze(size);
   const goalR=size-2,goalC=size-2;
   let pr=1,pc=1,steps=0,shellsFound=0,won=false;
   const visited=new Set(['1,1']);

   // Place 3 coquillages bonus sur le chemin
   const openCells=[];
   for(let r=1;r<size-1;r++)for(let c=1;c<size-1;c++){
    if(grid[r][c]===0&&!(r===1&&c===1)&&!(r===goalR&&c===goalC))openCells.push(`${r},${c}`);
   }
   const shells=new Set(shuffle(openCells).slice(0,3));
   const totalShells=shells.size;

   stage.innerHTML=`
    <div class="game-hud">
     <div class="game-hud-stats">
      <span class="game-hud-chip">👣 Pas : <strong id="mz-steps">0</strong></span>
      <span class="game-hud-chip">🐚 Coquillages : <strong id="mz-shells">0 / ${totalShells}</strong></span>
     </div>
     <div class="game-mode-switch" role="group" aria-label="Taille du labyrinthe">
      <button type="button" class="mode-pill ${size===7?'active':''}" data-size="7">🌱 Doux</button>
      <button type="button" class="mode-pill ${size===9?'active':''}" data-size="9">⛵ Aventure</button>
      <button type="button" class="mode-pill ${size===11?'active':''}" data-size="11">🚀 Défi</button>
     </div>
    </div>
    <p class="game-status" id="mz-status">Guide ${player.avatar} jusqu’au trésor 💎 avec les flèches ou en touchant le chemin !</p>
    <div class="maze-layout">
     <div class="maze-grid" id="mz-grid" style="grid-template-columns:repeat(${size},1fr)"></div>
     <div class="maze-dpad" aria-label="Boutons de déplacement">
      <button type="button" class="dpad-btn dpad-up" data-dir="-1,0" aria-label="Monter">⬆️</button>
      <button type="button" class="dpad-btn dpad-left" data-dir="0,-1" aria-label="Aller à gauche">⬅️</button>
      <span class="dpad-center" aria-hidden="true">${player.avatar}</span>
      <button type="button" class="dpad-btn dpad-right" data-dir="0,1" aria-label="Aller à droite">➡️</button>
      <button type="button" class="dpad-btn dpad-down" data-dir="1,0" aria-label="Descendre">⬇️</button>
     </div>
    </div>
    <div id="mz-end"></div>`;

   stage.querySelectorAll('[data-size]').forEach(btn=>{
    btn.onclick=()=>{size=Number(btn.dataset.size);start()};
   });

   function move(dr,dc){
    if(won)return;
    const nr=pr+dr,nc=pc+dc;
    if(nr<0||nr>=size||nc<0||nc>=size||grid[nr][nc]===1){
     safePlayNote(220,.08,'sine',.03);
     return;
    }
    pr=nr;pc=nc;steps++;
    const key=`${pr},${pc}`;
    visited.add(key);
    $('mz-steps').textContent=String(steps);
    if(shells.has(key)){
     shells.delete(key);shellsFound++;
     $('mz-shells').textContent=`${shellsFound} / ${totalShells}`;
     $('mz-status').textContent='🐚 Super ! Tu as ramassé un coquillage secret !';
     safePlayNote(783.99,.15);
    }else safePlayNote(493.88,.07,'sine',.035);

    if(pr===goalR&&pc===goalC){
     won=true;
     renderGrid();
     $('mz-status').textContent='💎 Trésor trouvé !';
     saveRewardOutcome(game.id,true,steps);
     renderWinBanner($('mz-end'),{
      won:true,
      title:'💎 Coffre au trésor ouvert !',
      text:`Bravo ${player.name} ! Tu as traversé le labyrinthe en ${steps} pas${shellsFound?` et ramassé ${shellsFound}/${totalShells} coquillage${shellsFound>1?'s':''}`:''} !`,
      onReplay:start
     });
    }else renderGrid();
   }

   function handleCellClick(r,c){
    if(won||grid[r][c]===1)return;
    // Permet un pas adjacent ou de glisser d'un pas vers une case visible en ligne droite
    if(r===pr&&c!==pc){
     const dc=c>pc?1:-1;
     let clear=true;
     for(let x=pc+dc;x!==c+dc;x+=dc)if(grid[r][x]===1){clear=false;break}
     if(clear){for(let x=pc+dc;x!==c+dc;x+=dc){move(0,dc);if(won)break}}
     else if(Math.abs(c-pc)===1)move(0,dc);
    }else if(c===pc&&r!==pr){
     const dr=r>pr?1:-1;
     let clear=true;
     for(let y=pr+dr;y!==r+dr;y+=dr)if(grid[y][c]===1){clear=false;break}
     if(clear){for(let y=pr+dr;y!==r+dr;y+=dr){move(dr,0);if(won)break}}
     else if(Math.abs(r-pr)===1)move(dr,0);
    }
   }

   function renderGrid(){
    const el=$('mz-grid');
    let html='';
    for(let r=0;r<size;r++){
     for(let c=0;c<size;c++){
      const key=`${r},${c}`;
      if(grid[r][c]===1){
       html+='<span class="maze-cell wall" aria-hidden="true">🌴</span>';
      }else if(r===pr&&c===pc){
       html+=`<button type="button" class="maze-cell player" data-r="${r}" data-c="${c}" aria-label="Ta position">${player.avatar}</button>`;
      }else if(r===goalR&&c===goalC){
       html+=`<button type="button" class="maze-cell goal" data-r="${r}" data-c="${c}" aria-label="Coffre au trésor">💎</button>`;
      }else if(shells.has(key)){
       html+=`<button type="button" class="maze-cell path${visited.has(key)?' visited':''}" data-r="${r}" data-c="${c}" aria-label="Coquillage">🐚</button>`;
      }else{
       html+=`<button type="button" class="maze-cell path${visited.has(key)?' visited':''}" data-r="${r}" data-c="${c}" aria-label="Chemin"></button>`;
      }
     }
    }
    el.innerHTML=html;
    el.querySelectorAll('button.maze-cell').forEach(btn=>btn.onclick=()=>handleCellClick(Number(btn.dataset.r),Number(btn.dataset.c)));
   }

   stage.querySelectorAll('[data-dir]').forEach(btn=>{
    const[dr,dc]=btn.dataset.dir.split(',').map(Number);
    btn.onclick=()=>move(dr,dc);
   });

   bag.on(document,'keydown',e=>{
    if(won||!$('rewards-dialog').open||currentRewardGameId!=='maze')return;
    const map={ArrowUp:[-1,0],w:[-1,0],W:[-1,0],ArrowDown:[1,0],s:[1,0],S:[1,0],ArrowLeft:[0,-1],a:[0,-1],A:[0,-1],ArrowRight:[0,1],d:[0,1],D:[0,1]};
    if(map[e.key]){e.preventDefault();move(map[e.key][0],map[e.key][1])}
   });

   renderGrid();
  }

  start();
  return ()=>bag.clearAll();
 }

 /* =========================================================================
    10. POP ! LES BULLES (Multi-Stage Joyful Bubble Pop)
    ========================================================================= */
 function mountBubblePopGame(stage,game){
  const bag=createTimerBag();
  const COLORS={
   blue:'radial-gradient(circle at 30% 30%,#7dd3fc,#0284c7)',
   pink:'radial-gradient(circle at 30% 30%,#f9a8d4,#db2777)',
   gold:'radial-gradient(circle at 30% 30%,#fde047,#d97706)',
   green:'radial-gradient(circle at 30% 30%,#6ee7b7,#059669)',
   purple:'radial-gradient(circle at 30% 30%,#c4b5fd,#7c3aed)',
   rainbow:'linear-gradient(135deg,#ff477e,#ffbe0b,#10b981,#0ea5e9,#8b5cf6)'
  };
  const NOTES=[523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5];

  function buildStages(){
   return[
    {
     title:'Défi 1 : Éclate toutes les bulles BLEUES 💙 !',
     bubbles:shuffle([
      ...Array.from({length:5},()=>({label:'💙',bg:COLORS.blue,target:true})),
      ...Array.from({length:3},()=>({label:'💖',bg:COLORS.pink,target:false})),
      ...Array.from({length:2},()=>({label:'💛',bg:COLORS.gold,target:false})),
      ...Array.from({length:2},()=>({label:'💚',bg:COLORS.green,target:false}))
     ]),
     ordered:false
    },
    {
     title:'Défi 2 : Éclate toutes les bulles ÉTOILES ⭐ !',
     bubbles:shuffle([
      ...Array.from({length:5},()=>({label:'⭐',bg:COLORS.gold,target:true})),
      ...Array.from({length:3},()=>({label:'🌙',bg:COLORS.purple,target:false})),
      ...Array.from({length:2},()=>({label:'☁️',bg:COLORS.blue,target:false})),
      ...Array.from({length:2},()=>({label:'🌸',bg:COLORS.pink,target:false}))
     ]),
     ordered:false
    },
    {
     title:'Défi 3 : Éclate les nombres dans l’ordre : 1 → 2 → 3 → 4 → 5 → 6 !',
     bubbles:shuffle([
      {label:'1',bg:COLORS.pink,order:1,target:true},
      {label:'2',bg:COLORS.gold,order:2,target:true},
      {label:'3',bg:COLORS.green,order:3,target:true},
      {label:'4',bg:COLORS.blue,order:4,target:true},
      {label:'5',bg:COLORS.purple,order:5,target:true},
      {label:'6',bg:COLORS.rainbow,order:6,target:true},
      {label:'🫧',bg:COLORS.blue,target:false},
      {label:'🫧',bg:COLORS.pink,target:false}
     ]),
     ordered:true
    },
    {
     title:'Défi 4 : Pluie arc-en-ciel ! Éclate les 8 bulles magiques !',
     bubbles:Array.from({length:8},(_,i)=>({label:['🌈','✨','🎉','⭐','🦄','🎈','💎','🫧'][i],bg:COLORS.rainbow,target:true})),
     ordered:false
    }
   ];
  }

  function start(){
   bag.clearAll();
   const stages=buildStages();
   let stageIdx=0,totalPopped=0,nextNumber=1,remaining=0,transitioning=false;

   stage.innerHTML=`
    <div class="game-hud">
     <div class="game-hud-stats">
      <span class="game-hud-chip">🫧 Défi : <strong id="bp-stage">1 / ${stages.length}</strong></span>
      <span class="game-hud-chip">✨ Éclatées : <strong id="bp-total">0</strong></span>
     </div>
    </div>
    <p class="game-prompt" id="bp-prompt"></p>
    <p class="game-status" id="bp-status">Pop ! Touche les bonnes bulles !</p>
    <div class="bubble-pool" id="bp-pool"></div>
    <div id="bp-end"></div>`;

   function renderStage(){
    transitioning=false;
    const current=stages[stageIdx];
    nextNumber=1;
    remaining=current.bubbles.filter(b=>b.target).length;
    $('bp-stage').textContent=`${stageIdx+1} / ${stages.length}`;
    $('bp-prompt').textContent=current.title;
    $('bp-status').textContent=current.ordered?'Commence par la bulle 1 !':`Il reste ${remaining} bulle${remaining>1?'s':''} à éclater !`;

    const pool=$('bp-pool');
    pool.innerHTML=current.bubbles.map((b,i)=>`<button type="button" class="bubble-btn" data-bubble="${i}" style="background:${b.bg}" aria-label="Bulle ${b.label}">${b.label}</button>`).join('');

    pool.querySelectorAll('[data-bubble]').forEach(btn=>{
     btn.onclick=()=>{
      if(transitioning||btn.classList.contains('popped'))return;
      const b=current.bubbles[Number(btn.dataset.bubble)];
      const isGood=current.ordered?(b.target&&b.order===nextNumber):b.target;
      if(isGood){
       btn.classList.add('popped');
       btn.disabled=true;
       totalPopped++;remaining--;
       if(current.ordered)nextNumber++;
       $('bp-total').textContent=String(totalPopped);
       safePlayNote(NOTES[(totalPopped-1)%NOTES.length],.18,'sine',.06);
       if(remaining<=0){
        transitioning=true;
        $('bp-status').textContent='Pop ! Défi réussi !';
        bag.timeout(()=>{
         stageIdx++;
         if(stageIdx>=stages.length){
          saveRewardOutcome(game.id,true,totalPopped);
          renderWinBanner($('bp-end'),{
           won:true,
           title:'🫧 Champion des bulles !',
           text:`Bravo ! Tu as éclaté les ${totalPopped} bulles des 4 défis !`,
           onReplay:start
          });
         }else renderStage();
        },520);
       }else{
        $('bp-status').textContent=current.ordered?`Super ! Maintenant, éclate le ${nextNumber} !`:`Pop ! Encore ${remaining} bulle${remaining>1?'s':''} !`;
       }
      }else{
       btn.classList.add('wobble');
       bag.timeout(()=>btn.classList.remove('wobble'),240);
       $('bp-status').textContent=current.ordered?`Oups ! Cherche plutôt le nombre ${nextNumber} !`:'Oups ! Ce n’est pas la bonne bulle, essaie une autre !';
       safePlayNote(260,.12,'sine',.04);
      }
     };
    });
   }

   renderStage();
  }

  start();
  return ()=>bag.clearAll();
 }

 /* =========================================================================
    API globale pour ouvrir la Zone récompenses
    ========================================================================= */
 function openRewards(initialGameId=null){
  const p=currentPlayer();
  if(!p){
   pendingRewards=true;
   openProfile();
   return;
  }
  stopVoice();
  if($('journal-dialog')?.open)$('journal-dialog').close();
  const dlg=$('rewards-dialog');
  if(!dlg.open)dlg.showModal();
  if(initialGameId&&REWARD_GAME_MAP[initialGameId]&&isRewardGameUnlocked(REWARD_GAME_MAP[initialGameId],starCount(p),Boolean(state.rewardsUnlockedAll))){
   launchRewardGame(initialGameId);
  }else{
   renderRewardsHub();
  }
 }

 $('rewards-dialog')?.addEventListener('close',()=>{
  cleanupActiveRewardGame();
  currentRewardGameId=null;
 });

 window.openRewards=openRewards;
})();
