const fs=require('fs'),sharp=require(process.env.SHARP_MODULE||'sharp');
const ART='art_source/swifty_refresh',OUT='assets/swifty';
const SRC='F:/CG Game/FLN/Grade2/File4 (Math)/MTG204_L01_S01/assets/UI/gif/swiftie_shabaash.png';
const blank=(w,h)=>sharp({create:{width:w,height:h,channels:4,background:'#00000000'}});
function bbox(d,w,h){let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>100){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}return{left:x0,top:y0,width:x1-x0+1,height:y1-y0+1};}
function whiteRange(d,w,x){let a=Infinity,b=-1;for(let y=250;y<520;y++){let q=(y*w+x)*4;if(d[q+3]>120&&Math.min(d[q],d[q+1],d[q+2])>155){a=Math.min(a,y);b=Math.max(b,y);}}return b>=a?{a,b}:null;}
function handMask(d,w,h,side){const edge=w===504?90:220,mask=new Uint8Array(w*h),left=side==='left'?0:w-edge,right=side==='left'?edge:w;
 for(let y=250;y<520;y++)for(let x=left;x<right;x++){const p=y*w+x,q=p*4;if(d[q+3]>100&&Math.min(d[q],d[q+1],d[q+2])>150)mask[p]=1;}
 const dilated=new Uint8Array(w*h);for(let y=250;y<520;y++)for(let x=left;x<right;x++)if(mask[y*w+x])for(let yy=y-2;yy<=y+2;yy++)for(let xx=Math.max(0,x-2);xx<=Math.min(w-1,x+2);xx++)dilated[yy*w+xx]=1;
 const rgba=Buffer.from(d);for(let p=0;p<w*h;p++)if(!dilated[p])rgba[p*4+3]=0;return{mask:dilated,data:rgba,b:bbox(rgba,w,h)};
}
// Retain the largest connected alpha silhouette in a generated cell, including
// its nearby antialiasing. This discards detached transparent-edge specks.
function clean(d,w,h){const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let best=[];for(let j=0;j<w*h;j++)if(!seen[j]&&d[j*4+3]>32){let head=0,tail=1;queue[0]=j;seen[j]=1;while(head<tail){let p=queue[head++],x=p%w,y=(p/w)|0;for(const n of [x?p-1:-1,x<w-1?p+1:-1,y?p-w:-1,y<h-1?p+w:-1])if(n>=0&&!seen[n]&&d[n*4+3]>32){seen[n]=1;queue[tail++]=n;}}if(tail>best.length)best=Array.from(queue.subarray(0,tail));}
 const keep=new Uint8Array(w*h);for(const p of best){const x=p%w,y=(p/w)|0;for(let yy=Math.max(0,y-1);yy<=Math.min(h-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(w-1,x+1);xx++)keep[yy*w+xx]=1;}for(let p=0;p<w*h;p++)if(!keep[p])d[p*4+3]=0;return d;}
async function main(){
 const [handSource,laughSource]=process.argv.slice(2);fs.copyFileSync(handSource,ART+'/hands-generated.png');fs.copyFileSync(laughSource,ART+'/laugh-generated.png');
 const n=JSON.parse(fs.readFileSync(ART+'/normalization.json')),frames=[],report={repaired:[],frameMargins:[]};
 const template=await sharp(handSource).resize(744,896,{fit:'fill'}).ensureAlpha().raw().toBuffer();
 const caps=[];
 for(const side of ['left','right']){
  const hand=handMask(template,744,896,side);
  caps.push({side,b:hand.b,input:await sharp(hand.data,{raw:{width:744,height:896,channels:4}}).extract(hand.b).png().toBuffer()});
 }
 const first=await sharp(SRC).extract({left:0,top:0,width:504,height:896}).ensureAlpha().raw().toBuffer(),b=bbox(first,504,896),s=n.refH/b.height;
 for(let i=0;i<36;i++){
  const original=await sharp(SRC).extract({left:i%6*504,top:Math.floor(i/6)*896,width:504,height:896}).ensureAlpha().raw().toBuffer(),layers=[];
  for(const cap of caps){const range=whiteRange(original,504,cap.side==='left'?0:503);if(!range||range.b-range.a<12)continue;
   // Replace the whole clipped white hand, avoiding a seam through the fingers.
   const hand=handMask(original,504,896,cap.side),ratio=hand.b.height/cap.b.height,cw=Math.round(cap.b.width*ratio),ch=hand.b.height;
   const input=await sharp(cap.input).resize(cw,ch).png().toBuffer();
   for(let p=0;p<hand.mask.length;p++)if(hand.mask[p])original[p*4+3]=0;
   layers.push({input,left:120+(cap.side==='left'?hand.b.left+hand.b.width-cw:hand.b.left),top:hand.b.top});report.repaired.push({frame:i,side:cap.side});
  }
  layers.push({input:await sharp(original,{raw:{width:504,height:896,channels:4}}).png().toBuffer(),left:120,top:0});
  const padded=await blank(744,896).composite(layers).png().toBuffer();
  const resized=await sharp(padded).resize(Math.round(744*s*n.scale),Math.round(896*s*n.scale)).png().toBuffer(),m=await sharp(resized).metadata();
  const x=Math.round((n.refCx-(b.left+b.width/2)*s-120*s-n.CX)*n.scale),y=Math.round((n.refBottom-(b.top+b.height)*s)*n.scale),top=Math.max(0,-y),height=Math.min(m.height-top,n.H-Math.max(0,y));
  const frame=await blank(n.W,n.H).composite([{input:await sharp(resized).extract({left:0,top,width:m.width,height}).png().toBuffer(),left:x,top:Math.max(0,y)}]).png().toBuffer();
  const raw=await sharp(frame).ensureAlpha().raw().toBuffer(),bb=bbox(raw,n.W,n.H);report.frameMargins.push(Math.min(bb.left,n.W-bb.left-bb.width));frames.push(frame);
 }
 await blank(n.W*6,n.H*6).composite(frames.map((input,i)=>({input,left:i%6*n.W,top:Math.floor(i/6)*n.H}))).webp({quality:95,alphaQuality:100,effort:5}).toFile(OUT+'/cel_jump.webp');
 await sharp(frames[5]).png().toFile(ART+'/repaired-jump-preview.png');
 const lm=await sharp(laughSource).metadata(),cw=Math.floor(lm.width/4),ch=Math.floor(lm.height/4),laugh=[];let anchor;
 for(let i=0;i<16;i++){
  const cell=await sharp(laughSource).extract({left:i%4*cw,top:Math.floor(i/4)*ch,width:cw,height:ch}).ensureAlpha().raw().toBuffer();clean(cell,cw,ch);
  if(!anchor){const b=bbox(cell,cw,ch);anchor={scale:n.refH*n.scale/b.height,cx:b.left+b.width/2,bottom:b.top+b.height};}
  const w=Math.round(cw*anchor.scale),h=Math.round(ch*anchor.scale),input=await sharp(cell,{raw:{width:cw,height:ch,channels:4}}).resize(w,h).png().toBuffer();
  const x=Math.round(n.refCx*n.scale-n.CX*n.scale-anchor.cx*anchor.scale),y=Math.round(n.refBottom*n.scale-anchor.bottom*anchor.scale);
  const m=await sharp(input).metadata(),top=Math.max(0,-y),height=Math.min(m.height-top,n.H-Math.max(0,y));
  const frame=await blank(n.W,n.H).composite([{input:await sharp(input).extract({left:0,top,width:m.width,height}).png().toBuffer(),left:x,top:Math.max(0,y)}]).png().toBuffer();laugh.push(frame);
 }
 await blank(n.W*4,n.H*4).composite(laugh.map((input,i)=>({input,left:i%4*n.W,top:Math.floor(i/4)*n.H}))).webp({quality:95,alphaQuality:100,effort:5}).toFile(OUT+'/laugh.webp');
 await sharp(laugh[6]).png().toFile(ART+'/laugh-preview.png');
 const meta=JSON.parse(fs.readFileSync(OUT+'/sheets.js','utf8').replace(/^window.SWIFTY_SHEETS = /,'').replace(/;\s*$/,''));
 meta.laugh={src:OUT+'/laugh.webp',w:n.W,h:n.H,cols:4,rows:4,frames:16,delays:Array(16).fill(150),once:true};fs.writeFileSync(OUT+'/sheets.js','window.SWIFTY_SHEETS = '+JSON.stringify(meta,null,2)+';\n');
 fs.writeFileSync(ART+'/repair-report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
