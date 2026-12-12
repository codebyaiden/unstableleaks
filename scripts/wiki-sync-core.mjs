// Metadata-only synchronization. No content or image copying.
export const DAY=86400000;
export const NAMESPACES=[0,14];
export const ENDPOINT='https://unstable-universe-mc.fandom.com/api.php';
export async function paginate(query,params,extract){
  let continuation={},seen=new Set(),rows=[];
  do {
    const result=await query({...params,...continuation});
    const batch=extract(result);
    if(!Array.isArray(batch))throw Error('Unexpected API response');
    rows.push(...batch);
    continuation=result.continue;
    if(continuation){const k=JSON.stringify(continuation);if(seen.has(k))throw Error('Repeated continuation');seen.add(k);}
    if(seen.size>1000)throw Error('Pagination limit exceeded; no state saved');
  }while(continuation);
  return rows;
}
export function pageRecord(p){
  if(p.missing||p.invalid)return null;
  if(!Number.isInteger(p.pageid)||p.pageid<1||!Number.isInteger(p.lastrevid)||p.lastrevid<1||typeof p.title!=='string'||!NAMESPACES.includes(p.ns))throw Error('Invalid page metadata');
  return {pageId:p.pageid,title:p.title,namespace:p.ns,revisionId:p.lastrevid,redirect:!!p.redirect};
}
export async function inventory(query){
  const rows=[];
  for(const ns of NAMESPACES) rows.push(...await paginate(query,{action:'query',generator:'allpages',gapnamespace:ns,gaplimit:500,prop:'info'},r=>r.query?.pages||[]));
  const map={};
  for(const p of rows){const r=pageRecord(p);if(r)map[r.pageId]=r;}
  if(!Object.keys(map).length)throw Error('Empty inventory; refusing to replace state');
  return map;
}
export function reconcile(previous,current,reviewed={},now){
  const pending={...previous?.pending};
  for(const id of new Set([...Object.keys(previous?.pages||{}),...Object.keys(current)])){
    const before=previous?.pages?.[id],after=current[id];
    if(!after){
      if(before)pending[id]={kind:'removed',page:before,detectedAt:now};
      continue;
    }
    if(!before||before.revisionId!==after.revisionId||before.title!==after.title||before.redirect!==after.redirect||before.namespace!==after.namespace){
      const old=pending[id];
      pending[id]={kind:old?.kind==='new'||!before?'new':'changed',page:after,detectedAt:now};
    }
  }
  for(const [id,event] of Object.entries(pending)){
    // Only acknowledge an exact reviewed version, including rename and deletion.
    const a=reviewed[id];
    if(a&&a.revisionId===event.page.revisionId&&a.title===event.page.title&&!!a.removed===(event.kind==='removed'))delete pending[id];
  }
  return pending;
}
export async function synchronize(query,previous,reviewed={},force=false){
  const info=await query({action:'query',meta:'siteinfo',siprop:'general',curtimestamp:1});
  const until=info.curtimestamp,t=Date.parse(until);
  if(!Number.isFinite(t))throw Error('Invalid server time');
  const valid=previous?.version===1&&previous.pages&&Number.isFinite(Date.parse(previous.cursor))&&Number.isFinite(Date.parse(previous.lastFull));
  let full=force||!valid||t-Date.parse(previous.lastFull)>=7*DAY||t-Date.parse(previous.cursor)>=6*DAY||t<Date.parse(previous.cursor);
  let pages;
  if(!full){
    const since=new Date(Date.parse(previous.cursor)-10*60000).toISOString();
    const changes=await paginate(query,{action:'query',list:'recentchanges',rcnamespace:NAMESPACES.join('|'),rctype:'edit|new|log',rcprop:'title|ids|timestamp|loginfo',rcdir:'newer',rcstart:since,rcend:until,rclimit:500},r=>r.query?.recentchanges||[]);
    // Moves, deletions, restores and other logs require an authoritative inventory.
    full=changes.some(c=>c.type==='log'||!Number.isInteger(c.pageid)||c.pageid<1);
    if(!full){
      pages={...previous.pages};
      const ids=[...new Set(changes.map(c=>c.pageid))];
      for(let i=0;i<ids.length;i+=50){
        const batch=ids.slice(i,i+50);
        const result=await query({action:'query',pageids:batch.join('|'),prop:'info'});
        if(!Array.isArray(result.query?.pages))throw Error('Missing page metadata');
        for(const p of result.query.pages){
          if(p.missing||p.invalid||!NAMESPACES.includes(p.ns)){full=true;break;}
          const r=pageRecord(p);pages[r.pageId]=r;
        }
        if(full)break;
      }
    }
  }
  if(full)pages=await inventory(query);
  return {version:1,cursor:until,lastFull:full?until:previous.lastFull,pages,pending:reconcile(valid?previous:null,pages,reviewed,until),mode:full?'inventory':'incremental'};
}
