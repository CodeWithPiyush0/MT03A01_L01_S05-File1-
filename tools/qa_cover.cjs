const fs=require('fs'),path=require('path'),assert=require('assert'),{pathToFileURL}=require('url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'art_source/codex5/review');fs.mkdirSync(dir,{recursive:true});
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
  const blocks=await page.evaluate(()=>{
    const s=document.querySelector('.cb-scene');return {visibleText:s.textContent.trim(),slabs:s.querySelectorAll('.cb-slab').length,
      rods:s.querySelectorAll('.cb-rod').length,ones:s.querySelectorAll('.cb-one').length,
      cells:[...s.querySelectorAll('.cb-slab,.cb-rod,.cb-one')].map(e=>e.querySelectorAll('rect').length),
      sizes:[...s.querySelectorAll('.cb-slab,.cb-rod,.cb-one')].map(e=>({w:parseFloat(getComputedStyle(e).width),h:parseFloat(getComputedStyle(e).height)})),
      numericOverlays:s.querySelectorAll('.cb-number,.cb-part,.cb-plus').length};
  });
  assert.equal(blocks.visibleText,'');assert.equal(blocks.numericOverlays,0);
  assert.equal(blocks.slabs,2);assert.equal(blocks.rods,4);assert.equal(blocks.ones,3);
  assert.deepEqual(blocks.cells,[100,100,10,10,10,10,1,1,1]);
  await page.screenshot({path:path.join(dir,'cover.png')});
  await page.waitForTimeout(1600);await page.screenshot({path:path.join(dir,'cover-motion.png')});
  assert.equal(errors.length,0,errors.join('\n'));
  await page.waitForFunction(()=>document.querySelector('.cb-scene.is-forming'),null,{timeout:15000});
  await page.waitForTimeout(180);await page.screenshot({path:path.join(dir,'cover-formation.png')});
  await page.waitForFunction(()=>!document.querySelector('.cb-scene').classList.contains('is-forming'),null,{timeout:10000});
  const play=await page.locator('#sgBtn').boundingBox();
  await page.mouse.click(play.x+play.width/2,play.y+play.height/2);
  await page.waitForTimeout(1500);
  fs.writeFileSync(path.join(dir,'play-debug.json'),JSON.stringify(await page.evaluate(()=>({gate:document.querySelector('#startGate').className,phase:document.querySelector('#phaseGate').className,idx:state.idx,button:document.querySelector('#sgBtn').className,audio:currentAudio&&srcOf(currentAudio),errors:[]})),null,2));
  await page.screenshot({path:path.join(dir,'play-debug.png')});
  await page.waitForFunction(()=>document.querySelector('#startGate').classList.contains('hidden'),null,{timeout:20000});
  assert.equal(errors.length,0,errors.join('\n'));
  fs.writeFileSync(path.join(dir,'qa.json'),JSON.stringify({fixedLayout:layout,blocks,errors,playStartsLesson:true},null,2));
  console.log('PASS: fixed layout; larger 2D blocks with exact cell counts; no numeric overlays; formation animation; play starts lesson.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
