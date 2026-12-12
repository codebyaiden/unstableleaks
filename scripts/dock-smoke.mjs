import {chromium,webkit} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const server=spawn(process.execPath,['server.mjs'],{stdio:'inherit',env:{...process.env,PORT:'4173'}});
try{
 for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:4173')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 for(const engine of [chromium,webkit]){
  const browser=await engine.launch();
  try{for(const [width,height] of [[320,568],[393,852],[844,390]]){
   const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,serviceWorkers:'block'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:4173')?r.continue():r.abort());
   await page.goto('http://127.0.0.1:4173/');
   const nav=page.locator('#mobile-nav'),marker=nav.locator('.dock-selection');
   await nav.getByRole('link',{name:'Home',exact:true}).waitFor();
   assert(await nav.locator('.dock-glass').evaluate(el=>{const s=getComputedStyle(el);return s.display==='block'&&(s.backdropFilter||s.webkitBackdropFilter||'').includes('blur(10px)');}),'native glass should be active');
   assert.equal(Math.round((await marker.boundingBox()).width),36);
   assert.equal(Math.round((await nav.boundingBox()).height),48);
   const geometry=()=>nav.evaluate(el=>{
    const marker=el.querySelector('.dock-selection'),icon=marker.querySelector('svg'),active=el.querySelector('.dock-active'),n=el.getBoundingClientRect(),m=marker.getBoundingClientRect(),i=icon.getBoundingClientRect(),a=active.getBoundingClientRect(),glass=el.querySelector('.dock-glass'),path=getComputedStyle(glass).clipPath,x=Number(marker.dataset.center);
    return {marker:m.x+m.width/2,icon:i.x+i.width/2,iconY:i.y+i.height/2,markerY:m.y+m.height/2,target:a.x+a.width/2,clip:path,x:x+n.left,raised:m.y-n.y,activeOpacity:getComputedStyle(active.querySelector('svg')).opacity,activeCount:el.querySelectorAll('.dock-active').length};
   });
   const assertAligned=g=>{assert(Math.abs(g.marker-g.icon)<1,'circle and glyph centers');assert(Math.abs(g.iconY-g.markerY)<1,'vertical centers');assert(Math.abs(g.x-g.marker)<1,'notch and circle use the same center');assert(g.clip.startsWith('path('),'actual clipped glass surface');assert(Math.abs(g.raised+12)<1,'selected circle is raised');assert.equal(g.activeCount,1);};
   for(const [name,glyph] of [['Leaks','leaks'],['Episodes','film'],['Wiki','book'],['Home','home']]){
    await nav.getByRole('link',{name,exact:true}).click();
    for(let i=0;i<4;i++){await page.waitForTimeout(40);assertAligned(await geometry());}
    await page.waitForFunction(()=>{const n=document.querySelector('#mobile-nav'),m=n.querySelector('.dock-selection').getBoundingClientRect(),a=n.querySelector('.dock-active').getBoundingClientRect();return Math.abs(m.x+m.width/2-a.x-a.width/2)<1;});
    const g=await geometry();assertAligned(g);assert(Math.abs(g.marker-g.target)<1);assert.equal(g.activeOpacity,'0');assert.equal(await marker.getAttribute('data-glyph'),glyph);
    // Test rendered hit geometry, not only the JS coordinates: the gap below the circle must be outside the glass.
    assert(await nav.evaluate(el=>{const glass=el.querySelector('.dock-glass'),m=el.querySelector('.dock-selection'),b=el.getBoundingClientRect(),x=m.getBoundingClientRect().x+18,links=[...el.querySelectorAll('a,button')];const old=links.map(l=>l.style.pointerEvents);el.style.pointerEvents='none';for(const l of links)l.style.pointerEvents='none';glass.style.pointerEvents='auto';const gap=document.elementFromPoint(x,b.y+26)!==glass,body=document.elementFromPoint(x,b.y+39)===glass;glass.style.pointerEvents='';el.style.pointerEvents='';links.forEach((l,i)=>l.style.pointerEvents=old[i]);return gap&&body;}),'glass must have a real notch and intact bottom surface');
   }
   // Interrupt a moving selection, then make sure it lands on the latest route.
   await nav.getByRole('link',{name:'Wiki',exact:true}).click();
   await nav.getByRole('link',{name:'Episodes',exact:true}).click();
   await page.waitForFunction(()=>{const n=document.querySelector('#mobile-nav'),m=n.querySelector('.dock-selection').getBoundingClientRect(),a=n.querySelector('.dock-active').getBoundingClientRect();return Math.abs(m.x+m.width/2-a.x-a.width/2)<1;});
   assertAligned(await geometry());assert.equal(await marker.getAttribute('data-glyph'),'film');
   await page.emulateMedia({reducedMotion:'reduce'});
   await nav.getByRole('button',{name:'More pages'}).click();
   assert.equal(await marker.getAttribute('data-glyph'),'close');assertAligned(await geometry());assert(Math.abs((await geometry()).marker-(await geometry()).target)<1);
   await page.keyboard.press('Escape');assert.equal(await marker.getAttribute('data-glyph'),'film');assertAligned(await geometry());
   assert.deepEqual(errors,[]);console.log(engine.name()+' dock passed '+width+'x'+height);await page.close();
  }}finally{await browser.close();}
 }
}finally{server.kill();}
