import test from 'node:test';
import assert from 'node:assert/strict';
import {data} from '../data.js';
import {wikiIndex,groupRelations,profileEpisodes,approvedMedia} from '../model.js';
const resolve=wikiIndex(data.wiki),byId=new Map(Object.values(data.channels).flatMap(c=>c.videos).map(v=>[v.id,v]));
test('stable target groups preserve historical relationship roles',()=>{const j=resolve('jaden-man'),g=groupRelations(j,resolve).filter(x=>x.targetId==='wemmbu');assert.equal(g.length,1);assert.equal(g[0].records.length,2);assert.equal(resolve({targetId:'jaden-man'}),j);});
test('episode union has no duplicates',()=>{const w=resolve('wemmbu'),v=profileEpisodes(w,data.channels,byId);assert.equal(v.length,new Set(v.map(x=>x.id)).size);assert(v.length>=data.channels.wemmbu.videos.length);});
test('unapproved and unsafe art is rejected',()=>{assert(!approvedMedia({src:'/assets/a.png',rights:'unverified',source:'https://example.com',alt:'A'}));assert(!approvedMedia({src:'/assets/../a.png',rights:'approved',source:'https://example.com',alt:'A'}));assert(approvedMedia({src:'/assets/a.png',rights:'approved',source:'https://example.com',alt:'A'}));});
import {relationshipLabel, orderedRelationshipRecords} from '../model.js';
test('relationship labels use documented wording without duplicate badges',()=>{
 assert.equal(relationshipLabel({type:'enemy',state:'former',detail:'former'}),'Former enemy');
 assert.equal(relationshipLabel({type:'ally',detail:'close friend, deceased'}),'Close friend · Deceased');
 assert.equal(relationshipLabel({type:'ally',detail:'friend and rival'}),'Friend and rival');
 assert.equal(relationshipLabel({type:'ally',detail:'former enemy'}),'Former enemy');
 assert.equal(relationshipLabel({type:'enemy',detail:'later, unwillingly'}),'Later enemy, unwillingly');
});
test('relationship history prioritizes explicit chronology without losing other records',()=>{
 const group=groupRelations(resolve('wifies'),resolve).find(x=>x.targetId==='parrot');
 assert.equal(orderedRelationshipRecords(group.records)[0].type,'enemy');
 assert.equal(group.records.length,2);
});
test('deduplicating a relationship preserves distinct citations',()=>{
 const records=groupRelations({relationships:[
 {targetId:'wemmbu',type:'ally',source:'https://example.com/a'},
 {targetId:'wemmbu',type:'ally',source:'https://example.com/b'}
 ]},resolve)[0].records;
 assert.equal(records.length,1);
 assert.deepEqual(records[0].sources,['https://example.com/a','https://example.com/b']);
});

import {loreSegments,wikiSubcategory} from '../model.js';
test('context links match exact names once and preserve original text',()=>{const s='Ten met Spoke. Tenfold Ten.',v=loreSegments(s,[{slug:'ten',name:'Ten'},{slug:'spoke',name:'Spoke'}]);assert.deepEqual(v.filter(x=>x.slug).map(x=>x.slug),['ten','spoke']);assert.equal(v.map(x=>x.text).join(''),s);assert(!loreSegments('Ten',[{slug:'a',name:'Ten'},{slug:'b',name:'Ten'}]).some(x=>x.slug));});
test('NULL trim comparison includes sourced records',()=>{assert.equal(resolve('null').trimSets.length,5);assert(resolve('null').trimSets.every(x=>x.source.startsWith('https://')));assert.equal(wikiSubcategory({kind:'Character'}),'Unclassified');});
