import test from 'node:test';
import assert from 'node:assert/strict';
import {data} from '../data.js';

const wikiHost='unstable-universe-mc.fandom.com';
const sourceOk = url => {
  const u=new URL(url);
  return u.protocol==='https:'&&u.hostname===wikiHost&&u.pathname.startsWith('/wiki/');
};
const evidenceOk=url=>sourceOk(url)||/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}(?:&t=\d+s)?$/.test(url);
const episodes=Object.values(data.channels).flatMap(c=>c.videos);
const byId=new Map(episodes.map(e=>[e.id,e]));
const bySlug=new Map(data.wiki.map(w=>[w.slug,w]));

test('unique episode IDs and canonical wiki articles; releases ordered by channel',()=>{
  assert(episodes.length>=165);
  assert.equal(byId.size,episodes.length);
  assert.equal(new Set(episodes.map(e=>e.source)).size,episodes.length);
  for(const [slug,channel] of Object.entries(data.channels)){
    for(const [i,ep] of channel.videos.entries()){
      assert.match(ep.id,/^[\w-]{11}$/);
      assert.equal(ep.id,ep.episodeKey);
      assert.equal(ep.uploader,slug);
      assert(sourceOk(ep.source));
      assert(sourceOk(ep.listingSource));
      assert(sourceOk(channel.episodeSource));
      assert.match(ep.date,/^\d{4}-\d{2}-\d{2}$/);
      assert.equal(new Date(ep.date).toISOString().slice(0,10),ep.date);
      assert(ep.date<=ep.verifiedAt);
      if(i)assert(channel.videos[i-1].date>=ep.date);
    }
  }
  assert.equal(data.channels['jaden-man'].videos.length,0);
});

test('character references resolve in both directions, including partial profiles',()=>{
  assert.equal(bySlug.size,data.wiki.length);
  for(const slug of ['wemmbu','parrot','spoke','flamefrags','jaden-man','forge','world-destroyer','mafia'])assert(bySlug.has(slug));
  for(const w of data.wiki){
    if(w.source)assert(evidenceOk(w.source));
    for(const [field,url] of Object.entries(w.citations??{}))assert(evidenceOk(url),field);
    for(const id of [w.debutEpisodeId,w.latestAppearanceId,w.latestSpecialAppearance?.id].filter(Boolean)){
      assert(byId.has(id),id);
      assert(w.appearanceIds.includes(id),id);
    }
    if(w.appearanceIds)assert.equal(new Set(w.appearanceIds).size,w.appearanceIds.length);
    for(const id of w.appearanceIds??[]){
      assert(byId.has(id),w.slug+': '+id);
      if(w.kind==='Character')assert(byId.get(id).characters.includes(w.slug));
    }
  }
  for(const ep of episodes){
    assert.equal(new Set(ep.characters).size,ep.characters.length);
    for(const slug of ep.characters)assert(bySlug.get(slug).appearanceIds.includes(ep.id));
  }
});

test('character death remains distinct from echoes and other conditions',()=>{
  assert.equal(bySlug.get('jaden-man').status,'Deceased');
  assert.equal(bySlug.get('wifies').status,'Deceased');
  assert.equal(bySlug.get('jaden-man').latestSpecialAppearance.label,'As Echo');
  assert.equal(bySlug.get('princezam').status,'Unknown');
  assert.equal(bySlug.get('eggchan').status,'Alive');
});

test('batch links share real entity and episode identifiers',()=>{
  for(const w of data.wiki){
    for(const id of w.relatedIds||[])assert(bySlug.has(id),w.slug+': '+id);
    for(const row of w.history||[]){
      assert(evidenceOk(row.source),w.slug);
      if(row.episodeId)assert(byId.has(row.episodeId),w.slug+': '+row.episodeId);
      for(const id of row.relatedIds||[])assert(bySlug.has(id),id);
    }
    for(const row of w.equipment||[])if(row.targetId)assert(bySlug.has(row.targetId),row.targetId);
    for(const row of w.relationships||[])if(row.targetId)assert(bySlug.has(row.targetId),row.targetId);
  }
  for(const episode of episodes)for(const id of episode.relatedIds||[])assert(bySlug.has(id),id);
});

test('episode 166 uses transcript-derived research without promoting mentions to appearances',()=>{
  const ep=byId.get('FZcTjE_PdBU');
  assert.equal(ep.wikiEpisodeNumber,166);
  assert.equal(ep.date,'2026-12-11');
  assert.equal(ep.uploader,'spoke');
  assert(ep.summary&&ep.research.type==='user-confirmed-transcript-report');
  assert(!ep.characters.includes('ten')&&!ep.characters.includes('parrot'));
  assert.equal(bySlug.get(ep.research.chapterId).history.length,11);
  assert(ep.research.unresolved.length>=5);
  for(const slug of ['underscore','torrinthetitan','th4ra'])assert(ep.characters.includes(slug));
  assert(ep.summary.includes('Newtopia'));
  assert.equal(bySlug.get('netherworm').name,'Neverworm');
  assert(ep.premise&&ep.articleVerifiedAt);
});

