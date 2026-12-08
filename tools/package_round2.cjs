const fs=require('fs'),path=require('path');
const sharp=require(process.env.SHARP_MODULE||'sharp');
const root=path.resolve(__dirname,'..'),out=path.join(root,'art_source/codex2');
fs.mkdirSync(out,{recursive:true});
const clear=(w,h)=>sharp({create:{width:w,height:h,channels:4,background:'#00000000'}});
async function bbox(file){
 const {data,info}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 let x0=info.width,y0=info.height,x1=0,y1=0;
 for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>20){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
 return {left:x0,top:y0,width:x1-x0+1,height:y1-y0+1};
}
async function character(file,name){
 const b=await bbox(file),crop=await sharp(file).extract(b).png().toBuffer();
 if(name==='sw_peek.png')return sharp(file).resize(800,1000,{fit:'fill'}).png().toBuffer();
 const height=760,width=Math.round(b.width/b.height*height),baseline=name==='sw_cheer.png'?915:975;
 const sprite=await sharp(crop).resize(width,height).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 let sum=0,n=0;
 for(let y=height-55;y<height;y++)for(let x=0;x<width;x++){
  const i=(y*width+x)*4,r=sprite.data[i],g=sprite.data[i+1],bb=sprite.data[i+2];
  if(sprite.data[i+3]>128&&r>160&&g>70&&g<230&&bb<150){sum+=x;n++;}
 }
 const anchor=n?sum/n:width/2,left=Math.round(400-anchor),top=baseline-height;
 if(left<0||left+width>800)throw Error('Character exceeds frame '+name);
 return clear(800,1000).composite([{input:await sharp(sprite.data,{raw:{width,height,channels:4}}).png().toBuffer(),left,top}]).png().toBuffer();
}
async function exportOne(s){
 let buf;
 if(s.beakEdit)buf=await beakFrame(s);
 else if(s.file.startsWith('sw_'))buf=await character(s.source,s.file);
 else if(s.file.startsWith('box2_')){
  const b=await bbox(s.source),trim=await sharp(s.source).extract(b).png().toBuffer();
  const placement={
   'box2_back.png':{left:20,top:180,width:2040,height:520},
   'box2_front.png':{left:20,top:600,width:2040,height:260},
   'box2_lid.png':{left:10,top:165,width:2060,height:475},
   'box2_ribbon.png':{left:20,top:165,width:2040,height:695}
  }[s.file];
  const {left,top,width,height}=placement;
  buf=await clear(2080,900).composite([{input:await sharp(trim).resize(width,height,{fit:'fill'}).png().toBuffer(),left,top}]).png().toBuffer();
  if(s.file==='box2_ribbon.png'){
   const pix=await sharp(buf).ensureAlpha().raw().toBuffer();
   for(let y=645;y<815;y++)for(let x=820;x<1260;x++)pix[(y*2080+x)*4+3]=0;
   buf=await sharp(pix,{raw:{width:2080,height:900,channels:4}}).png().toBuffer();
  }
 }
 else {const b=await bbox(s.source);buf=await sharp(s.source).extract(b).resize(s.width,s.height,{fit:'contain',background:'#00000000'}).png().toBuffer();}
 fs.writeFileSync(path.join(out,s.file),buf);
 return buf;
}
async function beakFrame(s){
 const base=await sharp(path.join(out,s.base)).ensureAlpha().raw().toBuffer();
 const edit=await sharp(s.source).resize(800,1000,{fit:'fill'}).ensureAlpha().raw().toBuffer();
 const mask=new Uint8Array(800*1000),selected=new Uint8Array(800*1000);
 const x0=s.base==='sw_stand.png'?395:406,x1=s.base==='sw_stand.png'?515:526;
 const isBeak=(a,i)=>a[i+3]>100&&a[i]>50&&a[i]>a[i+1]+22&&a[i+1]<215&&a[i+2]<180;
 for(let y=410;y<540;y++)for(let x=x0;x<x1;x++){
  const p=y*800+x,i=p*4;if(isBeak(base,i)||isBeak(edit,i))mask[p]=1;
 }
 for(let y=410;y<540;y++)for(let x=x0;x<x1;x++)if(mask[y*800+x]){
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)selected[(y+dy)*800+x+dx]=1;
 }
 for(let p=0;p<mask.length;p++)if(selected[p])for(let c=0;c<4;c++)base[p*4+c]=edit[p*4+c];
 return sharp(base,{raw:{width:800,height:1000,channels:4}}).png().toBuffer();
}
module.exports={exportOne,character,bbox,clear,sharp,out};
if(require.main===module){
 const manifest=JSON.parse(fs.readFileSync(path.join(out,'generation-manifest.json'),'utf8'));
 (async()=>{for(const s of manifest.assets.filter(s=>!s.beakEdit).concat(manifest.assets.filter(s=>s.beakEdit))){await exportOne(s);console.log(s.file);}})().catch(e=>{console.error(e);process.exitCode=1;});
}
