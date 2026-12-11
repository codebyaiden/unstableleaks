import test from 'node:test';
import assert from 'node:assert/strict';
import {data} from '../data.js';
import {makeBank,selectRound,matchAnswer} from '../play-model.js';
const bank=makeBank(data);
test('source-linked unique questions',()=>{assert.ok(bank.length>250);assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);for(const q of bank)for(const a of q.answers){assert.ok(a.source.startsWith('https://'));assert.ok(matchAnswer(q,a.label));assert.ok(a.points>0&&a.points<=100)}});
test('daily deterministic and difficulty respected',()=>{assert.deepEqual(selectRound(bank,'daily','mixed','All','2026-12-11'),selectRound(bank,'daily','mixed','All','2026-12-11'));for(const l of ['easy','normal','hard']){const r=selectRound(bank,'unlimited',l,'All','test');assert.equal(r.length,7);assert.ok(r.every(q=>q.level===l))}});
test('aliases and blanks',()=>{const q=bank.find(q=>q.id==='pirate-founder');assert.ok(matchAnswer(q,'jaden man'));assert.equal(matchAnswer(q,''),null);assert.equal(matchAnswer(q,'random'),null)});
