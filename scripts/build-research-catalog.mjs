// Rebuild the research index from every imported report. No network dependencies.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {data} from '../data.js';
function buildCatalog(data,reports,documents){
 const key=s=>String(s??'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
 const clean=s=>String(s??'').replace(/\*\*|__|`/g,'').trim().replace(/:\s*$/,'');
 const typed=s=>{
   s=clean(s).replace(/^\d+\.\s*/,'').toLowerCase();
   if(/^(?:(?:key|notable|important)\s+)?(?:locations?|places|landmarks)(?:\s+(?:inside|within|in)\s+[\w '’/-]+|\s*\([^)]*\))?$/.test(s))return 'Location';
   if(/^(?:factions?(?:\s*(?:&|\/|and)\s*civilizations?)?|civilizations?|groups)(?:\s*\([^)]*\))?$/.test(s))return 'Faction';
   if(/^(?:(?:key|notable|important)\s+)?(?:weapons|items|artifacts|mechanics|equipment|exploits|tech)(?:\s*[,/&]|\s+and\b|\s+highlighted\b|\s+used\b|$)/.test(s)||/^\d+\s+pantheon items$/.test(s))return 'Item';
   if(/^characters?(?:\s*\([^)]*\))?$/.test(s))return 'Character';
   return null;
 };
 const field=s=>/^(?:metadata|overview|summary|characters?|locations?|factions?|weapons?|items?|artifacts?|mechanics?|aliases|usernames?|username\s*[/&].*|actor(?:\/creator)?|creator|credits|appearance[s]?|actions(?: & motivations)?|motivations?|relationships?|affiliations?|status(?: changes?)?|trivia(?:.*)?|notes?|mentioned(?: only)?|other(?: credits| cameos| featured players| characters)?|supporting characters|role|name|entity|builder credit|key actions|chapter\s+\d.*)$/i.test(s);
 const splitList=s=>{let depth=0,code=false,buf='',out=[];const sep=s.includes(';')?';':',';for(let i=0;i<s.length;i++){const ch=s[i];if(ch==='`')code=!code;if(!code&&ch==='(')depth++;if(!code&&ch===')')depth=Math.max(0,depth-1);if(ch===sep&&!code&&!depth&&!(ch===','&&/\d/.test(s[i-1]||'')&&/\d/.test(s[i+1]||''))){out.push(buf);buf='';}else buf+=ch;}out.push(buf);return out;};
 const nameOnly=s=>clean(s).replace(/\s*\([^)]*(?:\d{1,3}:\d{2}|blocks out|blocks from spawn|mentioned|flashback)[^)]*\)\s*$/i,'').replace(/[.;,]+$/,'').trim();
 const aliases=new Map();for(const w of data.wiki){for(const n of [w.name,w.slug,w.ign,...(Array.isArray(w.aliases)?w.aliases:[])]){if(!key(n))continue;const k=key(n);if(!aliases.has(k))aliases.set(k,new Map());aliases.get(k).set(w.slug,w);}}
 const eps=new Map(Object.values(data.channels).flatMap(c=>c.videos).map(v=>[v.id,v]));const entries=new Map(),episodes=[];
 function add(kind,label,body,vid,sidx){
   label=nameOnly(label);if(label.length<2||label.length>100||field(label)||/^\d+$/.test(label)||!/[a-z]/i.test(label)||!key(label))return;
   if(kind==='Location'&&(/\b(?:were held|was held|was killed|were killed|prisoners were|players were|first appears|reportedly used|was used|are shown)\b/i.test(label)||/^\d+(?:\.\d+)?\s+(?:players|prisoners|piglin bans|pantheon items)\b/i.test(label)||/\b(?:mechanics|equipment|trivia|credits|potion effects|armor trims)\b/i.test(label)))return;
   const scoped=kind==='Location'&&/^(?:island|base|prison|vault|house|cave|village|city|tower|arena|outpost|stronghold|castle|temple|trial chamber|ocean monument|nether fortress|end city|ruins|farm|bunker|hideout)(?:\s*(?:#?\d+|[a-z]))?$/i.test(label);
   const candidates=[...(aliases.get(key(label))?.values()||[])].filter(w=>w.kind===kind||kind==='Item'&&w.kind==='Artifact');const match=candidates.length===1?candidates[0].slug:null;
   const id=kind.toLowerCase()+'-'+key(label)+(scoped?'-'+vid.toLowerCase():'');
   if(!entries.has(id))entries.set(id,{id,kind,label,match,refs:[]});
   const row=entries.get(id);if(!row.refs.some(x=>x.episodeId===vid&&x.section===sidx))row.refs.push({episodeId:vid,section:sidx,excerpt:clean(body).slice(0,360)});
 }
 for(const [vid,r] of reports.sort((a,b)=>a[1].episodeNumber-b[1].episodeNumber)){
   if(!eps.has(vid)||!Array.isArray(r.sections))throw Error('Invalid report '+vid);
   let context=null,top=null;const sectionTypes=new Set();
   for(const [i,s] of r.sections.entries()){
     const title=clean(s.title),body=String(s.body||'');
     if(s.level===2){top=typed(title);context=top;}
     else if(typed(title)){context=typed(title);sectionTypes.add(context);}
     else if(/^(?:trivia|sources?|credits|connections|contradictions|deaths|unresolved)/i.test(title)){context=null;}
     else if(context&&!field(title)&&!/^chapter\b/i.test(title))add(context,title,body||title,vid,i);
     const lines=body.split('\n');let inline=context,groupIndent=-1;
     for(const line of lines){
       const tag=line.match(/^(\s*)(?:[-*]|\d+\.)\s+\*\*(.+?)\*\*(\s*:?\s*)(.*)$/);
       if(tag){
         const indent=tag[1].length,label=clean(tag[2]),tail=tag[4],type=typed(label),hasColon=tag[2].trimEnd().endsWith(':')||tag[3].includes(':');
         if(type){inline=type;groupIndent=indent;sectionTypes.add(type);if(tail.trim())for(const value of splitList(tail)){const n=value.match(/^\s*\*\*(.+?)\*\*/)?.[1]||value;add(type,n,value,vid,i);}continue;}
         if(/^(?:trivia|wiki trivia|credits|source|deaths|other video credits|connections|unresolved|exploits & tech)/i.test(label)){inline=null;continue;}
         if(groupIndent>=0&&indent<=groupIndent&&!context){inline=null;continue;}
         if(inline){sectionTypes.add(inline);add(inline,label,line,vid,i);
           if(inline==='Location'&&!hasColon)for(const m of tail.matchAll(/,\s*\*\*([^*]+)\*\*/g))add(inline,m[1],line,vid,i);
         }
       }else if(inline&&/^\s*\|/.test(line)){
         const first=line.trim().split('|')[1]?.trim();if(first&&!/^[:\- ]+$/.test(first)&&!field(first))add(inline,first,line,vid,i);
       }else if(inline==='Location'&&/^\s+[-*]\s+/.test(line)&&(groupIndent<0||line.search(/\S/)>groupIndent)){
         const value=line.replace(/^\s+[-*]\s+/,'').trim(),n=value.match(/^(.{2,100}?):\s/)?.[1]||value;add(inline,n,value,vid,i);
       }
     }
     if(context)sectionTypes.add(context);
   }
   episodes.push({id:vid,number:r.episodeNumber,sourceVideoId:r.sourceVideoId,sections:r.sections.length,sectionTitles:r.sections.map(s=>s.title),duration:r.duration||null,types:[...sectionTypes]});
 }
 if(episodes.length!==eps.size||new Set(episodes.map(x=>x.number)).size!==episodes.length)throw Error('Archive coverage mismatch');
 const rows=[...entries.values()].sort((a,b)=>a.kind.localeCompare(b.kind)||a.label.localeCompare(b.label)||a.id.localeCompare(b.id));
 return {schema:2,state:'indexed',disclosure:'Contributor research labels, not independently verified identities, appearances or current status. Similar labels may refer to different places.',episodes,documents,entries:rows,counts:{episodes:episodes.length,sections:episodes.reduce((n,r)=>n+r.sections,0),documents:documents.length,entries:rows.length,locations:rows.filter(x=>x.kind==='Location').length,matched:rows.filter(x=>x.match).length,references:rows.reduce((n,r)=>n+r.refs.length,0)}};
}
const reports=readdirSync('research/episodes').filter(x=>/^[\w-]{11}\.json$/.test(x)).map(x=>[x.slice(0,-5),JSON.parse(readFileSync(join('research/episodes',x),'utf8'))]);
const walk=p=>readdirSync(p,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(join(p,x.name)):[join(p,x.name)]);
const docs=walk('research/sources').filter(x=>x.endsWith('.md')).sort();
const catalog=buildCatalog(data,reports,docs),result=JSON.stringify(catalog)+'\n';
if(process.argv.includes('--check')){if(readFileSync('research/catalog.json','utf8')!==result)throw Error('Stale research catalog');}else writeFileSync('research/catalog.json',result);
console.log(JSON.stringify(catalog.counts));
