// Les nouvelles questions déclarent explicitement la notion enseignée.
function question(prompt,answer,wrong,explanation,hint,rephrase,concept,visual=''){
 return[prompt,[answer,...wrong],0,explanation,hint,visual,rephrase,undefined,concept];
}
function addQuestions(subject,difficulty,items){BANK[subject][difficulty].push(...items)}
function getSubjectQuestionCount(subject){return Object.values(BANK[subject]).reduce((n,rows)=>n+rows.length,0)+(subject==='history'?Object.values(WORLD_BONUS).reduce((n,rows)=>n+rows.length,0):0)}
