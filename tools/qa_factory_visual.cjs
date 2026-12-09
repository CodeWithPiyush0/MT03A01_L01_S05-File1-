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
  if(process.env.QA_BAKED){
   await page.emulateMedia({reducedMotion:'no-preference'});await page.locator('.sf-src-t .sf-pl').click();
   const flight=await page.locator('.sf-fly.sf-u-t').boundingBox();assert(flight&&flight.width<200&&flight.height<200,'Ten-pack flight expands beyond its source/target size');report.tenFlight=flight;
   await page.waitForTimeout(700);await page.locator('.sf-src-t .sf-mi').click();await page.waitForTimeout(550);await page.emulateMedia({reducedMotion:'reduce'});
  }
  await page.waitForFunction(()=>HTO.quiet());
  await page.evaluate(()=>{for(const k of ['h','t','o'])for(let i=0;i<9;i++)document.querySelector('.sf-src-'+k+' .sf-pl').click();});
  await page.waitForTimeout(800);
  report.fullBox=await page.evaluate(()=>({counts:window.__sf.s.n,overflow:[...document.querySelectorAll('.sf-box .sf-u')].filter(e=>e.offsetLeft<0||e.offsetLeft+e.offsetWidth>e.parentElement.clientWidth+1||e.offsetTop<0||e.offsetTop+e.offsetHeight>e.parentElement.clientHeight+14).map(e=>e._k)}));
  assert.deepEqual(report.fullBox.counts,[9,9,9]);assert.equal(report.fullBox.overflow.length,0);
  await page.screenshot({path:path.join(out,'box-full.png')});
  if(process.env.QA_BAKED){
   report.baked=await page.evaluate(()=>({extraLayers:document.querySelectorAll('.sf-mithai-grid,.sf-tray-sweet,.sf-ten-shell,.sf-tray-count,.sf-ones-content').length,packChildren:[...document.querySelectorAll('.sf-box .sf-u-h,.sf-box .sf-u-t')].some(e=>[...e.children].some(c=>!c.classList.contains('sf-seat-art'))),source:getComputedStyle(document.querySelector('.sf-src-t .sf-u')).backgroundImage,placed:getComputedStyle(document.querySelector('.sf-c-t .sf-u')).backgroundImage,ones:[...document.querySelectorAll('.sf-c-o .sf-u')].map(e=>({w:parseFloat(e.style.width),h:parseFloat(e.style.height),x:parseFloat(e.style.left),y:parseFloat(e.style.top)})),lane:(()=>{const e=document.querySelector('.sf-c-o .sf-slots');return {client:e.clientHeight,scroll:e.scrollHeight,overflow:getComputedStyle(e).overflowY};})(),tabs:[...document.querySelectorAll('.sf-c-h .sf-u')].map(e=>{const r=e.getBoundingClientRect();return document.elementFromPoint(r.x+r.width*.5,r.y+r.height*.92)?.closest('.sf-u')===e;})}));
   const b=report.baked;assert.equal(b.extraLayers,0);assert.equal(b.packChildren,false);assert(b.source.includes('sweet_ten_horizontal'));assert(b.placed.includes('sweet_ten_vertical'));assert.equal(b.ones.length,9);assert(b.ones.every(e=>Math.abs(e.w-b.ones[0].w)<.01&&Math.abs(e.h-b.ones[0].h)<.01));assert.equal(b.lane.scroll,b.lane.client);assert.equal(b.lane.overflow,'visible');assert(b.tabs.every(Boolean));
   if(process.env.QA_REFERENCE_FIT){
    b.ones.forEach((a,i)=>{assert.equal(a.w,42);assert.equal(a.h,34);for(const c of b.ones.slice(i+1))assert(a.x+a.w<=c.x||c.x+c.w<=a.x||a.y+a.h<=c.y||c.y+c.h<=a.y,'Staggered singles overlap');});
    report.referenceFit=await page.evaluate(()=>({back:document.querySelector('.sf-bk').dataset.asset||document.querySelector('.sf-bk').getAttribute('src'),tens:[...document.querySelectorAll('.sf-c-t .sf-u')].map(e=>({w:e.offsetWidth,h:e.offsetHeight})),headings:[...document.querySelectorAll('.sf-tag')].map(e=>({text:e.textContent,w:e.offsetWidth,available:e.parentElement.clientWidth}))}));
    assert(report.referenceFit.back.includes('box4_back'));assert(report.referenceFit.tens.every(e=>e.w===27&&e.h===176));assert(report.referenceFit.headings.every(e=>e.w<=e.available));
   }
   await page.evaluate(()=>{for(let i=0;i<4;i++)document.querySelector('.sf-src-o .sf-mi').click();});await page.waitForTimeout(650);await page.screenshot({path:path.join(out,'five-ones.png')});
   await page.evaluate(()=>{for(let i=0;i<4;i++)document.querySelector('.sf-src-o .sf-pl').click();});await page.waitForTimeout(650);
  }
  if(process.env.QA_TRAY_STACKS){
   report.trays=await page.evaluate(()=>({hundreds:[...document.querySelectorAll('.sf-c-h .sf-u')].map(e=>({x:parseFloat(e.style.left)+parseFloat(e.style.width)/2,foot:parseFloat(e.style.top)+parseFloat(e.style.height),z:+e.style.zIndex,count:e.querySelectorAll('.sf-tray-sweet').length,label:e.querySelector('.sf-tray-count').textContent})),tens:[...document.querySelectorAll('.sf-c-t .sf-u')].map(e=>({x:parseFloat(e.style.left)+parseFloat(e.style.width)/2,y:parseFloat(e.style.top),count:e.querySelectorAll('.sf-tray-sweet').length})),tabsVisible:[...document.querySelectorAll('.sf-c-h .sf-tray-count')].map(e=>{const r=e.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.sf-u')===e.parentElement;})}));
   const t=report.trays;assert.equal(t.hundreds.length,9);assert(t.hundreds.every(e=>e.count===100&&e.label==='100'));assert(t.tens.every(e=>e.count===10));assert(t.tabsVisible.every(Boolean),'A stacked hundred tab is hidden');
   t.hundreds.forEach((v,i)=>{assert(Math.abs(v.x-[90,250,410][i%3])<.01);if(i>=3){assert(v.foot<t.hundreds[i-3].foot);assert(v.z>t.hundreds[i-3].z);}});
   t.tens.forEach((v,i)=>{if(process.env.QA_UPRIGHT_TENS){assert(Math.abs(v.y-38)<.01);if(i)assert(v.x>t.tens[i-1].x);}else{assert(Math.abs(v.x-135)<.01);if(i)assert(v.y<t.tens[i-1].y);}});
  }
  if(process.env.QA_ONES_SCROLL){
   report.onesLane=await page.evaluate(()=>{const v=document.querySelector('.sf-c-o .sf-slots');return {client:v.clientHeight,total:v.scrollHeight,pieces:[...v.querySelectorAll('.sf-u-o')].map(e=>({w:e.offsetWidth,h:e.offsetHeight,x:e.offsetLeft}))};});
   assert(report.onesLane.total>report.onesLane.client);assert.equal(report.onesLane.pieces.length,9);
   assert(report.onesLane.pieces.every(e=>e.w===60&&e.h===53&&e.x===5));
   const lane=await page.locator('.sf-c-o .sf-slots').boundingBox();await page.mouse.move(lane.x+lane.width/2,lane.y+lane.height/2);await page.mouse.wheel(0,600);await page.waitForTimeout(300);
   report.onesLane.scrolled=await page.locator('.sf-c-o .sf-slots').evaluate(e=>e.scrollTop);assert(report.onesLane.scrolled>0,'Ones lane does not scroll');
   await page.screenshot({path:path.join(out,'ones-scrolled.png')});
  }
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
    for(const k of (process.env.QA_ONES_SCROLL||process.env.QA_BAKED?['h','t']:['h','t','o'])){const first=report.table.items.filter(e=>e.kind===k);assert.deepEqual(current.filter(e=>e.kind===k).slice(0,first.length),first,'Existing '+k+' items moved or resized');}
    report.stableSlots=true;
    await page.evaluate(()=>{for(const k of ['h','t','o'])for(let i=0;i<9;i++)document.querySelector('.sf-src-'+k+' .sf-mi').click();});
    await page.waitForTimeout(650);
    await page.evaluate(()=>{for(const k of ['h','t','o'])document.querySelector('.sf-src-'+k+' .sf-pl').click();});
    await page.waitForTimeout(650);
    assert.deepEqual(await page.evaluate(()=>window.__sf.s.n),[1,1,1]);
    report.sourceShapes=await page.evaluate(()=>['h','t','o'].map(k=>{const s=getComputedStyle(document.querySelector('.sf-src-'+k+' .sf-u'));return {kind:k,w:parseFloat(s.width),h:parseFloat(s.height),asset:s.backgroundImage};}));
    if(process.env.QA_BAKED)assert(report.sourceShapes[0].asset.includes('sweet_hundred_baked'));
    else if(process.env.QA_TRAY_STACKS)assert(report.sourceShapes[0].w>report.sourceShapes[1].w);
    else assert(report.sourceShapes[0].h>report.sourceShapes[0].w);
    if(process.env.QA_UPRIGHT_TENS)assert(report.sourceShapes[1].h/report.sourceShapes[1].w>4);
    else assert(report.sourceShapes[1].w/report.sourceShapes[1].h>2.5);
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
