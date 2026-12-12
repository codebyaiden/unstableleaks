import {data} from '../data.js';
import {writeFile,rename} from 'node:fs/promises';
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
async function main(){
  if(!process.env.YOUTUBE_API_KEY){console.log('YouTube statistics not configured');return;}
  const ids=Object.values(data.channels).flatMap(c=>(c.videos||[]).map(v=>v.id));
  const snapshot=await collectViews(ids,process.env.YOUTUBE_API_KEY);
  await writeFile('episode-views.json.tmp',JSON.stringify(snapshot,null,2)+'\n');
  await rename('episode-views.json.tmp','episode-views.json');
  console.log('Collected statistics for '+Object.keys(snapshot.views).length+' of '+new Set(ids).size+' episodes');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(error=>{console.error(error.message);process.exitCode=1;});
