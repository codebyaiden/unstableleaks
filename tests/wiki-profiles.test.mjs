import test from 'node:test';
import assert from 'node:assert/strict';
import {data} from '../data.js';
import {wikiIndex,groupRelations,profileEpisodes,approvedMedia} from '../model.js';
const resolve=wikiIndex(data.wiki),byId=new Map(Object.values(data.channels).flatMap(c=>c.videos).map(v=>[v.id,v]));
test('stable target groups preserve historical relationship roles',()=>{const j=resolve('jaden-man'),g=groupRelations(j,resolve).filter(x=>x.targetId==='wemmbu');assert.equal(g.length,1);assert.equal(g[0].records.length,2);assert.equal(resolve({targetId:'jaden-man'}),j);});
test('episode union has no duplicates',()=>{const w=resolve('wemmbu'),v=profileEpisodes(w,data.channels,byId);assert.equal(v.length,new Set(v.map(x=>x.id)).size);assert(v.length>=data.channels.wemmbu.videos.length);});
test('unapproved and unsafe art is rejected',()=>{assert(!approvedMedia({src:'/assets/a.png',rights:'unverified',source:'https://example.com',alt:'A'}));assert(!approvedMedia({src:'/assets/../a.png',rights:'approved',source:'https://example.com',alt:'A'}));assert(approvedMedia({src:'/assets/a.png',rights:'approved',source:'https://example.com',alt:'A'}));});
