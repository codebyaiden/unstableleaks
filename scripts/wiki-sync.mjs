import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import {dirname} from 'node:path';
import {ENDPOINT,synchronize} from './wiki-sync-core.mjs';
if(process.env.WIKI_SYNC_AUTHORIZED!=='true'||!process.env.WIKI_SYNC_CONTACT?.trim())throw Error('Written Fandom authorization and approved contact required. No network request made.');
const statePath=process.argv[2]||'.wiki-sync/state.json';
async function read(path,fallback){try{return JSON.parse(await readFile(path,'utf8'));}catch(e){if(e.code==='ENOENT')return fallback;throw e;}}
let last=0;
async function query(params){
  const delay=Math.max(0,1500-(Date.now()-last));if(delay)await new Promise(r=>setTimeout(r,delay));
  last=Date.now();
  const url=new URL(ENDPOINT);url.search=new URLSearchParams({format:'json',formatversion:'2',maxlag:'5',...params});
  const response=await fetch(url,{redirect:'error',headers:{'User-Agent':'UnstableLeaks-WikiSync/1.0 ('+process.env.WIKI_SYNC_CONTACT+')','Accept':'application/json'},signal:AbortSignal.timeout(30000)});
  if(!response.ok)throw Error('Fandom HTTP '+response.status+'; stopped without retry or bypass');
  const result=await response.json();
  if(result.error||result.errors)throw Error('MediaWiki rejected request: '+JSON.stringify(result.error||result.errors));
  return result;
}
const old=await read(statePath,null),reviewed=await read('wiki-sync-reviewed.json',{});
const next=await synchronize(query,old,reviewed,process.argv.includes('--full'));
await mkdir(dirname(statePath),{recursive:true});
await writeFile(statePath+'.tmp',JSON.stringify(next,null,2)+'\n');await rename(statePath+'.tmp',statePath);
const counts={new:0,changed:0,removed:0};
for(const p of Object.values(next.pending))counts[p.kind]++;
const report=['## Wiki change review','Mode: '+next.mode,'Inventory: '+Object.keys(next.pages).length,'Pending: '+JSON.stringify(counts),'Cursor: '+next.cursor,'Metadata only. No encyclopedia content was published.'].join('\n\n');
console.log(report);
if(process.env.GITHUB_STEP_SUMMARY)await writeFile(process.env.GITHUB_STEP_SUMMARY,report+'\n',{flag:'a'});
