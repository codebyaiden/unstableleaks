import test from 'node:test';
import assert from 'node:assert/strict';
import { data } from '../data.js';
import { items, sprite } from '../items.js';
import { readFile, access } from 'node:fs/promises';

test('exclusive records contain only public preview fields', () => {
  const preview = new Set([
    'slug',
    'id',
    'title',
    'summary',
    'date',
    'access',
    'status',
    'creator',
    'topic',
    'spoilerTitle',
  ]);
  for (const l of data.leaks.filter((l) => l.access === 'discord')) {
    for (const key of Object.keys(l)) assert(preview.has(key), key);
  }
});
test('published evidence has attribution, permission and local artwork', async () => {
  for (const leak of data.leaks)
    for (const p of leak.evidence || []) {
      assert.equal(p.rights, 'approved');
      assert.match(p.source, /^https:\/\//);
      assert.match(p.src, /^\/assets\/[\w./-]+$/);
      assert(!p.src.includes('..') && p.alt?.trim());
      await access('.' + p.src);
    }
});
test('item illustrations link to a documented character and a wiki article', () => {
  for (const k of Object.keys(items)) {
    assert(data.wiki.some((w) => w.slug === k && w.kind === 'Character'));
    assert(items[k][3]);
    assert.match(sprite(k), /^<svg/);
  }
  assert.equal(sprite('unknown'), '');
});
test('offline shell includes local modules and fonts and all files exist', async () => {
  const sw = await readFile('sw.js', 'utf8');
  const files = [...sw.matchAll(/['"](\/[\w./-]+\.\w+)['"]/g)].map((m) => m[1]);
  for (const file of [
    'app.js',
    'model.js',
    'data.js',
    'viewer.js',
    'items.js',
    'assets/geist.woff2',
    'assets/pixelify-sans.woff2',
  ])
    assert(files.includes('/' + file));
  for (const path of files) await access('.' + path);
});
