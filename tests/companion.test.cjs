const {readFileSync}=require('node:fs');
const {resolve}=require('node:path');
const vm=require('node:vm');
const context=vm.createContext({console});
for(const file of ['questions.js','tutor-content.js'])vm.runInContext(readFileSync(resolve(__dirname,'../dist',file),'utf8'),context,{filename:file});
vm.runInContext(`
const assert=(condition,message)=>{if(!condition)throw Error(message)};
let reviewed=0;
for(const [subject,levels] of Object.entries(REPHRASES))for(const [level,rephrases] of Object.entries(levels)){
 assert(rephrases.length===BANK[subject][level].length,'Reformulations manquantes : '+subject+' '+level);
 BANK[subject][level].forEach(tuple=>{
  const q=fromTuple(tuple),help=getQuestionSupport(q,subject);
  assert(help.rephrase!==q.prompt&&help.rephrase.length>15,'Reformulation absente : '+q.prompt);
  assert(help.example.length>30,'Exemple absent : '+q.prompt);
  assert(help.resources.length>0,'Référence absente : '+q.prompt);
  help.resources.forEach(resource=>assert(/^https:\\/\\//.test(resource.url),'Référence non HTTPS'));
  reviewed++;
 });
}
for(const [level,tuples] of Object.entries(WORLD_BONUS))tuples.forEach(tuple=>{
 const q={...fromTuple(tuple),bonus:true},help=getQuestionSupport(q,'history');
 assert(help.rephrase&&help.rephrase!==q.prompt,'Reformulation bonus absente');
 assert(help.resources.length>0,'Référence bonus absente');reviewed++;
});
for(const level of Object.keys(DIFFICULTIES))for(let i=0;i<60;i++)makeMath(level).forEach(q=>{
 const help=getQuestionSupport(q,'math');
 assert(help.rephrase&&help.rephrase!==q.prompt,'Reformulation mathématique absente');
 assert(help.example.length>30&&help.hint&&help.resources.length,'Aide mathématique incomplète');
 if(q.type==='number'&&q.visual.includes('+'))assert(help.rephrase.includes(q.visual),'Mauvais nombres pour une addition');
 if(q.type==='number'&&/coquillages|paniers/.test(q.prompt))q.prompt.match(/\\d+/g).forEach(n=>assert(help.rephrase.includes(n),'Mauvais nombre dans le problème reformulé'));
});
assert(SUPPORT_REPHRASES.size===102,'Toutes les questions rédigées doivent avoir leur reformulation');
assert(getLearningResources({visual:'🧭',prompt:'orientation'},'geography')[0].url.includes('m1709p12'),'Référence des points cardinaux incorrecte');
assert(getLearningResources({bonus:true,prompt:'Empire inca'},'history')[0].url.includes('incas-1500'),'Référence inca incorrecte');
console.log('Compagnon : '+reviewed+' questions et bonus, 102 reformulations, calculs générés aux 3 difficultés et références vérifiés.');
`,context);
