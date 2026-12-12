import {data} from '../data.js';
import {writeFile,rename,readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

// No browser credentials, scraping, or fabricated zero counts.
export async function collectViews(ids,key,request=fetch){
  if(!key)throw Error('YOUTUBE_API_KEY is required');
  const unique=[...new Set(ids.filter(id=>/^[\w-]{11}$/.test(id)))];
  const views={};
  for(let i=0;i<unique.length;i+=50){
    const batch=unique.slice(i,i+50);
    const query=new URLSearchParams({part:'statistics',id:batch.join(','),key,fields:'items(id,statistics(viewCount))'});
    let response;
    try{response=await request('https://www.googleapis.com/youtube/v3/videos?'+query,{signal:AbortSignal.timeout(30000)});}
    catch{throw Error('YouTube statistics request failed');}
    if(!response.ok)throw Error('YouTube API returned HTTP '+response.status);
    const result=await response.json();
    if(!Array.isArray(result.items))throw Error('Invalid YouTube response');
    for(const item of result.items){
      const raw=item.statistics?.viewCount;
      if(typeof raw!=='string'||!/^\d+$/.test(raw)||!batch.includes(item.id))continue;
      const n=Number(raw);
      if(Number.isSafeInteger(n)&&n>=0)views[item.id]=n;
    }
  }
  if(!Object.keys(views).length)throw Error('No view counts returned; previous snapshot retained');
  return {checkedAt:new Date().toISOString(),views};
}
// Resolve each creator's actual uploads playlist. Never infer series membership from a title.
export async function collectUploads(channels,key,request=fetch){
  if(!key)throw Error('YOUTUBE_API_KEY is required');
  const api=async(resource,params)=>{
    let response;
    try{response=await request('https://www.googleapis.com/youtube/v3/'+resource+'?'+new URLSearchParams({...params,key}),{signal:AbortSignal.timeout(30000)});}
    catch{throw Error('YouTube upload request failed');}
    if(!response.ok)throw Error('YouTube API returned HTTP '+response.status);
    const result=await response.json();
    if(!Array.isArray(result.items))throw Error('Invalid YouTube response');
    return result.items;
  };
  const known=new Set(Object.values(channels).flatMap(c=>(c.videos||[]).map(v=>v.id)));
  const candidates=new Map();
  for(const [creator,channel] of Object.entries(channels)){
    if(!channel.handle||!channel.videos?.length)continue;
    const info=await api('channels',{part:'contentDetails',forHandle:channel.handle,fields:'items(id,contentDetails(relatedPlaylists(uploads)))'});
    const channelId=info[0]?.id, playlist=info[0]?.contentDetails?.relatedPlaylists?.uploads;
    if(!channelId||!playlist)throw Error('Could not resolve channel '+creator);
    const cutoff=channel.videos.map(v=>v.date||'').sort().at(-1);
    const recent=await api('playlistItems',{part:'contentDetails',playlistId:playlist,maxResults:'25',fields:'items(contentDetails(videoId,videoPublishedAt))'});
    for(const row of recent){
      const id=row.contentDetails?.videoId, published=row.contentDetails?.videoPublishedAt;
      if(!/^[\w-]{11}$/.test(id||'')||known.has(id)||!Number.isFinite(Date.parse(published))||published.slice(0,10)<cutoff)continue;
      candidates.set(id,{creator,channelId});
    }
  }
  const uploads=[],ids=[...candidates.keys()];
  for(let i=0;i<ids.length;i+=50){
    const batch=ids.slice(i,i+50);
    const items=await api('videos',{part:'snippet,contentDetails,statistics,status',id:batch.join(','),fields:'items(id,snippet(title,channelId,publishedAt,liveBroadcastContent),contentDetails(duration),statistics(viewCount),status(privacyStatus,uploadStatus))'});
    for(const v of items){
      const c=candidates.get(v.id),s=v.snippet;
      if(!c||!batch.includes(v.id)||s?.channelId!==c.channelId||!s.title||!Number.isFinite(Date.parse(s.publishedAt))||v.status?.privacyStatus!=='public'||(v.status?.uploadStatus&&v.status.uploadStatus!=='processed')||s.liveBroadcastContent==='upcoming')continue;
      const count=Number(v.statistics?.viewCount);
      uploads.push({id:v.id,creator:c.creator,title:s.title,publishedAt:s.publishedAt,duration:v.contentDetails?.duration||null,live:s.liveBroadcastContent==='live',views:typeof v.statistics?.viewCount==='string'&&/^\d+$/.test(v.statistics.viewCount)&&Number.isSafeInteger(count)?count:null});
    }
  }
  return uploads.sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)||a.id.localeCompare(b.id));
}
export function shouldRefresh(previous,uploads,now=Date.now()){
  const age=now-Date.parse(previous?.checkedAt);
  const key=rows=>JSON.stringify((rows||[]).map(v=>[v.id,v.live]).sort((a,b)=>a[0].localeCompare(b[0])));
  return !Array.isArray(previous?.uploads)||!Number.isFinite(age)||age<0||age>=24*3600000||key(previous.uploads)!==key(uploads);
}
async function main(){
  if(!process.env.YOUTUBE_API_KEY){console.log('YouTube statistics not configured');return;}
  const ids=Object.values(data.channels).flatMap(c=>(c.videos||[]).map(v=>v.id));
  const key=process.env.YOUTUBE_API_KEY;
  const uploads=await collectUploads(data.channels,key);
  let previous;
  try{previous=JSON.parse(await readFile('episode-views.json','utf8'));}catch{}
  if(!process.env.FORCE_YOUTUBE_REFRESH&&!shouldRefresh(previous,uploads)){console.log('No new uploads; daily statistics snapshot still fresh');return;}
  const snapshot={...await collectViews(ids,key),uploads};
  await writeFile('episode-views.json.tmp',JSON.stringify(snapshot,null,2)+'\n');
  await rename('episode-views.json.tmp','episode-views.json');
  console.log('Collected statistics for '+Object.keys(snapshot.views).length+' of '+new Set(ids).size+' episodes');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(error=>{console.error(error.message);process.exitCode=1;});
