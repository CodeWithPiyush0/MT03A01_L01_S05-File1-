/* Mechanical crop/resize of generated layers to the Round 3 registration canvas. */
const fs=require('fs'),path=require('path'),sharp=require(process.env.SHARP_MODULE||'sharp');
const dir=path.resolve(__dirname,'../art_source/codex3'),source=path.join(dir,'sf_pole-generated.png');
(async()=>{
 const part=(box,w,h)=>sharp(source).extract(box).resize(w,h,{fit:'fill'}).png().toBuffer();
 const [ball,shaft,foot,shadow]=await Promise.all([
  part({left:450,top:24,width:242,height:226},150,150),
  part({left:505,top:245,width:130,height:1000},116,1030),
  part({left:455,top:1237,width:234,height:90},180,60),
  part({left:411,top:1312,width:323,height:38},190,24)
 ]);
 await sharp({create:{width:200,height:1220,channels:4,background:'#00000000'}}).composite([
  {input:shadow,left:5,top:1188},{input:shaft,left:42,top:140},
  {input:ball,left:25,top:10},{input:foot,left:10,top:1130}
 ]).png().toFile(path.join(dir,'sf_pole.png'));
 await sharp(path.join(dir,'sf_pole.png')).webp({quality:94,alphaQuality:100}).toFile(path.resolve(dir,'../../assets/game/sf_pole.webp'));
 console.log('Exported sf_pole.png (200x1220) and sf_pole.webp');
})().catch(e=>{console.error(e);process.exitCode=1;});
