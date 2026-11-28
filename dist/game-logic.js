const STATE_SCHEMA_VERSION=2;
const BACKUP_APP_ID='archipel-petits-genies';
const ALLOWED_AVATARS=['🦊','🐼','🐸','🐱','🦉','🦄'];
// Si un identifiant de matière change un jour, ajouter 'ancienId':'nouvelId' ici pour migrer les scores sans perte.
const SUBJECT_ALIASES={};
const REWARD_GAMES=[
 {id:'memory',name:'Mémo des animaux',icon:'🃏',starsRequired:0,color:'#ec4899',accent:'#f472b6',bg:'#fdf2f8',category:'Mémoire',bestMode:'min',bestUnit:'essais',description:'Retourne les cartes et trouve toutes les paires d’animaux.'},
 {id:'tictactoe',name:'Morpion du lagon',icon:'⭕',starsRequired:1,color:'#0ea5e9',accent:'#38bdf8',bg:'#f0f9ff',category:'Stratégie',bestMode:'max',bestUnit:'victoires',description:'Aligne trois compagnons avant ton ami du lagon !'},
 {id:'simon',name:'Simon des étoiles',icon:'🎵',starsRequired:2,color:'#8b5cf6',accent:'#a78bfa',bg:'#f5f3ff',category:'Mémoire',bestMode:'max',bestUnit:'notes',description:'Observe et répète la suite lumineuse et musicale.'},
 {id:'star-catcher',name:'Attrape-étoiles',icon:'⭐',starsRequired:4,color:'#f59e0b',accent:'#fbbf24',bg:'#fffbeb',category:'Réflexes',bestMode:'max',bestUnit:'étoiles',description:'Touche les étoiles filantes pour remplir ton bocal magique.'},
 {id:'sliding-puzzle',name:'Taquin des îles',icon:'🧩',starsRequired:6,color:'#10b981',accent:'#34d399',bg:'#ecfdf5',category:'Logique',bestMode:'min',bestUnit:'coups',description:'Fais glisser les tuiles pour remettre l’archipel dans l’ordre.'},
 {id:'odd-one-out',name:'Chasse à l’intrus',icon:'🔍',starsRequired:8,color:'#f97316',accent:'#fb923c',bg:'#fff7ed',category:'Observation',bestMode:'max',bestUnit:'du 1er coup',description:'Repère le seul dessin différent caché dans la grille !'},
 {id:'pattern-match',name:'Suites magiques',icon:'🌈',starsRequired:10,color:'#6366f1',accent:'#818cf8',bg:'#eef2ff',category:'Logique',bestMode:'max',bestUnit:'du 1er coup',description:'Devine quel symbole complète le collier magique.'},
 {id:'word-flower',name:'Fleur mystère',icon:'🌸',starsRequired:13,color:'#e11d74',accent:'#fb7185',bg:'#fff1f2',category:'Mots',bestMode:'max',bestUnit:'pétales',description:'Découvre les lettres du mot secret grâce aux indices.'},
 {id:'maze',name:'Labyrinthe du trésor',icon:'🗺️',starsRequired:16,color:'#0d9488',accent:'#2dd4bf',bg:'#f0fdfa',category:'Aventure',bestMode:'min',bestUnit:'pas',description:'Guide ton compagnon à travers l’île jusqu’au coffre doré !'},
 {id:'bubble-pop',name:'Pop ! Les bulles',icon:'🫧',starsRequired:20,color:'#0284c7',accent:'#38bdf8',bg:'#e0f2fe',category:'Adresse',bestMode:'max',bestUnit:'bulles',description:'Éclate les bonnes bulles colorées au fil de quatre défis !'}
];
const REWARD_GAME_MAP=Object.fromEntries(REWARD_GAMES.map(g=>[g.id,g]));

