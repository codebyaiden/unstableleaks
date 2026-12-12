import test from 'node:test';
import assert from 'node:assert/strict';
import {creatorAvatar,menuPlacement} from '../model.js';
import {data} from '../data.js';
import {readFileSync} from 'node:fs';
test('the four protagonists reuse original channel avatars; unknown entries cannot borrow one',()=>{
 for(const slug of ['wemmbu','parrot','spoke','flamefrags'])assert.equal(creatorAvatar({slug},data.channels),data.channels[slug].avatar);
 assert.equal(creatorAvatar({slug:'jaden-man'},data.channels),null);
 assert.equal(creatorAvatar({slug:'wemmbu'},{wemmbu:{avatar:'https://evil.invalid/image'}}),null);
});
test('dropdown geometry remains within viewport and flips above near the bottom',()=>{
 for(const [w,h] of [[320,568],[390,844],[768,1024],[1440,900],[844,390]]){
  for(const rect of [{left:16,top:100,bottom:146,width:160},{left:w-110,top:h-90,bottom:h-44,width:100}]){
   const p=menuPlacement(rect,w,h,336);
   assert(p.left>=12&&p.left+p.width<=w-12);
   assert(p.top>=12&&p.top+p.maxHeight<=h-12);
   if(rect.bottom>h-60)assert(p.up);
  }
 }
});
test('full viewport hero and enhanced controls preserve native filtering',()=>{
 const app=readFileSync(new URL('../app.js',import.meta.url),'utf8'),css=readFileSync(new URL('../style.css',import.meta.url),'utf8');
 assert(css.includes('min-height:calc(100dvh - var(--bottom))'));
 assert(!css.includes('62svh')&&!css.includes('72svh'));
 assert(app.includes("select.dispatchEvent(new Event('change',{bubbles:true}))"));
 assert(app.includes('enhanceSelects();'));
 assert(app.includes('data-head-fallback'));
 assert(!app.includes('startHero('));
});
