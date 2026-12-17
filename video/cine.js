window.movie=(()=>{
 const doc=document,imgs={},C='#ffcb50',Y='#ffdc67',F='#fff9e7',K='#04192e',U='#6dfeed',ink='#06192d'
 const min=Math.min,max=Math.max,pi=Math.PI,e=Math.exp,abs=Math.abs
 const q=(x)=>min(1,max(0,x)),lerp=(a,b,u)=>a+(b-a)*u,sm=(x)=>q(x)*q(x)*(3-2*q(x)),go=(x)=>1-(1-q(x))**3,grain=Music.random(202617)
 const spring=(x)=>1-e(-q(x)*6)*cos(10*q(x))
 const violet='#d4baff',yell='#ffd456'
 const SANS='"Noto Sans SC","Microsoft YaHei",sans-serif',TITLE='"Noto Serif SC",SimSun,serif',NUM='Impact,"Arial Black",sans-serif',MONO='Consolas,monospace'
 let frameId=0,T=0,cover=false
 const c=canvas
 W=1080;H=1920;portrait=true;c.width=W;c.height=H
 const dust=Array.from({length:188},()=>[grain(),grain(),grain(),grain(),grain(),grain()])
 const small=doc.createElement('canvas');small.width=315;small.height=560;const sg=small.getContext('2d')
 const capture=doc.createElement('canvas');capture.width=1080;capture.height=1920;const cg=capture.getContext('2d')
 function space(x,y,z,a,fn){g.save();g.translate(x,y);g.rotate(a);g.scale(z,z);fn();g.restore()}
 function fade(v,fn){if(v<=0)return;g.save();g.globalAlpha*=q(v);fn();g.restore()}
 const linear=(x,y,X,Y,colors)=>{const a=g.createLinearGradient(x,y,X,Y);colors.forEach((c,j)=>a.addColorStop(j/(colors.length-1),c));return a}
 function rect(x,y,w,h,col,r=0,st=null,sw=1){g.beginPath();g.roundRect(x,y,w,h,r);if(col){g.fillStyle=col;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=sw;g.stroke()}}
 function line(x,y,X,Y,col,w=2){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=col;g.lineWidth=w;g.stroke()}
 function font(fs,f=SANS,weight=900){return (f===NUM?'normal':weight)+' '+fs+'px '+f}
 function type(s,x,y,fs,col=F,o={}){
  g.save();g.font=font(fs,o.f||SANS,o.weight||900);g.textAlign=o.align||'center';g.textBaseline='alphabetic'
  g.letterSpacing=(o.ls||0)+'px'
  const m=g.measureText(s),w=m.width
  g.translate(x,y);if(o.rotate)g.rotate(o.rotate)
  if(o.slant)g.transform(1,0,-o.slant,1,0,0)
  const fit=min(1,(o.max||966)/w)
  g.scale(fit,1)
  const u=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2
  if(o.shadow){g.shadowBlur=o.shadow;g.shadowColor='#021629c4';g.shadowOffsetY=6}
  if(o.stroke){g.lineWidth=o.stroke;g.strokeStyle=o.edge||K;g.lineJoin='round';g.strokeText(s,0,u);g.shadowBlur=0;g.shadowColor='transparent'}
  if(o.floor){g.fillStyle=o.floor;g.fillText(s,0,u+fs*.053)}
  g.fillStyle=col;g.fillText(s,0,u);g.restore();return w*fit
 }
 function hero(str,x,y,size,col=F,maxW=916,face=SANS){
   type(str,x,y,size,col,{f:face,stroke:size*.083,shadow:21,max:maxW,ls:size*.02,slant:.055,floor:'#061b30'})
 }
 function bg(idx,scale,pan=.5,tilt=.5,dim=0){
  let pic=imgs[idx],s=max(W/pic.naturalWidth,H/pic.naturalHeight)*scale,w=pic.naturalWidth*s,h=pic.naturalHeight*s
  g.drawImage(pic,-(w-W)*pan,-(h-H)*tilt,w,h)
  if(dim)rect(0,0,W,H,'rgba(1,15,37,'+dim+')')
 }
 function shade(t=.43,b=.73){
  let a=g.createLinearGradient(0,0,0,H)
  a.addColorStop(0,'rgba(0,12,33,'+t+')');a.addColorStop(.376,'rgba(0,16,34,0)');a.addColorStop(.56,'rgba(0,19,39,0)');a.addColorStop(1,'rgba(0,12,30,'+b+')')
  rect(0,0,W,H,a)
 }
 function specks(t,s=1){
  for(let i=0;i<dust.length;i++){
   const [a,b,r,k,h,j]=dust[i],x=(a*1170+sin(t*k+6*h)*33+24*t*s)%1170-45,y=1960-(b*2010+r*t*105*s)%2010
   const alpha=(.18+.73*(.5+.5*sin(k*6+t*1.8)))*(.35+r*.65)
   g.globalAlpha=alpha
   if(i%8===0)glow(x,y,10*r+3,'#8efffc',.6)
   disk(x,y,max(.72,r**3*4),i%7?'#c1ffff':'#ffdf91')
  }
  g.globalAlpha=1
 }
 function wave(x,y,w,ht,color=F,n=59,slim=0){
  for(let k=0;k<n;k++){
   const pp=k/(n-1),j=Math.floor(T*120+58*(pp-.5)),v=levels[(j+levels.length)%levels.length]
   const h=(slim?.4+.6*sin(pi*pp):.17+.83*sin(pi*pp)**1.2)*(.068+v*(.75+.35*sin(12*pp+T*6)))*ht
   rect(x+pp*w-w/n*.26,y-h*.5,w/n*.52,max(4,h),color,3)
  }
 }
 function glint(x,y,r,p=0,co=F){
  space(x,y,r,p,()=>{
   path('M0 -1 Q.07 -.09 .79 0 Q.08 .06 0 1 Q-.07 .09 -.79 0 Q-.07 -.08 0 -1',co)
  })
 }
 function flash(u,power,c='#fff9c9'){
  if(u>=0&&u<.25) fade(power*e(-u*22),()=>rect(0,0,W,H,c))
 }
 function burst(x,y,u,col,force=1,big=false){
  if(u<0||u>1.66)return
  g.save();g.globalCompositeOperation='lighter'
  const t=u*1.4
  if(t<1){
   fade((1-q(t))**2,()=>{disk(x,y,100+915*go(t)*force,null,col,5);disk(x,y,50+890*go(t)*force,null,'#ffefd0',2)})
   glow(x,y,820*force,col,.57*(1-q(t*2)))
  }
  for(let j=0;j<(big?188:80);j++){
   const [a,b,h,k,p,l]=dust[j],r=a*tau,pr=(u*1.2+h*.06),d=80+(170+940*b)*(1-e(-pr*3.5))*force
   const xx=x+cos(r)*d,yy=y+sin(r)*d+85*u*u,sz=1+h*4
   const ex=(55+180*k)*e(-u*10)
   g.globalAlpha=q((1-u*(.61+p))**3)
   const c=k>.65?'#ffe293':col
   if(ex>3)line(xx,yy,xx-ex*cos(r),yy-ex*sin(r),c,h*5+1)
   if(j%9===0){glint(xx,yy,sz*4,T+j,c);glow(xx,yy,28,c,.52)}
   else if(j%6===0)disk(xx,yy,sz*2,null,c,1.6)
   else disk(xx,yy,sz,c)
  }
  g.restore()
 }
 function zoomLines(x,y,v,co='#ceffff'){
  if(v<=.004)return
  g.save();g.globalCompositeOperation='screen'
  for(let j=0;j<85;j++){
   const [a,b,h,k,p,l]=dust[j],r=a*tau,d=250+b*880,len=80+360*h
   g.globalAlpha=q(v)*(.18+.47*k)
   const x1=x+cos(r)*d,y1=y+sin(r)*d,x2=x+cos(r)*(d+len),y2=y+sin(r)*(d+len)
   line(x1,y1,x2,y2,linear(x1,y1,x2,y2,[co+'00',co+'bf',co+'00']),1+4*p)
  }g.restore()
 }
 function submarine(x,y,w,angle=0,blink=false,ts=T){
   light(x,y,w,angle,1,ts)
   space(x,y,w/380,angle,()=>{
     for(let j=0;j<28;j++){
       const [a,b,h,k,p,l]=dust[j],u=(ts*.54+a)%1
       const px=-158-265*u,py=4+(h-.5)*u*139-u*u*93+3*cos(18*u+j),rr=1+3.5*p+2*u
       fade(1-u,()=>{disk(px,py,rr,'#acf4ff33','#b0f1ffbf',.66);disk(px-rr*.33,py-rr*.45,rr*.27,'#fff')})
     }
     const name=blink?'shut':'hull',n=Math.floor(ts*30)%9
     g.save();g.translate(-190,-115)
     g.save();g.translate(28,121);g.scale(1,cos(n*tau/9));path('M0 0Q-34 -51 1 -43Q18 -38 0 0Q37 47 0 43Q-18 36 0 0','#ffb442','#062f49',3);g.restore()
     g.drawImage(imgs[name],0,0,380,230)
     glow(351,121,19,'#fff9be',.84)
     glow(123,10,23,'#ff9954',.6+.3*sin(7*T))
     g.restore()
   })
 }
 function sig(y=165,x=82){
   g.save();g.translate(x,y)
   rect(-24,-38,344,76,'#02152ed9',40,'#cbfbff62',1.6)
   for(let j=0;j<5;j++){let a=[11,23,15,19,9][j];line(j*10,-a*.82,j*10,a*.82,C,5.4)}
   type('AI 实验',68,0,33,F,{weight:800,align:'left',ls:1})
   type('001',257,0,33,C,{f:MONO,ls:3})
   g.restore()
 }
 function pointer(x,y,sc=1,angle=-.14){
   space(x,y,sc,angle,()=>{
    path('M0 0 L89 59L51 64L70 105L48 115L29 73L0 98Z',F,K,7)
   })
 }
 function tap(x,y,u){
   fade(1-q(u/.49),()=>{disk(x,y,30+go(u/.49)*94,'#ffffff2d',F,5);disk(x,y,8+go(u/.49)*84,null,C,3.2)})
 }
 function musicSrc(id,x,y,r,t){
   g.save()
   const a=tracks[id]
   glow(x,y,r*1.61,a.c,.42)
   drawSource({id,b:{matches:()=>false}},t,x,y,r)
   g.restore()
 }
 async function asset(n,u){const im=new Image();im.src=u;await im.decode();imgs[n]=im;return true}
 async function load(){
  state=blank();tuning=-1;mode='play';let s=svgSrc.replace('<svg ','<svg width="1900" height="1150" ').replace(/<g id="prop">.*?<\/g>/,'')
  await Promise.all([asset('hull','data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)),asset('shut','data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace('<g id="eyes"','<g transform="translate(0 111.9) scale(1 .09)" id="eyes"'))),...[0,1,2].map(i=>asset(i,getComputedStyle($('sea'+i)).backgroundImage.slice(5,-2)))])
  await doc.fonts.load('900 104px "Noto Sans SC"','深海电台额度自由发挥');await doc.fonts.ready;return true
 }
