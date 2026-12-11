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

// Original pixel symbols. Indexed Unstable Universe Wiki excerpts checked
// 2026-12-11. Associations do not imply current possession.
export const items = {
  wemmbu: [
    'Gambit',
    'Mace',
    'The wiki identifies Gambit as Wemmbu’s signature mace.',
    'Maces',
    'M2 16h3v-3h3v-3h3V7h2v5h-3v3H7v3H2z',
    'M5 4h3V1h6v3h3v3h2v6h-3v2h-5v-3H8V9H5z',
    'M8 2h5v3H8zm-2 3h3v3H6zm10 3h2v4h-2z',
  ],
  parrot: [
    'Parrot’s Spyglass',
    'Spyglass',
    'Parrot gave the spyglass to Wifies in I Uncovered Minecraft’s Greatest Secret.',
    'Parrot%27s_Spyglass',
    'M1 14h3v-3h3V8h3V5h3V2h4v3h2v4h-3v3h-3v3h-3v2H6v2H3v-2H1z',
    'M5 11h3v3h3v2H7v-2H5zm5-6h3v3h3v3h-3V9h-3z',
    'M13 2h4v3h2v3h-4V5h-2zM2 15h3v3H2z',
  ],
  spoke: [
    'George Junior',
    'Fish bucket',
    'Spoke carried a fish bucket to stand out among the Invisible Mafia.',
    'George_Junior_%28fish_bucket%29',
    'M2 3h16v6h-1v5h-2v4H5v-4H3V9H2z',
    'M3 5h14v5h-2v5H5v-5H3z',
    'M4 7h2v2h2V7h5v1h2v4h-2v1H8v-2H6v2H4z',
  ],
  flamefrags: [
    'The Flame',
    'Netherite sword',
    'The wiki distinguishes this sword from FlameFrags’ Fragger by its Knockback I enchantment.',
    'Swords',
    'M2 8h3v2h2v3h3v2h2v3H9v-2H6v2H4v2H1v-3h2v-2h2v-3H2z',
    'M5 12h2V9h3V6h3V3h3V1h3v6h-2v3h-3v3h-3v2H6z',
    'M8 11h3V8h3V5h3V3h1v4h-2v2h-3v3h-3v2H8z',
  ],
};
export function sprite(k) {
  const x = items[k];
  return Array.isArray(x)
    ? `<svg aria-hidden="true" class="sprite ${k}" viewBox="0 0 20 20" shape-rendering="crispEdges"><path fill="#ad7557" d="${x[4]}"/><path fill="currentColor" d="${x[5]}"/><path fill="#ffe9bf" d="${x[6]}"/></svg>`
    : '';
}
