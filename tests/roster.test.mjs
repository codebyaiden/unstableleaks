import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {data} from '../data.js';
import {wikiIndex} from '../model.js';

const read = name => JSON.parse(readFileSync(new URL('../'+name,import.meta.url)));
const queue = read('WIKI-INVENTORY.json');
const pages = new Map(queue.articles.map(row=>[row.url,row]));
const entities = new Set(data.wiki.map(w=>w.slug));
const videos = new Set(Object.values(data.channels).flatMap(c=>c.videos.map(v=>v.id)));
const find = wikiIndex(data.wiki);

test('AllPages inventory counts redirects separately from reading and extraction',()=>{
  assert.equal(pages.size,queue.articles.length);
  assert.equal(queue.pages.reduce((n,[,count])=>n+count,0),queue.mainTitles);
  assert.equal(queue.articles.filter(r=>r.discovery.startsWith('AllPages ')).length,queue.mainTitles);
  assert.equal(queue.articles.filter(r=>r.status==='redirect').length,queue.redirects);
  for(const r of pages.values()){
    assert(queue.statuses.includes(r.status));
    if(r.status==='excluded') assert(r.reason);
    if(r.status==='complete') {
      assert(r.lastInspected);
      assert.deepEqual(r.remaining,[]);
      assert(r.sections.every(section=>r.inspected.includes(section)));
    }
    if(r.redirectTo) assert(pages.has(r.redirectTo));
    if(r.inspected.length) assert(r.lastInspected);
  }
});

test('roster entries have distinct articles, resolvable names and separate evidence',()=>{
  const articles = new Set();
  const directory = pages.get(data.memberDirectory.url);
  for(const w of data.wiki.filter(w=>w.roster)){
    const {article,credits,group}=w.roster;
    assert.equal(find(w.name)?.slug,w.slug,w.name);
    assert(!articles.has(article));
    articles.add(article);
    assert(pages.get(article)?.ids.includes(w.slug));
    assert.notEqual(pages.get(article).status,'redirect');
    assert(directory.ids.includes(w.slug));
    assert(group||credits.length);
    assert.equal(new Set(credits.map(c=>c.episodeId)).size,credits.length);
    for(const c of credits){
      assert(videos.has(c.episodeId));
      assert(directory.ids.includes(c.episodeId));
      assert(['new','listed','returning'].includes(c.kind));
    }
    if(w.directoryOnly){
      assert.equal(w.source,data.memberDirectory.url);
      for(const field of ['verifiedAt','status','appearanceIds','debutEpisodeId','latestAppearanceId']) assert.equal(w[field],undefined);
    }
  }
  assert.notEqual(find('Only_A_Squid'),find('TheRealSquiddo'));
  assert(find('Spongs').roster.credits.some(c=>c.group==='Season 2'));
});

test('media coverage tracks each profile and video without treating a link as permission',()=>{
  const {media}=read('WIKI-MEDIA.json');
  for(const id of [...entities,...videos])assert(media.some(m=>m.id===id),id);
  for(const m of media){
    if(m.id)assert(entities.has(m.id)||videos.has(m.id));
    if(m.permission==='approved')assert(m.verifiedAt&&m.approvalEvidence&&m.source);
    else assert.equal(m.localPath,null);
  }
});

test('upload checks link to primary evidence and preserve production roles',()=>{
  const episodes=Object.values(data.channels).flatMap(c=>c.videos);
  for(const v of episodes.filter(v=>v.uploadNotes)){
    const evidence=pages.get(v.source).externalEvidence;
    assert.equal(evidence.url,'https://www.youtube.com/watch?v='+v.id);
    assert.equal(evidence.checkedAt,v.uploadNotes.checkedAt);
    if(v.uploadNotes.runtime)assert.match(v.uploadNotes.runtime,/^(?:\d+:)?[0-5]\d:[0-5]\d$/);
    for(const group of v.uploadNotes.credits)assert(group.role&&group.names.length);
  }
  const vault=episodes.find(v=>v.id==='s4Qm81fKfyk');
  assert(vault.uploadNotes.credits.find(g=>g.role==='Vault design').names.includes('Kenadian'));
  assert(!vault.characters.includes('kenadian'));
});
