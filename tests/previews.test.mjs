import test from 'node:test';
import assert from 'node:assert/strict';
import {data} from '../data.js';
import {readFile} from 'node:fs/promises';
test('fictional example reports have explicit labels and no fabricated evidence',()=>{
  const examples=data.leaks.filter(l=>l.status==='Example leak');
  assert(examples.length>=4);
  for(const l of examples){assert(l.title.startsWith('Example:'));assert(l.body.startsWith('Fictional prototype scenario.'));assert(!l.source&&!l.evidence);}
  assert.equal(new Set(data.leaks.map(l=>l.id)).size,data.leaks.length);
});
test('episode preview fallback handles missing high quality assets',async()=>{
  const app=await readFile('app.js','utf8');
  const start=app.indexOf('  function nextThumbnail('),end=app.indexOf('  document.addEventListener(',start);
  const run=new Function(app.slice(start,end)+`const img={dataset:{quality:'0',videoId:'rRcSULCJcAI'},classList:{remove(){}},hidden:false};nextThumbnail(img);if(!img.src.endsWith('/sddefault.jpg'))throw Error('SD fallback');nextThumbnail(img);if(!img.src.endsWith('/hqdefault.jpg'))throw Error('HQ fallback');nextThumbnail(img);return img.hidden;`);
  assert(run());
});
