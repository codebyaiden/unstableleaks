import test from 'node:test';
import assert from 'node:assert/strict';
import {collectViews} from '../scripts/episode-views.mjs';
test('statistics batches unique IDs and accepts actual zero but not missing counts',async()=>{
 const ids=Array.from({length:52},(_,i)=>'vid'+String(i).padStart(8,'0')),calls=[];
 const snapshot=await collectViews([...ids,ids[0],'invalid'],'test',async url=>{
  const batch=new URL(url).searchParams.get('id').split(',');calls.push(batch);
  return {ok:true,json:async()=>({items:batch.map((id,i)=>({id,statistics:i===0?{viewCount:'0'}:i===1?{}:{viewCount:'1234'}}))})};
 });
 assert.deepEqual(calls.map(c=>c.length),[50,2]);assert.equal(snapshot.views[ids[0]],0);
 assert(!Object.hasOwn(snapshot.views,ids[1]));assert.equal(snapshot.views[ids[2]],1234);
});
test('failed and empty API responses do not produce a replacement snapshot',async()=>{
 await assert.rejects(collectViews(['abcdefghijk'],'test',async()=>({ok:false,status:403})));
 await assert.rejects(collectViews(['abcdefghijk'],'test',async()=>({ok:true,json:async()=>({items:[]})})));
});
