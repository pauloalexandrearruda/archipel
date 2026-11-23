const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'../dist');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const sources=[...html.matchAll(/<script src="([^"]+)"(?: defer)?><\/script>/g)].map(m=>m[1]);
for(const asset of [...html.matchAll(/(?:src|href)="([^":?#]+\.(?:js|css))"/g)].map(m=>m[1]))assert(fs.existsSync(path.join(root,asset)),`Missing asset ${asset}`);
const dataFiles=sources.filter(f=>!['theme.js','app.js','companion.js'].includes(f));
let seed=81723;const seededMath=Object.create(Math);seededMath.random=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
const context=vm.createContext({console,Math:seededMath,assert});
for(const file of dataFiles)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
const report=vm.runInContext(`(()=>{
 const report={subjects:[],authored:0,sampled:0,shuffleChecks:0,concepts:new Set(),review:[]};
 const normalize=s=>s.normalize('NFC').replace(/\\s+/g,' ').trim();
 for(const subject of SUBJECTS){
  const unique=new Set(),levels={};
  for(const difficulty of Object.keys(DIFFICULTIES)){
   const tuples=BANK[subject.id][difficulty];assert.equal(tuples.length,18,subject.id+' '+difficulty);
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
    const replay=getQuestions(subject.id,difficulty,questions.map(q=>q.prompt));const repeats=replay.filter(q=>questions.some(previous=>previous.prompt===q.prompt)).length;assert.equal(repeats,['math','history'].includes(subject.id)?0:2,'Repeat count exceeds the minimum allowed by the pool');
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
 report.concepts=report.concepts.size;return report;
})()`,context);
const auditDir=path.resolve(__dirname,'../audit');fs.mkdirSync(auditDir,{recursive:true});
fs.writeFileSync(path.join(auditDir,'question-review.json'),JSON.stringify(report.review,null,2));
const {review,...summary}=report;fs.writeFileSync(path.join(auditDir,'automated-results.json'),JSON.stringify(summary,null,2));console.log(JSON.stringify(summary,null,2));
