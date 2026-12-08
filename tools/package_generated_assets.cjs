/* Export generated raster art to the exact canvases in CODEX_ASSETS.md.
   Set SHARP_MODULE to your installed sharp package when it is not on NODE_PATH. */
const fs = require('fs');
const path = require('path');
const sharp = require(process.env.SHARP_MODULE || 'sharp');
const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'assets/game');
const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'generated-assets.json'), 'utf8'));
const blank = (w,h) => sharp({create:{width:w,height:h,channels:4,background:'#00000000'}});
function bounds(data,w,h,test){
  let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(test(data[(y*w+x)*4+3],x,y)){
    x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
  }
  return {left:x0,top:y0,width:x1-x0+1,height:y1-y0+1};
}
async function raw(file){return sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true});}
async function trimmed(file){
  const {data,info}=await raw(file);
  return sharp(file).extract(bounds(data,info.width,info.height,a=>a>16)).png().toBuffer();
}
async function machine(s){
  const {data,info}=await raw(s.source),w=info.width,h=info.height;
  const seen=new Uint8Array(w*h),q=new Int32Array(w*h);
  let head=0,tail=0;const seed=Math.round(h*.69)*w+Math.round(w*.5);
  q[tail++]=seed;seen[seed]=1;let x0=w,y0=h,x1=0,y1=0;
  while(head<tail){const p=q[head++],x=p%w,y=Math.floor(p/w);
    x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
    for(const n of [p-1,p+1,p-w,p+w])if(n>=0&&n<w*h&&!seen[n]&&data[n*4+3]<100){seen[n]=1;q[tail++]=n;}
  }
  if(x0===0||y0===0||x1===w-1||y1===h-1)throw Error('Porthole is not an enclosed transparent opening');
  const scale=304/Math.max(x1-x0+1,y1-y0+1);
  const nw=Math.round(w*scale),nh=Math.round(h*scale);
  const left=Math.round(660-(x0+x1)/2*scale),top=Math.round(824-(y0+y1)/2*scale);
  const art=bounds(data,w,h,a=>a>16);
  if(left+art.left*scale<0||top+art.top*scale<0||left+(art.left+art.width)*scale>1320||top+(art.top+art.height)*scale>1160)throw Error('Machine registration would crop art');
  const resized=await sharp(s.source).resize(nw,nh).png().toBuffer();
  const fitted=await sharp(resized).extract({left:0,top:0,width:Math.min(nw,1320-left),height:Math.min(nh,1160-top)}).png().toBuffer();
  const result=await blank(1320,1160).composite([{input:fitted,left,top}]).raw().toBuffer();
  // Enforce the specified fully clear 152px-radius glass hole, including residual alpha flecks.
  for(let y=672;y<976;y++)for(let x=508;x<812;x++)if((x+.5-660)**2+(y+.5-824)**2<=152**2)result[(y*1320+x)*4+3]=0;
  return sharp(result,{raw:{width:1320,height:1160,channels:4}}).png().toBuffer();
}
async function inside(s){
  const circle=await sharp(await trimmed(s.source)).resize(304,304,{fit:'fill'}).ensureAlpha().raw().toBuffer();
  for(let y=0;y<304;y++)for(let x=0;x<304;x++)if((x+.5-152)**2+(y+.5-152)**2>152**2)circle[(y*304+x)*4+3]=0;
  return blank(1320,1160).composite([{input:await sharp(circle,{raw:{width:304,height:304,channels:4}}).png().toBuffer(),left:508,top:672}]).png().toBuffer();
}
async function belt(s){
  const buf=await trimmed(s.source),m=await sharp(buf).metadata();
  // Use a short central run of the generated rubber, avoiding its illustrated end caps.
  const crop={left:Math.round(m.width*.36),top:2,width:Math.round(m.width*.28),height:m.height-4};
  const pixels=await sharp(buf).extract(crop).resize(216,80,{fit:'fill'}).ensureAlpha().raw().toBuffer();
  // Match the two border columns exactly; blend the join over six pixels.
  for(let y=0;y<80;y++)for(let c=0;c<4;c++){
    const edge=(pixels[(y*216)*4+c]+pixels[(y*216+215)*4+c])/2;
    for(let d=0;d<6;d++)for(const x of [d,215-d]){const p=(y*216+x)*4+c,t=d/6;pixels[p]=Math.round(edge*(1-t)+pixels[p]*t);}
  }
  for(let x=0;x<216;x++){pixels[x*4+3]=0;pixels[(79*216+x)*4+3]=0;}
  return sharp(pixels,{raw:{width:216,height:80,channels:4}}).png().toBuffer();
}
async function run(){
  const report=[];
  for(const s of manifest.assets){
    const out=path.join(dir,s.file);if(fs.existsSync(out)&&!process.argv.includes('--replace-generated'))throw Error('Refusing to overwrite '+out);
    let buffer;
    if(s.file==='sf_machine.png')buffer=await machine(s);
    else if(s.file==='sf_machine_inside.png')buffer=await inside(s);
    else if(s.file==='belt_slat.png')buffer=await belt(s);
    else buffer=await sharp(await trimmed(s.source)).resize(s.width,s.height,{fit:'contain',background:'#00000000'}).png().toBuffer();
    fs.writeFileSync(out,buffer);
    const {data,info}=await raw(out);let clear=0,painted=0;
    for(let i=3;i<data.length;i+=4){if(data[i]===0)clear++;if(data[i]>0)painted++;}
    if(info.width!==s.width||info.height!==s.height||!clear||!painted)throw Error('Invalid canvas or alpha: '+s.file);
    report.push({file:s.file,width:info.width,height:info.height,transparentPixels:clear,bytes:buffer.length});
  }
  fs.writeFileSync(path.join(dir,'generated-assets-validation.json'),JSON.stringify(report,null,2)+'\n');
  console.log(report.map(r=>r.file+' '+r.width+'x'+r.height+' alpha OK').join('\n'));
}
run().catch(e=>{console.error(e);process.exitCode=1;});
