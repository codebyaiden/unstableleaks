function leakPath(l){return '/leaks/'+l.slug+'-'+l.id}
function getLeak(data,path){const match=path.match(/^\/(?:leaks\/(?:[a-z0-9-]+-)?|l\/)(\d+)$/);return match?data.leaks.find(l=>l.id===Number(match[1])):undefined}
function matches(item,q){return Object.values(item).filter(v=>typeof v==='string').join(' ').toLowerCase().includes(q.trim().toLowerCase())}
function percentages(p,v){const total=p.yes+p.no+(v==='Yes'||v==='No'?1:0);if(!total)return [50,50];const yes=Math.round(100*(p.yes+(v==='Yes'?1:0))/total);return [yes,100-yes]}
function uploadEstimate(videos,now=Date.now()){
const day=86400000,dates=[...new Set((videos||[]).map(v=>Date.parse(v.date)).filter(t=>Number.isFinite(t)&&t<=now))].sort((a,b)=>b-a).slice(0,9);
if(dates.length<4)return null;
const gaps=dates.slice(1).map((d,i)=>(dates[i]-d)/day).sort((a,b)=>a-b),low=gaps[Math.floor((gaps.length-1)*.25)],high=gaps[Math.ceil((gaps.length-1)*.75)];
const start=dates[0]+low*day,end=dates[0]+high*day,iso=t=>new Date(t).toISOString().slice(0,10);
return {start:iso(start),end:iso(end),count:gaps.length,low,high,overdue:now>=end+day};
}
export {leakPath,getLeak,matches,percentages,uploadEstimate};
