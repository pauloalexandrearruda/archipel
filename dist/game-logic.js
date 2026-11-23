function starsForScore(score,total=ROUND_SIZE){return score>=total?3:score/total>=.6?2:score>0?1:0}
function normalizeProgress(raw){
 const clean={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return clean;
 const bounded=(value,max)=>Number.isFinite(value)?Math.max(0,Math.min(max,Math.trunc(value))):0;
 for(const subject of SUBJECTS)for(const difficulty of Object.keys(DIFFICULTIES)){
  const key=`${subject.id}:${difficulty}`,record=raw[key];if(!record||typeof record!=='object')continue;
  const plays=bounded(record.plays,1000000);if(!plays)continue;
  // Les anciennes parties comptaient cinq questions. Leur dénominateur reste explicite.
  const total=record.total===ROUND_SIZE?ROUND_SIZE:5;
  const best=bounded(record.best,total);clean[key]={best,total,plays,stars:starsForScore(best,total)};
 }return clean;
}
function recordGame(player,subject,difficulty,score,total=ROUND_SIZE){
 const key=`${subject}:${difficulty}`,old=player.progress[key]||{best:0,total,stars:0,plays:0};
 const oldTotal=old.total||5,improved=score/total>=old.best/oldTotal;
 player.progress[key]={best:improved?score:old.best,total:improved?total:oldTotal,stars:Math.max(old.stars,starsForScore(score,total)),plays:old.plays+1};
 player.runs=Object.values(player.progress).reduce((n,r)=>n+r.plays,0);
 return starsForScore(score,total);
}
