const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'art_source/mithai_refresh/bleed-review');fs.mkdirSync(out,{recursive:true});
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.ogg':'audio/ogg','.woff2':'font/woff2','.svg':'image/svg+xml'};
(async()=>{
 const server=http.createServer((req,res)=>{const f=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return;}fs.readFile(f,(err,b)=>{if(err){res.writeHead(404).end();return;}res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(b);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
 const report={errors:[],samples:[]};
 try{
  const page=await browser.newPage({viewport:{width:1920,height:910},reducedMotion:'reduce'});page.on('pageerror',e=>report.errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/index.html?slide=13&sf=1&dev=1');
  await page.waitForFunction(()=>window.__sf&&window.__sf.s.live&&!window.__sf.s.busy,null,{timeout:60000});
  const sample=async phase=>{const v=await page.evaluate(()=>({veiled:document.documentElement.classList.contains('sf-veiled'),stage:getComputedStyle(document.querySelector('#stage')).backgroundImage,bands:[...document.querySelectorAll('#stageBleed>i')].map(e=>getComputedStyle(e).backgroundImage)}));assert(v.bands.length>=8);assert(v.bands.every(s=>s.includes('bg_front.webp')),phase+' lost factory wall');report.samples.push({phase,...v});};
  await sample('table');await page.screenshot({path:path.join(out,'table-wide.png')});
  await page.locator('.sf-src-t .sf-pl').click({clickCount:4});await page.locator('.sf-src-o .sf-pl').click({clickCount:2});
  await page.waitForTimeout(700);
  await page.emulateMedia({reducedMotion:'no-preference'});await page.locator('.sf-pack').click();
  await page.waitForFunction(()=>!document.documentElement.classList.contains('sf-veiled'),null,{timeout:10000});
  await sample('return-to-machine');
  await page.waitForFunction(()=>document.querySelector('.sf-working'),null,{timeout:15000});
  await sample('machine-working');await page.screenshot({path:path.join(out,'machine-wide.png')});
  await page.setViewportSize({width:1600,height:900});await page.waitForTimeout(200);await sample('resized');
  assert.equal(report.errors.length,0,report.errors.join('\n'));fs.writeFileSync(path.join(out,'qa.json'),JSON.stringify(report,null,2));console.log('PASS: factory wall in all side bands during table, packing return, machine work and resize; no page errors.');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
