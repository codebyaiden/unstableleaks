import test from 'node:test';import assert from 'node:assert/strict';import {data} from '../data.js';import {leakPath,getLeak,matches,percentages} from '../model.js';
test('all leak IDs and URLs are unique',()=>{assert.equal(new Set(data.leaks.map(l=>l.id)).size,data.leaks.length);assert.equal(new Set(data.leaks.map(leakPath)).size,data.leaks.length)});
test('permanent ID resolves old slugs and short links',()=>{for(const l of data.leaks){assert.equal(getLeak(data,leakPath(l)),l);assert.equal(getLeak(data,'/l/'+l.id),l);assert.equal(getLeak(data,'/leaks/old-title-'+l.id),l)}assert.equal(getLeak(data,'/leaks/nope-9999'),undefined)});
test('exclusive entries do not include private body or spoiler',()=>{for(const l of data.leaks.filter(l=>l.access==='discord')){assert.equal(l.body,undefined);assert.equal(l.spoiler,undefined)}});
test('search is case insensitive',()=>assert(matches(data.leaks[0],'WEMMBU')));
test('vote percentages total 100',()=>{for(const p of data.polls)for(const v of [undefined,'Yes','No'])assert.equal(percentages(p,v).reduce((a,b)=>a+b),100)});
