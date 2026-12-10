/* Register the generated raster texture to the supplied guide; no cavities are drawn in code. */
const fs=require('fs'),path=require('path'),sharp=require(process.env.SHARP_MODULE||'sharp');
const dir=path.resolve(__dirname,'../art_source/sweet_insert'),W=2080,H=900;
const lin=(x,a,b,u,v)=>u+(v-u)*(x-a)/(b-a);
const interp=(x,a,b)=>{let j=0;while(j<a.length-2&&x>a[j+1])j++;return lin(x,a[j],a[j+1],b[j],b[j+1]);};
const floors={h:{b:[169,1104],f:[92.6,1104]},t:{b:[1142,1650],f:[1144,1672]},o:{b:[1680.6,1896.8],f:[1715.4,1979.2]}};
const edge=(k,y)=>floors[k].b.map((v,i)=>lin(y,246,604,v,floors[k].f[i]));
function cup(r,c){const cy=32+r*34.5,v=(cy-13)/179,L=-19.7+17.4*v,R=88.4+41.2*v;return {x:1720+2*(L+(R-L)*(c?.72:.28)),y:220+2*cy};}
const srcCupX=[[1745,1845.5],[1753.5,1857],[1764,1873],[1775.5,1887.5],[1783.5,1900]],srcCupY=[284.5,352.5,420.75,490.75,562];
(async()=>{
 const source=path.join(dir,'box5_insert-generated.png');
 const {data,info}=await sharp(source).resize(W,H,{fit:'fill'}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const output=Buffer.alloc(W*H*4);
 function sample(x,y,p){
  const xx=Math.max(0,Math.min(W-2,x)),yy=Math.max(0,Math.min(H-2,y)),a=Math.floor(xx),b=Math.floor(yy),dx=xx-a,dy=yy-b;
  const pts=[[(b*W+a)*4,(1-dx)*(1-dy)],[(b*W+a+1)*4,dx*(1-dy)],[((b+1)*W+a)*4,(1-dx)*dy],[((b+1)*W+a+1)*4,dx*dy]];
  let alpha=0;for(const [i,w]of pts)alpha+=data[i+3]*w;output[p+3]=Math.round(alpha);
  if(alpha)for(let c=0;c<3;c++){let v=0;for(const[i,w]of pts)v+=data[i+c]*data[i+3]*w;output[p+c]=Math.round(v/alpha);}
 }
 for(const k of ['h','t','o'])for(let y=246;y<=604;y++){
  const [L,R]=edge(k,y);let sy=interp(y,[246,380,600,604],[244,382,606,614]);
  let tx,sx;
  if(k==='o'){
   const ty=[246],sY=[244];for(let r=0;r<5;r++){const c=cup(r,0);ty.push(c.y-18,c.y,c.y+18);sY.push(srcCupY[r]-21,srcCupY[r],srcCupY[r]+21);}ty.push(604);sY.push(614);sy=interp(y,ty,sY);
   const row=Math.max(0,Math.min(4,(y-284)/69)),r0=Math.floor(row),r1=Math.min(4,r0+1),t=row-r0;
   const centres=[0,1].map(c=>lin(t,0,1,cup(r0,c).x,cup(r1,c).x));
   const sc=[0,1].map(c=>lin(t,0,1,srcCupX[r0][c],srcCupX[r1][c]));
   tx=[L,centres[0]-34,centres[0],centres[0]+34,centres[1]-34,centres[1],centres[1]+34,R];
   sx=[lin(sy,244,614,1678,1712),sc[0]-40,sc[0],sc[0]+40,sc[1]-40,sc[1],sc[1]+40,lin(sy,244,614,1898,1988)];
  }else if(k==='h'){
   const t1=430.3+(600-y)*.1418,t2=767.2+(600-y)*.0709;
   tx=[L,t1,t2,R];sx=[lin(sy,244,614,165,85),454-(sy-390)*34/190,784-(sy-390)*23/190,1109];
  }
  for(let x=Math.ceil(L);x<=Math.floor(R);x++)sample(k==='t'?x:interp(x,tx,sx),sy,(y*W+x)*4);
 }
 await sharp(output,{raw:{width:W,height:H,channels:4}}).png().toFile(path.join(dir,'box5_insert.png'));
 await sharp(path.resolve(dir,'../../assets/game/box4_back.webp')).composite([{input:path.join(dir,'box5_insert.png')}]).png().toFile(path.join(dir,'box5_insert-preview.png'));
 const guides=await sharp(path.join(dir,'insert_guide.png')).ensureAlpha().raw().toBuffer();
 for(let i=0;i<guides.length;i+=4){const r=guides[i],g=guides[i+1],b=guides[i+2];if(!((b>105&&b>r*1.15&&b>g*1.15)||(g>75&&g>r*1.1&&g>b*1.3)||(r>150&&b>90&&r>g*1.4)||(r>130&&g>50&&g<160&&b<60)))guides[i+3]=0;}
 const guidePNG=await sharp(guides,{raw:{width:W,height:H,channels:4}}).png().toBuffer();
 await sharp(path.join(dir,'box5_insert-preview.png')).composite([{input:guidePNG}]).png().toFile(path.join(dir,'box5_insert-guide-check.png'));
 const report={canvas:[W,H],hasAlpha:true,counts:{hundredBays:3,tenChannels:9,oneCups:10},registration:'Generated raster resampled to floor boundaries, bay divider landmarks and the guide cup centres/extents; no shapes generated procedurally.',cupCentres:Array.from({length:5},(_,r)=>[cup(r,0),cup(r,1)])};
 fs.writeFileSync(path.join(dir,'registration.json'),JSON.stringify(report,null,2));console.log('Saved registered 2080x900 RGBA PNG and alignment previews.');
})().catch(e=>{console.error(e);process.exitCode=1;});
