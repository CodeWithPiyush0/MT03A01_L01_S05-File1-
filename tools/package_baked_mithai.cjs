const fs=require('fs'),path=require('path'),{sharp,bbox}=require('./package_round2.cjs');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'art_source/baked_mithai');
(async()=>{
 const hundred=path.join(dir,'hundred_counted.png');
 /* Only crop off the external counting guides. All contents remain generated pixels. */
 const cropped=await sharp(hundred).extract({left:110,top:104,width:1128,height:1160}).png().toBuffer();
 fs.writeFileSync(path.join(dir,'hundred-tray-final.png'),cropped);
 await sharp(cropped).resize(592,480,{fit:'fill'}).webp({quality:95,alphaQuality:100}).toFile(path.join(root,'assets/game/sweet_hundred_baked.webp'));
 for(const [src,dest,w,h] of [['ten_horizontal.png','sweet_ten_horizontal',600,110],['ten_vertical.png','sweet_ten_vertical',88,600]]){
  const f=path.join(dir,src),b=await bbox(f);await sharp(f).extract(b).resize(w,h,{fit:'fill'}).webp({quality:95,alphaQuality:100}).toFile(path.join(root,'assets/game/'+dest+'.webp'));
 }
 console.log('Exported three complete raster trays; no procedural sweet layers.');
})().catch(e=>{console.error(e);process.exitCode=1;});
