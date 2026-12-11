const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'art_source/swifty_refresh/review');fs.mkdirSync(out,{recursive:true});
(async()=>{
 const server=http.createServer((req,res)=>{const f=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}fs.readFile(f,(e,b)=>{if(e){res.writeHead(404).end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.ogg':'audio/ogg','.wav':'audio/wav','.woff2':'font/woff2'})[path.extname(f)]||'application/octet-stream');res.end(b);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
 const report={errors:[]};try{
  const page=await browser.newPage({viewport:{width:1333,height:750}});page.on('pageerror',e=>report.errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/index.html?dev=1&slide=14',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='rest',null,{timeout:35000});assert.equal(await page.evaluate(()=>_swiftyLaughSfx.paused),true);
  await page.evaluate(()=>{window.__laughPlays=0;_swiftyLaughSfx.addEventListener('play',()=>window.__laughPlays++);});await page.locator('#celBox').click();
  await page.waitForFunction(()=>!_swiftyLaughSfx.paused&&_swiftyLaughSfx.currentTime>0,null,{timeout:4000});
  report.first=await page.evaluate(()=>({src:srcOf(_swiftyLaughSfx),duration:_swiftyLaughSfx.duration,volume:_swiftyLaughSfx.volume,state:document.querySelector('#celBox').dataset.state,voPlaying:isPlaying}));assert.equal(report.first.src,'assets/sfx/sfx_swifty_giggle.ogg');assert(Math.abs(report.first.duration-2.42)<.1);assert.equal(report.first.state,'laugh');assert.equal(report.first.voPlaying,false);
  await page.evaluate(()=>{document.querySelector('#celBox').click();document.querySelector('#celBox').click();});await page.waitForTimeout(250);assert.equal(await page.evaluate(()=>window.__laughPlays),1);report.noOverlap=true;
  await page.waitForFunction(()=>document.querySelector('#celBox').dataset.state==='rest',null,{timeout:4000});assert.equal(await page.evaluate(()=>_swiftyLaughSfx.paused),true);report.returnsToRest=true;
  await page.locator('#celBox').focus();await page.keyboard.press('Enter');await page.waitForFunction(()=>!_swiftyLaughSfx.paused&&window.__laughPlays===2);report.keyboardSound=true;
  await page.locator('#devNav button[title="landing"]').click();assert.equal(await page.evaluate(()=>_swiftyLaughSfx.paused),true);await page.waitForTimeout(400);assert.equal(await page.evaluate(()=>window.__laughPlays),2);report.navigationStopsSound=true;
  await page.locator('#devNav button[title="last"]').click();await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='rest',null,{timeout:25000});await page.evaluate(()=>devSetMute(true));await page.locator('#celBox').click();await page.waitForFunction(()=>!_swiftyLaughSfx.paused);assert.equal(await page.evaluate(()=>_swiftyLaughSfx.muted),true);report.respectsMute=true;
  assert.equal(report.errors.length,0,report.errors.join('\n'));fs.writeFileSync(out+'/laugh-sfx-qa.json',JSON.stringify(report,null,2));console.log('PASS',JSON.stringify(report));
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
