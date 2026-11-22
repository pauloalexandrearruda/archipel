function starsForScore(score){return score===5?3:score>=3?2:score>=1?1:0}
function normalizeProgress(raw){
 const clean={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return clean;
 const bounded=(value,max)=>Number.isFinite(value)?Math.max(0,Math.min(max,Math.trunc(value))):0;
 for(const subject of SUBJECTS)for(const difficulty of Object.keys(DIFFICULTIES)){
  const key=`${subject.id}:${difficulty}`,record=raw[key];if(!record||typeof record!=='object')continue;
  const plays=bounded(record.plays,1000000);if(!plays)continue;
  const best=bounded(record.best,5);clean[key]={best,plays,stars:starsForScore(best)};
 }return clean;
}
function recordGame(player,subject,difficulty,score){
 const key=`${subject}:${difficulty}`,old=player.progress[key]||{best:0,stars:0,plays:0};
 player.progress[key]={best:Math.max(old.best,score),stars:Math.max(old.stars,starsForScore(score)),plays:old.plays+1};
 player.runs=Object.values(player.progress).reduce((n,r)=>n+r.plays,0);
 return starsForScore(score);
}
