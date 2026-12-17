// Hand-drawn wildlife. The bell, rays and fins are articulated in local coordinates.
const canvas=$('life'),g=canvas.getContext('2d'),tau=Math.PI*2, sin=Math.sin,cos=Math.cos,
  reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const rnd=Music.random(17),unit=()=>rnd()*2-1
const moteList=Array.from({length:370},()=>[rnd(),rnd(),.22+rnd()**3,rnd()*tau])
const school=Array.from({length:26},(_,k)=>[k/26,unit(),.28+rnd()*.8,rnd()*tau])
const trail=[]
function disk(x,y,r,fill,line,w=1,ry=r,rot=0){
 g.beginPath();g.ellipse(x,y,r,ry,rot,0,tau)
 if(fill){g.fillStyle=fill;g.fill()}
 if(line){g.lineWidth=w;g.strokeStyle=line;g.stroke()}
}
function path(p,fill,line,w=1){
 const a=new Path2D(p)
 if(fill){g.fillStyle=fill;g.fill(a)}
 if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke(a)}
}
function tint(y,h,...c){
 const a=g.createLinearGradient(0,y,0,h)
 c.forEach((s,i)=>a.addColorStop(i/(c.length-1),s));return a
}
function glow(x,y,r,c,a){
 const v=g.createRadialGradient(x,y,0,x,y,r)
 v.addColorStop(0,c);v.addColorStop(1,c.slice(0,7)+'00')
 const alpha=g.globalAlpha;g.globalAlpha*=a;g.fillStyle=v;g.fillRect(x-r,y-r,2*r,2*r);g.globalAlpha=alpha
}
function fish(x,y,size,skew,theta,color,shine=false){
 g.save();g.translate(x,y);g.rotate(theta);g.scale(size,size)
 path('M1 0Q.45-.55-.55-.045L-'+(1+.2*skew)+' -.32L-.86 0L-'+(1+.15*skew)+' .33L-.55 .045Q.45 .5 1 0Z',color)
 if(shine){path('M.85 -.06Q.48 -.36-.41 -.03Q.54 -.14 .85 -.06','#f6ffee');disk(.65,-.017,.056,'#323562')}
 g.restore()
}
function jelly(t){
 g.save()
 const pulse=sin(t*2.15)
 g.translate(0,-7+2.6*pulse)
 for(let j=0;j<10;j++){
  const f=(j/9-.5)*2,d=51-19*f*f+4*cos(4*j)
  g.beginPath()
  for(let l=0;l<=d;l+=1.3){
   const u=l/d, x=23*f*(1-u*.33)+(3.2+1.6*cos(j))*sin(7*u-t*2.3+j*.74)*u+3*sin(t*.91+u)*u
   g.lineTo(x,l+u*pulse*3)
  }
  g.strokeStyle=tint(2,d,'#fff6ff','#ff98d8d5','#e8beff46');g.lineWidth=j%3===1?2.7:1.12;g.stroke()
 }
 g.scale(1-.063*pulse,1+.076*pulse)
 disk(0,4,32,'#b9418dab','#ffdaff',1,6)
 const bell='M-33 5C-32 -34 28 -43 33 5 Q26 13 20 6 Q13 14 6 6 Q0 15 -7 6 Q-15 14 -21 6 Q-28 12 -33 5Z'
 path(bell,tint(-27,11,'#fff8ed','#ffb3d9d9','#e865b1bd','#ffe3ffdf'),'#ffefff',1.45)
 for(let j=-2;j<=2;j++)path('M0 -25Q'+(j*11)+' -21 '+(j*10)+' 6',null,'#fff6f783',1)
 path('M-23 -13 Q-13 -24 -3 -23',null,'#fff5ed',2.7)
 for(let k=0;k<11;k++)disk(-25+k*5,2+sin(k*5)*2,1.3,'#fffde5')
 glow(0,1,26,'#ffe9ef',.68);g.restore()
}
function pearl(t){
 const b=sin(1.8*t)
 g.save();g.translate(0,5)
 g.scale(1,1+.055*b)
 const a='M0 21Q-47 -2 -34 -14Q-36 -25 -23 -25Q-20 -36 -9 -32 Q0 -41 10 -32 Q22 -35 24 -24Q37 -24 35 -13Q47 -2 0 21Z'
 path(a,tint(-36,18,'#fff4c3','#f8b977','#9c473c','#522742'),'#ffefd0',1.7)
 for(let j=-3;j<=3;j++)path('M0 19Q'+(j*8)+' -5 '+(j*10.9)+' '+(-31+j*j*1.9),null,'#fffbd6b0',1.55)
 disk(0,12,39,'#6a3242','#ffce94',2.5,12)
 glow(0,1,43,'#fff0ab',.9);disk(0,1,13,tint(-12,14,'#fffffd','#fff7cf','#ffb598'),'#ffecc0',1.3)
 disk(-4,-4,4,'#ffffff')
 path('M-39 12Q-20 25 0 21Q26 24 39 12Q31 32 0 31Q-31 31-39 12Z',tint(10,31,'#fff2b9','#fcab6d','#9e5044'),'#ffc38b',1.6);g.restore()
}
function manta(t){
 g.save();g.rotate(-.18+.12*sin(t*.79));const h=-14+17*sin(2*t)
 path('M0 10 Q'+(10+7*sin(t))+' 26 '+(9*sin(t))+' 43',null,'#bef3ff',1.8)
 for(let k of [-1,1]){
  g.save();g.scale(k,1)
  path('M-1 -16 C11 -20 31 -1 51 '+h+' Q39 '+(h+20)+' 20 12 Q7 25 -1 15',tint(-15,18,'#d6ffff','#51c8e1','#2561aa','#c1fffe'),'#bdffff',1.4)
  path('M-1 -15Q9 -16 12 -25 Q17 -19 12 -10 Q17 3 -1 18',tint(-18,16,'#d1ffff','#2181bc','#67cbde'),null)
  for(let j=0;j<5;j++)disk(13+5*j,-5+2*sin(j+t)+h*j*.05,1.2,'#e5ffff')
  disk(8,-13,1.8,'#072e56');g.restore()
 }
 path('M-6 -9Q0 -12 6 -9',null,'#cefffc',1.2);g.restore()
}
function shoal(t){
 for(let j=0;j<10;j++){
  const a=j*7.9,b=sin(t*1.7+a),s=9+4*cos(5*j)
  const x=(j%4-1.5)*20+6*b,y=(Math.floor(j/4)-1)*17+7*cos(t*1.6+a)
  fish(x,y,s,b,sin(t*3+a)*.23,tint(-.29,.24,'#ffecff','#bdaaff','#674ecc'),true)
 }
}
function angler(t){
 const a=sin(2*t)
 g.save();g.rotate(-.04+.05*a)
 path('M21 -1 Q31 -3 39 -17Q51 3 39 18Q31 10 19 9Z',tint(-17,17,'#b9ffb1','#137574'),'#93f6cb',1.6)
 path('M-12 -9Q-9 -28 17 -20L15 -8',tint(-23,-6,'#cdff9c','#388f81'),'#9fffab',1.6)
 disk(-4,4,30,tint(-16,23,'#99f7b4','#187667','#103549','#a3e795'),'#bbffc8',1.8,20)
 path('M5 0Q17 -4 21 '+(7+5*a)+' Q11 13 5 8','#7bf9af80','#b3ffc3',1.3)
 path('M-32 8 Q-22 14 -16 8',null,'#86edca',1.9)
 disk(-20,0,6,'#02273a','#f5ffdc',2);disk(-19,-2,1.8,'#ffffff')
 path('M-12 -13Q-20 -43 -39 -22',null,'#c4ffc1',2.3)
 glow(-39,-20,23,'#eeff9f',.9);disk(-39,-20,6,'#fffed6')
 for(let k=0;k<6;k++)disk(1+k*4,-10+sin(k*6)*2,1.3,'#dcffac')
 g.restore()
}
function beacon(t){
 g.save();g.rotate(.12*sin(t*1.3))
 path('M0 16L3 34Q2 40 -5 42 M-14 -11L-14 -21L14 -21L14 -12 M0 -21V-37',null,'#ffc87a',2.4)
 path('M-22 -15H22L25 23H-25Z',tint(-15,23,'#ffba72','#eb6d40','#933529'),'#ffca8d',2)
 path('M-23 -10H23V11H-23Z','#033342','#ffe4a6',2)
 for(let i=0;i<7;i++){
  const m=2+5*Math.abs(sin(t*4+i))
  path('M'+(i*5-15)+' '+(-m)+'v'+(m*2),null,'#ffe8a5',1.8)
 }
 disk(0,21,31,'#d15232','#ffcc9c',1.6,7)
 disk(0,-37,4,'#fff4cf')
 glow(0,-37,21,'#ffb757',.75)
 for(let i=0;i<2;i++){
  const d=(t*.85+.5*i)%1
  g.save();g.globalAlpha*=1-d
  for(let j of [0,Math.PI]){
   g.beginPath();g.arc(0,-37,8+17*d,j-.67,j+.67);g.lineWidth=1.7;g.strokeStyle='#ffecba';g.stroke()
  }g.restore()
 }
 g.restore()
}
const creatures=[jelly,pearl,manta,shoal,angler,beacon]
function drawSource(o,t,x,y,r){
 const a=tracks[o.id],ok=state.found[o.id],focus=tuning===o.id||target?.obj===o||o.b.matches(':hover,:focus-visible')
 g.save();g.translate(x,y);g.scale(r/54,r/54)
 if(ok&&!focus)g.globalAlpha=.69
 glow(0,0,99,'#00283f',.47)
 glow(0,0,90,a.c,ok?.32:.59)
 if(!ok||focus){
  const pulse=(t*.56+.1*o.id)%1
  g.save()
  g.globalAlpha=1-pulse
  disk(0,0,54+pulse*29,null,a.c,1.4)
  g.restore()
  g.save();g.rotate(.26*t);g.setLineDash([2,6]);disk(0,0,53,null,a.c+'ac',1.4);g.restore()
  for(let i=0;i<4;i++){
   const alpha=Math.PI*(i*.5+.25)
   g.beginPath();g.arc(0,0,54,alpha-.145,alpha+.145);g.lineWidth=focus?3:1.8;g.strokeStyle=a.c;g.stroke()
  }
  for(let j=0;j<16;j++){
   const q=t*.35+j*2.4,dist=38+sin(4*j+t)*12
   disk(dist*cos(q),dist*sin(q),.75+.45*sin(6*t+j),a.c)
  }
 }
 creatures[o.id](t+o.id)
 g.restore()
}
function atmosphere(t){
 const d=mode==='radio'?airScene:Math.max(scene,0),scale=clamp(Math.min(W*.001,H*.00156),.65,1.7)
 if(d<2){
  g.save()
  g.globalCompositeOperation='lighter'
  for(let j=0;j<7;j++){
   const ox=W*((portrait?.67:.71)+.06*sin(46*j)+.019*sin(t*.29+j)),end=ox-H*(.18+.08*j+.034*sin(t*.43+j*3))
   const width=(.03+.032*sin(j*4)**2)*H
   g.fillStyle=tint(0,.79*H,d?'#5283ce15':'#59ffc619','#48fddb00')
   g.beginPath();g.moveTo(ox,0);g.lineTo(ox+width*.38,0);g.lineTo(end+width,H*.85);g.lineTo(end,H*.85);g.fill()
  }g.restore()
 }
 const drift=reduce?0:t
 for(let k=0;k<(d===2?1:2);k++){
  const fact=k?1:-1, offX=(((k?.53:.12)+drift*.025)%1*1.8-.4),cx=W*(k?offX:1-offX)
  let cy=H*(k?.75:.29)
  if(mode==='home'||mode==='radio')cy=H*(k?(portrait?.44:.76):.224)
  if(portrait&&(mode==='home'||mode==='radio')&&k===0)continue
  if(d===2)cy=.62*H
  g.save();g.globalAlpha=d===2?.39:.62
  for(let [u,a,b,q] of school){
   const x=cx-fact*u*W*.32,y=cy+(a*(1-u*.8)*.062+sin(drift*.68+u*5)*.032)*H
   if(x< -32||x>W+32)continue
   const s=(k?16:13)*scale*b,z=sin(drift*6+q)
   fish(x,y,s*(.95+.05*z),z,(k?0:Math.PI)+.13*sin(t*.6+q+u),k?'#042c42':'#003751')
  }
  g.restore()
 }
 let numMotes=Math.min(370,90+W*H/4800)
 for(let i=0;i<numMotes;i++){
  const [u,v,z,a]=moteList[i],l=drift*z
  const x=(u*W+sin(drift*.4+a)*11+4*l+W*1.1)%W,y=((v*H-l*9)%(H+10)+H+10)%(H+10)-5
  const f=.58+.42*sin(t*1.12+a),r=z*1.6*scale
  g.globalAlpha=(.14+z*.53)*f
  if(i%17===0&&z>.5)glow(x,y,6*z,'#b6fff6',.68)
  disk(x,y,Math.max(.44,r),i%8?'#ccffff':'#ffe7b6')
 }
 g.globalAlpha=1
}
function light(x,y,sz,ang,dir,t){
 g.save();g.translate(x,y);g.rotate(ang);g.scale(dir,1)
 g.translate(sz*160/380,sz*6/380)
 g.rotate(.055*sin(t*.62)+.088)
 const reach=sz*1.68
 g.save();g.scale(reach/300,reach/300)
 g.globalCompositeOperation='lighter'
 for(let j=0;j<10;j++){
  const w=36+j*6.4
  const a=g.createLinearGradient(0,0,296,0)
  a.addColorStop(0,'#fff0a71b');a.addColorStop(.16,'#ffed9a0b');a.addColorStop(1,'#fffed100')
  g.beginPath();g.moveTo(0,-7);g.lineTo(310,-w);g.lineTo(310,w);g.lineTo(0,7);g.closePath();g.fillStyle=a;g.fill()
 }
 g.restore();glow(0,0,sz*.19,'#ffffb6',.77);g.restore()
}
function bubbles(dt,x,y,angle,sz,facing,velocity){
 if(reduce)return
 let gap=mode==='home'||mode==='radio'?.106:.19-.15*velocity
 if(!trail.length||runTime-trail[trail.length-1].birth>gap){
  let dx=-sz*.419*facing,dy=sz*(.015+.044*unit())
  const birth=runTime-(trail.length?0:1.6)
  const n=trail.length?1:16
  for(let j=0;j<n;j++)trail.push({x:x+dx*cos(angle)-dy*sin(angle),y:y+dx*sin(angle)+dy*cos(angle),dir:facing,r:sz*(.003+.012*rnd()**2),sz,birth:birth+j*.1,v:unit()})
 }
 while(trail.length&&runTime-trail[0].birth>2.5)trail.shift()
 for(let b of trail){
  const u=runTime-b.birth
  if(u<=0)continue
  const a=b.x-b.dir*b.sz*((.33+.14*b.v)*(1-Math.exp(-u*1.7))+.034*u)+4*sin(u*3+b.v*4)
  const c=b.y-b.sz*(.039*u+.062*u*u)+4*cos(u*5+b.v*7)
  g.globalAlpha=.84*(1-u/2.5)
  disk(a,c,b.r*(1+.21*u),'#75effb26','#c4f5fcaa',.79)
  if(b.r>1.5)disk(a-b.r*.3,c-b.r*.48,b.r*.33,'#e0ffffd6')
 }
 g.globalAlpha=1
}
