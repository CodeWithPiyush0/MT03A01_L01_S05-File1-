const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert');
const sharp=require(process.env.SHARP_MODULE||'sharp'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'art_source/swifty_refresh/cutout/review');fs.mkdirSync(out,{recursive:true});
(async()=>{
 const server=http.createServer((req,res)=>{const f=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}fs.readFile(f,(e,b)=>{if(e){res.writeHead(404).end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.ogg':'audio/ogg','.woff2':'font/woff2'})[path.extname(f)]||'application/octet-stream');res.end(b);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
 const report={errors:[],moods:[],alignment:{}};
 try{
  const page=await browser.newPage({viewport:{width:1333,height:750}});page.on('pageerror',e=>report.errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/index.html?dev=1&slide=8',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>state.idx===8&&document.querySelector('.pvm-art'),null,{timeout:30000});
  await page.evaluate(()=>{beginNavigation();clearHost();const e=document.querySelector('#swBuddy');e.style.setProperty('display','block','important');e.style.setProperty('left','300px','important');e.style.setProperty('top','80px','important');});
  const circle=page.locator('#swBuddy .mascot-circle'),img=page.locator('#swBuddyImg');
  const geometry=()=>circle.evaluate(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return{x:r.x,y:r.y,w:r.width,h:r.height,border:s.borderTopWidth,borderColor:s.borderTopColor,bg:s.backgroundColor,radius:s.borderRadius,animation:s.animationName};});
  await page.evaluate(()=>setSwMood('idle'));await page.waitForFunction(()=>document.querySelector('#swBuddyImg').complete&&document.querySelector('#swBuddyImg').naturalWidth===400);
  const baseline=await geometry();assert.equal(baseline.border,'4px');assert.equal(baseline.borderColor,'rgb(255, 255, 255)');assert.equal(baseline.bg,'rgb(124, 207, 246)');assert.equal(baseline.w,baseline.h);
  async function ring(file){const {data,info}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true}),values=[];for(let d=0;d<360;d+=2){const a=d*Math.PI/180,r=info.width/2-2,x=Math.round((info.width-1)/2+r*Math.cos(a)),y=Math.round((info.height-1)/2+r*Math.sin(a)),p=(y*info.width+x)*4;values.push([data[p],data[p+1],data[p+2]]);}return values;}
  for(const [m,key]of [['hint','hint'],['tryagain','tryagain'],['celebrate','cheer']]){
   await page.evaluate(async({m,key})=>{await SwiftieSprites.prepare(key);setSwMood(m);},{m,key});await page.waitForFunction(key=>document.querySelector('#swBuddyImg').dataset.swiftieSprite===key,key);
   const start=await img.getAttribute('data-swiftie-frame'),first=out+'/'+key+'-a.png',second=out+'/'+key+'-b.png';await circle.screenshot({path:first});
   await page.waitForFunction(start=>document.querySelector('#swBuddyImg').dataset.swiftieFrame!==start,start,{timeout:7000});await circle.screenshot({path:second});
   assert.deepEqual(await geometry(),baseline,'Circle geometry/style changes during animation');
   const a=await ring(first),b=await ring(second),white=a.filter(p=>p.every(v=>v>=245)).length/a.length,maxDelta=Math.max(...a.flatMap((p,i)=>p.map((v,c)=>Math.abs(v-b[i][c]))));assert(white>.9,'White border missing');assert(maxDelta<=1,'Border pixels animate');
   report.moods.push({key,circle:await geometry(),whiteBorderFraction:white,maxBorderPixelChange:maxDelta,src:await img.evaluate(e=>e.style.backgroundImage)});
  }
  await page.evaluate(()=>setSwMood('idle'));await page.waitForFunction(()=>document.querySelector('#swBuddyImg').complete&&document.querySelector('#swBuddyImg').naturalWidth===400);assert.deepEqual(await geometry(),baseline);
  assert((await img.evaluate(e=>srcOf(e))).includes('idle-cutout.webp'));await circle.screenshot({path:out+'/idle.png'});
  const align=JSON.parse(fs.readFileSync(root+'/art_source/swifty_refresh/cutout/alignment-report.json'));const means=[];
  for(const [key,k]of Object.entries(align.keys)){const mean=k.frames.reduce((a,f)=>a+f.headArea,0)/k.frames.length;means.push(mean);assert(k.headAreaCV<.06);assert(k.frames.every(f=>Math.abs(f.headX-align.headAnchor[0])<=2.5&&Math.abs(f.headY-align.headAnchor[1])<=2.5));assert(k.frames.every(f=>f.cyanPixels/(400*400)<.005));report.alignment[key]={meanHeadArea:mean,headAreaCV:k.headAreaCV};}
  assert(Math.max(...means)/Math.min(...means)<1.1,'Head size changes across moods');
  await page.evaluate(async()=>{await SwiftieSprites.prepare('hint');const e=document.querySelector('#swBuddyImg');SwiftieSprites.image(e,'hint',{still:true});});await page.waitForTimeout(400);const still=await img.getAttribute('data-swiftie-frame');await page.waitForTimeout(400);assert.equal(await img.getAttribute('data-swiftie-frame'),still);assert.deepEqual(await geometry(),baseline);report.stillMode=true;
  assert.equal(report.errors.length,0,report.errors.join('\n'));fs.writeFileSync(out+'/qa.json',JSON.stringify(report,null,2));console.log('PASS',JSON.stringify(report));
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
