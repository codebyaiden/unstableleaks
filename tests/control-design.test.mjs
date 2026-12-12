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
 assert(app.includes('startHero('));assert(app.includes("topic:'Forge'"));assert(css.includes('url(/assets/valley.svg)'));assert(app.includes('stopHero();'));
});

test('mobile navigation exposes four primary routes and a reachable more button',()=>{
 const app=readFileSync(new URL('../app.js',import.meta.url),'utf8'),html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),css=readFileSync(new URL('../style.css',import.meta.url),'utf8');
 assert(app.includes("const mobilePrimary = [['/','Home','home'],['/leaks','Leaks','leaks'],['/episodes','Episodes','film'],['/wiki','Wiki','book']]"));
 assert(html.includes('id="mobile-more"'));assert(app.includes('b === menuButton || b === moreButton'));assert(app.includes("for(const link of $('#mobile-nav').querySelectorAll('a'))link.inert=open"));assert(css.includes('#menu .mobile-primary-link{display:none}'));
 assert(css.includes('position:sticky;top:0;inset-inline:0;z-index:10'));assert(css.includes('svg.ui-icon{stroke-width:2;stroke-linecap:round;stroke-linejoin:round'));
});

test('homepage identity centers the encyclopedia rather than promising future leaks',()=>{const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');const hero=app.slice(app.indexOf('  const heroGlyphs='),app.indexOf('  function archive()'));assert(hero.includes('Know Unstable Universe'));assert(hero.includes('Invisible Mafia'));assert(hero.includes('whole story'));assert(!hero.includes('what happens next'));assert(!hero.includes('the next upload'));assert(hero.includes("button('/leaks', 'Explore leaks', 'leaks', 'primary')"));});

test('all hero topics share typography and the Mafia uses white invisibility art',()=>{const app=readFileSync(new URL('../app.js',import.meta.url),'utf8'),css=readFileSync(new URL('../style.css',import.meta.url),'utf8');assert(app.includes("topic:'Invisible Mafia',glyph:'invisibility',color:'#ffffff'"));assert(!app.includes('long-phrase'));assert(!css.includes('.long-phrase'));assert(css.includes('height:1.3em;font-size:inherit'));assert(app.includes('glyph.hidden=count===0'));});

test('NULL hero art and lettering are black with a contrasting outline',()=>{const app=readFileSync(new URL('../app.js',import.meta.url),'utf8'),css=readFileSync(new URL('../style.css',import.meta.url),'utf8');assert(app.includes("topic:'NULL',glyph:'null',color:'#09090b'"));assert(css.includes('[data-glyph="null"] .hero-topic'));assert(css.includes('-webkit-text-stroke:'));});

test('hero has readable TNT lettering and no generic prototype notice',()=>{const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');assert(app.includes('M6 6h1v4H6zM8 6h1v4H8zM7 7h1v2H7z'));assert(!app.includes('Prototype preview'));assert(!app.includes('Service status demo'));assert(app.includes('Fictional example, not a real leak'));});

test('mobile chrome preserves stable document flow and a thumb-reachable search fallback',()=>{const app=readFileSync(new URL('../app.js',import.meta.url),'utf8'),css=readFileSync(new URL('../style.css',import.meta.url),'utf8');assert(app.includes('compactHeader?scrollY>135:scrollY>185'));assert(app.includes("search.tabIndex=compact?-1:0"));assert(app.includes("[['/search','Search'],...nav]"));assert(css.includes('left:calc(var(--header-progress)*50%)'));assert(css.includes('.profile-tab-sticky{top:var(--mobile-header)}'));assert(app.includes('function paintDock(x)'));});

test('icon-only dock keeps accessible names and uncertainty never changes canonical verification',()=>{const app=readFileSync(new URL('../app.js',import.meta.url),'utf8'),css=readFileSync(new URL('../style.css',import.meta.url),'utf8');assert(app.includes('aria-label="\'+e(n)+\'"'));assert(app.includes('class="sr-only"'));assert(app.includes("uncertainty=(label='Not Confirmed')"));assert(!app.includes("View all "+ "$"+"{icon('arrow')}"));assert(css.includes('border-radius:999px'));assert(css.includes('.dock-selection'));assert(!css.includes('@property --dock-spot'));assert(css.includes('backdrop-filter:blur(14px)'));});

test('dock notch and selection use one position and selected glyph is inside its circle',()=>{const app=readFileSync(new URL('../app.js',import.meta.url),'utf8'),html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),css=readFileSync(new URL('../style.css',import.meta.url),'utf8');assert(html.includes('class="dock-selection"'));assert(html.includes('class="dock-glass"'));assert(!html.includes('id="dock-cutout"'));assert(app.includes('dockMarker.innerHTML=icon(glyph)'));assert(app.includes('dockMarker.style.transform'));assert(app.includes('dockGlass.style.clipPath'));assert(css.includes('.dock-active>.ui-icon{opacity:0}'));assert(!app.includes('--dock-spot'));});

test('hero starts rotating promptly, pauses offscreen and avoids repeated text writes',()=>{const app=readFileSync(new URL('../app.js',import.meta.url),'utf8');assert(app.includes('initialHold:1700,hold:1850,erase:18,type:42,gap:120'));assert(app.includes('setTimeout(tick,heroTiming.initialHold)'));assert(app.includes('heroObserver.observe(headline)'));assert(app.includes('if(topic.textContent!==word)'));});
test('glass uses one bounded native backdrop and a solid fallback',()=>{const html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),css=readFileSync(new URL('../style.css',import.meta.url),'utf8');assert(html.includes('class="dock-glass"'));assert(css.includes('backdrop-filter:blur(10px) saturate(130%)'));assert(!css.includes('mask:url(#dock-cutout)'));assert(css.includes('background:#242528'));assert(css.includes('prefers-reduced-transparency:reduce'));assert(!html.includes('<canvas'));});

test('leaks-first homepage retains the lore animation and adds a motion-aware caret',()=>{const app=readFileSync(new URL('../app.js',import.meta.url),'utf8'),css=readFileSync(new URL('../style.css',import.meta.url),'utf8');assert(app.includes('Leaks, theories and upload updates from across Unstable Universe.'));assert(app.includes("headline.dataset.caret!==caret"));assert(css.includes('@keyframes hero-caret'));assert(css.includes('width:36px;height:36px'));assert(css.includes('--dock-height:48px'));});
