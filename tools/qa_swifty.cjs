const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'art_source/swifty_refresh/review');fs.mkdirSync(out,{recursive:true});
(async()=>{
 const server=http.createServer((req,res)=>{const f=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}fs.readFile(f,(err,b)=>{if(err){res.writeHead(404).end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.ogg':'audio/ogg','.woff2':'font/woff2'})[path.extname(f)]||'application/octet-stream');res.end(b);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
 const report={errors:[],failedAssets:[]};
 try{
  const page=await browser.newPage({viewport:{width:1333,height:750}});page.on('pageerror',e=>report.errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&r.url().includes('/swifty/'))report.failedAssets.push(r.url());});
  const url='http://127.0.0.1:'+server.address().port+'/index.html';await page.goto(url);
  await page.waitForSelector('canvas.sg-mascot',{timeout:35000});
  report.wave=await page.locator('canvas.sg-mascot').evaluate(e=>({w:e.width,h:e.height,frame:e.dataset.swiftieFrame}));assert.equal(report.wave.w,560);await page.screenshot({path:out+'/cover.png'});
  report.artwork=await page.evaluate(()=>Object.fromEntries(['wave','hint','tryagain','cheer'].map(k=>[k,{src:SWIFTY_SHEETS[k].src,outline:SWIFTY_SHEETS[k].outlineStyle}])));
  assert(Object.entries(report.artwork).every(([k,m])=>m.outline==='soft-generated'&&m.src.endsWith(k==='wave'?'-soft.webp':'-cutout.webp')),'Use generated soft artwork and background-free avatar sheets');
  const end=await page.evaluate(()=>CARD.slides.findIndex(s=>s.type==='CELEBRATION'));
  await page.goto(url+'?slide='+end,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='speaking',null,{timeout:35000});
  await page.locator('#celBox').click();assert.equal(await page.locator('#celBox').getAttribute('role'),null,'Fun must not activate during narration');
  await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='rest',null,{timeout:20000});
  report.rest=await page.locator('#celBox').evaluate(e=>({role:e.getAttribute('role'),label:e.getAttribute('aria-label'),frame:e.dataset.funFrame}));assert.equal(report.rest.role,'button');
  assert(await page.locator('#endBtn').isEnabled());await page.screenshot({path:out+'/end-rest.png'});
  await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.funFrame==='1',null,{timeout:11000});report.blinks=true;await page.screenshot({path:out+'/end-blink.png'});
  await page.locator('#celBox').click();await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='laugh');assert.equal(await page.locator('#celBox').getAttribute('aria-disabled'),'true');
  await page.evaluate(()=>document.querySelector('#celBox').click());
  await page.waitForTimeout(850);await page.screenshot({path:out+'/end-laugh.png'});
  await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='rest',null,{timeout:4000});report.tapLaughReturns=true;
  await page.locator('#celBox').focus();await page.keyboard.press('Enter');await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='laugh');await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='rest',null,{timeout:3500});report.keyboardLaugh=true;
  await page.locator('#celBox').click();await page.evaluate(()=>mountSlide(0));await page.waitForFunction(()=>!document.body.classList.contains('is-end'));
  report.cleanup=await page.locator('#celBox').evaluate(e=>({children:e.children.length,handler:e.onclick,role:e.getAttribute('role')}));assert.equal(report.cleanup.children,0);assert.equal(report.cleanup.handler,null);assert.equal(report.cleanup.role,null);
  // Stop the tutorial timeline so its later narration cues cannot reset the
  // avatar during this isolated feedback-renderer check.
  await page.evaluate(()=>{++_mountTok;clearHost();});
  // Tutorial pages intentionally hide the shared avatar; expose it only for
  // this isolated renderer check without changing the lesson's own layout.
  await page.locator('#swBuddy').evaluate(e=>e.style.setProperty('display','block','important'));
  report.heads=[];for(const [m,key]of [['hint','hint'],['tryagain','tryagain'],['celebrate','cheer']]){
   await page.evaluate(async({m,key})=>{await SwiftieSprites.prepare(key);setSwMood(m);},{m,key});await page.waitForFunction(key=>document.querySelector('#swBuddyImg')?.dataset.swiftieSprite===key,key,{timeout:5000}).catch(async e=>{console.log('HEAD DEBUG',JSON.stringify({key,errors:report.errors,html:await page.locator('#swBuddyImg').evaluate(e=>e.outerHTML)}));throw e;});
   // Check playback on a visible fixture, independent of the header's page-
   // specific visibility rules and narrative mood changes.
   await page.evaluate(key=>{const e=document.createElement('img');e.id='qaSprite';e.src='assets/swifty/'+key+'.webp';e.style.cssText='position:fixed;left:12px;top:12px;width:132px;height:auto;z-index:99999';document.body.appendChild(e);SwiftieSprites.image(e,key);},key);
   await page.waitForFunction(()=>document.querySelector('#qaSprite').dataset.swiftieFrame!==undefined);
   const before=await page.locator('#qaSprite').getAttribute('data-swiftie-frame');
   await page.waitForFunction(before=>document.querySelector('#qaSprite').dataset.swiftieFrame!==before,before,{timeout:5000});
   report.heads.push(await page.locator('#qaSprite').evaluate(e=>({key:e.dataset.swiftieSprite,w:e.naturalWidth,h:e.naturalHeight,background:e.style.backgroundImage})));
   await page.locator('#qaSprite').evaluate(e=>e.remove());
  }
  await page.evaluate(()=>setSwMood('idle'));assert.equal(await page.locator('#swBuddyImg').getAttribute('data-swiftie-sprite'),null);assert.equal(await page.locator('#swBuddyImg').evaluate(e=>e.style.backgroundImage),'');
  await page.emulateMedia({reducedMotion:'reduce'});await page.goto(url+'?slide='+end,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='rest',null,{timeout:35000});await page.locator('#celBox').click();await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='laugh');report.reducedMotionTap=true;
  assert.equal(report.failedAssets.length,0);assert.equal(report.errors.length,0,report.errors.join('\n'));fs.writeFileSync(out+'/qa.json',JSON.stringify(report,null,2));console.log('PASS',JSON.stringify(report));
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
