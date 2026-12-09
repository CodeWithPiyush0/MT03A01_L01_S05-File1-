const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'art_source/number_machine_refresh/review');fs.mkdirSync(out,{recursive:true});
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.ogg':'audio/ogg','.woff2':'font/woff2','.svg':'image/svg+xml'};
(async()=>{
 const server=http.createServer((req,res)=>{const f=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}fs.readFile(f,(err,b)=>{if(err){res.writeHead(404).end();return;}res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(b);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
 const report={errors:[],pages:[]};
 try{
  const page=await browser.newPage({viewport:{width:1333,height:750}});page.on('pageerror',e=>report.errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/index.html?slide=0');
  const slides=await page.evaluate(()=>CARD.slides.map((s,i)=>({id:s.id,i,n:s.data?.n,answer:s.data?.answer})).filter(s=>/^G[5-9]$/.test(s.id)));
  assert.equal(slides.length,5);
  for(const s of slides){
   console.log('Checking',s.id);
   await page.goto('http://127.0.0.1:'+server.address().port+'/index.html?slide='+s.i);
   await page.waitForFunction(()=>document.querySelector('.pvm-art')&&document.querySelector('.mq-opts.in')&&!isPlaying,null,{timeout:35000});
   await page.waitForTimeout(650);
   const initial=await page.evaluate(()=>{const m=document.querySelector('.pvm');return {digits:[...m.querySelectorAll('.pvm-dg')].map(e=>e.textContent).join(''),images:[...m.querySelectorAll('img')].map(e=>({src:e.dataset.asset||e.getAttribute('src'),loaded:e.complete&&e.naturalWidth>0})),svg:m.querySelectorAll('svg').length,rect:(()=>{const r=m.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height};})(),labels:[...m.querySelectorAll('.pvm-lab')].map(e=>e.textContent)};});
   assert.equal(initial.images.length,6);assert(initial.images.every(e=>e.loaded));assert.equal(initial.svg,0);
   assert(initial.rect.y>=150&&initial.rect.y+initial.rect.h<=720,'Machine clipped');
   await page.screenshot({path:path.join(out,s.id+'-initial.png')});
   if(s.id==='G5'){
    await page.evaluate(()=>{const a=CARD.slides[state.idx].data.answer;[...document.querySelectorAll('.mq-opt')].find(e=>e._v!==a).click();});
    await page.waitForTimeout(700);await page.waitForFunction(()=>!isPlaying,null,{timeout:15000});await page.waitForTimeout(300);
    assert.equal(await page.evaluate(()=>document.querySelectorAll('.mq-opt.correct').length),0);
   }
   await page.evaluate(()=>{const a=CARD.slides[state.idx].data.answer;[...document.querySelectorAll('.mq-opt')].find(e=>e._v===a).click();});
   await page.waitForFunction(()=>state.slideDone,null,{timeout:30000});
   const final=await page.evaluate(()=>({digits:[...document.querySelectorAll('.pvm-dg')].map(e=>e.textContent).join(''),sfx:+document.querySelector('.pvm').dataset.soundEvents||0,images:[...document.querySelectorAll('.pvm img')].every(e=>e.complete&&e.naturalWidth>0)}));
   assert.equal(final.digits,String(s.n));assert(final.sfx>=4,'New sound events did not run');assert(final.images);
   await page.screenshot({path:path.join(out,s.id+'-complete.png')});report.pages.push({id:s.id,initial,final});
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('http://127.0.0.1:'+server.address().port+'/index.html?slide='+slides[0].i);
  await page.waitForFunction(()=>document.querySelector('.pvm-art')&&document.querySelector('.mq-opts.in')&&!isPlaying,null,{timeout:30000});
  report.reducedMotion=await page.evaluate(()=>getComputedStyle(document.querySelector('.pvm-gear')).animationName==='none');assert(report.reducedMotion);
  assert.equal(report.errors.length,0,report.errors.join('\n'));fs.writeFileSync(path.join(out,'qa.json'),JSON.stringify(report,null,2));
  console.log('PASS: G5–G9 rendered; correct answers, G5 retry, live digits, SFX, reduced motion and no page errors.');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
