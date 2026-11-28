const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'../dist');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const sources=[...html.matchAll(/<script src="([^"]+)"(?: defer)?><\/script>/g)].map(m=>m[1].split('?')[0]);
for(const asset of [...html.matchAll(/(?:src|href)="([^":?#]+\.(?:js|css))(?:\?[^"]*)?"/g)].map(m=>m[1]))assert(fs.existsSync(path.join(root,asset)),`Missing asset ${asset}`);
const dataFiles=sources.filter(f=>!['theme.js','app.js','rewards.js','companion.js'].includes(f));
for(const uiFile of ['theme.js','app.js','rewards.js','companion.js']){
 new vm.Script(fs.readFileSync(path.join(root,uiFile),'utf8'),{filename:uiFile});
}
let seed=81723;const seededMath=Object.create(Math);seededMath.random=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
const context=vm.createContext({console,Math:seededMath,assert});
for(const file of dataFiles)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
const report=vm.runInContext(`(()=>{
 const report={subjects:[],authored:0,sampled:0,shuffleChecks:0,concepts:new Set(),review:[]};
 const normalize=s=>s.normalize('NFC').replace(/\\s+/g,' ').trim();
 for(const subject of SUBJECTS){
  const unique=new Set(),levels={};
  for(const difficulty of Object.keys(DIFFICULTIES)){
   const tuples=BANK[subject.id][difficulty];assert.equal(tuples.length,subject.id==='math'?24:18,subject.id+' '+difficulty);
   const local=new Set();levels[difficulty]=tuples.length;
   for(const tuple of tuples){
    const q=fromTuple(tuple),key=normalize(q.prompt);assert(!local.has(key),'Duplicate question '+key);local.add(key);unique.add(key);
    assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(normalize)).size,4,'Duplicate options '+key);assert(q.options.includes(q.answer));
    const help=getQuestionSupport(q,subject.id),concept=LEARNING_CONCEPTS[help.concept];assert(concept,'Missing concept '+key);assert.equal(concept.subject,subject.id,'Wrong subject '+key);
    assert(help.rephrase&&help.rephrase!==q.prompt,'Missing reformulation '+key);assert(help.example.length>35,'Short example '+key);assert(help.hint&&help.explanation,'Missing teaching text '+key);assert(help.resources.length,'Missing resources '+key);
    help.resources.forEach(r=>assert(/^https:\\/\\//.test(r.url),'Non HTTPS reference'));
    report.concepts.add(help.concept);report.authored++;report.review.push({subject:subject.id,difficulty,question:q.prompt,answer:q.answer,concept:help.concept,rephrase:help.rephrase,hint:help.hint,example:help.example,explanation:help.explanation,resources:help.resources});
    if(subject.id==='math'){
     const match=q.prompt.match(/^Combien font ([\\d ]+) ([+−×÷]) ([\\d ]+) \\?$/);
     if(match){const a=Number(match[1].replaceAll(' ','')),b=Number(match[3].replaceAll(' ','')),expected={'+':a+b,'−':a-b,'×':a*b,'÷':a/b}[match[2]];assert.equal(Number(String(q.answer).replaceAll(' ','')),expected,'Arithmetic '+key)}
    }
   }
   const orders=new Set(),bonusPositions=new Set();
   for(let i=0;i<100;i++){
    const questions=getQuestions(subject.id,difficulty);assert.equal(questions.length,10);assert.equal(new Set(questions.map(q=>q.prompt)).size,10);
    orders.add(questions.map(q=>q.prompt).join('|'));
    const replay=getQuestions(subject.id,difficulty,questions.map(q=>q.prompt));const repeats=replay.filter(q=>questions.some(previous=>previous.prompt===q.prompt)).length;const poolSize=subject.id==='math'?tuples.length+3:subject.id==='history'?tuples.length+WORLD_BONUS[difficulty].length:tuples.length;const expectedRepeats=subject.id==='history'?Math.max(0,(ROUND_SIZE-1)*2-tuples.length)+Math.max(0,2-WORLD_BONUS[difficulty].length):Math.max(0,ROUND_SIZE*2-poolSize);assert.equal(repeats,expectedRepeats,'Repeat count exceeds the minimum allowed by the pool');
    if(subject.id==='history'){assert.equal(questions.filter(q=>q.bonus).length,1);bonusPositions.add(questions.findIndex(q=>q.bonus))}
    for(const q of questions){assert(q.type==='number'||q.options.includes(q.answer));const help=getQuestionSupport(q,subject.id);assert(help.rephrase&&help.example&&help.resources.length,'Incomplete sampled help');report.sampled++;
     if(q.type==='number'){const numbers=q.prompt==='Combien cela fait-il ?'?q.visual.match(/\\d+/g).map(Number):q.prompt.match(/\\d+/g).map(Number);const expected=q.concept==='m-add'?numbers[0]+numbers[1]:q.concept==='m-subtract'?numbers[0]-numbers[1]:numbers[0]*numbers[1];assert.equal(q.answer,expected);assert(Number.isInteger(q.answer)&&q.answer>=0);if(q.concept==='m-add')assert(q.visualAlt.includes(String(numbers[0]))&&q.visualAlt.includes(String(numbers[1])),'Missing accessible calculation')}
    }
   }
   assert(orders.size>10,'Question order is fixed');if(subject.id==='history')assert.equal(bonusPositions.size,10,'Bonus does not reach every question position');report.shuffleChecks++;
  }
  assert(unique.size>=50,'Less than 50 distinct questions '+subject.id);report.subjects.push({id:subject.id,levels,uniqueCore:unique.size,total:getSubjectQuestionCount(subject.id)});
 }
 for(const [difficulty,tuples]of Object.entries(WORLD_BONUS))for(const tuple of tuples){const q={...fromTuple(tuple),bonus:true},help=getQuestionSupport(q,'history');assert(help.rephrase&&help.example&&help.resources.length);assert(LEARNING_CONCEPTS[help.concept]);report.concepts.add(help.concept);report.authored++;report.review.push({subject:'history',difficulty,bonus:true,question:q.prompt,answer:q.answer,concept:help.concept,rephrase:help.rephrase,hint:help.hint,example:help.example,explanation:help.explanation,resources:help.resources})}
 // Cas signalé par l’utilisateur : nom pluriel, pas conjugaison de have.
 const plural=fromTuple(BANK.english.normal.find(t=>t[0]==='Complète : « I have two ___. »'));
 assert.equal(fromTuple(BANK.english.normal[0]).visualAlt,'Illustration : une pomme');
 const pluralHelp=getQuestionSupport(plural,'english');assert.equal(pluralHelp.concept,'e-plural');assert(pluralHelp.example.includes('two pencils'));assert(!pluralHelp.example.includes('has a book'));assert(pluralHelp.resources[0].url.includes('nouns-countable'));
 const have=fromTuple(BANK.english.hard.find(t=>t[0].includes('She ___')));assert.equal(getQuestionSupport(have,'english').concept,'e-have');
 // Chaque emplacement de réponse est possible après mélange, sans modifier la correction.
 const raw=fromTuple(BANK.french.easy[0]),positions=new Set();for(let i=0;i<100;i++){const options=shuffle(raw.options);assert(options.includes(raw.answer));positions.add(options.indexOf(raw.answer))}assert.equal(positions.size,4);
 assert.deepEqual(Array.from({length:11},(_,score)=>starsForScore(score)),[0,1,1,1,1,1,2,2,2,2,3]);
 const a={progress:{},runs:0},b={progress:{},runs:0};recordGame(a,'french','easy',10);recordGame(a,'french','easy',1);recordGame(a,'french','hard',6);assert.equal(a.runs,3);assert.equal(a.progress['french:easy'].stars,3);assert.equal(a.progress['french:easy'].best,10);assert.equal(a.progress['french:hard'].stars,2);assert.equal(Object.keys(b.progress).length,0);
 assert.deepEqual(normalizeProgress(JSON.parse(JSON.stringify(a.progress))),a.progress);
 const legacy={progress:normalizeProgress({'english:normal':{best:4,stars:2,plays:2}})};assert.equal(legacy.progress['english:normal'].total,5);recordGame(legacy,'english','normal',7);assert.equal(legacy.progress['english:normal'].best,4);assert.equal(legacy.progress['english:normal'].total,5);recordGame(legacy,'english','normal',9);assert.equal(legacy.progress['english:normal'].best,9);assert.equal(legacy.progress['english:normal'].total,10);assert.equal(legacy.progress['english:normal'].plays,4);assert.equal(legacy.progress['english:normal'].stars,2);assert.deepEqual(normalizeProgress(JSON.parse(JSON.stringify(legacy.progress))),legacy.progress);
 const repaired=normalizeProgress({'french:easy':{plays:1,best:99,stars:-9},'math:normal':{plays:'bad',best:4},invalid:{plays:1,best:5}});assert.equal(repaired['french:easy'].stars,3);assert.equal(Object.keys(repaired).length,1);
 // Migration v1 -> v2, préservation des matières archivées, fusion sans perte et reprise de partie.
 const v1={players:[{id:'livia-1',name:'  Livia  ',avatar:'🦊',difficulty:'normal',progress:{'french:normal':{best:4,stars:2,plays:2},'music:normal':{best:8,total:10,stars:2,plays:1}}}],currentId:'livia-1',sound:true};
 const migrated=migrateState(v1);assert.equal(migrated.schemaVersion,STATE_SCHEMA_VERSION);assert.equal(migrated.players.length,1);assert.equal(migrated.players[0].name,'Livia');assert.equal(migrated.players[0].progress['french:normal'].total,5);assert.equal(migrated.players[0].archivedProgress['music:normal'].best,8);assert.equal(migrated.players[0].runs,3);
 const backup=createBackupPayload(migrated);assert.equal(backup.app,BACKUP_APP_ID);assert.equal(backup.schemaVersion,STATE_SCHEMA_VERSION);
 const deviceB=migrateState({players:[{id:'other-id',name:'livia',avatar:'🐼',difficulty:'hard',progress:{'french:normal':{best:9,total:10,stars:2,plays:4},'math:normal':{best:10,total:10,stars:3,plays:1}}},{id:'leo-2',name:'Léo',avatar:'🦉',difficulty:'easy',progress:{'science:easy':{best:6,total:10,stars:2,plays:1}}}],currentId:'leo-2',sound:false});
 const mergedOnce=mergeStates(migrated,deviceB);assert.equal(mergedOnce.added,1);assert.equal(mergedOnce.updated,1);assert.equal(mergedOnce.state.players.length,2);
 const liviaMerged=mergedOnce.state.players.find(p=>p.name==='Livia');assert.equal(liviaMerged.progress['french:normal'].best,9);assert.equal(liviaMerged.progress['french:normal'].plays,4);assert.equal(liviaMerged.progress['math:normal'].stars,3);assert.equal(liviaMerged.archivedProgress['music:normal'].best,8);
 const mergedTwice=mergeStates(mergedOnce.state,createBackupPayload(mergedOnce.state));assert.equal(mergedTwice.state.players.length,2);assert.equal(mergedTwice.state.players.find(p=>p.name==='Livia').progress['french:normal'].plays,4);
 assert.throws(()=>mergeStates(migrated,{notAValidBackup:true}));
 const pausedSample=getQuestions('french','normal');
 const resumed=sanitizeActiveQuiz({subjectId:'french',difficulty:'normal',questions:pausedSample,index:2,results:['good','try','good'],answered:true,selectedAnswer:pausedSample[2].options[0]});
 assert.equal(resumed.index,3);assert.equal(resumed.answered,false);assert.equal(resumed.correct,2);assert.equal(resumed.results.length,3);
 const invalidResume=sanitizeActiveQuiz({subjectId:'unknown',difficulty:'normal',questions:pausedSample,index:0});assert.equal(invalidResume,null);
 // Suppression individuelle d’un profil joueur.
 const delNonActive=deletePlayerProfile(mergedOnce.state,'leo-2');assert.equal(delNonActive.removed.name,'Léo');assert.equal(delNonActive.state.players.length,1);assert.equal(delNonActive.state.currentId,liviaMerged.id);
 const delActive=deletePlayerProfile(mergedOnce.state,liviaMerged.id);assert.equal(delActive.removed.name,'Livia');assert.equal(delActive.state.players.length,1);assert.equal(delActive.state.currentId,'leo-2');assert.equal(delActive.state.sound,true);
 const delLast=deletePlayerProfile(delActive.state,'leo-2');assert.equal(delLast.removed.name,'Léo');assert.equal(delLast.state.players.length,0);assert.equal(delLast.state.currentId,null);assert.equal(delLast.state.sound,true);
 const delMissing=deletePlayerProfile(mergedOnce.state,'inexistant');assert.equal(delMissing.removed,null);assert.equal(delMissing.state.players.length,2);
 // Zone récompenses : 10 mini-jeux, déblocage progressif et fusion des records.
 assert.equal(REWARD_GAMES.length,10,'Must define exactly 10 reward mini-games');
 assert.equal(new Set(REWARD_GAMES.map(g=>g.id)).size,10,'Duplicate reward game id');
 assert.equal(REWARD_GAMES[0].starsRequired,0,'First mini-game should be unlocked at 0 stars');
 for(let i=1;i<REWARD_GAMES.length;i++)assert(REWARD_GAMES[i].starsRequired>=REWARD_GAMES[i-1].starsRequired,'Reward unlock thresholds must be non-decreasing');
 const rewardPlayer={id:'r1',name:'Livia',avatar:'🦊',difficulty:'normal',progress:{},rewards:{}};
 assert.equal(getUnlockedRewardGames(rewardPlayer,false).length,1);
 assert.equal(getUnlockedRewardGames(rewardPlayer,true).length,10);
 assert.equal(getNextLockedRewardGame(rewardPlayer,false).id,'tictactoe');
 assert.deepEqual(getNewlyUnlockedRewardGames(0,2).map(g=>g.id),['tictactoe','simon']);
 recordRewardPlay(rewardPlayer,'memory',true,14);recordRewardPlay(rewardPlayer,'memory',true,10);recordRewardPlay(rewardPlayer,'memory',true,16);
 assert.equal(rewardPlayer.rewards.memory.plays,3);assert.equal(rewardPlayer.rewards.memory.wins,3);assert.equal(rewardPlayer.rewards.memory.best,10);
 recordRewardPlay(rewardPlayer,'simon',false,3);recordRewardPlay(rewardPlayer,'simon',true,6);recordRewardPlay(rewardPlayer,'simon',true,5);
 assert.equal(rewardPlayer.rewards.simon.plays,3);assert.equal(rewardPlayer.rewards.simon.wins,2);assert.equal(rewardPlayer.rewards.simon.best,6);
 const cleanRew=sanitizeRewards({memory:{plays:2,wins:5,best:9},unknown:{plays:1,wins:1},simon:{plays:0,wins:0}});
 assert.equal(Object.keys(cleanRew).length,1);assert.equal(cleanRew.memory.wins,2);assert.equal(cleanRew.memory.best,9);
 const rewStateA=migrateState({players:[rewardPlayer],currentId:'r1',rewardsUnlockedAll:false});
 const rewStateB=migrateState({players:[{id:'r1',name:'Livia',progress:{},rewards:{memory:{plays:1,wins:1,best:8},simon:{plays:4,wins:3,best:9}}}],currentId:'r1',rewardsUnlockedAll:true});
 const rewMerged=mergeStates(rewStateA,rewStateB);
 assert.equal(rewMerged.state.rewardsUnlockedAll,true);
 assert.equal(rewMerged.state.players[0].rewards.memory.best,8);
 assert.equal(rewMerged.state.players[0].rewards.simon.best,9);
 assert.equal(rewMerged.state.players[0].rewards.simon.wins,3);
 report.concepts=report.concepts.size;return report;
})()`,context);
const auditDir=path.resolve(__dirname,'../audit');fs.mkdirSync(auditDir,{recursive:true});
fs.writeFileSync(path.join(auditDir,'question-review.json'),JSON.stringify(report.review,null,2));
const {review,...summary}=report;fs.writeFileSync(path.join(auditDir,'automated-results.json'),JSON.stringify(summary,null,2));console.log(JSON.stringify(summary,null,2));
