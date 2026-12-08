const fs=require('fs'),path=require('path'),assert=require('assert');
const {sharp,out,bbox,clear}=require('./package_round2.cjs');
const manifest=JSON.parse(fs.readFileSync(path.join(out,'generation-manifest.json')));
async function run(){
 const report={assets:[],lipSync:[],layers:[]};
 for(const s of manifest.assets){
  const file=path.join(out,s.file),m=await sharp(file).metadata(),{data,info}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  assert.equal(m.width,s.width,s.file);assert.equal(m.height,s.height,s.file);assert(m.hasAlpha,s.file);
  let transparent=0;for(let i=3;i<data.length;i+=4)if(data[i]===0)transparent++;
  assert(transparent>0&&transparent<s.width*s.height,s.file);
  const b=await bbox(file);report.assets.push({file:s.file,width:m.width,height:m.height,transparentPixels:transparent,bounds:b});
  if(s.beakEdit){
   const base=await sharp(path.join(out,s.base)).ensureAlpha().raw().toBuffer();let outside=0,changed=0;
   for(let p=0;p<s.width*s.height;p++)if([0,1,2,3].some(c=>base[p*4+c]!==data[p*4+c])){
    changed++;const x=p%800,y=Math.floor(p/800);if(x<383||x>536||y<398||y>551)outside++;
   }
   assert(changed>0);assert.equal(outside,0,'Changed pixels outside beak '+s.file);
   report.lipSync.push({file:s.file,base:s.base,changedPixels:changed,changedPixelsOutsideBeak:outside});
  }
  if(s.file==='box2_front.png'||s.file==='box2_ribbon.png'){
   let wrong=0;
   for(let y=0;y<900;y++)for(let x=0;x<2080;x++){
    const mustClear=s.file==='box2_front.png'?y<600:(x>=820&&x<1260&&y>=645&&y<815);
    if(mustClear&&data[(y*2080+x)*4+3])wrong++;
   }
   assert.equal(wrong,0,s.file+' layer clear region');report.layers.push({file:s.file,clearRegionErrors:wrong});
  }
 }
 fs.writeFileSync(path.join(out,'validation.json'),JSON.stringify(report,null,2)+'\n');
 const chars=manifest.assets.filter(a=>a.file.startsWith('sw_')).sort((a,b)=>a.file.localeCompare(b.file));
 const misc=manifest.assets.filter(a=>!a.file.startsWith('sw_'));
 for(const [name,list,cols,cw,ch] of [['swiftie-preview.png',chars,4,260,365],['props-preview.png',misc,3,400,320]]){
  const rows=Math.ceil(list.length/cols),layers=[];
  for(let i=0;i<list.length;i++){
   const a=list[i],x=i%cols*cw,y=Math.floor(i/cols)*ch;
   layers.push({input:Buffer.from(`<svg width="${cw}" height="${ch}"><rect x="5" y="5" width="${cw-10}" height="${ch-10}" rx="12" fill="#e4ecf4"/><text x="12" y="${ch-20}" font-family="Arial" font-size="14" fill="#163a6b">${a.file} (${a.width} x ${a.height})</text></svg>`),left:x,top:y});
   const im=await sharp(path.join(out,a.file)).resize(cw-24,ch-48,{fit:'inside'}).png().toBuffer(),m=await sharp(im).metadata();
   layers.push({input:im,left:x+Math.round((cw-m.width)/2),top:y+12+Math.round((ch-48-m.height)/2)});
  }
  await clear(cols*cw,rows*ch).composite(layers).png().toFile(path.join(out,name));
 }
 const stacked=[{input:path.join(out,'box2_back.png'),left:0,top:0}];
 for(const x of [190,450])stacked.push({input:await sharp(path.join(out,'sweet2_100.png')).resize(240,240).png().toBuffer(),left:x,top:410});
 for(const x of [860,1030,1200,1370])stacked.push({input:await sharp(path.join(out,'sweet2_10.png')).resize(100,400).png().toBuffer(),left:x,top:260});
 const single=path.join(out,'..','codex','sweet_1.png');
 for(const x of [1680,1790,1900])stacked.push({input:await sharp(single).resize(100,100).png().toBuffer(),left:x,top:550});
 stacked.push({input:path.join(out,'box2_front.png'),left:0,top:0});
 await clear(2080,900).composite(stacked).png().toFile(path.join(out,'box-open-preview.png'));
 await clear(2080,900).composite(['box2_back.png','box2_front.png','box2_lid.png','box2_ribbon.png'].map(f=>({input:path.join(out,f),left:0,top:0}))).png().toFile(path.join(out,'box-closed-preview.png'));
 const cards=manifest.assets.map(a=>`<figure><a href="${a.file}"><img src="${a.file}" alt="${a.file}"></a><figcaption>${a.file}<small>${a.width} x ${a.height}</small></figcaption></figure>`).join('');
 fs.writeFileSync(path.join(out,'preview.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Round 2 assets</title><style>body{margin:28px;background:#f6f9fc;color:#163a6b;font:16px system-ui}main,.motion{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}figure{margin:0;background:white;border:1px solid #d7e2ed;border-radius:14px;overflow:hidden}a,.motion figure{height:300px;display:flex;justify-content:center;align-items:center;background:repeating-conic-gradient(#e6edf4 0% 25%,#f9fbfe 0% 50%) 0 0/24px 24px}img{max-width:96%;max-height:94%;object-fit:contain}figcaption{padding:12px}small{display:block;color:#627d99}h1{font-size:28px}.box{max-width:1000px;margin:20px auto;display:block}</style><h1>Round 2 - asset review</h1><p>19 source PNGs. Animation previews below check lip-sync and the four-frame walking loop. Click individual images for full resolution.</p><div class="motion"><figure><img id="stand" src="sw_stand.png" alt="Standing lip sync"></figure><figure><img id="wave" src="sw_wave.png" alt="Waving lip sync"></figure><figure><img id="walk" src="sw_walk1.png" alt="Walk loop"></figure></div><h2>Stacked box layers</h2><img class="box" src="box-open-preview.png" alt="Open box with example sweets behind front wall"><img class="box" src="box-closed-preview.png" alt="Closed box and ribbon"><h2>Individual assets</h2><main>${cards}</main><script>const seq=['','_talk1','_talk2','_talk1'];let t=0;setInterval(()=>{t++;document.getElementById('stand').src='sw_stand'+seq[t%4]+'.png';document.getElementById('wave').src='sw_wave'+seq[t%4]+'.png';document.getElementById('walk').src='sw_walk'+(t%4+1)+'.png'},180);</script></html>`);
 console.log('PASS: '+report.assets.length+' PNG dimensions/alpha; 4 beak-only frame comparisons; box-layer clear regions.');
}
run().catch(e=>{console.error(e);process.exitCode=1;});
