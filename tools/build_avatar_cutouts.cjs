/* Package background-free avatars on one common head scale and anchor.
   Background and white border belong to CSS, never to a sprite frame. */
const fs=require('fs'),sharp=require(process.env.SHARP_MODULE||'sharp');
const DIR='art_source/swifty_refresh/cutout',OUT='assets/swifty',W=400,H=400,AX=200,AY=145;
const blank=(w,h)=>sharp({create:{width:w,height:h,channels:4,background:'#00000000'}});
function bbox(d,w,h){let l=w,t=h,r=-1,b=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>100){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}if(r<l)throw Error('Empty cutout');return{left:l,top:t,width:r-l+1,height:b-t+1};}
function clean(d,w,h){const seen=new Uint8Array(w*h),q=new Int32Array(w*h),groups=[];for(let p=0;p<w*h;p++)if(!seen[p]&&d[p*4+3]>40){let a=0,b=1;q[0]=p;seen[p]=1;while(a<b){const j=q[a++],x=j%w,y=(j/w)|0;for(const n of [x?j-1:-1,x<w-1?j+1:-1,y?j-w:-1,y<h-1?j+w:-1])if(n>=0&&!seen[n]&&d[n*4+3]>40){seen[n]=1;q[b++]=n;}}groups.push(Array.from(q.subarray(0,b)));}groups.sort((a,b)=>b.length-a.length);const keep=new Uint8Array(w*h);for(const g of groups.filter((g,i)=>!i||g.length>=12))for(const j of g){const x=j%w,y=(j/w)|0;for(let yy=Math.max(0,y-1);yy<=Math.min(h-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(w-1,x+1);xx++)keep[yy*w+xx]=1;}for(let p=0;p<w*h;p++)if(!keep[p])d[p*4+3]=0;return d;}
function face(d,w,h){
 const eligible=new Uint8Array(w*h),seen=new Uint8Array(w*h),q=new Int32Array(w*h);let best=[];
 for(let y=0;y<h*.76;y++)for(let x=Math.floor(w*.16);x<w*.84;x++){const p=y*w+x,i=p*4,r=d[i],g=d[i+1],b=d[i+2];if(d[i+3]>160&&Math.min(r,g,b)>155&&Math.max(r,g,b)-Math.min(r,g,b)<70)eligible[p]=1;}
 for(let p=0;p<w*h;p++)if(eligible[p]&&!seen[p]){let a=0,b=1;q[0]=p;seen[p]=1;while(a<b){const j=q[a++],x=j%w,y=(j/w)|0;for(const n of [x?j-1:-1,x<w-1?j+1:-1,y?j-w:-1,y<h-1?j+w:-1])if(n>=0&&!seen[n]&&eligible[n]){seen[n]=1;q[b++]=n;}}if(b>best.length)best=Array.from(q.subarray(0,b));}
 if(best.length<100)throw Error('Cannot locate white face');
 const mask=new Uint8Array(w*h),outside=new Uint8Array(w*h);let l=w,t=h,r=0,b=0;for(const p of best){mask[p]=1;const x=p%w,y=(p/w)|0;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}
 // Fill eye/beak holes before measuring size, so a blink cannot change scale.
 let a=0,z=0;function add(p){if(!outside[p]&&!mask[p]){outside[p]=1;q[z++]=p;}}
 for(let x=l;x<=r;x++){add(t*w+x);add(b*w+x);}for(let y=t;y<=b;y++){add(y*w+l);add(y*w+r);}
 while(a<z){const p=q[a++],x=p%w,y=(p/w)|0;if(x>l)add(p-1);if(x<r)add(p+1);if(y>t)add(p-w);if(y<b)add(p+w);}
 let area=0;for(let y=t;y<=b;y++)for(let x=l;x<=r;x++)if(!outside[y*w+x])area++;
 return{cx:(l+r)/2,cy:(t+b)/2,area,width:r-l+1,height:b-t+1};
}
async function load(key){const file=`${DIR}/${key}-generated.png`,m=await sharp(file).metadata(),frames=[];for(let i=0;i<(key==='idle'?1:36);i++){const cols=key==='idle'?1:6,rows=key==='idle'?1:6,x0=Math.round(i%cols*m.width/cols),x1=Math.round((i%cols+1)*m.width/cols),y0=Math.round(Math.floor(i/cols)*m.height/rows),y1=Math.round((Math.floor(i/cols)+1)*m.height/rows);const f=await sharp(file).extract({left:x0,top:y0,width:x1-x0,height:y1-y0}).ensureAlpha().raw().toBuffer({resolveWithObject:true});clean(f.data,f.info.width,f.info.height);frames.push({key,i,data:f.data,w:f.info.width,h:f.info.height,box:bbox(f.data,f.info.width,f.info.height),face:face(f.data,f.info.width,f.info.height)});}return frames;}
async function main(){
 const keys=['hint','tryagain','cheer','idle'],all=[];for(const k of keys)all.push(...await load(k));
 let K=Math.sqrt(26000);for(const f of all){const q=Math.sqrt(f.face.area),b=f.box;K=Math.min(K,(AX-8)*q/Math.max(1,f.face.cx-b.left),(W-8-AX)*q/Math.max(1,b.left+b.width-f.face.cx),(AY-8)*q/Math.max(1,f.face.cy-b.top),(H-8-AY)*q/Math.max(1,b.top+b.height-f.face.cy));}
 const meta=JSON.parse(fs.readFileSync(`${OUT}/sheets.js`,'utf8').replace(/^window.SWIFTY_SHEETS = /,'').replace(/;\s*$/,'')),report={canvas:[W,H],headAnchor:[AX,AY],headArea:K*K,keys:{}};
 for(const key of keys){const frames=all.filter(f=>f.key===key),images=[],stats=[];
  for(const f of frames){const scale=K/Math.sqrt(f.face.area),b=f.box,w=Math.max(1,Math.round(b.width*scale)),h=Math.max(1,Math.round(b.height*scale)),left=Math.round(AX+(b.left-f.face.cx)*scale),top=Math.round(AY+(b.top-f.face.cy)*scale);
   if(left<0||top<0||left+w>W||top+h>H)throw Error(`Cutout exceeds common frame ${key} ${f.i}`);
   const ink=await sharp(f.data,{raw:{width:f.w,height:f.h,channels:4}}).extract(b).resize(w,h).png().toBuffer(),frame=await blank(W,H).composite([{input:ink,left,top}]).png().toBuffer();images.push(frame);
   const d=await sharp(frame).ensureAlpha().raw().toBuffer(),head=face(d,W,H);let cyan=0,solid=0;for(let p=0;p<W*H;p++)if(d[p*4+3]>100){solid++;if(d[p*4]<130&&d[p*4+1]>150&&d[p*4+2]>190&&d[p*4+2]-d[p*4]>70)cyan++;}
   if(cyan/(W*H)>.005)throw Error(`Blue backdrop remains in ${key} ${f.i}`);
   stats.push({frame:f.i,headArea:head.area,headX:head.cx,headY:head.cy,cyanPixels:cyan,solidPixels:solid});
  }
  const cols=key==='idle'?1:6,rows=key==='idle'?1:6,runtime=`${OUT}/${key}-cutout.webp`;
  await blank(W*cols,H*rows).composite(images.map((input,i)=>({input,left:i%cols*W,top:Math.floor(i/cols)*H}))).webp({quality:96,alphaQuality:100,effort:5}).toFile(runtime);
  if(key!=='idle')Object.assign(meta[key],{src:runtime,w:W,h:H,cols,rows,background:false,outlineStyle:'soft-generated',headAnchor:[AX,AY],headArea:K*K});else meta.idle={src:runtime,w:W,h:H,cols:1,rows:1,frames:1,background:false,outlineStyle:'soft-generated',headAnchor:[AX,AY],headArea:K*K};
  const means=stats.reduce((a,s)=>a+s.headArea,0)/stats.length,cv=Math.sqrt(stats.reduce((a,s)=>a+(s.headArea-means)**2,0)/stats.length)/means;
  if(cv>.06)throw Error(`Inconsistent head scale ${key}: ${cv}`);report.keys[key]={runtime,frames:stats,headAreaCV:cv};
  const picks=key==='idle'?[0]:[0,5,13,22,28,35],preview=[];
  for(let j=0;j<picks.length;j++){const mask=Buffer.from('<svg width="400" height="400"><rect width="400" height="169" fill="white"/><circle cx="200" cy="169" r="111" fill="white"/></svg>'),masked=await sharp(images[picks[j]]).composite([{input:mask,blend:'dest-in'}]).png().toBuffer(),avatar=await sharp(masked).resize(224,224).png().toBuffer(),disc=Buffer.from('<svg width="132" height="132"><circle cx="66" cy="66" r="64" fill="#7CCFF6" stroke="white" stroke-width="4"/></svg>'),ring=Buffer.from('<svg width="132" height="132"><circle cx="66" cy="66" r="64" fill="none" stroke="white" stroke-width="4"/></svg>');const panel=await sharp({create:{width:270,height:270,channels:4,background:'#dae8ed'}}).composite([{input:disc,left:69,top:69},{input:avatar,left:23,top:41},{input:ring,left:69,top:69}]).png().toBuffer();preview.push({input:panel,left:j%3*270,top:Math.floor(j/3)*270});}
  await sharp({create:{width:810,height:key==='idle'?270:540,channels:4,background:'#dae8ed'}}).composite(preview).png().toFile(`${DIR}/${key}-avatar-preview.png`);
 }
 fs.writeFileSync(`${OUT}/sheets.js`,'window.SWIFTY_SHEETS = '+JSON.stringify(meta,null,2)+';\n');fs.writeFileSync(`${DIR}/alignment-report.json`,JSON.stringify(report,null,2));console.log(JSON.stringify({headArea:K*K,headAnchor:[AX,AY],variations:Object.fromEntries(Object.entries(report.keys).map(([k,v])=>[k,v.headAreaCV]))}));
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1;});else module.exports={face,clean,bbox};