test('named maces have distinct canonical records and retain owner distinction',()=>{
  const names=['gambit','crucible','jaden-mace'];
  assert.equal(names.filter(id=>bySlug.get(id).kind==='Item').length,names.length);
  const equip=bySlug.get('jaden-man').equipment;
  assert.equal(equip.filter(e=>e.targetId==='jaden-mace').length,1);
  assert(equip.some(e=>e.targetId==='crucible'&&e.state==='Former possession'));
});

test('cross-perspective arcs and arc-sourced synopsis provenance stay distinct',()=>{
  const mafia=bySlug.get('invisible-mafia-arc');
  assert.equal(mafia.appearanceIds.length,11);
  assert.deepEqual(new Set(mafia.appearanceIds.map(id=>byId.get(id).uploader)),new Set(['wemmbu','parrot','spoke']));
  assert.deepEqual(bySlug.get('dimensional-war-parrot').appearanceIds,['bHxLy6Qza3M','-YEo4K3UcRk']);
  for(const v of episodes.filter(e=>e.summarySource)){
    assert(v.summary);
    assert(evidenceOk(v.summarySource));
  }
  assert(byId.get('-YEo4K3UcRk').characters.includes('ten'));
  assert.equal(bySlug.get('ten').ign,'Ten');
});

test('chronology links unique events to documented episodes and concurrent viewpoints',()=>{
  const chronology=bySlug.get('story-chronology');
  assert.equal(chronology.history[0].eventId,'server-before-premiere');
  assert(!chronology.history[0].date);
  const ids=new Set();
  for(const w of data.wiki)for(const event of w.history?.filter(r=>r.eventId)||[]){
    assert(!ids.has(event.eventId),event.eventId); ids.add(event.eventId);
    assert(event.verifiedAt && evidenceOk(event.source));
    const epIds=event.episodeIds||[];
    assert.equal(epIds.length,new Set(epIds).size);
    for(const id of epIds)assert(byId.has(id),id);
  }
  const epIds=bySlug.get('exploit-arc').history.find(r=>r.eventId==='wonders-destroyed').episodeIds;
  assert.deepEqual(new Set(epIds.map(id=>byId.get(id).uploader)),new Set(['spoke','parrot','wemmbu']));
  assert.match(byId.get('soYelcGVPac').canonNote,/possible retcon/i);
  for(const n of [1,2,3,4,5,11]){
    const matches=episodes.filter(v=>v.wikiEpisodeNumber===n);
    assert.equal(matches.length,1,n);
    assert(matches[0].summary&&matches[0].articleVerifiedAt);
  }
});

test('minor roles and named pets resolve in the episode archive without inferred status',()=>{
  const extra={
    therealsquiddo:'wG9dbWNsems',roshambogames:'E5jfdzB6RnY',jepexx:'E5jfdzB6RnY',
    planetlord:'E5jfdzB6RnY',jumperwho:'wG9dbWNsems',derapchu:'wG9dbWNsems',
    fantst:'wG9dbWNsems',tyrad:'s4Qm81fKfyk','garlic-hamster':'KyLqZkfv3BU'
  };
  for(const [slug,id] of Object.entries(extra)){
    const p=bySlug.get(slug);assert(p.appearanceIds.includes(id));assert(byId.get(id).characters.includes(slug));
    assert(!p.status);assert(!p.portrait);
  }
  assert.equal(bySlug.get('garlic-hamster').relationships[0].targetId,'therealsquiddo');
  assert.equal(bySlug.get('roshambogames').relationships.filter(r=>r.targetId==='spoke'&&r.state==='former').length,1);
  assert.equal(bySlug.get('mapicc').history[0].episodeId,'E5jfdzB6RnY');
  assert(bySlug.get('exploit-arc').history.find(e=>e.eventId==='ash-farm-betrayal').relatedIds.includes('garlic-hamster'));
});

test('report findings extend wiki entity histories while preserving episode identities',()=>{for(const slug of ['spoke','wemmbu','parrot','underscore','th4ra','grim-nether-titan','tyrad','wonders'])assert(bySlug.get(slug).history.length,slug);assert(!byId.has('XyK-6IF3M50'));assert(!byId.get('FZcTjE_PdBU').characters.includes('ten'));assert(!bySlug.get('tyrad').status);});

test('episode six preserves independent wiki evidence alongside contributor research',()=>{
  const ep=byId.get('o8ocybrrdfw');
  assert.equal(ep.summarySource,ep.source+'#Plot');
  assert.equal(ep.research.sourceVideoId,ep.id);
  const arc=bySlug.get('empire-arc');
  for(const eventId of ['castle-attack-spoke-hunt','false-secret','spoke-chooses-chunk-ban']){
    assert(arc.history.find(ch=>ch.eventId===eventId).episodeIds.includes(ep.id));
  }
  const minor=bySlug.get('pungi126');
  assert(minor.source.endsWith('/Minor_Characters:_Miscellaneous'));
  assert.equal(minor.debutEpisodeId,undefined);
  assert.equal(minor.status,undefined);
  assert.match(minor.description,/flashback/i);
});
