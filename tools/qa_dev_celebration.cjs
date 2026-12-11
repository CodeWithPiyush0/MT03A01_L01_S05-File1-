const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'art_source/swifty_refresh/review');fs.mkdirSync(out,{recursive:true});
(async()=>{
 const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}fs.readFile(file,(err,b)=>{if(err){res.writeHead(404).end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.ogg':'audio/ogg','.woff2':'font/woff2'})[path.extname(file)]||'application/octet-stream');res.end(b);});});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--autoplay-policy=no-user-gesture-required','--mute-audio']});
 const report={errors:[],cases:[]};
 try{
  const page=await browser.newPage({viewport:{width:1333,height:750}});page.on('pageerror',e=>report.errors.push(e.message));
  const end=JSON.parse(fs.readFileSync(root+'/card.json')).slides.findIndex(s=>s.type==='CELEBRATION');
  await page.goto('http://127.0.0.1:'+server.address().port+'/index.html?dev=1&slide='+end);
  async function check(name){await page.waitForTimeout(250);const s=await page.evaluate(()=>({end:document.querySelector('#endScreen').classList.contains('show'),body:document.body.classList.contains('is-end'),hidden:document.querySelector('#celBox')?.hidden,children:document.querySelector('#celBox')?.children.length,handler:!!document.querySelector('#celBox')?.onclick}));assert.equal(s.end,false);assert.equal(s.body,false);assert.equal(s.hidden,true);assert.equal(s.children,0);assert.equal(s.handler,false);report.cases.push({name,...s});}
  await page.waitForFunction(()=>document.querySelector('#celBox')?.children.length>0,null,{timeout:35000});
  await page.locator('#devNav button[title="landing"]').click();await check('jump to cover during celebration');
  await page.waitForTimeout(4500);await check('no delayed resurrection on cover');await page.screenshot({path:out+'/dev-cover-clean.png'});
  await page.locator('#devNav button[title="last"]').click();await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='speaking',null,{timeout:25000});
  await page.locator('#devNav button[title="prev"]').click();await check('previous page during voice-over');
  await page.waitForTimeout(4000);await check('no delayed resurrection on previous page');
  await page.locator('#devNav button[title="last"]').click();await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='rest',null,{timeout:25000});
  await page.locator('#celBox').click();await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='laugh');
  await page.locator('#devNav button[title="landing"]').click();await check('cover during tap laugh');
  await page.waitForTimeout(4000);await check('laugh remains cleaned up');
  await page.locator('#devNav button[title="last"]').click();await page.waitForFunction(()=>document.querySelector('#celBox')?.dataset.state==='rest',null,{timeout:25000});assert.equal(await page.locator('#celBox').evaluate(e=>e.hidden),false);report.canReenter=true;
  await page.locator('#devNav select').selectOption('0');await check('slide dropdown leaves celebration');
  assert.equal(report.errors.length,0,report.errors.join('\n'));fs.writeFileSync(out+'/dev-navigation-qa.json',JSON.stringify(report,null,2));console.log('PASS',JSON.stringify(report));
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
