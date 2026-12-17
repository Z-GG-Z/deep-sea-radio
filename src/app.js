const $=id=>document.getElementById(id),All=s=>Array.from(document.querySelectorAll(s)),clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const icons={
 dive:'M5 5l7 7 7-7M5 12l7 7 7-7',
 chev:'M5 9l7 7 7-7',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
 phones:'M3 15v-3a9 9 0 1 1 18 0v3M3 13q6-3 6 1v5q0 3-6 1zM21 13q-6-3-6 1v5q0 3 6 1z',
 waves:'M2 8q2.5-3 5 0t5 0 5 0 5 0M2 13q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0',
 mix:'M4 8v8M8 4v16M12 9v6M16 5v14M20 8v8',
 volume:'M11 4L5.5 9H2v6h3.5l5.5 5zM15 8.5q3 3.5 0 7M18 5q6.8 7 0 14',
 silent:'M11 4L5.5 9H2v6h3.5l5.5 5zM16 9l6 6m0-6l-6 6',
 full:'M9 4H4v5M15 4h5v5M9 20H4v-5m11 5h5v-5',
 mini:'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5',
 sonar:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l8-8M11 12a1 1 0 1 1 2 0 1 1 0 0 1-2 0',
 help:'M3 12a9 9 0 1 1 18 0 9 9 0 1 1-18 0M9.2 9c0-3 5.6-3.3 5.6 0 0 2.8-3 2-3 5M12 17h.01',
 x:'M6 6l12 12M18 6 6 18',play:'M7 4L20 12 7 20Z',pause:'M8 5v14M16 5v14',
 save:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 dice:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3M8 8h.2M12 12h.2M16 16h.2',
 reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
 radio:'M12 14v7m-4 0h8M8 7q-3 4 0 8M16 7q3 4 0 8M5 4q-6 7 0 14M19 4q6 7 0 14M10 11a2 2 0 1 1 4 0 2 2 0 1 1-4 0',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',
 cursor:'M4 3l16 8-7 2-2 7z',
 check:'M4 12l5 5L20 6',
 next:'M4 12h15m-6-6 6 6-6 6',
 jelly:'M3 12C3 0 21 0 21 12Q18 15 15 12Q12 15 9 12Q6 15 3 12ZM7 15c2 1-2 3 0 5M12 15q-1 3 0 6M17 15q-2 2 0 5',
 shell:'M9 20 2 11Q1 7 6 7q0-4 4-3 2-3 4 0 4-1 4 3 5 0 4 4l-7 9zM6 7l4 9M18 7l-4 9M12 7v9',
 ray:'M10 7Q4 7 2 3q0 11 10 12Q22 14 22 3q-2 4-8 4M12 15q2 4-2 7M10 7 9 4M14 7l1-3',
 fish:'M2 9Q10-1 17 8l5-3v8l-5-3Q10 17 2 9ZM5 18Q10 14 14 18L17 16v5l-3-2Q10 23 5 18Z',
 lamp:'M3 15Q8 5 17 12l5-3v10l-5-3Q8 23 3 15ZM12 10Q11 2 5 5M3 5h1M8 14h.1',
 dial:'M3 14H21M6 11v6m4-8v8m4-6v6m4-6v6M14 4v4',
 home:'M3 10 12 3 21 10V21H3Z M10 21v-7h4v7'
}
function glyph(i){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'}
const icon=i=>'<i>'+glyph(i)+'</i>'
All('[data-i]').forEach(e=>e.innerHTML=glyph(e.dataset.i))
const zones=['珊瑚浅湾','鲸歌回廊','沉眠电台'], depths=[17,317,1717]
const tracks=[
 ['月光水母','玻璃琴','jelly','#ffb9e1',.71,.67,.35,'水母亮了一下，像有人在远处按下第一个琴键。'],
 ['星砂贝','电钢琴','shell','#ffdc92',.24,.32,.61,'贝壳里有两片海，一片涨潮，一片退潮。'],
 ['云翼鳐','合声','ray','#8df5ff',.43,.73,.52,'它把翅膀铺开，托住鲸落下来的长音。'],
 ['银梭鱼群','沙锤','fish','#c8b3ff',.84,.28,.39,'一千条小鱼，在同一秒钟转了个弯。'],
 ['提灯鱼','低音','lamp','#9ff5b0',.32,.31,.36,'灯一明一暗。原来海底也有心跳。'],
 ['漂流信标','鼓机','radio','#ff946b',.64,.7,.56,'它还在敲着十七年前的节拍。']
].map(([name,role,ico,c,tune,x,y,note])=>({name,role,ico,c,tune,x,y,note}))
const storage='searadio-channel17-v1'
function blank(){return {found:Array(6).fill(false),on:Array(6).fill(true),pat:Music.pattern(),bpm:82,area:0,end:false}}
let state=blank(),canSave=true,muted=false
try{
 const s=JSON.parse(localStorage.getItem(storage))
 if(s&&[s.on,s.found,s.pat].every(a=>a.length===6)&&s.pat.every(a=>a.length===16)&&[0,1,2].includes(s.area)&&s.bpm>=60&&s.bpm<=112){state=s;muted=!!s.mute}
}catch(e){canSave=false}
function save(){state.mute=muted;try{localStorage.setItem(storage,JSON.stringify(state));canSave=true}catch(e){canSave=false}}
let scene=-1,mode='home',dialog='',tuning=-1,locked=0,paused=false,tx=0,ty=0
let W=innerWidth,H=innerHeight,portrait=false,boatSize=0,runTime=0
let sub={x:.43,y:.45,vx:0,vy:0,face:1},target=null,keys=new Set(),drawObjects=[],ring=[],spark=[],labelTime=0
const found=()=>state.found.filter(Boolean).length,completed=i=>state.found[2*i]&&state.found[2*i+1],unlocked=i=>i===0||completed(i-1)
const active=()=>state.found.map((v,i)=>v&&state.on[i])
// Live sound. Web Audio starts only on a user gesture.
let ac,master,send,bed,seaLevel,tone,toneLevel,engine,engineGain,lastStep=-1,nextStep=0,num=0
const buffers=new Map(),deferred=[]
function volume(){
 $('sound').innerHTML=icon(muted?'silent':'volume')
 $('sound').title=muted?'打开声音':'静音';$('sound').setAttribute('aria-label',$('sound').title)
 if(ac)master.gain.setTargetAtTime(muted?0:.86,ac.currentTime,.035)
}
function audioStart(){
 if(ac){if(ac.state==='suspended'&&!document.hidden)ac.resume().catch(()=>{});return}
 try{
 ac=new (window.AudioContext||window.webkitAudioContext)()
 master=ac.createGain();master.gain.value=muted?0:.86
 const comp=ac.createDynamicsCompressor();comp.threshold.value=-12;comp.ratio.value=4;comp.attack.value=.006;master.connect(comp);comp.connect(ac.destination)
 send=ac.createGain();send.connect(master)
 const echo=ac.createDelay(2),wet=ac.createGain(),lp=ac.createBiquadFilter()
 echo.delayTime.value=45/state.bpm;wet.gain.value=.235;lp.frequency.value=2300;send.connect(echo);echo.connect(lp);lp.connect(wet);wet.connect(echo);wet.connect(master);send.echo=echo
 const con=ac.createConvolver(),ir=ac.createBuffer(2,ac.sampleRate*3,ac.sampleRate),rnd=Music.random(63)
 for(let j=0;j<2;j++){let a=ir.getChannelData(j),low=0;for(let t=0;t<a.length;t++){low+=.4*(rnd()*2-1-low);a[t]=low*(1-t/a.length)**4}}
 con.buffer=ir;const room=ac.createGain();room.gain.value=.26;send.connect(con);con.connect(room);room.connect(master)
 const ocean=ac.createBuffer(2,Music.rate*12,Music.rate)
 for(let j=0;j<2;j++)ocean.copyToChannel(Music.ocean(ocean.length,17+j*3),j)
 bed=ac.createBufferSource();bed.buffer=ocean;bed.loop=true;seaLevel=ac.createGain();bed.connect(seaLevel);seaLevel.connect(master);bed.start()
 function osc(){const o=ac.createOscillator(),g=ac.createGain();g.gain.value=0;o.connect(g);g.connect(master);o.start();return [o,g]}
 ;[tone,toneLevel]=osc();[engine,engineGain]=osc();engine.frequency.value=67
 nextStep=ac.currentTime+.08;setInterval(clockMusic,30)
 }catch(e){console.warn('Web Audio',e.message);if(send){nextStep=ac.currentTime+.08;setInterval(clockMusic,30)}else{notify('当前浏览器无法播放声音，仍可静音探索')}}
}
function play(i,n,g,x=0,d=0){
 if(!ac||!send||muted)return
 const key=i*256+n
 if(!buffers.has(key)){
   const a=Music.voice(i,n),b=ac.createBuffer(1,a.length,Music.rate);b.copyToChannel(a,0);buffers.set(key,b)
 }
 const s=ac.createBufferSource(),a=ac.createGain(),p=ac.createStereoPanner()
 s.buffer=buffers.get(key);a.gain.value=g;p.pan.value=x;s.connect(a);a.connect(p);p.connect(send);s.start(ac.currentTime+Math.max(0,d))
}
function clockMusic(){
 if(!ac||document.hidden)return
 if(nextStep<ac.currentTime-.18)nextStep=ac.currentTime+.03
 while(nextStep<ac.currentTime+.13){
  const d=nextStep-ac.currentTime,sec=30/state.bpm
  if(mode!=='home'&&mode!=='radio'&&!paused&&found()){
   const tick=num++%64
   Music.step(tick,sec,state.pat,active(),(i,n,g,x,s)=>play(i,n,g*(tuning>=0?.5:1),x,d+s))
   deferred.push([nextStep,tick%16])
  }
  nextStep+=sec
 }
}
function uiTick(){
 while(ac&&deferred.length&&ac.currentTime>=deferred[0][0]){
  lastStep=deferred.shift()[1]
  if(dialog==='editor'){
   All('.now').forEach(e=>e.classList.remove('now'))
   All('[data-col="'+lastStep+'"]').forEach(e=>e.classList.add('now'))
  }
  if(mode==='play'&&!paused)active().forEach((a,i)=>{
   const b=$('slot'+i)
   if(b&&a&&state.pat[i][lastStep]){b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),175)}
  })
 }
}
function pluck(i,g=.17){
 const n=[76,61,57,1,38,0][i];play(i,n,g)
 if(i===2)play(2,64,g*.65,.23,.05)
}
function hush(){if(toneLevel)toneLevel.gain.setTargetAtTime(0,ac.currentTime,.03)}
function blip(){play(7,75,.084)}
function callSonar(){
 if(mode!=='play'||dialog)return
 const t=runTime
 if(t-(ring.at(-1)?.time??-10)<.64)return
 ring.push({x:sub.x*W,y:sub.y*H,time:t});play(6,81,.186);labelTime=t+4.8
 drawObjects.forEach(o=>{if(!state.found[o.id])play(7,74+o.id,.115,o.x-.5,Math.hypot(o.x-sub.x,o.y-sub.y)*.9+.1)})
}
let toastId
function notify(s,ms=2600){
 clearTimeout(toastId);$('toast').innerHTML=s;$('toast').hidden=false
 toastId=setTimeout(()=>$('toast').hidden=true,ms)
}
function hideToast(){clearTimeout(toastId);$('toast').hidden=true}
function home(){
 closeDialog();tuning=-1;hush();mode='home';scene=-1;target=null;num=0;drawObjects=[];ring=[];spark=[];keys.clear();hideToast()
 document.body.className='home'
 for(let i=0;i<3;i++)$('sea'+i).style.opacity=i===0?'1':'0'
 ;['hero','homeFoot'].forEach(id=>$(id).hidden=false)
 ;['help','location','mix','objects','hud','tuning'].forEach(id=>$(id).hidden=true)
 $('start').querySelector('span').textContent=found()||state.area?'继续航行':'开始下潜'
 $('brand').tabIndex=-1;$('brand').disabled=true;$('brand').removeAttribute('title')
 $('intro').innerHTML=state.end?'十七号电台已恢复广播。<br>回来听听，今晚的海是什么声音。':'十七年前，海底的电台停止了广播。<br>驾驶「浮游号」，用六种声音唤醒它。'
 sub.face=1;resize()
}
function enter(i,fade=true){
 closeDialog();hideToast();keys.clear();ring=[];target=null;drawObjects=[]
 const origin=scene<0?0:depths[scene]
 mode='travel';wasNear=-1;scene=i;state.area=i;save();paused=false
 document.body.className='';$('brand').disabled=false;$('brand').tabIndex=0;$('brand').title='返回标题画面'
 for(let id of ['hero','homeFoot','hud','objects','tuning','nav'])$(id).hidden=true
 $('destination').textContent=zones[i];$('counter').textContent=origin+' m'
 const len=reduce?.35:fade?1.9:1.1
 play(6,76,.172);for(let j=0;j<6;j++)play(7,61+j*2,.064,-.34+j*.1,.16+j*.096)
 let started=performance.now(),switched=false
 function transition(now){
  const v=clamp((now-started)/1000/len,0,1)
  $('dive').style.opacity=String(Math.min(1,v*3.7,(1-v)*3.5))
  $('counter').textContent=Math.round(origin+(depths[i]-origin)*(.5-.5*Math.cos(Math.PI*v)))+' m'
  if(v>=.39&&!switched){
   switched=true;sub={x:.48,y:.48,vx:0,vy:0,face:1}
   for(let k=0;k<3;k++)$('sea'+k).style.opacity=k===i?'1':'0'
   setupObjects();resize()
  }
  if(v<1){requestAnimationFrame(transition);return}
  mode='play';$('nav').hidden=false;$('location').hidden=$('help').hidden=$('mix').hidden=false
  $('hud').hidden=$('objects').hidden=false;refreshHud();callSonar()
  if(i===1)play(8,45,.12,-.27,.5)
  if(!canSave)notify('浏览器未允许本地存档，本次航行仍可继续')
 }
 requestAnimationFrame(transition)
}
function setupObjects(){
 $('objects').innerHTML=''
 drawObjects=tracks.slice(scene*2,scene*2+2).map((a,j)=>{
  const id=scene*2+j,b=document.createElement('button')
  b.className='obj';b.style.setProperty('--c',a.c);b.id='obj'+id
  b.onclick=()=>approach(id);$('objects').append(b)
  return {id,b,x:a.x,y:a.y,px:a.x*W,py:a.y*H}
 })
}
function refreshHud(){
 $('depth').textContent=depths[scene]+' m';$('area').textContent=zones[scene]
 $('count').textContent=found()+'/6'
 $('tip').textContent=!completed(scene)?'点击发光的声源，靠近收听':scene<2?'本海域的声音已收齐':state.end?'第 17 频道已恢复':'六种声音已就位'
 $('rack').innerHTML=''
 tracks.forEach((v,i)=>{
  const b=document.createElement('button'),ok=state.found[i];b.id='slot'+i
  b.className='slot'+(ok?' lit':'');b.style.setProperty('--c',v.c)
  b.innerHTML=icon(v.ico);b.title=ok?v.name+' · '+v.role:'寻找声源 · '+zones[i>>1];b.setAttribute('aria-label',b.title)
  b.onclick=()=>{if(ok)showLog(i);else if(scene===(i>>1))approach(i);else showMap()}
  $('rack').appendChild(b)
 })
 for(const {b,id} of drawObjects){
  b.classList.toggle('got',state.found[id]);const a=tracks[id]
  b.innerHTML='<span>'+(state.found[id]?'✓ ':'')+a.name+'</span>'
  b.setAttribute('aria-label',a.name+(state.found[id]?'，已收录':'，靠近调频'))
 }
 const done=completed(scene)
 $('ping').hidden=done;$('next').hidden=!done
 if(done)$('next').innerHTML=scene===2?icon('radio')+(state.end?'收听广播':'点亮电台'):icon('dive')+'下潜至 '+depths[scene+1]+' m'
}
function approach(i){
 if(dialog||mode!=='play')return
 if(state.found[i]){target=null;showLog(i);return}
 const obj=drawObjects.find(o=>o.id===i)
 if(!obj)return
 blip();target={obj};labelTime=runTime+2
 $('tip').textContent='正在靠近'+tracks[i].name+'…'
}
function tune(i){
 mode='tune';target=null;keys.clear();tuning=i;locked=0;hideToast()
 const a=tracks[i]
 $('tuning').hidden=false;$('objects').hidden=$('hud').hidden=$('nav').hidden=true
 $('emblem').innerHTML=icon(a.ico);$('voice').textContent=a.name;$('tone').textContent='音色 · '+a.role
 $('tuning').style.setProperty('--c',a.c)
 $('tuner').value=a.tune>.5?158:825;$('band').style.left=(a.tune-.06)*100+'%'
 $('progress').style.width='0';updateDial()
 play(7,68,.12)
}
function updateDial(){
 if(tuning<0)return
 const v=+$('tuner').value/1000,error=v-tracks[tuning].tune
 $('needle').style.left='calc('+(v*100)+'% - 1.5px)'
 $('freq').innerHTML=(80+30*v).toFixed(1)+' <small>MHz</small>'
 $('dialTip').textContent=Math.abs(error)<.06?'信号清晰 · 保持片刻':'点击亮带或拖动指针，让信号对齐'
 if(ac&&tone){
  tone.frequency.setTargetAtTime(440*2**(error*1.25),ac.currentTime,.025)
  toneLevel.gain.setTargetAtTime(dialog?0:.013+.047*Math.exp(-Math.abs(error)*9),ac.currentTime,.04)
 }
}
function cancelTune(){
 mode='play';tuning=-1;locked=0;hush();keys.clear();$('tuning').hidden=true
 $('hud').hidden=$('objects').hidden=$('nav').hidden=false;refreshHud()
}
function receive(){
 const i=tuning,a=tracks[i],o=drawObjects.find(o=>o.id===i)
 state.found[i]=true;state.on[i]=true;save()
 cancelTune();pluck(i,.29)
 for(let k=0;k<3;k++)play(0,[69,73,76][k],.123,-.18+k*.17,.09+k*.135)
 for(let k=0;k<42;k++){
  const q=Math.random()*6.28,d=50+Math.random()*94
  spark.push({x:o.px,y:o.py,vx:Math.cos(q)*d,vy:Math.sin(q)*d,c:a.c,t:runTime})
 }
 notify('<strong style="--c:'+a.c+'">已收录 · '+a.name+'　'+found()+' / 6</strong><p>'+a.note+'</p>',3400)
}
let returnFocus=null
function popup(kind,html,wide=false){
 if(!dialog)returnFocus=document.activeElement
 dialog=kind;target=null;keys.clear();hideToast();hush()
 $('veil').hidden=false;$('modal').className='panel'+(wide?' wide':'');$('content').innerHTML=html;$('modal').scrollTop=0
 $('close').focus({preventScroll:true})
}
function closeDialog(){
 if(!dialog)return
 $('veil').hidden=true;dialog='';$('content').innerHTML='';returnFocus?.focus?.({preventScroll:true});returnFocus=null
 if(mode==='play')refreshHud()
}
const heading=(sub,title)=>'<div class="latin">'+sub+'</div><h2 id="dialogTitle">'+title+'</h2>'
function goHome(){closeDialog();home()}
function guide(){
 const rows=[['cursor','驾驶浮游号','点击海水自由航行，或用方向键、WASD 移动。点发光的声源，浮游号会自己靠近。'],['dial','寻找频率','按空格发出声呐。靠近后，点击刻度上的亮带，或用左右键调频，停留半秒即可收录。'],['mix','把海洋编成歌','每层收集两种声音。点击底部图标回听，在混音台改节奏、调速度。收齐后选择「完整广播」，就能导出长版。']]
 popup('guide',heading('CHANNEL 17','航行手册')+rows.map(([i,a,t])=>'<div class="entry">'+icon(i)+'<div><b>'+a+'</b><p>'+t+'</p></div></div>').join('')+
 '<button id="go" class="primary">'+icon('dive')+(mode==='home'?'登上浮游号':'继续航行')+'</button><div class="center"><button class="plain" id="credits">关于电台</button>'+(mode!=='home'?'<button class="plain" id="homeBtn">返回标题</button>':'')+(found()?'<button class="plain" id="reset">重新启航</button>':'')+'</div>')
 $('go').onclick=()=>mode==='home'?enter(state.area,false):closeDialog()
 if($('homeBtn'))$('homeBtn').onclick=goHome
 if($('reset'))$('reset').onclick=()=>{
  popup('reset',heading('NEW VOYAGE','重新启航？')+'<p>这会清除本设备上的收集进度和混音。已下载的音乐仍会保留。</p><button id="restart" class="primary">清除存档，重新启航</button><div class="center"><button class="plain" id="back">保留进度</button></div>')
  $('back').onclick=guide;$('restart').onclick=()=>{state=blank();save();goHome();enter(0,false)}
 }
 $('credits').onclick=()=>{
  popup('credits',heading('BEHIND THE RADIO','关于电台')+'<p>故事从一句「还有 17% 的额度」开始。于是有了 17 米的出发点，17 号频道，还有一只执意要去海底听歌的猫。</p><br><p>六种音色由代码合成。海里的声音是想象出来的。插画使用内置图像生成工具创作，潜水器、海洋生物与光效由 SVG 和画布绘制。</p><br><p>存档保存在当前浏览器。更换设备、移动文件或清除浏览器数据可能会失去进度。</p><details><summary>三幅海域插画的创作提示词</summary><pre id="prompts"></pre></details><button id="back" class="primary">返回手册</button>')
  $('prompts').textContent=$('artNotes').content.textContent;$('back').onclick=guide
 }
}
function showLog(i){
 const v=tracks[i];pluck(i,.25)
 popup('log',heading('SOUND 0'+(i+1)+' / 06',v.name)+'<div class="entry" style="--c:'+v.c+'"><div class="emblem">'+icon(v.ico)+'</div><div>'+v.role+'<p>'+zones[i>>1]+'　'+(80+v.tune*30).toFixed(1)+' MHz</p></div></div><p>'+v.note+'</p><button class="primary" id="hear">'+icon('volume')+'再听一次</button><div class="center"><button class="plain" id="toMix">进入混音台</button></div>')
 $('hear').onclick=()=>pluck(i,.33);$('toMix').onclick=editor
}
function showMap(){
 popup('map',heading('DIVE LOG','航行记录')+zones.map((n,i)=>'<button class="entry zone" data-zone="'+i+'" '+(!unlocked(i)?'disabled':'')+'>'+icon(!unlocked(i)?'lock':scene===i?'sonar':'waves')+'<b>'+n+'</b><small>'+depths[i]+' m</small><em>'+state.found.slice(2*i,2*i+2).filter(Boolean).length+' / 2</em></button>').join('')+'<p class="fine">收齐当前海域的两种声音，即可继续下潜。</p><button id="homeBtn" class="primary">返回标题</button>')
 All('[data-zone]').forEach(b=>b.onclick=()=>+b.dataset.zone===scene?closeDialog():enter(+b.dataset.zone))
 $('homeBtn').onclick=goHome
}
function ending(){
 state.end=true;save();paused=false;num=0
 play(6,81,.146);play(8,45,.115,.23,.55)
 popup('end','<div class="end"><div class="mark">'+icon('radio')+'</div>'+heading('ON AIR  ·  CHANNEL 17','电台亮了')+'<p>十七年后，第一首歌穿过海水。<br>很久以后，浮游号收到一封回信。</p><br><p>「这里是北边最后一座灯塔。<br>谢谢你的歌。<br>今晚，我把灯多留了一会儿。」</p><div class="fine">《给夜航者的歌》 ·  六种回声</div><button id="airBtn" class="primary">'+icon('play')+'收听完整广播</button><div class="center"><button id="compose" class="plain">'+icon('mix')+'编曲与导出</button><button class="plain" id="again">回到海里</button></div></div>')
 $('airBtn').onclick=listenToSea;$('compose').onclick=editor;$('again').onclick=closeDialog
}
function editor(){
 if(!found()){notify('先点击一个发光的声源，收下第一种声音');callSonar();return}
 popup('editor',heading('CHANNEL 17   /   '+found()+' OF 6','深海混音台')+
 '<div id="editorHead"><button class="circle" id="toggle"></button><input type="range" id="bpm" min="60" max="112" aria-label="速度"><span id="bpmText"></span><span class="fill"></span><button class="plain" id="listen"></button></div><div id="grid"></div><p id="editorInfo">点格子改节奏，点音轨图标单独静音。每 16 步循环一次，WAV 导出 8 小节。</p><div id="footEdit"><button class="plain" id="change">'+icon('dice')+'变奏</button><button class="plain" id="default">'+icon('reset')+'原曲</button><span class="fill"></span>'+(found()===6?'<button class="plain" id="radioMix">'+icon('radio')+'完整广播</button>':'')+'<button id="download" class="primary">'+icon('save')+'导出 WAV</button></div>',true)
 $('toggle').onclick=()=>{paused=!paused;if(!paused&&muted)toggleMute();updatePlay()}
 $('listen').onclick=toggleMute
 $('bpm').value=state.bpm;$('bpmText').textContent=state.bpm+' BPM'
 $('bpm').oninput=()=>{state.bpm=+$('bpm').value;$('bpmText').textContent=state.bpm+' BPM';if(send)send.echo.delayTime.setTargetAtTime(45/state.bpm,ac.currentTime,.23);save()}
 $('change').onclick=()=>{state.pat=state.pat.map((row,i)=>state.found[i]?row.map((val,j)=>j%8===0?Music.pattern()[i][j]:+(Math.random()<[.25,.33,.05,.51,.2,.25][i])):row);save();grid();blip()}
 $('default').onclick=()=>{state.pat=Music.pattern();state.on=blank().on;$('bpm').value=82;$('bpm').oninput();grid();blip()}
 if($('radioMix'))$('radioMix').onclick=listenToSea
 $('download').title='导出当前 8 小节的节奏与和弦'
 $('download').onclick=bounce;grid();updatePlay()
}
function updatePlay(){
 if(dialog!=='editor')return
 $('toggle').innerHTML=icon(paused?'play':'pause');$('toggle').title=paused?'播放':'暂停';$('toggle').setAttribute('aria-label',$('toggle').title)
 $('listen').innerHTML=icon(muted?'silent':'volume')+(muted?'打开声音':'静音')
}
function grid(){
 let s='<div></div>'
 for(let j=0;j<16;j++)s+='<span class="tickLabel" data-col="'+j+'">'+(j+1)+'</span>'
 for(let i=0;i<6;i++){
  const v=tracks[i],ok=state.found[i],sty=' style="--c:'+v.c+'" ',attr=ok?'':' disabled ',label=ok?v.name+' · '+v.role:'待收录 · '+zones[i>>1]
  s+='<button '+sty+attr+'title="'+label+'" aria-label="'+label+'" aria-pressed="'+state.on[i]+'" data-track="'+i+'" class="track '+(state.on[i]?'':'mute')+'">'+icon(ok?v.ico:'lock')+'<span>'+(ok?v.role:'未收录')+'</span></button>'
  for(let j=0;j<16;j++)s+='<button '+sty+attr+'aria-label="'+v.role+' 第'+(j+1)+'步" aria-pressed="'+!!(ok&&state.pat[i][j])+'" class="cell '+(j%8>3?'alt ':'')+(ok&&state.pat[i][j]?'on':'')+'" data-col="'+j+'" data-row="'+i+'"></button>'
 }
 $('grid').innerHTML=s
 All('.track').forEach((b,i)=>b.onclick=()=>{state.on[i]=!state.on[i];b.classList.toggle('mute',!state.on[i]);b.setAttribute('aria-pressed',state.on[i]);if(state.on[i])pluck(i);save()})
 All('.cell').forEach(b=>b.onclick=()=>{let i=+b.dataset.row,j=+b.dataset.col,v=state.pat[i][j]^=1;b.classList.toggle('on',!!v);b.setAttribute('aria-pressed',!!v);if(v&&state.on[i])pluck(i);save()})
}
async function bounce(){
 if(!active().some((on,i)=>on&&state.pat[i].some(Boolean))){notify('请先启用至少一个有音符的音轨');return}
 let b=$('download');b.disabled=true;b.textContent='正在合成…'
 await new Promise(r=>setTimeout(r,80))
 try{
  const data=Music.render(state.pat,active(),state.bpm),blob=new Blob([data],{type:'audio/wav'})
  saveFile(blob,'深海电台-'+state.bpm+'BPM.wav')
  notify('已生成 8 小节立体声 WAV · '+state.bpm+' BPM')
 }catch(e){notify('导出失败，请尝试用新版浏览器打开')}
 finally{b.innerHTML=icon('save')+'导出 WAV';b.disabled=false}
}
function toggleMute(){muted=!muted;volume();save();updatePlay();if(!muted&&mode!=='radio')blip()}
$('sound').onclick=toggleMute
$('brand').onclick=()=>{if(mode==='radio')leaveRadio();if(mode==='play')home()}
$('guide').onclick=$('help').onclick=guide;$('mix').onclick=editor;$('location').onclick=showMap
$('start').onclick=()=>enter(state.area,false)
$('next').onclick=()=>scene<2?enter(scene+1):state.end?listenToSea():ending()
$('ping').onclick=callSonar;$('close').onclick=closeDialog;$('cancel').onclick=cancelTune
$('tuner').oninput=updateDial
$('veil').onclick=e=>{if(e.target===$('veil'))closeDialog()}
$('screen').hidden=!document.fullscreenEnabled
$('screen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notify('浏览器未开启全屏权限')}}
document.addEventListener('fullscreenchange',()=>{$('screen').innerHTML=icon(document.fullscreenElement?'mini':'full');$('screen').title=document.fullscreenElement?'退出全屏':'全屏';$('screen').setAttribute('aria-label',$('screen').title)})
document.addEventListener('visibilitychange',()=>{keys.clear();if(!ac)return;if(document.hidden)ac.suspend().catch(()=>{});else ac.resume().catch(()=>{})})
window.addEventListener('blur',()=>keys.clear())
document.addEventListener('click',audioStart,true)
document.addEventListener('pointerdown',e=>{
 audioStart()
 if(mode==='play'&&!dialog&&e.target===$('world')){
  if(target?.obj)$('tip').textContent='点击发光的声源，靠近收听'
  target={x:e.clientX/W,y:e.clientY/H,time:runTime};blip();hideToast()
 }
},true)
document.addEventListener('pointermove',e=>{tx=e.clientX/W-.5;ty=e.clientY/H-.5})
const moveKeys=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyA','KeyS','KeyW','KeyD']
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return
 audioStart()
 if(dialog){
  if(e.key==='Escape'){closeDialog();return}
  if(e.key==='Tab'){
   const list=All('#modal :is(button:not(:disabled),input,summary)')
   if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1).focus()}
   else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0].focus()}
  }
  return
 }
 if(mode==='radio'){
  if(e.key==='Escape'){leaveRadio();return}
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)toggleRadio();return}
  return
 }
 if(mode==='home'&&e.code==='Enter'&&document.activeElement===document.body){enter(state.area,false);return}
 if(mode==='play'&&e.key==='Escape'){guide();return}
 if(mode==='tune'&&e.key==='Escape'){cancelTune();return}
 if(mode==='play'&&e.code==='Space'){e.preventDefault();if(!e.repeat)callSonar()}
 if((mode==='play'||mode==='tune')&&moveKeys.includes(e.code)){
  if(mode==='play'&&target?.obj)$('tip').textContent='点击发光的声源，靠近收听'
  e.preventDefault();keys.add(e.code);target=null
 }
})
document.addEventListener('keyup',e=>keys.delete(e.code))
volume()
