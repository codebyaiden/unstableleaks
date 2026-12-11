import test from 'node:test';
import assert from 'node:assert/strict';
import {data} from '../data.js';

const wikiHost='unstable-universe-mc.fandom.com';
const sourceOk = url => {
  const u=new URL(url);
  return u.protocol==='https:'&&u.hostname===wikiHost&&u.pathname.startsWith('/wiki/');
};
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
    if(w.source)assert(sourceOk(w.source));
    for(const [field,url] of Object.entries(w.citations??{}))assert(sourceOk(url),field);
    for(const id of [w.debutEpisodeId,w.latestAppearanceId,w.latestSpecialAppearance?.id].filter(Boolean)){
      assert(byId.has(id),id);
      assert(w.appearanceIds.includes(id),id);
    }
    if(w.appearanceIds)assert.equal(new Set(w.appearanceIds).size,w.appearanceIds.length);
    for(const id of w.appearanceIds??[])assert(byId.get(id).characters.includes(w.slug));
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
