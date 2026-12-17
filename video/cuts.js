function titleCard(f){
   const t=f/30,entry=1-go(t/.47),push=sm((t-1.49)/.39)
   bg('art',1.026+.038*t+.12*entry+.18*push,.5,.41,.045)
   shade(.14,.66);specks(t+.6,1.15)
   glow(524,804,615,'#002a49',.67)
   const sway=sin(t*3)
   const y=cover?1142:1218+15*sway+13*push
   submarine(482+54*t-39*entry,y,(727+76*entry+34*sway)*(1+.24*push),-.092+.06*sin(3.8*t),f===43||f===44,t+1.2)
   if(!cover){burst(528,819,t,'#77f5ff',1.08);zoomLines(530,900,entry*.9+push)}
   const a=cover?1:.84+.16*spring((t+.02)*1.9)
   if(cover){
    hero('AI 额度只剩',518,508,100)
    space(519,761,1,-.055,()=>hero('17%',0,0,309,Y,850,NUM))
    hero('它做了个音乐游戏',520,1484,86,F,912)
   }else{
    space(527,552-71*push,1-.06*entry,-.052,()=>hero('AI 额度只剩',0,0,108,F))
    space(525,802-68*push,a,-.052,()=>{
      hero('17%',0,0,318,Y,892,NUM)
      glint(286,-105,19+12*sin(t*7.5),.09,F)
      glint(-289,27,23,-.17,C)
    })
    const x=246,y=1510
    g.save();g.translate(x,y);g.globalAlpha=1-push;g.rotate(-.04)
    for(let j=0;j<30;j++){
      let on=j<5+Math.round(25*(1-sm((t-.12)/.44)))
      rect(j*19,-13,13,26,on?Y:'#b9effc4d',3)
    }g.restore()
   }
   sig(cover?230:170)
 }
 function openLine(f){
   const t=(f-54)/30,k=go(t/.55)
   bg(0,1.31+.05*sin(4*t),.6,.28,.2)
   shade(.65,.9);specks(t+8,1.6)
   submarine(75+88*k-80*t,884+21*sin(t*3),2010+461*(1-k)+101*t,-.093+.04*sin(5*t),[65,66,67,94,95].includes(f),t+.9)
   zoomLines(540,850,1-k)
   fade(.98,()=>rect(0,1090,1080,890,tint(1090,1800,'#01152a00','#011527df','#011527f2')))
   space(530,363,.84+.16*spring(t*2.3),-.05,()=>hero('题目？没有。',0,0,112,F,917))
   let line1='让 AI 自由发挥'
   if(f>=63)space(508,1392-45*(1-spring((f-63)/14)),.87+.13*spring((f-63)/13),-.043,()=>{
    const n=Math.min(line1.length,1+Math.floor((f-63)/2.1))
    g.save();g.beginPath();g.rect(-458,-180,n===line1.length?928:({1:163,2:185,3:249,4:283,5:310,6:413,7:515,8:624,9:721}[n]||910),360);g.clip()
    hero(line1,0,0,102,Y,927);g.restore()
   })
   if(f>82){const r=go((f-82)/9);path('M132 1521 Q'+(122+303*r)+' '+(1521-86*r)+' '+(132+762*r)+' '+(1521-51*r),null,C,11)}
   sig()
   if(f>99)zoomLines(523,873,sm((f-99)/10))
 }
 function action(f,pic){
  const m=posdata[f],a=f/30
  if(f<162){
   const t=(f-108)/30,u=sm((f-148)/13),Z=1+.082*(1-go(t/.49))+.17*u
   g.save();g.translate(540,897);g.scale(Z,Z);g.translate(-540+51*u,-956-u*88)
   g.drawImage(pic,0,0,1080,1920)
   if(f>130){
     const c=go((f-131)/18),x=m[1]+525*(1-c),y=m[2]+98*(1-c)
     if(f>=149)tap(x,y,(f-149)/30)
     pointer(x,y,.82-.19*e(-(((f-149)/2)**2)))
   }
   g.restore()
   rect(0,0,1080,431,tint(0,427,'#031e36','#03182b','#03182bb0','#041b2f00'))
   rect(0,1610,1080,347,tint(1610,1740,'#05192700','#021322'))
   space(524,259,.91+.09*spring((f-108)/12),-.021,()=>hero('它做了款音乐游戏',0,0,88,Y,930))
   flash(t,.86);zoomLines(524,1060,.62*(1-go(t/.26))+u*.69)
  }else{
   const u=sm((f-181)/8),snap=sm((f-221)/7),click=go((f-163)/13)
   const zoom=1.11-.087*u+.033*snap
   g.save();g.translate(540,971);g.scale(zoom,zoom);g.translate(-540-27*(1-u),-960-u*65+snap*86)
   g.drawImage(pic,0,0,W,H)
   if(f<184){
    const x=m[3]-255*(1-click),y=m[4]+560*(1-click)
    if(f>=176)tap(x,y,(f-176)/30)
    pointer(x,y,1-.24*e(-(((f-176)/2)**2)))
   }else if(f>188&&f<227){
    const x=m[7]+172*(1-go((f-188)/6)),y=m[8]+40+126*(1-go((f-188)/6))
    if(f>=212)tap(x,y,(f-212)/30)
    pointer(x,y,.77)
   }
   g.restore()
   rect(0,0,W,395,tint(0,390,'#021631','#001932c9','#00172b00'))
   rect(0,1560,W,390,tint(1560,1720,'#02152a00','#03152a'))
   if(f<184)hero('点一下水母',509,242,89,F)
   else if(f<216){hero('调准频率',514,258,97,Y)}
   else{space(510,265,.88+.12*spring((f-216)/10),-.027,()=>hero('水母变成玻璃琴',0,0,101,'#ffcaeb',932))}
   flash((f-162)/30,.49,'#83fff8')
   if(f>=216&&f<228)burst(782,627,(f-216)/30,'#ffcff8',.74)
   if(f>=228){burst(775,551,(f-228)/30,'#ffc4e5',.76);if(f<238)flash((f-228)/30,.11)}
   if(f>245)zoomLines(658,667,(f-245)/9)
  }
 }
 function montage(f){
  const a=[252,288,324,342,360,378],n=a.findIndex(a=>a>f)-1,id=[3,4,1,2,5][n]
  const t=(f-a[n])/30,p=t*30/(a[n+1]-a[n]),k=1-go(p*2.7),u=sm((p-.77)/.24)
  const tone=tracks[id].c
  bg(id>>1,1.12+p*.12, [0,.63,.46,.3,.69,.725][id],.4,.34)
  shade(.6,.74);specks(T,1.2)
  const yy=872+22*sin(T*4)
  glow(520,yy,802,'#051931',.64)
  g.save();g.translate(520,yy)
  for(let j=0;j<3;j++){
    let r=336+68*j-(-2+2*cos(6*t))
    g.save();g.rotate((j%2?-1:1)*(.62*t+j*1.91))
    g.setLineDash([6,21,3,17]);disk(0,0,r,null,tone+'8c',2.4)
    g.restore()
  }
  for(let j=0;j<84;j++){
    const m=levels[(Math.round(T*120)+j)%levels.length],v=j*tau/84+.34*T
    const r=364+2*sin(7*t),R=r+7+m*(23+104*sin(6*v+2*T)**2)
    line(cos(v)*r,sin(v)*r,cos(v)*R,sin(v)*R,tone+'ac',5)
  }
  g.restore()
  musicSrc(id,520,yy,(274+21*p)*(1+.44*k+.16*u),t*1.38+7)
  burst(520,yy,t,tone,1.06)
  zoomLines(520,yy,k*.75+u*.58)
  const name=['','星砂贝','云翼鳐','鱼群','提灯鱼','信标'][id]
  type('0'+(n+2)+'   /   06',521,234,43,tone,{f:MONO,weight:700,ls:4})
  hero(name,517,371,101,F)
  space(518,1386,1+.19*k,-.043,()=>hero(tracks[id].role,0,0,133,tone,911))
  wave(290,1546,462,82,tone,42)
 }
 function gridShot(f,img){
  const a=f-378,t=a/30,p=t/2.4,z=1.00+.019*t+.04*e(-t*9)
  bg(2,1.07,.78,.5,.27);shade(.31,.71);specks(T,1.36)
  g.save();g.translate(536,975);g.rotate(-.036+.036*go(t*1.3));g.scale(z,z)
  g.shadowBlur=46;g.shadowColor='#001127ed';g.shadowOffsetY=30
  g.beginPath();g.roundRect(-487,-395,974,790,46);g.fillStyle='#092637';g.fill()
  g.clip();g.drawImage(img,35,534,1010,736,-487,-395,974,790);g.restore()
  space(520,298,.87+.13*spring(t*2.6),-.03,()=>{
    hero('6 种声音',0,0,116,Y)
    hero('叠在一起',0,130,105,F)
  })
  const step=(Math.floor(a/9)+8)%16
  wave(200,1509,650,134,U,67)
  if(t<.17)flash(t,.43)
  zoomLines(520,982,.48*sm((t-1.62)/.81))
  for(let j=0;j<8;j++){
    const q=f-(423+j*3)
    if(q>=0&&q<10)fade((1-q/10)*.18,()=>rect(0,0,W,H,tint(0,H,'#a1ece200','#5de0d6','#a2fdff00')))
  }
 }
 function listen(f){
  const t=(f-450)/30
  rect(0,0,W,H,'#031322')
  g.save();g.translate(526,904)
  for(let k=0;k<3;k++)disk(0,0,286+90*k+42*t,null,'#6effda36',2)
  const a=go(t*4)
  for(let j=0;j<10;j++)line(j*12-60,-233,j*12-60,-212-52*abs(sin(j*.7+t*13)),U,6)
  hero('听。',61,0,218,F)
  g.restore()
  flash(t,.19,U)
  if(f>462)zoomLines(530,903,(f-462)/6)
 }
 function orbits(t,back,x,y,R){
   for(let i=0;i<6;i++){
    const r=i*pi/3+t*.88+.4,near=sin(r)
    if((near<0)!==back)continue
    const a=tracks[i],size=1.03+.295*near
    const p=x+R*cos(r),v=y+sin(r)*230-.32*R*cos(r)
    g.save();g.translate(p,v)
    g.globalAlpha=.80+.20*near
    glow(0,0,150*size,a.c,.83)
    g.scale(1.85*size,1.85*size);creatures[i](T+i);g.restore()
   }
 }
 function song(f){
   const first=f<540,t=(f-(first?468:540))/30,enter=1-go(t/.48),v=sm((t-2.11)/.31),impact=e(-((t+.003)%.60)*10)
   if(first)bg('art',1.17-.14*go(t/2)+.13*enter,.5,.16,.17)
   else bg(1,1.02+.04*t,.84-.126*t,.39,.08)
   shade(.46,.8);specks(T,1.32)
   const x=first?515+37*sin(1.69*t):325+124*t,y=first?925-27*sin(t*3.2):1011+36*cos(t*3)
   if(first){
    const orbitR=381+17*sin(t*2.4)
    g.save();g.translate(x,y);g.rotate(-.34)
    for(let k=0;k<2;k++)disk(0,0,orbitR+k*12,null,k?'#ffeeae45':'#fffac89e',k?2:3,224+k*7)
    g.restore()
    orbits(t,true,x,y,orbitR)
    submarine(x,y,566+112*enter+14*impact,.066*sin(5*t)-.048,f===492||f===493)
    orbits(t,false,x,y,orbitR)
    burst(532,920,t,'#77eaff',1.51,true)
    burst(430,770,t-.62,'#ffd774',.67)
    burst(691,1132,t-1.21,'#ffa6da',.75)
    burst(311,926,t-1.82,'#fff9a0',.71)
    zoomLines(530,y,enter+impact*.23)
    space(518,329,.85+.15*spring(t/.37),-.04,()=>{
      hero('连这首歌',0,0,93,F)
      hero('也是 AI 写的',0,133,105,Y)
    })
    wave(99,1460,829,156,'#fff3c9',73)
   }else{
    for(let j=0;j<42;j++){
      const [a,b,r,s]=dust[j]
      const xx=((a+T*.19*(.45+s))%1)*1400-160
      const yy=749+r*197+67*sin(xx*.005+2*T)
      fish(xx,yy,12+9*b,r,.14*cos(xx*.008+T),'#86cdf697',true)
    }
    submarine(x,y,535-69*t,-.114+.072*sin(t*3),false)
    glow(528,1408,579,'#041633',.60)
    type('给夜航者的歌',517,1335,91,F,{f:TITLE,ls:6,stroke:4,shadow:12})
    wave(243,1474,549,147,C,66)
    const d=2*t
    for(let j=0;j<4;j++)glint(100+219*j+32*sin(d+j),1200+54*cos(d+2*j),14+6*sin(t+j),.19,Y)
   }
   flash(t,first?.79:.43,'#eaffee')
   if(!first)zoomLines(530,920,v*.58)
 }
 function easter(f){
   const i=Math.floor((f-612)/36),t=(f-612-i*36)/30,p=t/1.2,k=go(p*2.8)
   const co=[Y,'#ffde72','#ffca50'][i]
   bg(i,1.015+.089*t,[.66,.745,.76][i],1-p,.064)
   shade(.49,.75);specks(T,2)
   const x=497+88*sin(p*2.3+i*.43)
   submarine(x,764+132*p,600-89*i+54*(1-k),.136+.033*sin(t*5),false)
   for(let j=0;j<10;j++){
    const yy=((j*163+1460-490*p)%1630)+146
    line(62,yy,j%4===0?141:103,yy,'#deffff91',j%4===0?5:3.1)
   }
   glow(520,1258,582,'#04172f',.73)
   hero('它把 17 藏进了海里',524,311,85,F,942)
   space(521,1175,.85+.15*spring((t+.036)*2.7),-.025,()=>{
    let count=['17','317','1717'][i]
    const fs=i===2?260:283
    g.font=font(fs,NUM)
    let w=g.measureText(count).width
    const offset=-w*.5-42
    type(count,offset,0,fs,co,{f:NUM,align:'left',stroke:11,shadow:20})
    type('m',w*.5-11,57,126,F,{f:NUM,align:'left',stroke:9,shadow:15})
   })
   type(zones[i],520,1420,59,F,{ls:14,f:TITLE,weight:800,shadow:21,stroke:4})
   burst(x,842,t,'#9effef',.98)
   zoomLines(527,925,.78*(1-k))
 }
 function cta(f){
   const t=(f-720)/30,p=t/3,exit=sm((p-.87)/.14)
   bg('art',1.12-.11*p+.086*exit,.48,.22,.034);specks(T,1.15);shade(.18,.85)
   glow(517,1240,712,'#031933',.71)
   const x=454+90*t/3,y=772+31*cos(t*2.4)
   submarine(x,y,746-53*cos(t*2.44),-.095+.074*sin(t*2.1),[738,739,775,776].includes(f))
   burst(x,y,t,'#98fff1',1.3,true)
   zoomLines(531,826,exit)
   space(522,1144,.92+.08*spring(t/.39),-.034,()=>{
    hero('下一期',-8,0,79,F)
    hero('让 AI 做什么？',16,137,110,Y,957)
   })
   if(t>.47)space(508,1483,spring((t-.47)*2.1),-.01,()=>{
    rect(-216,-56,432,112,yell,58)
    type('评论区出题',0,0,55,K,{weight:900,ls:4})
   })
   sig();flash(t,.41)
 }
 async function out(f,take,full){
  cover=f<0;frameId=f;T=f>=0?f/30:.67;g.setTransform(1,0,0,1,0,0)
  g.fillStyle=K;g.fillRect(0,0,W,H);g.globalAlpha=1;g.lineCap='round';g.lineJoin='round';g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
  if(take)await asset('take',take)
  if(f<54)titleCard(cover?20:f)
  else if(f<108)openLine(f)
  else if(f<252)action(f,imgs.take)
  else if(f<378)montage(f)
  else if(f<450)gridShot(f,imgs.take)
  else if(f<468)listen(f)
  else if(f<612)song(f)
  else if(f<720)easter(f)
  else cta(f)
  if(f>=0&&[53,54,55,106,107,108,160,161,162,250,251,252,376,377,449,467,539,611,647,683,719].includes(f)){
    cg.drawImage(c,0,0);g.save();g.globalAlpha=.56
    for(let j=0;j<10;j++){
     let x=(dust[j][0]-.5)*80,y=(f*37+j*303)%1920,h=j%3===0?54:15
     g.drawImage(capture,0,y,1080,h,x,y,1080,h)
    }
    g.restore()
  }
  if(!full){sg.drawImage(c,0,0,315,560);return small.toDataURL('image/jpeg',.93).split(',')[1]}
  return c.toDataURL('image/jpeg',cover?.98:.965).split(',')[1]
 }
 return {load,asset,out,dim:()=>[W,H,imgs.art.width,imgs.hull.width]}
})();0
