const fs=require('fs'),M=require('../src/music.js'),S=M.rate,dur=27,N=Math.round(dur*S),L=new Float32Array(N),R=new Float32Array(N),{sin,cos,exp,PI,sqrt,tanh}=Math,D=PI*2,rand=M.random(8101),noise=()=>rand()*2-1
const add=(at,v,gain,x=0)=>{let a=Math.round(at*S),n=Math.min(v.length,N-a),l=gain*sqrt(1-x),r=gain*sqrt(1+x);for(let j=Math.max(0,-a);j<n;j++){L[j+a]+=v[j]*l;R[j+a]+=v[j]*r}}
function gen(at,len,gain,x,fn){let b=new Float32Array(Math.ceil(len*S));for(let i=0;i<b.length;i++)b[i]=fn(i/S,i/b.length)*Math.min(1,i/45,(b.length-i)/90);add(at,b,gain,x)}
function note(t,i,n,g,x=0){add(t,M.voice(i,n),g,x)}
function boom(t,vel=.5,f=55){let z=0
 gen(t,1.75,vel,0,(s,y)=>{z+=.028*(noise()-z);return (.76*sin(D*(f*.83*s+2.4*(1-exp(-9*s)))+8*(1-exp(-35*s)))+.14*sin(D*(f*1.68*s+1.12*(1-exp(-14*s))))) *exp(-5*s)+z*.85*exp(-3.5*s)})
}
function wash(t,sz,gain=.24,f=1){
 for(let k of [-1,1]){
  let a=0,b=0
  gen(t-sz*.7,sz*1.65,gain,k*.81,(s,y)=>{
   const q=Math.exp(-Math.abs(.42-y)*(y<.42?9:6))
   a+=(noise()-a)*(.035+.22*q)*f;b+=(a-b)*(.005+.024*q)
   return q*((a-b)*.74+1.5*b)
  })
 }
}
function snap(t,g=.27){
 for(let k of [-1,1]){
  let a=0,b=0
  gen(t+.0016*k,.28,g,k*.32,(s,y)=>{let r=noise();a+=.54*(r-a);b+=.18*(a-b);return (a-b)*(.55*exp(-18*s)+.7*exp(-95*(s%.011))*(s<.034?1:0))+.16*sin(1350*s)*exp(-31*s)})
 }
}
function kick(t,v=.5){note(t,5,0,v);gen(t,.26,v*.3,0,(s,y)=>sin(594*s+13*(1-exp(-84*s)))*exp(-19*s))}
function pip(t,f,vol=.07,p=.16){gen(t,.095,vol,p,(s,y)=>sin(D*f*s-.35*sin(D*3*f*s))*exp(-54*s));}
function ch(t,b,vol=.087){M.harmony[b].slice(1).forEach((n,i)=>note(t+i*.031,2,n,vol,[-.41,.27,-.23,.41][i]))}
function bubbles(t,count=6,vol=.10){for(let i=0;i<count;i++)note(t+i*.049+rand()*.05,7,56+Math.floor(rand()*22),vol*(.5+.5*rand()),-.6+1.2*rand())}
function rise(t,sec,vol=.07){for(let k of [-1,1])gen(t-sec,sec,vol,k*.4,(s,u)=>u**3*(sin((s*98+143*s*u**3)*D)+.5*sin((s*194+132*s*u**3)*D))*Math.min(1,(1-u)*28))}
let pat=M.pattern()
function phrase(t,idx,vol=1){
 M.step(idx,.3,pat,[1,1,1,1,1,1],(i,n,g,x,d)=>note(t+d,i,n,g*vol*[1.24,1.14,1,1.18,.95,1.05][i],x))
}
add(0,M.ocean(N,17),.47,-.8);add(0,M.ocean(N,18),.47,.8)
// Cold open, electric sonar
boom(.018,.58,64);note(.05,6,81,.145);ch(0,3,.099)
for(let i=0;i<7;i++){pip(.23+i*.051,630+63*i,.042,-.41+.13*i)}
note(.32,0,73,.16,.23);note(.62,1,64,.177,-.14);note(.93,1,61,.14,.24);kick(1.2,.39)
note(1.19,4,37,.213);wash(1.76,.64,.36)
snap(1.8,.38);note(1.8,1,59,.26);note(1.84,1,64,.21);boom(1.8,.36,58)
for(let j=0;j<9;j++){const t=2.16+j*.072;pip(t,j%3?895:726,.045);gen(t,.08,.18,-.36+j*.09,s=>noise()*exp(-257*s))}
note(2.4,1,57,.126);note(2.7,1,59,.133);note(3,1,61,.15);note(3.15,7,68,.128)
rise(3.54,.55,.068);wash(3.6,.62,.32)
boom(3.6,.45,67);ch(3.6,0,.12)
;[76,73,69,71].forEach((n,j)=>note(3.6+j*.301,0,n,.203-j*.021,-.21+j*.15))
snap(4.96,.2);note(4.98,7,76,.124)
wash(5.38,.85,.4,.88);bubbles(5.06,12,.15);boom(5.4,.38,51);note(5.4,6,69,.18,-.09)
note(5.87,7,73,.19);pip(5.87,1120,.09)
wash(6.18,.33,.20)
for(let i=0;i<13;i++){pip(6.46+i*.043,500+39*i,.026,-.38+i*.065)}
note(7.12,6,81,.061);note(7.2,0,76,.29,-.03);note(7.5,0,73,.235,-.27);note(7.8,0,69,.22,.25)
wash(8.38,.36,.27,1.35)
;[.0,.15,.45,.6,.75,.90,1.05].forEach((a,j)=>note(8.4+a,3,j%2,.46-(j%3)*.06,j%2?.41:-.33))
note(8.4,1,54,.102);note(8.45,1,59,.096);note(8.98,0,71,.111)
wash(9.6,.43,.27);boom(9.6,.315,59);note(9.6,4,38,.52);note(10.2,4,45,.431);note(10.51,4,38,.37)
for(let j=0;j<6;j++)note(9.6+j*.15,3,j%2,.19,j%2?.29:-.2)
wash(10.8,.29,.20);note(10.8,1,61,.31,-.02);note(10.85,1,64,.214,.22);note(11.1,1,69,.197,-.19);ch(11.1,1,.126)
wash(11.38,.25,.19);note(11.4,0,73,.16);note(11.7,0,76,.148)
kick(12,.61);note(12.3,5,1,.48);snap(12.3,.36);wash(12.57,.32,.31)
for(let i=0;i<8;i++){let t=12.6+i*.3;phrase(t,48+i,.88);if(i%2===0)kick(t,.159);note(t+.15,3,1,.14,i%2?.27:-.24)}
for(let j=0;j<8;j++)snap(14.1+j*.1,.08+j*.025)
wash(14.94,.68,.40);rise(14.94,1.14,.11)
for(let j=Math.floor(14.86*S);j<15.6*S;j++){let val=Math.max(.04,1-(j/S-14.86)*8);L[j]*=val;R[j]*=val}
pip(15,1174,.11);pip(15.09,1568,.088);wash(15.585,.41,.27)
// The six instruments lock into the station melody in the same key.
for(let i=0;i<38;i++){
 const t=15.6+i*.30,idx=i%8
 phrase(t,i,1.09)
 if(idx===0||idx===6)kick(t,.172)
 if(idx===4){snap(t,.32);note(t,5,1,.17,.2)}
 if(idx===3||idx===7)note(t+.15,3,0,.15,-.32)
 if(i%2===1)note(t,3,1,.155,.29)
}
boom(15.6,.33,49);note(15.6,0,88,.07,.24);note(15.63,6,81,.09,-.42)
wash(15.6,1.02,.34);bubbles(15.6,12,.10);note(16.1,8,45,.056,.37)
for(const t of [18,20.4,21.6,22.8,24]){wash(t,t===24?.63:.38,.282);note(t,7,65,.111,-.19)}
for(let j=0;j<3;j++){note(20.4+1.2*j,6,[76,78,81][j],.108);boom(20.4+1.2*j,.22,58)}
note(24,0,81,.18,.12);note(24.9,0,76,.132,-.28);note(25.2,0,73,.123)
bubbles(26.15,7,.111);rise(27,.51,.04);wash(26.99,.43,.17)
// Diffuse stereo tail, low-passed cross-delay and smooth bus saturation.
for(let n=0;n<6;n++){
 let d=Math.floor(S*[.0521,.0754,.09421,.131,.229,.45][n]),a=0,b=0
 for(let i=d;i<N;i++){a+=.34*(L[i-d]-a);b+=.34*(R[i-d]-b);R[i]+=a*(n===5?.157:.057);L[i]+=b*(n===5?.157:.057)}
}
const out=Buffer.alloc(N*8),peaks=[]
for(let i=0;i<N;i++){
 const fade=Math.min(1,i/230,(N-1-i)/1500),left=tanh(1.77*L[i])*.95*fade,right=tanh(1.77*R[i])*.95*fade
 out.writeFloatLE(left,8*i);out.writeFloatLE(right,8*i+4)
 let id=Math.floor(i*120/S);peaks[id]=Math.max(peaks[id]||0,+Math.max(Math.abs(left),Math.abs(right)).toFixed(3))
}
fs.writeFileSync('work/mix.raw',out);fs.writeFileSync('work/levels.json',JSON.stringify(peaks))
