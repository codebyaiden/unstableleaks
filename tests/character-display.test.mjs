import test from 'node:test';
import assert from 'node:assert/strict';
import {data} from '../data.js';
import {accountHead,lifeStatusHidden,isProtagonist} from '../model.js';
import {readFileSync} from 'node:fs';
test('account heads are remote, explicitly sourced and never guessed from a roster name',()=>{
 const rows=data.wiki.filter(w=>w.kind==='Character');
 for(const w of rows){if(w.accountPreview){assert(w.accountPreview.source.startsWith('https://'));assert.match(accountHead(w),/^https:\/\/mc-heads\.net\/avatar\/[A-Za-z0-9_]+\/96$/);}else assert.equal(accountHead(w),null);}
 assert.equal(accountHead(rows.find(w=>w.slug==='wemmbu'),false),null);
 assert.equal(accountHead({kind:'Character',name:'NotAConfirmedAccount'}),null);
 assert.equal(accountHead({kind:'Character',portrayedBy:'Actor',accountPreview:{account:'Actor',source:'https://example.com',kind:'documented-username'}}),null);
});
test('spoiler mode hides only character status and leaves story and roster content accessible',()=>{
 assert(lifeStatusHidden({kind:'Character'},true));
 assert(!lifeStatusHidden({kind:'Faction'},true));
 assert(!lifeStatusHidden({kind:'Character'},true,true));
 assert(!lifeStatusHidden({kind:'Character'},false));
 const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');
 assert(!app.includes('protectedPanel'));
 assert(!app.includes('guard()'));
 assert(app.includes("rows.filter((w) => w.kind === 'Character' && !protagonist(w)"));
});

test('character artwork references match the published source inventory and are not approved portraits',()=>{
 const media=JSON.parse(readFileSync(new URL('../WIKI-MEDIA.json',import.meta.url),'utf8')).media;
 for(const w of data.wiki.filter(w=>w.imageReference)){
  const match=media.find(m=>m.id===w.slug&&m.url===w.imageReference.url&&m.type==='directory image');
  assert(match,w.slug);assert.equal(w.imageReference.permission,match.permission);
  assert.match(w.imageReference.url,/^https:\/\/static\.wikia\.nocookie\.net\/unstable-universe-mc\/images\//);
 }
 assert(data.wiki.filter(w=>w.imageReference).length>=149);
});

test('only the four POV creators are protagonists; Jaden remains supporting cast',()=>{const protagonists=data.wiki.filter(w=>isProtagonist(w,data.creators));assert.deepEqual(protagonists.map(w=>w.slug).sort(),['flamefrags','parrot','spoke','wemmbu']);const j=data.wiki.find(w=>w.slug==='jaden-man');assert(!isProtagonist(j,data.creators));assert.match(j.role,/Supporting character/);const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');assert(app.includes('.filter(protagonist)'));assert(app.includes("group('Protagonists',rows.filter(w=>protagonist(w))"));});
