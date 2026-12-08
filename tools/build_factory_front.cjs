const fs=require('fs'),path=require('path');
const p=require('./package_round2.cjs'),sharp=p.sharp;
const root=path.resolve(__dirname,'..'),dir=path.join(root,'art_source/codex3');
(async()=>{
 const m=JSON.parse(fs.readFileSync(path.join(dir,'generation-manifest.json')));
 const basePng=await p.character(m.assets[0].source,'sw_front.png');
 fs.writeFileSync(path.join(dir,'sw_front.png'),basePng);
 const base=await sharp(basePng).ensureAlpha().raw().toBuffer();
 for(const s of m.assets.slice(1)){
  const edit=await sharp(s.source).resize(800,1000,{fit:'fill'}).ensureAlpha().raw().toBuffer(),result=Buffer.from(base);
  const mask=new Uint8Array(800*1000);
  const beak=(a,i)=>a[i+3]>100&&a[i]>50&&a[i]>a[i+1]+22&&a[i+1]<215&&a[i+2]<180;
  for(let y=420;y<555;y++)for(let x=340;x<460;x++){
   const i=(y*800+x)*4;if(beak(base,i)||beak(edit,i))for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)mask[(y+dy)*800+x+dx]=1;
  }
  let changed=0;
  for(let i=0;i<mask.length;i++)if(mask[i])for(let c=0;c<4;c++){const n=i*4+c;changed+=result[n]!==edit[n];result[n]=edit[n];}
  if(!changed)throw Error('Empty mouth edit '+s.file);
  await sharp(result,{raw:{width:800,height:1000,channels:4}}).png().toFile(path.join(dir,s.file));
 }
 for(const s of m.assets)await sharp(path.join(dir,s.file)).webp({lossless:true,alphaQuality:100}).toFile(path.join(root,'assets/game',s.file.replace('.png','.webp')));
 console.log('Exported camera-facing base and two beak-only frames as lossless WebP.');
})().catch(e=>{console.error(e);process.exitCode=1;});
