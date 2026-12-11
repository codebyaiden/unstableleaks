function leakPath(l){return '/leaks/'+l.slug+'-'+l.id}
function getLeak(data,path){const match=path.match(/^\/(?:leaks\/(?:[a-z0-9-]+-)?|l\/)(\d+)$/);return match?data.leaks.find(l=>l.id===Number(match[1])):undefined}
function matches(item,q){return Object.values(item).filter(v=>typeof v==='string').join(' ').toLowerCase().includes(q.trim().toLowerCase())}
function percentages(p,v){const total=p.yes+p.no+(v==='Yes'||v==='No'?1:0);if(!total)return [50,50];const yes=Math.round(100*(p.yes+(v==='Yes'?1:0))/total);return [yes,100-yes]}
export {leakPath,getLeak,matches,percentages};
