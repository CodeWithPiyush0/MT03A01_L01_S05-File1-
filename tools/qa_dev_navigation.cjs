const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'art_source/swifty_refresh/review');fs.mkdirSync(out,{recursive:true});
(async()=>{
 const server=http.createServer((req,res)=>{const f=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}fs.readFile(f,(err,b)=>{if(err){res.writeHead(404).end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.ogg':'audio/ogg','.woff2':'font/woff2'})[path.extname(f)]||'application/octet-stream');res.end(b);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
 const report={errors:[],checks:[],audio:[]};
 try{
  const page=await browser.newPage({viewport:{width:1333,height:750}});page.on('pageerror',e=>report.errors.push(e.message));const url='http://127.0.0.1:'+server.address().port+'/index.html?dev=1&slide=8';
  await page.goto(url,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>state.idx===8&&document.querySelector('.pvm-art'),null,{timeout:30000});
  await page.evaluate(()=>{window.__voices=[];voEl.addEventListener('playing',()=>{if(voEl.paused)return;const s=CARD.slides[state.idx],src=srcOf(voEl),gate=document.querySelector('#phaseGate').classList.contains('show'),cover=!document.querySelector('#startGate').classList.contains('hidden');const allowed=gate?Object.values(PHASE_GATE_VO).map(id=>'assets/voiceover/'+id+'.ogg'):cover?[CARD.assets.audio.vo_landing]:Object.values(s.audio||{}).map(id=>'assets/voiceover/'+id+'.ogg');window.__voices.push({src,id:s.id,idx:state.idx,req:window.__reqIdx,gate,cover,valid:allowed.includes(src)||/vo_num_/.test(src)});});});
  await page.evaluate(()=>Promise.all([8,9,10].map(i=>new Promise(r=>Assets.whenSlide(i,r)))));
  const select=page.locator('#devNav select'),next=page.locator('#devNav button[title="next"]'),prev=page.locator('#devNav button[title="prev"]');
  await next.click();await page.waitForFunction(()=>document.querySelector('#slideHost').classList.contains('q-out'));await page.waitForTimeout(70);await prev.click();
  await page.waitForFunction(()=>state.idx===8&&!document.querySelector('#slideHost').classList.contains('q-out')&&parseFloat(getComputedStyle(document.querySelector('#slideHost')).opacity)>.99,null,{timeout:3000});report.checks.push('interrupted forward transition returns to visible previous page');
  for(let n=0;n<4;n++){await next.click();await page.waitForTimeout(40);await next.click();await page.waitForTimeout(40);await prev.click();await page.waitForFunction(()=>state.idx===9&&window.__reqIdx===9,null,{timeout:3000});await prev.click();await page.waitForFunction(()=>state.idx===8,null,{timeout:3000});}
  await page.waitForTimeout(800);assert.equal(await page.locator('#slideHost').evaluate(e=>getComputedStyle(e).opacity),'1');report.checks.push('rapid forward/back requests mount only latest target');
  await page.evaluate(()=>{window.__staleGate=false;phaseBlurTransition(()=>{window.__staleGate=true;},'guided');});await page.waitForTimeout(100);await select.selectOption('10');
  await page.waitForFunction(()=>state.idx===10&&!document.body.classList.contains('gating')&&!document.querySelector('#stage').classList.contains('blurred'));
  assert.equal(await page.locator('#phaseGate').evaluate(e=>e.classList.contains('show')),false);report.checks.push('phase intro cancelled by dev jump');
  await page.locator('#devNav button[title="landing"]').click();
  await page.evaluate(()=>{window.__originalWhenSlide=Assets.whenSlide;Assets.whenSlide=(i,cb,phase)=>{if(phase==='tutorial'){window.__pendingStart=cb;return ()=>{};}return window.__originalWhenSlide(i,cb,phase);};const b=document.querySelector('#sgBtn');b.classList.remove('sg-waiting');b.disabled=false;});
  await page.locator('#sgBtn').click({force:true});await page.waitForFunction(()=>!!window.__pendingStart);await select.selectOption('9');await page.waitForFunction(()=>state.idx===9);
  await page.evaluate(()=>{Assets.whenSlide=window.__originalWhenSlide;window.__pendingStart();});await page.waitForTimeout(350);
  assert.equal(await page.evaluate(()=>state.idx),9);assert.equal(await page.locator('#phaseGate').evaluate(e=>e.classList.contains('show')),false);report.checks.push('late cover-start callback cannot play intro or mount page zero');
  // Returning to cover must still allow an ordinary start and phase VO.
  await page.locator('#devNav button[title="landing"]').click();await page.evaluate(()=>{const b=document.querySelector('#sgBtn');b.classList.remove('sg-waiting');b.disabled=false;});await page.locator('#sgBtn').click({force:true});
  await page.waitForFunction(()=>document.querySelector('#phaseGate').classList.contains('show'));await page.waitForFunction(()=>state.idx===0&&document.querySelector('#startGate').classList.contains('hidden')&&!document.body.classList.contains('gating'),null,{timeout:16000});
  report.checks.push('normal cover start still completes its phase intro');await select.selectOption('8');await page.waitForFunction(()=>state.idx===8);
  await page.waitForTimeout(4500);assert.equal(await page.evaluate(()=>window.__staleGate),false);report.checks.push('cancelled phase watchdog cannot return later');
  report.audio=await page.evaluate(()=>window.__voices);assert(report.audio.length>0,'Record actual VO starts');assert(report.audio.every(v=>v.valid),JSON.stringify(report.audio.filter(v=>!v.valid)));
  await page.screenshot({path:out+'/navigation-stable.png'});
  // Hold one real uncached VO download: cancelling its page must hide the spinner.
  const cold=await browser.newPage();cold.on('pageerror',e=>report.errors.push(e.message));let release;
  await cold.route('**/assets/voiceover/vo_g9_prompt.ogg',route=>new Promise(resolve=>{release=async()=>{await route.continue();resolve();};}));
  await cold.goto(url,{waitUntil:'domcontentloaded'});await cold.waitForFunction(()=>state.idx===8&&document.querySelector('.pvm-art'),null,{timeout:30000});await cold.locator('#devNav select').selectOption('12');
  await cold.waitForFunction(()=>document.querySelector('#assetWait')?.classList.contains('show'),null,{timeout:5000});await cold.locator('#devNav select').selectOption('8');
  await cold.waitForFunction(()=>state.idx===8&&!document.querySelector('#assetWait').classList.contains('show'),null,{timeout:2000});if(release)await release();await cold.waitForTimeout(1600);assert.equal(await cold.evaluate(()=>state.idx),8);report.checks.push('cancelled asset wait releases spinner and cannot mount stale page');
  assert.equal(report.errors.length,0,report.errors.join('\n'));fs.writeFileSync(out+'/dev-rapid-navigation-qa.json',JSON.stringify(report,null,2));console.log('PASS',JSON.stringify({checks:report.checks,audioSamples:report.audio.length,errors:report.errors}));
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
