import test from 'node:test';
import assert from 'node:assert/strict';
import {paginate,reconcile,synchronize} from '../scripts/wiki-sync-core.mjs';
const p=(id,rev,title='Page '+id,ns=0)=>({pageid:id,lastrevid:rev,title,ns});
const time='2026-12-11T10:00:00Z';
test('paginates and rejects repeating continuation',async()=>{
 let n=0;assert.deepEqual(await paginate(async()=>++n===1?{rows:[1],continue:{apcontinue:'x'}}:{rows:[2]},{},r=>r.rows),[1,2]);
 await assert.rejects(paginate(async()=>({rows:[],continue:{x:1}}),{},r=>r.rows),/Repeated/);
});
test('baseline covers articles and categories, queues all pages',async()=>{
 const s=await synchronize(async q=>q.meta?{curtimestamp:time}:{query:{pages:[q.gapnamespace===0?p(1,3):p(2,4,'Category:People',14)]}},null);
 assert.equal(s.mode,'inventory');assert.equal(Object.keys(s.pending).length,2);
});
test('incremental changes retain unresolved queue and do not duplicate',async()=>{
 const old={version:1,cursor:'2026-12-11T04:00:00Z',lastFull:'2026-12-10T04:00:00Z',pages:{1:{pageId:1,title:'Page 1',namespace:0,revisionId:1,redirect:false}},pending:{}};
 const s=await synchronize(async q=>q.meta?{curtimestamp:time}:q.list?{query:{recentchanges:[{pageid:1,type:'edit'},{pageid:1,type:'edit'}]}}:{query:{pages:[p(1,3)]}},old);
 assert.equal(s.mode,'incremental');assert.equal(s.pending[1].page.revisionId,3);
 assert.equal(Object.keys(s.pending).length,1);
 assert.deepEqual(reconcile(s,s.pages,{1:{revisionId:3,title:'Page 1'}},time),{});
});
test('logs trigger full reconciliation and retain deletion for review',async()=>{
 const old={version:1,cursor:'2026-12-11T04:00:00Z',lastFull:'2026-12-10T04:00:00Z',pages:{1:{pageId:1,title:'Page 1',namespace:0,revisionId:1,redirect:false}},pending:{}};
 const s=await synchronize(async q=>q.meta?{curtimestamp:time}:q.list?{query:{recentchanges:[{type:'log',pageid:1}]}}:{query:{pages:q.gapnamespace===0?[p(2,3)]:[]}},old);
 assert.equal(s.mode,'inventory');assert.equal(s.pending[1].kind,'removed');assert.equal(s.pending[2].kind,'new');
});
