const fs=require('fs'),path=require('path'),assert=require('assert'),http=require('http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'art_source/codex3/pole-review');fs.mkdirSync(out,{recursive:true});
(async()=>{
 const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.ogg':'audio/ogg','.webp':'image/webp','.woff2':'font/woff2'};
 const server=http.createServer((req,res)=>{const f=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}fs.readFile(f,(err,b)=>{if(err){res.writeHead(404).end();return;}res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(b);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 console.log('Starting browser');
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,timeout:20000,args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
 const report={errors:[],viewports:[]};
 try{
  for(const width of [1333,1920]){
   const page=await browser.newPage({viewport:{width,height:750}});page.on('pageerror',e=>{report.errors.push(e.message);console.log('Page error:',e.message);});
   console.log('Checking viewport',width);
   await page.goto('http://127.0.0.1:'+server.address().port+'/index.html?slide=13&sf=intro',{waitUntil:'domcontentloaded'});
   console.log('Page loaded');
   await page.waitForTimeout(1000);
   console.log(await page.evaluate(()=>({idx:state.idx,requested:window.__reqIdx,slide:CARD.slides[state.idx].type,pole:document.querySelector('.sf-pole')?.className,pose:document.querySelector('.sf-sw img.on')?.outerHTML,x:document.querySelector('.sf-sw')&&gsap.getProperty(document.querySelector('.sf-sw'),'x'),paused:GamePause.paused,hidden:document.hidden})));
   await page.waitForFunction(()=>{const im=document.querySelector('.sf-sw img.on'),sw=document.querySelector('.sf-sw');if(im&&(im.getAttribute('data-asset')||im.src).includes('sw_peek')&&+gsap.getProperty(sw,'x')>-2&&sw.style.clipPath.includes('inset')){gsap.globalTimeline.pause();return true;}return false;},null,{timeout:40000,polling:10});
   await page.evaluate(()=>{gsap.globalTimeline.pause();});
   const result=await page.evaluate(()=>{const p=document.querySelector('.sf-pole'),s=getComputedStyle(p),sw=document.querySelector('.sf-sw');return {width:innerWidth,pole:{x:p.offsetLeft,y:p.offsetTop,w:p.offsetWidth,h:p.offsetHeight,background:s.backgroundImage,z:s.zIndex,visible:!p.classList.contains('sf-hide'),before:getComputedStyle(p,'::before').content},clip:sw.style.clipPath,assetPreloaded:!!ASSET_SIZES['assets/game/sf_pole.webp']};});
   assert.equal(result.pole.w,100);assert.equal(result.pole.h,610);assert(result.pole.visible);assert(result.pole.background.includes('sf_pole.webp'));assert.equal(result.pole.before,'none');assert(result.clip.includes('inset'));assert(result.assetPreloaded);
   await page.screenshot({path:path.join(out,'peek-'+width+'.png')});report.viewports.push(result);
   await page.evaluate(()=>{gsap.globalTimeline.resume();});
   if(width===1333){
    await page.waitForFunction(()=>document.querySelector('.sf-pole').classList.contains('sf-hide'),null,{timeout:40000});
    await page.screenshot({path:path.join(out,'after-intro.png')});report.hidesAfterIntro=true;
   }
   await page.close();
  }
  assert.equal(report.errors.length,0,report.errors.join('\n'));
  fs.writeFileSync(path.join(out,'qa.json'),JSON.stringify(report,null,2));console.log('PASS: generated pole, peeking occlusion, normal/wide screens, hidden after intro; no page errors.');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
