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

// Canonical references for imported lore, with compatibility for existing strings.
export const wikiKey = v => String(v||'').toLowerCase().replace(/[^a-z0-9]/g,'');
export const wikiAliases = w => [...new Set([w.alias,...(Array.isArray(w.aliases)?w.aliases:[])].filter(Boolean))];
export const relationName = v => typeof v==='string'?v.replace(/\s*\([^)]*\)\s*$/,'').trim():v?.name||v?.targetId||'';
export function wikiIndex(entries){
 const ids=new Map(entries.map(w=>[w.slug,w])), names=new Map();
 for(const w of entries)for(const name of [w.name,w.ign,...wikiAliases(w)]){if(!name)continue;const k=wikiKey(name);if(!names.has(k))names.set(k,w);else if(names.get(k)!==w)names.set(k,null);}
 return v=>ids.get(typeof v==='object'?v?.targetId:v)||names.get(wikiKey(relationName(v)))||null;
}
export function relationRecord(v,type,resolve){
 const target=resolve(v),name=relationName(v),detail=typeof v==='string'?v.slice(name.length).trim().replace(/^\(|\)$/g,''):v?.detail||'';
 return {targetId:target?.slug||(typeof v==='object'?v?.targetId:undefined),name:target?.name||name,type,state:typeof v==='object'&&v.state?v.state:/\b(former|disbanded|destroyed)\b/i.test(detail)?'former':'unspecified',detail,source:typeof v==='object'?v.source:undefined,episodeId:typeof v==='object'?v.episodeId:undefined};
}
export function groupRelations(w,resolve){
 const records=Array.isArray(w.relationships)&&w.relationships.length?w.relationships.map(r=>relationRecord(r,r.type||'connection',resolve)):[...(w.allies||[]).map(r=>relationRecord(r,'ally',resolve)),...(w.enemies||[]).map(r=>relationRecord(r,'enemy',resolve))];
 const groups=new Map();
 for(const r of records){const k=r.targetId||wikiKey(r.name);if(!k)continue;if(!groups.has(k))groups.set(k,{targetId:r.targetId,name:r.name,records:[]});const g=groups.get(k);const existing=g.records.find(x=>x.type===r.type&&x.state===r.state&&x.detail===r.detail&&x.episodeId===r.episodeId);if(existing){if(r.source&&!existing.sources.includes(r.source))existing.sources.push(r.source);}else g.records.push({...r,sources:r.source?[r.source]:[]});}
 return [...groups.values()];
}
export function profileEpisodes(w,channels,byId){
 return [...new Set([...(channels[w.slug]?.videos||[]).map(v=>v.id),...(w.appearanceIds||[])])].map(id=>byId.get(id)).filter(Boolean).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
}
export function approvedMedia(m){return !!(m&&m.rights==='approved'&&/^\/assets\/[\w./-]+$/.test(m.src||'')&&!m.src.includes('..')&&/^https:\/\//.test(m.source||'')&&m.alt?.trim());}

export function relationshipLabel({type,state,detail}){
 const role=String(type||'connection').replace(/[-_]/g,' ').toLowerCase();
 const note=(detail||'').trim();
 const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
 if(/^later[, ]/i.test(note))return cap('later '+role+note.slice(5));
 if(note&&!/^(former|current)$/i.test(note))return cap(note).replace(/, deceased\b/i,' · Deceased');
 return cap((state==='former'||/^former$/i.test(note)?'former ':state==='current'||/^current$/i.test(note)?'current ':'')+role);
}
export function orderedRelationshipRecords(records){
 const rank=r=>r.state==='current'||/^(current|later)\b/i.test(r.detail||'')?2:r.state==='former'?-1:0;
 return [...records].sort((a,b)=>rank(b)-rank(a));
}

// Public account heads are remote references, not licensed local portraits or canonical historical skins.
export function accountHead(w,enabled=true){
  const p=w?.accountPreview;
  if(!enabled||w?.kind!=='Character'||w.portrayedBy||!p?.source||!['documented-username','matching-public-account'].includes(p.kind)||!(/^[A-Za-z0-9_]{3,16}$/).test(p.account||''))return null;
  return 'https://mc-heads.net/avatar/'+encodeURIComponent(p.account)+'/96';
}
export function lifeStatusHidden(w,hide,revealed=false){return !!(w?.kind==='Character'&&hide&&!revealed);}

export function creatorAvatar(w,channels){
  if(!['wemmbu','parrot','spoke','flamefrags'].includes(w?.slug))return null;
  const url=channels?.[w.slug]?.avatar;
  return /^https:\/\/yt3\.(?:ggpht|googleusercontent)\.com\/[A-Za-z0-9_=.-]+$/.test(url||'')?url:null;
}
export function menuPlacement(rect,viewportWidth,viewportHeight,desiredHeight,minWidth=192){
  const margin=12,gap=6;
  const width=Math.max(1,Math.min(Math.max(rect.width,minWidth),viewportWidth-2*margin));
  const below=Math.max(0,viewportHeight-rect.bottom-gap-margin),above=Math.max(0,rect.top-gap-margin);
  const up=below<desiredHeight&&above>below;
  const maxHeight=Math.max(1,Math.min(desiredHeight,up?above:below));
  const top=Math.max(margin,Math.min(viewportHeight-margin-maxHeight,up?rect.top-gap-maxHeight:rect.bottom+gap));
  return {width,left:Math.max(margin,Math.min(rect.left,viewportWidth-margin-width)),top,maxHeight,up};
}

export function loreSegments(value,entries){
 const text=String(value??''),names=new Map(),ambiguous=new Set();
 for(const w of entries||[]){if(!w?.slug)continue;for(const name of [w.name,w.ign]){if(typeof name!=='string'||name.length<3)continue;if(names.has(name)&&names.get(name)!==w.slug)ambiguous.add(name);else names.set(name,w.slug);}}
 for(const name of ambiguous)names.delete(name);
 const terms=[...names.keys()].sort((a,b)=>b.length-a.length);if(!terms.length)return [{text}];
 const esc=s=>s.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
 const pattern=new RegExp('(^|[^\\p{L}\\p{N}_])('+terms.map(esc).join('|')+')(?=$|[^\\p{L}\\p{N}_])','gu');
 const out=[],used=new Set();let start=0;for(const match of text.matchAll(pattern)){const name=match[2],slug=names.get(name),i=match.index+match[1].length;if(used.has(slug))continue;if(i>start)out.push({text:text.slice(start,i)});out.push({text:name,slug});used.add(slug);start=i+name.length;}if(start<text.length)out.push({text:text.slice(start)});return out.length?out:[{text}];
}
export function wikiSubcategory(w){return w.kind==='Character'?(w.role||w.roster?.group||'Unclassified'):(w.role||w.kind);}
export function accountBody(w,enabled=true){const head=accountHead(w,enabled);return head?head.replace('/avatar/','/body/').replace(/\/96$/,'/240'):null;}

// Protagonists are the four indexed POV creators, not every featured or major character.
export function isProtagonist(w,creators){return w?.kind==='Character'&&Array.isArray(creators)&&creators.some(([,slug])=>slug===w.slug);}
