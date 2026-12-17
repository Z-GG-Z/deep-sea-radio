const boat=$('boat')
let pixel=1,rad=50,bgX=0,bgY=0,lastTime=0,tilt=0,spd=0,focusZoom=0,wasNear=-1
let centerX=.5,centerY=.5
function resize(){
 W=innerWidth;H=innerHeight;portrait=matchMedia('(max-aspect-ratio:4/5),(max-width:680px) and (orientation:portrait)').matches
 pixel=Math.min(devicePixelRatio||1,2,Math.sqrt(3900000/(W*H)))
 canvas.width=W*pixel;canvas.height=H*pixel;g.setTransform(pixel,0,0,pixel,0,0)
 g.lineCap='round';g.lineJoin='round'
 const front=mode==='home'||mode==='radio'
 boatSize=front?(portrait?Math.min(W*.57,H*.315):Math.min(W*.251,H*.475)):
   portrait?Math.min(W*.31,H*.194):clamp(Math.min(H*.217,W*.144),78,256)
 rad=front?50:portrait?Math.min(W*.107,H*.085):clamp(Math.min(H*.073,W*.054),29,100)
 boat.style.width=boatSize+'px'
 trail.length=0
 for(const o of drawObjects)o.b.style.setProperty('--w',rad*2.1+'px')
}
window.addEventListener('resize',resize)
function axis(a,b,c,d){return Number(keys.has(b)||keys.has(d))-Number(keys.has(a)||keys.has(c))}
function alignDial(dt){
 const direction=axis('ArrowLeft','ArrowRight','KeyA','KeyD')
 if(direction){
  $('tuner').value=+$('tuner').value+direction*Math.max(1,Math.round(dt*374));updateDial()
 }
 const v=+$('tuner').value/1000
 locked=Math.abs(v-tracks[tuning].tune)<.06?locked+dt:0
 $('progress').style.width=clamp(locked*181.82,0,100)+'%'
 if(locked>=.55)receive()
}
function moveShip(dt){
 const edge=boatSize*.493/W,roof=Math.max(.14,(portrait?90:73)/H),floor=portrait?.735:Math.min(.826,1-69/H)
 const max=Math.min(515,Math.max(212,Math.hypot(W,H)*.273))
 let a=axis('ArrowLeft','ArrowRight','KeyA','KeyD'),b=axis('ArrowUp','ArrowDown','KeyW','KeyS')
 const force=Math.hypot(a,b),go=target?.obj
 if(force){a*=max/force;b*=max/force}
 if(target){
  let x=target.x,y=target.y
  if(go){
   const separation=boatSize*.49+rad*1.19
   x=go.x+(go.x>.5?-1:1)*separation/W;y=go.y+.052
  }
  let dx=(clamp(x,edge,1-edge)-sub.x)*W,dy=(clamp(y,roof,floor)-sub.y)*H
  const distance=Math.hypot(dx,dy)
  if(distance<(go?Math.max(13,rad*.49):6)){
   target=null
   if(go){wasNear=go.id;sub.face=go.x>sub.x?1:-1;sub.vx=sub.vy=0;tune(go.id);return}
  }else{
   const f=Math.min(4.7,max/distance);a=dx*f;b=dy*f
  }
 }
 const fit=1-Math.exp(-dt*8.8)
 sub.vx+=(a-sub.vx)*fit;sub.vy+=(b-sub.vy)*fit
 if(Math.abs(sub.vx)>26)sub.face=Math.sign(sub.vx)
 sub.x=clamp(sub.x+sub.vx*dt/W,edge,1-edge);sub.y=clamp(sub.y+sub.vy*dt/H,roof,floor)
 if((sub.x===edge&&sub.vx<0)||(sub.x===1-edge&&sub.vx>0))sub.vx=0
 if((sub.y===roof&&sub.vy<0)||(sub.y===floor&&sub.vy>0))sub.vy=0
 spd=clamp(Math.hypot(sub.vx,sub.vy)/max,0,1)
 if(!go)for(const o of drawObjects){
  if(state.found[o.id])continue
  const d=Math.hypot((o.x-sub.x)*W,(o.y-sub.y)*H)
  if(wasNear===o.id&&d>rad+boatSize*.55)wasNear=-1
  if(d<rad*.75+boatSize*.32&&wasNear!==o.id&&(force||target||spd>.05)){
   wasNear=o.id;sub.face=o.x>sub.x?1:-1;sub.vx=sub.vy=0;tune(o.id);return
  }
 }
}
function drawFX(t){
 const length=Math.hypot(W,H)
 ring=ring.filter(r=>runTime-r.time<2)
 for(const r of ring){
  const u=(runTime-r.time)*.63
  if(u>=1||u<=0)continue
  const d=(1-(1-u)**1.6)*length*.81
  g.globalAlpha=(1-u)**2*.73
  const gradient=g.createRadialGradient(r.x,r.y,d*.74,r.x,r.y,d)
  gradient.addColorStop(0,'#72ffda00');gradient.addColorStop(1,'#72ffda30')
  disk(r.x,r.y,d,gradient,'#9effeb',1.6)
  disk(r.x,r.y,d*.96,null,'#bcfffa70',1);g.globalAlpha=1
 }
 if(target&&!target.obj){
  const a=(runTime-target.time)*2.6
  if(a<1){g.globalAlpha=1-a;disk(target.x*W,target.y*H,6+26*a,null,'#e2fffa',1.7);g.globalAlpha=1}
 }
 spark=spark.filter(s=>runTime-s.t<1.6)
 for(const s of spark){
  const a=runTime-s.t,h=1-Math.exp(-3*a),x=s.x+h*s.vx,y=s.y+h*s.vy-28*a
  g.globalAlpha=Math.max(0,1-a/1.6);glow(x,y,8,s.c,.79);disk(x,y,1.85,s.c)
 }
 g.globalAlpha=1
}
function frame(ms){
 const dt=lastTime?clamp((ms-lastTime)/1000,0,.088):.016
 lastTime=ms;runTime+=dt
 const t=reduce?0:runTime,front=mode==='home',air=mode==='radio'
 if(air)updateShow()
 uiTick()
 for(const o of drawObjects){
  const a=tracks[o.id],id=o.id
  let x=portrait?[.715,.26,.71,.26,.27,.72][id]:a.x,
      y=portrait?[.28,.596,.535,.273,.292,.595][id]:a.y
  o.x=x+(.51+.49*cos(2*id))*sin(.59*t+id)*.016
  o.y=y+(id===1?.004:.017)*sin(1.07*t+id*4)
 }
 if(mode==='play'&&!dialog)moveShip(dt);else spd*=Math.exp(-8*dt)
 if(mode==='tune'&&!dialog)alignDial(dt)
 const focus=mode==='tune',selected=drawObjects.find(o=>o.id===tuning)
 const r=1-Math.exp(-dt*6.3)
 focusZoom+=((focus?1:0)-focusZoom)*(reduce?1:r)
 if(!focus&&focusZoom<.006)focusZoom=0
 if(engineGain){
  const hum=mode==='play'&&!dialog?.044*spd:0
  if(Math.abs(engineGain.gain.value-hum)>.0005)engineGain.gain.setTargetAtTime(hum,ac.currentTime,.046)
  if(spd>.01)engine.frequency.setTargetAtTime(56+spd*32,ac.currentTime,.035)
 }
 if(front){sub.x=portrait?.49:.686;sub.y=portrait?.298:.473;sub.face=1;sub.vx=sub.vy=0}
 if(air){
  sub.x=(portrait?.5:.71)+(reduce?0:.037)*sin(showTime*.17)
  sub.y=(portrait?.282:.47)+(reduce?0:.047)*cos(showTime*.22)
  sub.face=1
 }
 const z=focusZoom
 const targetX=front?tx:(sub.x-.5),targetY=front?ty:(sub.y-.5)
 bgX+=(-targetX*.024*W-bgX)*.043;bgY+=(-targetY*.029*H-bgY)*.043
 if(!reduce)for(const idx of air?[0,1,2]:[Math.max(0,scene)])$('sea'+idx).style.transform='translate('+bgX+'px,'+bgY+'px) scale('+(1+.056*z)+')'
 g.clearRect(0,0,W,H);atmosphere(t)
 if(focus){centerY=clamp((H-$('tuning').offsetHeight-H*.05)*.53,H*.202,H*.403)/H;centerX=selected.x>.5?.624:.376}
 const sign=centerX>.5?1:-1
 if(z>0){g.fillStyle='rgba(0,14,33,'+(.31*z)+')';g.fillRect(0,0,W,H)}
 drawFX(t)
 for(const o of drawObjects){
  const isSelected=o.id===tuning
  o.px=o.x*W;o.py=o.y*H
  const show=!state.found[o.id]&&(labelTime>runTime||target?.obj===o)
  o.b.classList.toggle('show',show)
  o.b.style.transform='translate('+(o.px-rad*1.05)+'px,'+(o.py-rad*1.05)+'px)'
  if(isSelected){
   const x=portrait?(.5+.227*sign):(.5+sign*clamp((boatSize*.7+rad*.8)/W,.114,.202))
   drawSource(o,t,o.px*(1-z)+W*x*z,o.py*(1-z)+(H*centerY+4*sin(t))*z,rad*(1+.36*z))
  }else{
   g.globalAlpha=1-.85*z;drawSource(o,t,o.px,o.py,rad);g.globalAlpha=1
  }
 }
 const sz=boatSize*(1+z*.17)
 const facing=focus?sign:sub.face
 const xx=portrait?.5-.22*sign:.5-sign*clamp((boatSize*.47+rad*.9)/W,.105,.187)
 const x=W*(sub.x*(1-z)+xx*z)+(!reduce&&front?sin(.58*t)*6+tx*11:0),y=H*(sub.y*(1-z)+centerY*z)+(reduce?0:sin(1.4*t)*sz*.024+cos(.61*t)*sz*.013)
 const aim=front?-.056+.037*sin(t*.82):.023*sin(1.08*t)+clamp(sub.vy*.0012,-.31,.31)*facing
 tilt+=((reduce?0:aim)-tilt)*r
 boat.style.transform='translate('+(x-boatSize/2)+'px,'+(y-boatSize*115/380)+'px) rotate('+tilt+'rad) scale('+facing*(1+z*.17)+','+(1+z*.17)+')'
 $('number').style.transform=facing<0?'scaleX(-1)':''
 light(x,y,sz,tilt,facing,t);bubbles(dt,x,y,tilt,sz,facing,spd)
 requestAnimationFrame(frame)
}
home();requestAnimationFrame(frame)
