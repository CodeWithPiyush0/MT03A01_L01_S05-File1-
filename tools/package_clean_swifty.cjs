/* Register AI-restored versions of the existing poses to their original cells.
   Timings are retained; new artwork lives alongside the native-source backups. */
const fs=require('fs'),sharp=require(process.env.SHARP_MODULE||'sharp');
const SOFT=process.argv[4]==='soft';
const DIR='art_source/swifty_refresh/'+(SOFT?'soft_outline':'cleaned'),OUT='assets/swifty';
function box(d,w,h){let l=w,t=h,r=-1,b=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>100){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}if(r<l)throw Error('Empty sprite cell');return{left:l,top:t,width:r-l+1,height:b-t+1};}
function clean(d,w,h,key){const seen=new Uint8Array(w*h),q=new Int32Array(w*h),groups=[];for(let j=0;j<w*h;j++)if(!seen[j]&&d[j*4+3]>40){let a=0,b=1;q[0]=j;seen[j]=1;while(a<b){const p=q[a++],x=p%w,y=(p/w)|0;for(const n of [x?p-1:-1,x<w-1?p+1:-1,y?p-w:-1,y<h-1?p+w:-1])if(n>=0&&!seen[n]&&d[n*4+3]>40){seen[n]=1;q[b++]=n;}}groups.push(Array.from(q.subarray(0,b)));}groups.sort((a,b)=>b.length-a.length);
 const keep=new Uint8Array(w*h);for(const g of groups.filter((g,i)=>i===0||(key!=='wave'&&g.length>=12)))for(const p of g){const x=p%w,y=(p/w)|0;for(let yy=Math.max(0,y-1);yy<=Math.min(h-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(w-1,x+1);xx++)keep[yy*w+xx]=1;}for(let p=0;p<w*h;p++)if(!keep[p])d[p*4+3]=0;return d;}
const blank=(w,h)=>sharp({create:{width:w,height:h,channels:4,background:'#00000000'}});
async function cell(file,m,i,bleed=0){const bx=Math.round(m.width/6*bleed),by=Math.round(m.height/6*bleed/2),x0=Math.max(0,Math.round(i%6*m.width/6)-bx),x1=Math.min(m.width,Math.round((i%6+1)*m.width/6)+bx),y0=Math.max(0,Math.round(Math.floor(i/6)*m.height/6)-by),y1=Math.min(m.height,Math.round((Math.floor(i/6)+1)*m.height/6)+by);return sharp(file).extract({left:x0,top:y0,width:x1-x0,height:y1-y0}).ensureAlpha().raw().toBuffer({resolveWithObject:true});}
async function main(){const [key,source]=process.argv.slice(2);if(!['wave','hint','tryagain','cheer'].includes(key)||!source)throw Error('Pass wave/hint/tryagain/cheer and generated PNG');
 fs.mkdirSync(DIR,{recursive:true});const rawPath=`${DIR}/${key}-generated.png`;if(source!==rawPath)fs.copyFileSync(source,rawPath);
 const ref=key==='wave'?'art_source/swifty_refresh/cleaned/wave-reference.png':`${OUT}/${key}.webp`,rm=await sharp(ref).metadata(),gm=await sharp(rawPath).metadata();
 const meta=JSON.parse(fs.readFileSync(`${OUT}/sheets.js`,'utf8').replace(/^window.SWIFTY_SHEETS = /,'').replace(/;\s*$/,'')),m=meta[key],comps=[],review=[];
 for(let i=0;i<36;i++){const r=await cell(ref,rm,i),g=await cell(rawPath,gm,i,SOFT&&key==='wave'?.06:0);clean(g.data,g.info.width,g.info.height,key);const rb=box(r.data,r.info.width,r.info.height),gb=box(g.data,g.info.width,g.info.height);
  const sx=m.w/r.info.width,sy=m.h/r.info.height,left=Math.max(3,Math.round(rb.left*sx)),top=Math.max(3,Math.round(rb.top*sy)),width=Math.min(Math.round(rb.width*sx),m.w-left-3),height=Math.min(Math.round(rb.height*sy),m.h-top-3);
  const ink=await sharp(g.data,{raw:{width:g.info.width,height:g.info.height,channels:4}}).extract(gb).resize(width,height,{fit:'fill'}).png().toBuffer();
  const frame=await blank(m.w,m.h).composite([{input:ink,left,top}]).png().toBuffer();comps.push({input:frame,left:i%6*m.w,top:Math.floor(i/6)*m.h});
  if([0,2,5,13,22,28].includes(i))review.push({input:await sharp(frame).resize(220,220,{fit:'contain',background:'#eef5fa'}).png().toBuffer(),left:review.length%3*220,top:Math.floor(review.length/3)*220});
 }
 const runtime=`${OUT}/${key}-${SOFT?'soft':'clean'}.webp`;await blank(m.w*6,m.h*6).composite(comps).webp({quality:96,alphaQuality:100,effort:6}).toFile(runtime);
 await blank(660,440).composite(review).png().toFile(`${DIR}/${key}-preview.png`);
 m.src=runtime;m.rows=6;m.restored=true;m.outlineStyle=SOFT?'soft-generated':'generated';if(key==='wave')m.frameMap=JSON.parse(fs.readFileSync('art_source/swifty_refresh/source-manifest.json')).gestures.wave.originalToSourceFrames;
 fs.writeFileSync(`${OUT}/sheets.js`,'window.SWIFTY_SHEETS = '+JSON.stringify(meta,null,2)+';\n');
 const reportPath=`${DIR}/registration.json`,report=fs.existsSync(reportPath)?JSON.parse(fs.readFileSync(reportPath)):{};
 report[key]={generated:rawPath,reference:ref,runtime,physicalFrames:36,logicalFrames:m.frames,originalDelaysRetained:true,registration:'Each generated cell registered to corresponding original silhouette bounds; detached alpha specks removed.',bytes:fs.statSync(runtime).size};fs.writeFileSync(reportPath,JSON.stringify(report,null,2));console.log(JSON.stringify(report[key]));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