function playerStarCount(player){return Object.values(player?.progress||{}).reduce((sum,r)=>sum+(Number.isFinite(r?.stars)?Math.max(0,Math.min(3,r.stars)):0),0)}
function isRewardGameUnlocked(game,stars,unlockAll=false){return Boolean(game&&(unlockAll||stars>=game.starsRequired))}
function getUnlockedRewardGames(player,unlockAll=false){const stars=playerStarCount(player);return REWARD_GAMES.filter(g=>isRewardGameUnlocked(g,stars,unlockAll))}
function getNextLockedRewardGame(player,unlockAll=false){if(unlockAll)return null;const stars=playerStarCount(player);return REWARD_GAMES.find(g=>stars<g.starsRequired)||null}
function getNewlyUnlockedRewardGames(beforeStars,afterStars){return REWARD_GAMES.filter(g=>g.starsRequired>beforeStars&&g.starsRequired<=afterStars)}
function sanitizeRewards(raw){
 const clean={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return clean;
 for(const game of REWARD_GAMES){
  const rec=raw[game.id];if(!rec||typeof rec!=='object'||Array.isArray(rec))continue;
  const plays=boundedInt(rec.plays,1000000);
  if(!plays)continue;
  const wins=boundedInt(rec.wins,plays);
  const entry={plays,wins};
  if(Number.isFinite(rec.best)&&rec.best>=0)entry.best=boundedInt(rec.best,1000000);
  clean[game.id]=entry;
 }
 return clean;
}
function mergeRewardRecord(game,first,second){
 if(!first)return second;if(!second)return first;
 const merged={plays:Math.max(first.plays,second.plays),wins:Math.max(first.wins,second.wins)};
 if(first.best!==undefined&&second.best!==undefined){
  merged.best=game.bestMode==='min'?Math.min(first.best,second.best):Math.max(first.best,second.best);
 }else if(first.best!==undefined)merged.best=first.best;
 else if(second.best!==undefined)merged.best=second.best;
 return merged;
}
function mergeRewards(first,second){
 const a=sanitizeRewards(first),b=sanitizeRewards(second),merged={};
 for(const game of REWARD_GAMES){
  const rec=mergeRewardRecord(game,a[game.id],b[game.id]);
  if(rec)merged[game.id]=rec;
 }
 return merged;
}
function recordRewardPlay(player,gameId,won,score=null){
 const game=REWARD_GAME_MAP[gameId];if(!player||!game)return null;
 player.rewards=sanitizeRewards(player.rewards);
 const old=player.rewards[gameId]||{plays:0,wins:0};
 const next={plays:old.plays+1,wins:old.wins+(won?1:0)};
 if(old.best!==undefined)next.best=old.best;
 if(Number.isFinite(score)&&score>=0&&(won||game.bestMode==='max')){
  const cleanScore=boundedInt(score,1000000);
  if(next.best===undefined)next.best=cleanScore;
  else next.best=game.bestMode==='min'?Math.min(next.best,cleanScore):Math.max(next.best,cleanScore);
 }
 player.rewards[gameId]=next;
 player.updatedAt=new Date().toISOString();
 return next;
}

function starsForScore(score,total=ROUND_SIZE){return score>=total?3:score/total>=.6?2:score>0?1:0}
function boundedInt(value,max,min=0){return Number.isFinite(value)?Math.max(min,Math.min(max,Math.trunc(value))):min}
function normalizeRecord(record){
 if(!record||typeof record!=='object'||Array.isArray(record))return null;
 const plays=boundedInt(record.plays,1000000);if(!plays)return null;
 // Les anciennes parties comptaient cinq questions. Leur dénominateur reste explicite.
 const total=Number.isInteger(record.total)&&record.total>=1&&record.total<=100?record.total:5;
 const best=boundedInt(record.best,total);
 return{best,total,plays,stars:starsForScore(best,total)};
}
function mergeProgressRecord(first,second){
 if(!first)return second;if(!second)return first;
 const ratioA=first.best/first.total,ratioB=second.best/second.total;
 const useSecond=ratioB>ratioA||(ratioB===ratioA&&second.total>=first.total);
 return{
  best:useSecond?second.best:first.best,
  total:useSecond?second.total:first.total,
  plays:Math.max(first.plays,second.plays),
  stars:Math.max(first.stars,second.stars)
 };
}
function remapRawProgress(raw){
 const mapped={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return mapped;
 for(const[key,value]of Object.entries(raw)){
  const parts=String(key).split(':');
  const targetKey=parts.length===2&&SUBJECT_ALIASES[parts[0]]?`${SUBJECT_ALIASES[parts[0]]}:${parts[1]}`:key;
  const clean=normalizeRecord(value);if(!clean)continue;
  mapped[targetKey]=mergeProgressRecord(mapped[targetKey],clean);
 }
 return mapped;
}
function normalizeProgress(raw){
 const clean={},mapped=remapRawProgress(raw);
 for(const subject of SUBJECTS)for(const difficulty of Object.keys(DIFFICULTIES)){
  const key=`${subject.id}:${difficulty}`;if(mapped[key])clean[key]=mapped[key];
 }
 return clean;
}
function extractArchivedProgress(raw){
 const archived={},mapped=remapRawProgress(raw);
 const activeKeys=new Set();
 for(const subject of SUBJECTS)for(const difficulty of Object.keys(DIFFICULTIES))activeKeys.add(`${subject.id}:${difficulty}`);
 for(const[key,record]of Object.entries(mapped)){
  if(!activeKeys.has(key)&&/^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(key))archived[key]=record;
 }
 return archived;
}
function sanitizeRecentQuestions(raw){
 const clean={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return clean;
 for(const[key,list]of Object.entries(raw)){
  if(!/^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(key)||!Array.isArray(list))continue;
  const items=list.filter(item=>typeof item==='string'&&item.trim()).slice(0,20);
  if(items.length)clean[key]=items;
 }
 return clean;
}
function sanitizeSavedQuestion(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 if(typeof raw.prompt!=='string'||!raw.prompt.trim())return null;
 if(raw.answer===undefined||raw.answer===null)return null;
 const type=raw.type==='number'?'number':'choice';
 if(type==='choice'){
  if(!Array.isArray(raw.options)||raw.options.length<2||!raw.options.every(o=>typeof o==='string'))return null;
  if(!raw.options.includes(String(raw.answer)))return null;
 }else if(!Number.isFinite(Number(raw.answer)))return null;
 const question={
  prompt:raw.prompt,
  type,
  answer:type==='number'?Number(raw.answer):String(raw.answer),
  explanation:typeof raw.explanation==='string'?raw.explanation:'',
  hint:typeof raw.hint==='string'?raw.hint:''
 };
 if(type==='choice')question.options=raw.options.slice();
 if(typeof raw.visual==='string')question.visual=raw.visual;
 if(typeof raw.visualAlt==='string')question.visualAlt=raw.visualAlt;
 if(typeof raw.concept==='string')question.concept=raw.concept;
 if(raw.bonus===true)question.bonus=true;
 return question;
}
function sanitizeActiveQuiz(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 const subjectId=SUBJECT_ALIASES[raw.subjectId]||raw.subjectId;
 if(!SUBJECTS.some(s=>s.id===subjectId)||!DIFFICULTIES[raw.difficulty])return null;
 if(!Array.isArray(raw.questions)||!raw.questions.length||raw.questions.length>50)return null;
 const questions=raw.questions.map(sanitizeSavedQuestion);
 if(questions.some(q=>!q))return null;
 const total=questions.length;
 const rawResults=Array.isArray(raw.results)?raw.results.filter(r=>r==='good'||r==='try').slice(0,total):[];
 let index=boundedInt(raw.index,total-1,0);
 let answered=raw.answered===true;
 if(answered&&index<total-1){index++;answered=false}
 if(rawResults.length>index+(answered?1:0))rawResults.length=index+(answered?1:0);
 const correct=rawResults.filter(r=>r==='good').length;
 const currentQ=questions[index];
 let selectedAnswer=null;
 if(!answered&&raw.selectedAnswer!==null&&raw.selectedAnswer!==undefined){
  if(currentQ.type==='choice'&&currentQ.options.includes(String(raw.selectedAnswer)))selectedAnswer=String(raw.selectedAnswer);
  else if(currentQ.type==='number'&&/^\d{1,6}$/.test(String(raw.selectedAnswer)))selectedAnswer=String(raw.selectedAnswer);
 }
 return{
  subjectId,
  difficulty:raw.difficulty,
  questions,
  index,
  correct,
  results:rawResults,
  answered,
  selectedAnswer,
  savedAt:typeof raw.savedAt==='string'?raw.savedAt:new Date().toISOString()
 };
}
function sanitizePlayer(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 if(typeof raw.name!=='string')return null;
 const name=raw.name.trim().replace(/\s+/g,' ').slice(0,24);if(!name)return null;
 const id=typeof raw.id==='string'&&raw.id.trim()?raw.id.trim().slice(0,64):`p${Date.now()}${Math.random().toString(36).slice(2,8)}`;
 const combinedRaw={...(raw.archivedProgress&&typeof raw.archivedProgress==='object'?raw.archivedProgress:{}),...(raw.progress&&typeof raw.progress==='object'?raw.progress:{})};
 const progress=normalizeProgress(combinedRaw);
 const archivedProgress=extractArchivedProgress(combinedRaw);
 const runs=Object.values(progress).reduce((n,r)=>n+r.plays,0)+Object.values(archivedProgress).reduce((n,r)=>n+r.plays,0);
 const now=new Date().toISOString();
 const player={
  id,
  name,
  avatar:ALLOWED_AVATARS.includes(raw.avatar)?raw.avatar:'🦊',
  difficulty:DIFFICULTIES[raw.difficulty]?raw.difficulty:'normal',
  progress,
  rewards:sanitizeRewards(raw.rewards),
  runs,
  recentQuestions:sanitizeRecentQuestions(raw.recentQuestions),
  createdAt:typeof raw.createdAt==='string'?raw.createdAt:now,
  updatedAt:typeof raw.updatedAt==='string'?raw.updatedAt:now
 };
 if(Object.keys(archivedProgress).length)player.archivedProgress=archivedProgress;
 const activeQuiz=sanitizeActiveQuiz(raw.activeQuiz);
 if(activeQuiz)player.activeQuiz=activeQuiz;
 return player;
}
function migrateState(raw){
 const source=raw&&typeof raw==='object'&&raw.state&&typeof raw.state==='object'?raw.state:raw;
 const now=new Date().toISOString();
 const clean={schemaVersion:STATE_SCHEMA_VERSION,updatedAt:typeof source?.updatedAt==='string'?source.updatedAt:now,players:[],currentId:null,sound:source?.sound===true,rewardsUnlockedAll:source?.rewardsUnlockedAll===true};
 if(source&&Array.isArray(source.players)){
  const seenIds=new Set();
  for(const item of source.players){
   const player=sanitizePlayer(item);
   if(!player||seenIds.has(player.id))continue;
   seenIds.add(player.id);
   clean.players.push(player);
  }
  clean.currentId=clean.players.some(p=>p.id===source.currentId)?source.currentId:(clean.players[0]?.id||null);
 }
 return clean;
}
function createBackupPayload(state){
 return{
  app:BACKUP_APP_ID,
  schemaVersion:STATE_SCHEMA_VERSION,
  exportedAt:new Date().toISOString(),
  state:migrateState(state)
 };
}
function mergeStates(currentState,importedRaw){
 const rawSource=importedRaw&&typeof importedRaw==='object'&&importedRaw.state&&typeof importedRaw.state==='object'?importedRaw.state:importedRaw;
 if(!rawSource||typeof rawSource!=='object'||!Array.isArray(rawSource.players)){
  throw new Error('Ce fichier ne contient pas de sauvegarde valide de L’Archipel.');
 }
 const base=migrateState(currentState),incoming=migrateState(importedRaw);
 const normalizeName=name=>name.toLocaleLowerCase('fr-CA').trim();
 const mergedPlayers=base.players.map(p=>JSON.parse(JSON.stringify(p)));
 let added=0,updated=0;
 for(const inc of incoming.players){
  const existing=mergedPlayers.find(p=>p.id===inc.id)||mergedPlayers.find(p=>normalizeName(p.name)===normalizeName(inc.name));
  if(!existing){
   mergedPlayers.push(JSON.parse(JSON.stringify(inc)));
   added++;
   continue;
  }
  const combined={...(existing.archivedProgress||{}),...(existing.progress||{})};
  for(const[key,rec]of Object.entries({...(inc.archivedProgress||{}),...(inc.progress||{})})){
   combined[key]=mergeProgressRecord(combined[key],rec);
  }
  existing.progress=normalizeProgress(combined);
  existing.rewards=mergeRewards(existing.rewards,inc.rewards);
  const archived=extractArchivedProgress(combined);
  if(Object.keys(archived).length)existing.archivedProgress=archived;else delete existing.archivedProgress;
  existing.runs=Object.values(existing.progress).reduce((n,r)=>n+r.plays,0)+Object.values(archived).reduce((n,r)=>n+r.plays,0);
  existing.recentQuestions={...inc.recentQuestions,...existing.recentQuestions};
  if(inc.activeQuiz&&(!existing.activeQuiz||inc.activeQuiz.savedAt>existing.activeQuiz.savedAt)){
   existing.activeQuiz=JSON.parse(JSON.stringify(inc.activeQuiz));
  }
  if(inc.updatedAt>existing.updatedAt){
   existing.avatar=inc.avatar;
   existing.difficulty=inc.difficulty;
   existing.updatedAt=inc.updatedAt;
  }
  if(inc.createdAt<existing.createdAt)existing.createdAt=inc.createdAt;
  updated++;
 }
 const nextState=migrateState({
  schemaVersion:STATE_SCHEMA_VERSION,
  updatedAt:new Date().toISOString(),
  players:mergedPlayers,
  currentId:base.currentId||incoming.currentId||mergedPlayers[0]?.id||null,
  sound:base.sound,
  rewardsUnlockedAll:base.rewardsUnlockedAll||incoming.rewardsUnlockedAll
 });
 return{state:nextState,added,updated,totalImported:incoming.players.length};
}
function deletePlayerProfile(currentState,playerId){
 const base=migrateState(currentState);
 if(typeof playerId!=='string'||!playerId.trim())return{state:base,removed:null};
 const index=base.players.findIndex(p=>p.id===playerId);
 if(index===-1)return{state:base,removed:null};
 const removed=base.players[index];
 const remaining=base.players.filter(p=>p.id!==playerId);
 const nextCurrentId=base.currentId===playerId?(remaining[0]?.id||null):(remaining.some(p=>p.id===base.currentId)?base.currentId:(remaining[0]?.id||null));
 const nextState=migrateState({
  schemaVersion:STATE_SCHEMA_VERSION,
  updatedAt:new Date().toISOString(),
  players:remaining,
  currentId:nextCurrentId,
  sound:base.sound,
  rewardsUnlockedAll:base.rewardsUnlockedAll
 });
 return{state:nextState,removed};
}
function recordGame(player,subject,difficulty,score,total=ROUND_SIZE){
 const key=`${subject}:${difficulty}`,old=player.progress[key]||{best:0,total,stars:0,plays:0};
 const oldTotal=old.total||5,improved=score/total>=old.best/oldTotal;
 player.progress[key]={best:improved?score:old.best,total:improved?total:oldTotal,stars:Math.max(old.stars,starsForScore(score,total)),plays:old.plays+1};
 const archivedPlays=Object.values(player.archivedProgress||{}).reduce((n,r)=>n+r.plays,0);
 player.runs=Object.values(player.progress).reduce((n,r)=>n+r.plays,0)+archivedPlays;
 player.updatedAt=new Date().toISOString();
 return starsForScore(score,total);
}
