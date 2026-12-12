import test from 'node:test';
import assert from 'node:assert/strict';
import {collectViews,collectUploads,shouldRefresh} from '../scripts/episode-views.mjs';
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

test('discovery uses uploads playlists and does not invent episode membership',async()=>{
 const channels={wemmbu:{handle:'@wemmbumc',videos:[{id:'abcdefghijk',date:'2026-12-10'}]}};
 const response=items=>({ok:true,json:async()=>({items})});
 const rows=await collectUploads(channels,'test',async url=>{
  const u=new URL(url);
  if(u.pathname.endsWith('/channels'))return response([{id:'channel',contentDetails:{relatedPlaylists:{uploads:'playlist'}}}]);
  if(u.pathname.endsWith('/playlistItems'))return response(['abcdefghijk','12345678901','12345678902','12345678903'].map(videoId=>({contentDetails:{videoId,videoPublishedAt:videoId==='12345678903'?'2026-12-01T00:00:00Z':'2026-12-11T00:00:00Z'}})));
  assert.equal(u.searchParams.get('id'),'12345678901,12345678902');
  return response(['12345678901','12345678902'].map(id=>({id,snippet:{title:'New video',channelId:'channel',publishedAt:'2026-12-11T00:00:00Z',liveBroadcastContent:id.endsWith('2')?'upcoming':'none'},status:{privacyStatus:'public',uploadStatus:'processed'},statistics:{viewCount:'50'},contentDetails:{duration:'PT1H'}})));
 });
 assert.deepEqual(rows.map(v=>v.id),['12345678901']);assert.equal(rows[0].views,50);
 const checkedAt='2026-12-12T00:00:00Z';
 assert(!shouldRefresh({checkedAt,uploads:rows},rows,Date.parse(checkedAt)+3600000));
 assert(shouldRefresh({checkedAt,uploads:[]},rows,Date.parse(checkedAt)+3600000));
 assert(shouldRefresh({checkedAt,uploads:rows},rows,Date.parse(checkedAt)+86400000));
});
