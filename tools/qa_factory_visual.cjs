const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,process.env.QA_OUTPUT||'art_source/codex3/review');fs.mkdirSync(out,{recursive:true});
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.ogg':'audio/ogg','.webp':'image/webp','.woff2':'font/woff2'};
(async()=>{
 const server=http.createServer((req,res)=>{let f=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  fs.readFile(f,(err,b)=>{if(err){res.writeHead(404).end();return;}res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(b);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
 const report={errors:[],mouthSamples:[]};
 try{
  const page=await browser.newPage({viewport:{width:1333,height:750},reducedMotion:'reduce'});
  page.on('pageerror',e=>report.errors.push(e.message));
  const base='http://127.0.0.1:'+server.address().port+'/index.html?slide=13';
  await page.goto(base+'&sf=1');
  await page.waitForFunction(()=>window.__sf&&window.__sf.s.live&&!window.__sf.s.busy,null,{timeout:60000});
  await page.locator('.sf-src-t .sf-pl').click();await page.locator('.sf-src-t .sf-pl').click();
  await page.locator('.sf-src-o .sf-pl').click();await page.locator('.sf-src-o .sf-pl').click();
  await page.waitForTimeout(850);
  report.scrolled=await page.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>e.scrollLeft||e.scrollTop).map(e=>({cls:e.className,id:e.id,x:e.scrollLeft,y:e.scrollTop,w:e.clientWidth,h:e.clientHeight})));
  await page.screenshot({path:path.join(out,'box-filled.png')});
  report.table=await page.evaluate(()=>({state:window.__sf.s,items:[...document.querySelectorAll('.sf-box .sf-u')].map(e=>({kind:e._k,x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight})),mask:getComputedStyle(document.querySelector('.sf-mf > img')).maskImage}));
  assert.deepEqual(report.table.state.n,[3,2,2]);
  await page.waitForFunction(()=>HTO.quiet());
  await page.evaluate(()=>{for(const k of ['h','t','o'])for(let i=0;i<9;i++)document.querySelector('.sf-src-'+k+' .sf-pl').click();});
  await page.waitForTimeout(800);
  report.fullBox=await page.evaluate(()=>({counts:window.__sf.s.n,overflow:[...document.querySelectorAll('.sf-box .sf-u')].filter(e=>e.offsetLeft<0||e.offsetLeft+e.offsetWidth>e.parentElement.clientWidth+1||e.offsetTop<0||e.offsetTop+e.offsetHeight>e.parentElement.clientHeight+14).map(e=>e._k)}));
  assert.deepEqual(report.fullBox.counts,[9,9,9]);assert.equal(report.fullBox.overflow.length,0);
  await page.screenshot({path:path.join(out,'box-full.png')});
  if(process.env.QA_PERSPECTIVE){
   report.perspective=await page.evaluate(()=>({compartments:['h','t','o'].map(k=>document.querySelector('.sf-c-'+k).offsetWidth),pieces:['h','t','o'].map(k=>[...document.querySelectorAll('.sf-c-'+k+' .sf-u')].map(e=>({x:parseFloat(e.style.left),y:parseFloat(e.style.top),w:parseFloat(e.style.width),h:parseFloat(e.style.height),z:+e.style.zIndex})))}));
   const p=report.perspective;assert(p.compartments[0]>p.compartments[1]&&p.compartments[1]>p.compartments[2]);
   assert(p.pieces[0][0].w>p.pieces[1][0].w&&p.pieces[1][0].w>p.pieces[2][0].w);
   const ones=p.pieces[2],centre=ones[0].x+ones[0].w/2;
   assert.equal(ones.length,9);
   ones.forEach((v,i)=>{assert(Math.abs(v.x+v.w/2-centre)<.01,'Singles leave vertical column');if(i){const near=ones[i-1];assert(v.w<near.w&&v.y<near.y&&v.z<near.z);assert(v.y+v.h<=near.y+.01,'Singles overlap');}});
   for(const group of p.pieces)group.forEach((v,i)=>{if(i)assert(v.w<=group[i-1].w+.01,'Back pieces get bigger');});
   await page.evaluate(()=>document.querySelector('.sf-src-o .sf-pl').click());assert.equal((await page.evaluate(()=>window.__sf.s.n))[2],9);
  }
  await page.evaluate(()=>document.querySelector('.sf-src-h .sf-mi').click());
  assert.equal((await page.evaluate(()=>window.__sf.s.n))[0],8);
  if(process.env.QA_PLACEMENT_ONLY){
   if(process.env.QA_STABLE_LAYOUT){
    const current=await page.evaluate(()=>[...document.querySelectorAll('.sf-box .sf-u')].map(e=>({kind:e._k,x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight})));
    for(const k of ['h','t','o']){const first=report.table.items.filter(e=>e.kind===k);assert.deepEqual(current.filter(e=>e.kind===k).slice(0,first.length),first,'Existing '+k+' items moved or resized');}
    report.stableSlots=true;
    await page.evaluate(()=>{for(const k of ['h','t','o'])for(let i=0;i<9;i++)document.querySelector('.sf-src-'+k+' .sf-mi').click();});
    await page.waitForTimeout(650);
    await page.evaluate(()=>{for(const k of ['h','t','o'])document.querySelector('.sf-src-'+k+' .sf-pl').click();});
    await page.waitForTimeout(650);
    assert.deepEqual(await page.evaluate(()=>window.__sf.s.n),[1,1,1]);
    report.sourceShapes=await page.evaluate(()=>['h','t','o'].map(k=>{const s=getComputedStyle(document.querySelector('.sf-src-'+k+' .sf-u'));return {kind:k,w:parseFloat(s.width),h:parseFloat(s.height),asset:s.backgroundImage};}));
    assert(report.sourceShapes[0].h>report.sourceShapes[0].w);assert(report.sourceShapes[1].w/report.sourceShapes[1].h>2.5);
    await page.screenshot({path:path.join(out,'one-each.png')});
   }
   assert.equal(report.errors.length,0,report.errors.join('\n'));
   fs.writeFileSync(path.join(out,'qa.json'),JSON.stringify(report,null,2));
   console.log('PASS: mithai placement, full compartment capacity and removal; no page errors.');return;
  }
  await page.goto(base+'&sf=intro');
  await page.waitForFunction(()=>typeof currentAudio!=='undefined'&&currentAudio&&!currentAudio.paused&&srcOf(currentAudio).includes('vo_gs_hi'),null,{timeout:30000});
  for(let i=0;i<30;i++){
   const sample=await page.evaluate(()=>{const a=currentAudio,c=a&&(window.SF_SPEECH_CUES||{})[srcOf(a)],im=document.querySelector('.sf-sw img.on');return {time:a&&a.currentTime,expected:a&&c?+(c.levels[Math.floor(a.currentTime*1000/c.step_ms)]||0):0,pose:im&&im.getAttribute('data-asset')||im&&im.src};});
   report.mouthSamples.push(sample);await page.waitForTimeout(45);
  }
  await page.screenshot({path:path.join(out,'camera-facing-intro.png')});
  await page.evaluate(()=>currentAudio&&currentAudio.pause());await page.waitForTimeout(80);
  report.pausedPose=await page.locator('.sf-sw img.on').getAttribute('src');
  assert((await page.locator('.sf-sw img.on').evaluate(e=>e.getAttribute('data-asset')||e.src)).includes('sw_front.webp'));
  assert(report.mouthSamples.some(s=>s.pose&&s.pose.includes('front_talk')));
  assert.equal(report.errors.length,0,report.errors.join('\n'));
  await page.goto(base+'&sf=1');
  await page.waitForFunction(()=>window.__sf&&window.__sf.s.live&&!window.__sf.s.busy,null,{timeout:60000});
  await page.locator('.sf-src-t .sf-pl').click({clickCount:4});
  await page.locator('.sf-src-o .sf-pl').click({clickCount:2});
  await page.waitForTimeout(650);await page.locator('.sf-pack').click();
  await page.waitForFunction(()=>document.querySelector('.sf-box.sf-wrapped'),null,{timeout:30000});
  report.packed=await page.evaluate(()=>({wrapped:!!document.querySelector('.sf-box.sf-wrapped'),tunnels:document.querySelectorAll('.sf-gate').length,curtains:document.querySelectorAll('.sf-cur').length}));
  assert.equal(report.packed.tunnels,0);assert.equal(report.packed.curtains,0);
  assert.equal(report.errors.length,0,report.errors.join('\n'));
  await page.screenshot({path:path.join(out,'machine-tunnels.png')});
  fs.writeFileSync(path.join(out,'qa.json'),JSON.stringify(report,null,2));
  console.log('PASS: add/remove layout, VO mouth frames, pause closure, packed parcel; no gate or curtain overlays.');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
