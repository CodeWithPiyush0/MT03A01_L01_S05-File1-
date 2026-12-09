const fs=require('fs'),path=require('path'),{sharp,bbox,clear}=require('./package_round2.cjs');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'art_source/mithai_refresh');
(async()=>{
 const file=path.join(dir,'hundred-final.png');
 /* Register the generated 10-column row artwork as exactly ten rows. */
 const head=await sharp(file).extract({left:48,top:35,width:1224,height:285}).png().toBuffer();
 const row=await sharp(file).extract({left:48,top:208,width:1224,height:112}).png().toBuffer();
 const tail=await sharp(file).extract({left:48,top:320,width:1224,height:799}).png().toBuffer();
 const flat=await clear(1224,1196).composite([{input:head,left:0,top:0},{input:row,left:0,top:285},{input:tail,left:0,top:397}]).png().toBuffer();
 await sharp(flat).resize(552,499,{fit:'fill'}).png().toFile(path.join(dir,'hundred-10x10.png'));
 await sharp(flat).resize(552,499,{fit:'fill'}).webp({quality:95,alphaQuality:100}).toFile(path.join(root,'assets/pv_flat_matched.webp'));
 for(const [src,name,w,h] of [['mithai_one.png','mithai_one',192,160],['mithai_ten.png','mithai_ten',488,187],['mithai_hundred-final.png','mithai_hundred',448,190]]){
  const f=path.join(dir,src),b=await bbox(f);
  await sharp(f).extract(b).resize(w,h,{fit:'fill'}).webp({quality:94,alphaQuality:100}).toFile(path.join(root,'assets/game/'+name+'.webp'));
 }
 console.log('Exported 10x10 hundred-flat, one peda, ten-peda tray and hundred-mithai box.');
})().catch(e=>{console.error(e);process.exitCode=1;});
