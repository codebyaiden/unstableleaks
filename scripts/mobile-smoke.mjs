import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const server=spawn(process.execPath,['server.mjs'],{stdio:'inherit',env:{...process.env,PORT:'4173'}});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:4173')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({headless:true});
 for(const [width,height] of [[320,568],[393,852],[844,390],[1440,900]]){
  const context=await browser.newContext({viewport:{width,height},isMobile:width<=900,hasTouch:width<=900,serviceWorkers:'block',reducedMotion:'reduce'});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:4173')?r.continue():r.abort());
  await page.goto('http://127.0.0.1:4173/');
  await page.locator('#hero-topic').waitFor();
  assert.equal(await page.locator('#hero-topic').textContent(),'Unstable Universe');
  assert((await page.locator('.hero').evaluate(el=>getComputedStyle(el).backgroundImage)).includes('valley.svg'));
  assert.equal(await page.locator('.hero-actions .primary').textContent(),'Explore leaks');
  assert.equal(await page.locator('.section-head a svg').count(),0);
  if(width===393){
   const metrics=()=>page.locator('.hero-line').evaluate(el=>({font:getComputedStyle(el).fontSize,height:el.getBoundingClientRect().height,top:el.getBoundingClientRect().top,body:document.documentElement.scrollWidth,viewport:innerWidth,fit:el.scrollWidth<=el.clientWidth+1}));
   const baseline=await metrics();
   const animationStart=Date.now();
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.waitForFunction(()=>document.querySelector('#hero-topic')?.textContent!=='Unstable Universe',{},{timeout:3400});
   assert(Date.now()-animationStart>=1450&&Date.now()-animationStart<3400,'first phrase should have a readable pause');
   assert(await page.locator('.hero h1').evaluate(el=>el.classList.contains('hero-running')));
   for(const [topic,color] of [['Forge','rgb(237, 188, 135)'],['World Destroyer','rgb(242, 160, 147)'],['Invisible Mafia','rgb(255, 255, 255)'],['NULL','rgb(9, 9, 11)'],['whole story','rgb(233, 211, 160)']]){
    await page.waitForFunction(t=>document.querySelector('#hero-topic')?.textContent===t,topic,{timeout:12000});
    const m=await metrics();assert.equal(m.font,baseline.font);assert.equal(m.height,baseline.height);assert.equal(m.top,baseline.top);assert(m.fit&&m.body<=m.viewport+1,'animated hero must fit mobile');
    assert.equal(await page.locator('#hero-topic').evaluate(el=>getComputedStyle(el).color),color);
    assert(await page.locator('#hero-topic-icon svg').isVisible());
    if(topic==='NULL')assert(parseFloat(await page.locator('#hero-topic').evaluate(el=>getComputedStyle(el).webkitTextStrokeWidth))>0,'black lettering needs a visible edge');
   }
   await page.emulateMedia({reducedMotion:'reduce'});
   await page.waitForFunction(()=>document.querySelector('#hero-topic')?.textContent==='Unstable Universe');
  }
  await page.goto('http://127.0.0.1:4173/wiki');
  await page.locator('.wiki-group').first().waitFor();
  const leads=page.locator('.wiki-group').filter({has:page.getByRole('heading',{name:/^Protagonists/})});
  assert.deepEqual((await leads.locator('a.wiki-entry').evaluateAll(els=>els.map(e=>e.getAttribute('href')))).sort(),['/wiki/flamefrags','/wiki/parrot','/wiki/spoke','/wiki/wemmbu']);
  await page.goto('http://127.0.0.1:4173/wiki/jaden-man');
  await page.locator('.profile-meta').waitFor();
  assert.match(await page.locator('.profile-meta').textContent(),/Supporting character/);
  await page.goto('http://127.0.0.1:4173/episodes');
  await page.locator('#episode-results .episode-card').first().waitFor();
  const mobile=width<=900,nav=page.locator('#mobile-nav'),menu=page.locator('#menu'),trigger=page.locator(mobile?'#mobile-more':'#menu-button');
  assert.equal(await nav.isVisible(),mobile);
  if(mobile){
   assert.deepEqual(await nav.locator('a').allTextContents(),['Home','Leaks','Episodes','Wiki']);
   assert.deepEqual(await nav.locator('a').evaluateAll(els=>els.map(e=>e.getAttribute('aria-label'))),['Home','Leaks','Episodes','Wiki']);
   assert.equal(await nav.locator('a.dock-active').count(),1);
   assert.equal(await nav.locator('[aria-current=page]').textContent(),'Episodes');
   await page.evaluate(()=>window.scrollTo(0,800));
   await page.waitForFunction(()=>document.body.classList.contains('header-compact'));
   const header=await page.locator('#header').boundingBox(),brand=await page.locator('#header .brand').boundingBox();assert(header.y>=-1&&header.y<=1,'header stays at top');assert(Math.abs(brand.x+brand.width/2-width/2)<2,'brand is centered');assert.equal(await page.locator('#search-icon').isVisible(),false);assert.equal(await page.locator('#search-icon').getAttribute('tabindex'),'-1');assert.equal(await nav.evaluate(el=>el.style.getPropertyValue('--nav-index')),'2');assert.equal(await nav.locator('a.dock-active').getAttribute('aria-label'),'Episodes');
   const b=await nav.boundingBox();assert(b.y+b.height<=height+1&&b.y>=0,'bottom nav fits viewport');
  }
  await trigger.click();
  await page.waitForFunction(()=>document.body.classList.contains('menu-open'));
  assert.equal(await trigger.getAttribute('aria-expanded'),'true');
  const m=await menu.boundingBox();assert(m.x>=0&&m.y>=0&&m.x+m.width<=width+1&&m.y+m.height<=height+1,'menu must fit viewport');
  if(mobile){assert.equal(await menu.getByRole('link',{name:'Episodes',exact:true}).isVisible(),false);assert(await menu.getByRole('link',{name:'Uploads',exact:true}).isVisible());assert(await menu.getByRole('link',{name:'Search',exact:true}).isVisible());}
  await page.keyboard.press('Tab');
  assert(await page.evaluate(()=>document.activeElement.closest('#menu')||document.activeElement.id==='mobile-more'||document.activeElement.id==='menu-button').then(Boolean));
  await page.keyboard.press('Escape');
  assert.equal(await trigger.getAttribute('aria-expanded'),'false');
  assert(await trigger.evaluate(el=>el===document.activeElement));
  if(mobile){await nav.getByRole('link',{name:'Episodes',exact:true}).click();await page.waitForFunction(()=>scrollY<25&&!document.body.classList.contains('header-compact'));assert(await page.locator('#search-icon').isVisible());}
  await trigger.click();
  await menu.getByRole('link',{name:'Settings',exact:true}).click();
  await page.waitForURL('**/settings');
  assert.equal(await trigger.getAttribute('aria-expanded'),'false');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow');
  await page.goto('http://127.0.0.1:4173/predictions');
  await page.locator('.poll .uncertainty-pill').first().waitFor();
  assert.equal(await page.locator('.poll .uncertainty-pill').first().textContent(),'Not Confirmed');
  await page.goto('http://127.0.0.1:4173/uploads');await page.locator('.estimate').first().waitFor();
  assert(await page.locator('.estimate .uncertainty-pill').count()>0);
  assert.deepEqual(errors,[]);
  console.log('Navigation passed '+width+'x'+height);
  await context.close();
 }
}finally{await browser?.close();server.kill();}
