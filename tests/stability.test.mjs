import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

test('entry and service worker agree on the release version', async () => {
  const [html, app, sw] = await Promise.all(['index.html','app.js','sw.js'].map(f => readFile(f,'utf8')));
  const version = sw.match(/const VERSION = '([^']+)'/)[1];
  for (const path of ['app.js','style.css','data.js','model.js']) assert(html.includes(path+'?v='+version), path);
  for (const path of ['data.js','model.js']) assert(app.includes(path+'?v='+version), path);
  assert(!/startViewTransition|mountPlay|play\.css/.test(app+html+sw));
});
test('offline shell rejects HTML masquerading as JS and serves the versioned release', async () => {
  const [source,html] = await Promise.all(['sw.js','index.html'].map(f => readFile(f,'utf8')));
  const handlers={}, entries=new Map();
  let mode='ok', pending;
  const response=(type,body='')=>({ok:true,status:200,headers:{get:()=>type},clone(){return this},text:async()=>body});
  const cache={put:async(k,v)=>entries.set(k,v),match:async k=>entries.get(k)};
  const fetch=async req=>{
    if(mode==='offline') throw Error('offline');
    const path=typeof req==='string'?req:req.url;
    if(mode==='bad'&&path.includes('app.js')) return response('text/html');
    if(path.includes('.js')) return response('text/javascript');
    if(path.includes('.css')) return response('text/css');
    if(path.includes('.svg')) return response('image/svg+xml');
    if(path.includes('.woff2')) return response('font/woff2');
    if(path.includes('.webmanifest')) return response('application/manifest+json');
    return response('text/html',html);
  };
  vm.runInNewContext(source,{self:{addEventListener:(k,f)=>handlers[k]=f,skipWaiting:async()=>{},clients:{claim:async()=>{}}},caches:{open:async()=>cache},fetch,location:{origin:'https://test.invalid'},URL,Response});
  handlers.install({waitUntil:p=>pending=p});await pending;
  const key=[...entries.keys()].find(k=>k.startsWith('/app.js?v='));
  assert(key);assert.equal(entries.size,10);
  mode='bad';handlers.install({waitUntil:p=>pending=p});await assert.rejects(pending);
  mode='offline';
  handlers.fetch({request:{url:'https://test.invalid/wiki',method:'GET',mode:'navigate'},respondWith:p=>pending=p});
  assert.equal(await pending,entries.get('/index.html'));
  handlers.fetch({request:{url:'https://test.invalid'+key,method:'GET',mode:'cors'},respondWith:p=>pending=p});
  assert.equal(await pending,entries.get(key));
});
