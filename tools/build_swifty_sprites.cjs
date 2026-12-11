/* Repackage original gestures at native resolution; animation frame order and timings
   come from the existing clips. No AI redraw is used for the wave or hint gestures. */
const fs=require('fs'),path=require('path'),sharp=require(process.env.SHARP_MODULE||'sharp');
const SOURCE='F:/CG Game/FLN/Grade2/File4 (Math)/MTG204_L01_S01/assets/UI';
const OUT='assets/swifty',ART='art_source/swifty_refresh';
fs.mkdirSync(OUT,{recursive:true}); fs.mkdirSync(ART,{recursive:true});
const blank=(w,h)=>sharp({create:{width:w,height:h,channels:4,background:'#00000000'}});
function bounds(data,w,h,threshold=100){let l=w,t=h,r=-1,b=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>threshold){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}return{left:l,top:t,width:r-l+1,height:b-t+1};}
async function cells(f){let m=await sharp(f).metadata(),w=m.width/6,h=m.height/6;return Promise.all(Array.from({length:36},(_,i)=>sharp(f).extract({left:i%6*w,top:Math.floor(i/6)*h,width:w,height:h}).ensureAlpha().raw().toBuffer({resolveWithObject:true})));}
async function sheet(frames,w,h,file,cols=6){const comps=frames.map((input,i)=>({input,left:i%cols*w,top:Math.floor(i/cols)*h}));await blank(w*cols,h*Math.ceil(frames.length/cols)).composite(comps).webp({quality:95,alphaQuality:100,effort:5}).toFile(file);}
async function main(){
 const meta={},provenance={source:SOURCE,gestures:{}};
 for(const [key,name] of Object.entries({wave:'new_landing_swiftee_anim',hint:'sw_head_hint_anim',tryagain:'sw_head_tryagain_anim',cheer:'sw_head_celebrate_anim'})){
  const old=`assets/gif/${name}.webp`,src=`${SOURCE}/${name}.webp`,om=await sharp(old,{animated:true}).metadata(),nm=await sharp(src,{animated:true}).metadata();
  const sample=async(f,n)=>Promise.all(Array.from({length:n},(_,page)=>sharp(f,{page,pages:1}).resize(32,32,{fit:'fill'}).ensureAlpha().raw().toBuffer()));
  const a=await sample(old,om.pages),b=await sample(src,nm.pages);
  const mapping=a.map(aa=>{let best=0,score=Infinity;for(let j=0;j<b.length;j++){let d=0;for(let k=0;k<aa.length;k+=4){const al=aa[k+3]/255,bl=b[j][k+3]/255;for(let c=0;c<3;c++)d+=(aa[k+c]*al-b[j][k+c]*bl)**2;d+=(aa[k+3]-b[j][k+3])**2;}if(d<score){score=d;best=j;}}return best;});
  const frames=await Promise.all(mapping.map(page=>sharp(src,{page,pages:1}).png().toBuffer()));
  const w=nm.width,h=nm.pageHeight,file=`${OUT}/${key}.webp`;await sheet(frames,w,h,file);
  meta[key]={src:file,w,h,cols:6,rows:Math.ceil(frames.length/6),frames:frames.length,delays:om.delay,once:key==='wave'||key==='cheer',outlineStyle:'original'};
  provenance.gestures[key]={source:src,original:old,originalToSourceFrames:mapping,originalDelays:om.delay,nativeFrame:[w,h]};
  console.log(key,om.pages,'frames ->',w,h,'mapping',mapping.join(','));
 }
 const data={}; for(const k of ['shabaash','talk','idle'])data[k]=await cells(`${SOURCE}/gif/swiftie_${k==='idle'?'happy_idle':k}.png`);
 const ref=bounds(data.talk[0].data,504,896),refH=ref.height,refCx=ref.left+ref.width/2,refBottom=ref.top+ref.height;
 // Rest uses one body frame throughout. Only the eye regions change during a blink.
 const rest=data.idle[0],blink=Buffer.from(rest.data),closed=data.idle[3].data;
 for(const e of [{x:185,y:317,rx:51,ry:53,dx:-4,dy:34},{x:331,y:328,rx:50,ry:52,dx:4,dy:33}]){
  for(let y=e.y-e.ry;y<=e.y+e.ry;y++)for(let x=e.x-e.rx;x<=e.x+e.rx;x++){
   const d=Math.sqrt(((x-e.x)/e.rx)**2+((y-e.y)/e.ry)**2),a=Math.max(0,Math.min(1,(1-d)/.12));if(!a)continue;
   const q=(y*504+x)*4,p=((y+e.dy)*504+x+e.dx)*4;
   for(let c=0;c<4;c++)blink[q+c]=Math.round(rest.data[q+c]*(1-a)+closed[p+c]*a);
  }
 }
 const W=720,H=585,scale=.75,CX=-228;
 async function normalize(frame,k){const b=bounds(data[k][0].data,504,896),s=refH/b.height,cx=b.left+b.width/2,bottom=b.top+b.height;
  const img=await sharp(frame.data,{raw:{width:504,height:896,channels:4}}).resize(Math.round(504*s*scale),Math.round(896*s*scale)).png().toBuffer();
  const ox=Math.round((refCx-cx*s-CX)*scale),oy=Math.round((refBottom-bottom*s)*scale);
  // Clip the unused transparent lower canvas, preserving its fixed registration.
  const m=await sharp(img).metadata(),x0=Math.max(0,-ox),y0=Math.max(0,-oy),w=Math.min(m.width-x0,W-Math.max(0,ox)),h=Math.min(m.height-y0,H-Math.max(0,oy));
  return blank(W,H).composite([{input:await sharp(img).extract({left:x0,top:y0,width:w,height:h}).png().toBuffer(),left:Math.max(0,ox),top:Math.max(0,oy)}]).png().toBuffer();
 }
 const rests=await Promise.all([rest,{data:blink}].map(f=>normalize(f,'idle')));await sheet(rests,W,H,`${OUT}/rest.webp`,2);
 meta.rest={src:`${OUT}/rest.webp`,w:W,h:H,cols:2,rows:1,frames:2};
 await sharp(rests[1]).png().toFile(`${ART}/rest-blink-preview.png`);
 // Regenerate the talk and idle sheets from the original PNGs with clean padding.
 for(const k of ['talk','idle']){const frames=await Promise.all(data[k].map(f=>normalize(f,k)));await sheet(frames,W,H,`${OUT}/cel_${k}.webp`);}
 meta.celebration={w:W,h:H,cols:6,rows:6};
 fs.writeFileSync(`${OUT}/sheets.js`,'window.SWIFTY_SHEETS = '+JSON.stringify(meta,null,2)+';\n');
 fs.writeFileSync(`${ART}/source-manifest.json`,JSON.stringify(provenance,null,2));
 fs.writeFileSync(`${ART}/normalization.json`,JSON.stringify({ref,refCx,refBottom,refH,W,H,scale,CX},null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
