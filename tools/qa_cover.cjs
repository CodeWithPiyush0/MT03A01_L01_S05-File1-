const fs=require('fs'),path=require('path'),assert=require('assert'),{pathToFileURL}=require('url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),dir=path.join(root,process.env.QA_COVER_OUTPUT||'art_source/codex6/review');fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
 try{
  const page=await browser.newPage({viewport:{width:1333,height:750}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(path.join(root,'index.html')).href);
  await page.waitForFunction(()=>document.querySelector('#sgBtn')&&!document.querySelector('#sgBtn').classList.contains('sg-waiting'),null,{timeout:40000});
  await page.evaluate(()=>document.fonts.ready);
  const layout=await page.evaluate(()=>{
   const result={};for(const sel of ['.sg-card','.sg-mascot','#sgVo','#sgBtn']){const e=document.querySelector(sel),s=getComputedStyle(e);result[sel]={x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight,left:s.left,bottom:s.bottom};}
   result.outside=getComputedStyle(document.querySelector('.start-bg')).backgroundImage;return result;
  });
  const file=path.join(root,'art_source/codex4/review/fixed-layout.json');
  if(process.argv.includes('--baseline')){fs.writeFileSync(file,JSON.stringify(layout,null,2));console.log('Saved fixed cover geometry.');return;}
  assert.deepEqual(layout,JSON.parse(fs.readFileSync(file,'utf8')),'Fixed cover geometry changed');
  /* Raster artwork is shared with the lesson; inspect each formation at its hold (build 16: the cube and the rod stay, as on T1 - 1 cube + 10 copies, 1 rod + 10 copies, then 1, 10, 100 side by side). */
  assert.equal(await page.evaluate(()=>document.querySelector('.cb-scene')._coverTimeline.repeat()),0,'Cover plays once');
  /* build 16: it plays once and Play waits for it, so by now it is finished and still */
  assert.equal(await page.evaluate(()=>document.querySelector('.cb-scene')._coverTimeline.progress()),1,'Formation finished before Play appears');
  const still=await page.evaluate(()=>[...document.querySelectorAll('.cb-block')].map(e=>e.style.transform).join('|'));
  await page.waitForTimeout(1500);
  assert.equal(await page.evaluate(()=>[...document.querySelectorAll('.cb-block')].map(e=>e.style.transform).join('|')),still,'Static once built');
  const blocks=await page.evaluate(()=>{
    const s=document.querySelector('.cb-scene');return {visibleText:s.textContent.trim(),
      vectorSubstitutes:s.querySelectorAll('svg').length,
      numericOverlays:s.querySelectorAll('.cb-number,.cb-part,.cb-plus').length};
  });
  assert.equal(blocks.visibleText,'');assert.equal(blocks.numericOverlays,0);
  assert.equal(blocks.vectorSubstitutes,0);
  assert(await page.evaluate(()=>[...document.querySelectorAll('.cb-block')].every(e=>e.getAttribute('src')===HTO.SRC(e.dataset.kind))),'Shared lesson artwork');
  const phases=[];
  for(const [time,name,expected] of [[1.5,'seed',[1,0,0]],[4.2,'units',[11,0,0]],[5.1,'ten',[1,1,0]],[7.25,'tens',[1,11,0]],[8.6,'hundred',[1,1,1]],[11,'cover',[1,1,1]]]){
    const counts=await page.evaluate(t=>{const s=document.querySelector('.cb-scene');s._reviewHold=true;s._coverTimeline.pause().seek(t);return ['o','t','h'].map(k=>[...s.querySelectorAll('[data-kind="'+k+'"]')].filter(e=>+getComputedStyle(e).opacity>.99).length);},time);
    assert.deepEqual(counts,expected,name);phases.push({time,name,counts});
    await page.screenshot({path:path.join(dir,name+'.png')});
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.evaluate(()=>{document.querySelector('.cb-scene')._reviewHold=false;});
  await page.waitForTimeout(150);
  assert(await page.evaluate(()=>{const t=document.querySelector('.cb-scene')._coverTimeline;return t.paused()&&t.time()===t.duration();}),'Reduced motion uses a stationary recap');
  await page.emulateMedia({reducedMotion:'no-preference'});
  const play=await page.locator('#sgBtn').boundingBox();
  await page.mouse.click(play.x+play.width/2,play.y+play.height/2);
  await page.waitForTimeout(1500);
  fs.writeFileSync(path.join(dir,'play-debug.json'),JSON.stringify(await page.evaluate(()=>({gate:document.querySelector('#startGate').className,phase:document.querySelector('#phaseGate').className,idx:state.idx,button:document.querySelector('#sgBtn').className,audio:currentAudio&&srcOf(currentAudio),errors:[]})),null,2));
  await page.screenshot({path:path.join(dir,'play-debug.png')});
  await page.waitForFunction(()=>document.querySelector('#startGate').classList.contains('hidden'),null,{timeout:20000});
  assert.equal(errors.length,0,errors.join('\n'));
  fs.writeFileSync(path.join(dir,'qa.json'),JSON.stringify({fixedLayout:layout,blocks,phases,reducedMotion:true,errors,playStartsLesson:true},null,2));
  console.log('PASS: fixed layout; shared lesson assets; exact ten-unit and ten-rod merges; no numeric overlays; live animation; play starts lesson.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
