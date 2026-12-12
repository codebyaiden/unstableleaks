import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const server=spawn(process.execPath,['server.mjs'],{stdio:'inherit',env:{...process.env,PORT:'4173'}});
let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:4173')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch();
 for(const width of [320,393,1440]){
  const page=await browser.newPage({viewport:{width,height:852},serviceWorkers:'block',reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:4173')?r.continue():r.abort());
  await page.goto('http://127.0.0.1:4173/wiki/research?kind=Location');
  await page.locator('.catalog-row').first().waitFor();
  await page.locator('#research-query').fill('Spawn Tower');
  await page.getByRole('link',{name:/Spawn Tower/}).first().click();
  await page.locator('.catalog-profile').waitFor();
  assert(await page.locator('.catalog-reference').count()>0);
  await page.locator('.catalog-episode').first().click();
  await page.locator('.report-section').first().waitFor();
  assert(await page.locator('.report-section').count()>0);
  await page.goto('http://127.0.0.1:4173/wiki/spawn-tower');
  await page.getByRole('heading',{name:'Reported episode references'}).waitFor();
  await page.goto('http://127.0.0.1:4173/wiki/research?kind=Documents');
  await page.locator('.catalog-row').first().waitFor();
  await page.locator('.catalog-row').first().click();
  await page.locator('.catalog-document').waitFor();
  assert((await page.locator('.catalog-document').innerText()).length>50);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.deepEqual(errors,[]);
  await page.close();console.log('Research navigation passed '+width);
 }
}finally{await browser?.close();server.kill();}
