/* A short, non-verbal cartoon duck chuckle: reed-like voiced pulses with
   changing vowel resonances and breath, rather than musical notification tones. */
const fs=require('fs');
const rate=44100,duration=2.35,pcm=new Float64Array(Math.round(rate*duration));
let seed=1741;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296*2-1;};
function bandpass(input,f,q){const w=2*Math.PI*f/rate,a=Math.sin(w)/(2*q),d=1+a,b0=a/d,b2=-a/d,a1=-2*Math.cos(w)/d,a2=(1-a)/d,out=new Float64Array(input.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<input.length;i++){const x=input[i],y=b0*x+b2*x2-a1*y1-a2*y2;out[i]=y;x2=x1;x1=x;y2=y1;y1=y;}return out;}
const syllables=[
 [0.12,.25,250,1.0,790,1450], [.43,.20,290,.86,880,1580],
 [.69,.23,320,.94,930,1650], [.99,.29,270,1.0,760,1440],
 [1.34,.21,330,.92,910,1630], [1.61,.25,295,.85,830,1510],
 [1.92,.30,235,.75,710,1350]
];
for(const [at,len,pitch,volume,f1,f2]of syllables){
 const n=Math.round((len+.04)*rate),source=new Float64Array(n),air=new Float64Array(n);let phase=0,jitter=0;
 for(let i=0;i<n;i++){const t=i/rate,u=t/len;if(u>=1)continue;
  jitter=.985*jitter+.015*random();
  const f=pitch*(1+.18*Math.sin(Math.PI*Math.min(1,u*1.8))-.28*u+.018*Math.sin(2*Math.PI*34*t)+.065*jitter);
  phase+=2*Math.PI*f/rate;let reed=0;for(let h=1;h<=22;h++)reed+=Math.sin(phase*h+.08*h*Math.sin(2*Math.PI*27*t))/Math.pow(h,.88);
  const attack=Math.min(1,t/.012),release=Math.pow(Math.max(0,1-u),.65),laughPulse=.86+.14*Math.sin(2*Math.PI*29*t),env=attack*release*laughPulse;
  source[i]=Math.tanh(reed*1.7)*env;air[i]=random()*env;
 }
 const first=bandpass(source,f1,4.5),second=bandpass(source,f2,5.8),third=bandpass(source,2650,4),nasal=bandpass(source,430,2.8),breath=bandpass(air,1900,.8),offset=Math.round(at*rate);
 for(let i=0;i<n&&offset+i<pcm.length;i++)pcm[offset+i]+=volume*(first[i]*1.8+second[i]*1.35+third[i]*.32+nasal[i]*.27+breath[i]*.055);
}
let peak=0,sum=0;for(const x of pcm){peak=Math.max(peak,Math.abs(x));sum+=x*x;}const gain=.72/peak;
const wav=Buffer.alloc(44+pcm.length*2);wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVE',8);wav.write('fmt ',12);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*2,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(pcm.length*2,40);for(let i=0;i<pcm.length;i++)wav.writeInt16LE(Math.round(Math.max(-1,Math.min(1,pcm[i]*gain))*32767),44+i*2);
fs.writeFileSync('assets/sfx/sfx_swifty_duck_laugh.wav',wav);
fs.writeFileSync('art_source/swifty_refresh/duck-laugh-source.json',JSON.stringify({runtime:'assets/sfx/sfx_swifty_duck_laugh.wav',kind:'Original procedural cartoon duck laugh SFX',generator:'tools/build_duck_laugh.cjs',durationSeconds:duration,sampleRate:rate,channels:1,peak:.72,rms:Math.sqrt(sum/pcm.length)*gain,description:'Seven breathy reed-voiced chuckles with changing nasal vowel resonances; no reused human giggle recording.'},null,2));
console.log(JSON.stringify({duration,bytes:wav.length,peak:.72}));
