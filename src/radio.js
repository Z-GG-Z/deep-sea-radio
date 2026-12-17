// Broadcast. Arrange the listener's six patterns into a whole night voyage.
let mixData=null,radioJob=null,showTime=0,radioSource=null,radioStarted=0,radioPlaying=false
let beforeListen=null,airScene=0,lastVerse=-1
const phrases=[
 [0,'海面之下，有一盏灯刚刚亮起。'],
 [4,'水母按下琴键，贝壳接住了它的回声。'],
 [9,'有一头鲸，正从我们头顶缓缓经过。'],
 [13,'它听见鱼群，在同一秒钟转了个弯。'],
 [17,'船窗上，倒映着一双小小的耳朵。'],
 [21,'第十七号电台，时隔十七年再次开播。'],
 [25,'这里是浮游号。夜航的人，听得到吗？'],
 [29,'「听到了。今晚，我把灯多留了一会儿。」']
]
function saveFile(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),45000)
}
function prepareShow(pat,on,bpm){
 const source='const score=('+stationInstruments.toString()+')();onmessage=({data})=>{const b=score.render(...data);postMessage(b,[b])}'
 const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}))
 return new Promise((resolve,reject)=>{
  let done=false,w
  function release(){w?.terminate();URL.revokeObjectURL(url);radioJob=null}
  function fallback(){if(done)return;done=true;release();try{resolve(Music.render(pat,on,bpm,true))}catch(e){reject(e)}}
  try{
   w=new Worker(url)
   w.onmessage=e=>{if(!done){done=true;release();resolve(e.data)}}
   w.onerror=fallback
   radioJob=()=>{done=true;release();resolve(null)}
   w.postMessage([pat,on,bpm,true])
  }catch(e){fallback()}
 })
}
function timecode(n){const s=Math.floor(n);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function showLabel(){
 $('listenNow').innerHTML=icon(radioPlaying?'pause':'play')
 $('listenNow').setAttribute('aria-label',radioPlaying?'暂停播放':'播放广播')
 $('liveText').textContent=!mixData?'正在合成广播':radioPlaying?'ON AIR':showTime>=mixData.seconds?'广播结束':'已暂停'
}
function stopSource(){
 if(radioSource){radioSource.onended=null;try{radioSource.stop()}catch{}radioSource.disconnect();radioSource=null}
 radioPlaying=false
}
function radioPlay(){
 if(!mixData||!ac)return
 stopSource();if(showTime>=mixData.seconds-.01)showTime=0
 radioSource=ac.createBufferSource();radioSource.buffer=mixData.audio
 radioSource.connect(master);radioSource.start(0,showTime)
 radioStarted=ac.currentTime-showTime;radioPlaying=true;showLabel()
 radioSource.onended=()=>{showTime=mixData.seconds;stopSource();showLabel()}
}
function toggleRadio(){
 if(!mixData)return
 if(radioPlaying){showTime=ac.currentTime-radioStarted;stopSource();showLabel()}
 else{if(muted)toggleMute();radioPlay()}
}
function updateShow(){
 if(mode!=='radio')return
 const duration=mixData?.seconds||1
 if(radioPlaying)showTime=clamp(ac.currentTime-radioStarted,0,duration)
 const b=showTime*state.bpm/240,fade=(a)=>clamp((b-a)/1.35,0,1)
 const s=b<9.12?0:b<20.7?1:2
 if(airScene!==s||lastVerse<0){
  airScene=s;$('where').textContent=zones[s]+'   /   '+depths[s]+' m'
 }
 $('sea0').style.opacity=1;$('sea1').style.opacity=fade(8.45);$('sea2').style.opacity=fade(20.02)
 const verse=phrases.filter(a=>b>=a[0]).length-1
 if(verse!==lastVerse){
  lastVerse=verse;$('verse').textContent=phrases[verse][1]
  if(!reduce)$('verse').animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:900})
 }
 if(!mixData)return
 $('nowTime').textContent=timecode(showTime)
 const progress=showTime/duration
 $('seek').value=progress*1000
 const cv=$('waveform'),w=Math.round(cv.clientWidth*pixel),h=Math.round(cv.clientHeight*pixel)
 if(!w||!h)return
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const c=cv.getContext('2d');c.clearRect(0,0,w,h)
 const ticks=Math.max(24,Math.floor(w/(4*pixel)))
 for(let j=0;j<ticks;j++){
  let height=(.08+.83*mixData.peaks[Math.floor(j/ticks*mixData.peaks.length)])*h
  c.fillStyle=j/ticks<=progress?'#ffc977':'#e3f5f78c'
  c.fillRect(Math.floor(w*j/ticks),(h-height)*.5,Math.max(1,Math.round(w/(ticks*2))),height)
 }
}
async function listenToSea(){
 if(!ac||!master){notify('当前浏览器无法播放广播，仍可在混音台导出音乐');return}
 if(!active().some((a,i)=>a&&state.pat[i].some(Boolean))){editor();notify('请先启用至少一个有音符的音轨');return}
 const job=beforeListen={ship:{...sub},paused}
 closeDialog();hideToast();mode='radio';target=null;keys.clear();ring=[];spark=[];trail.length=0;drawObjects=[];paused=true;num=0;deferred.length=0
 document.body.className='broadcast'
 for(const id of ['location','mix','help','hud','objects'])$(id).hidden=true
 $('radio').hidden=$('leave').hidden=false
 $('seek').disabled=$('listenNow').disabled=$('saveLong').disabled=true
 send.gain.setTargetAtTime(0,ac.currentTime,.12)
 if(seaLevel)seaLevel.gain.setTargetAtTime(0,ac.currentTime,.11)
 showTime=0;lastVerse=-1;airScene=0;sub.face=1;sub.vx=sub.vy=0;resize()
 $('nowTime').textContent='0:00';$('totalTime').textContent=timecode(256*30/state.bpm+4.4)
 $('waveform').width=1;$('seek').value=0;showLabel();updateShow()
 const pat=state.pat.map(r=>r.slice()),on=active(),bpm=state.bpm
 const key=JSON.stringify([pat,on,bpm])
 try{
  if(mixData?.key!==key){
   mixData=null;showLabel()
   const raw=await prepareShow(pat,on,bpm)
   if(beforeListen!==job||!raw)return
   const wav=new Blob([raw],{type:'audio/wav'})
   const audio=await ac.decodeAudioData(raw)
   if(beforeListen!==job)return
   const a=audio.getChannelData(0),peaks=[]
   for(let j=0;j<512;j++){
    let peak=0
    for(let k=Math.floor(j*a.length/512);k<(j+1)*a.length/512;k+=8)peak=Math.max(peak,Math.abs(a[k]))
    peaks.push(Math.sqrt(peak))
   }
   mixData={key,wav,audio,peaks,seconds:audio.duration}
  }
  $('seek').disabled=$('listenNow').disabled=$('saveLong').disabled=false
  radioPlay();if(muted)notify('当前已静音，点击右上角扬声器打开声音')
 }catch(e){
  if(beforeListen===job){leaveRadio();console.warn('Broadcast',e.message);notify('浏览器无法合成长版，请在混音台导出片段')}
 }
}
function leaveRadio(){
 if(!beforeListen)return
 radioJob?.();stopSource();sub=beforeListen.ship;paused=beforeListen.paused;beforeListen=null
 document.body.className='';$('radio').hidden=$('leave').hidden=true
 mode='play'
 for(let i=0;i<3;i++)$('sea'+i).style.opacity=scene===i?1:0
 for(const id of ['location','mix','help','hud','objects'])$(id).hidden=false
 setupObjects();resize();refreshHud();hideToast()
 if(seaLevel)seaLevel.gain.setTargetAtTime(1,ac.currentTime,.15)
 send.gain.setTargetAtTime(1,ac.currentTime,.15)
}
$('listenNow').onclick=toggleRadio
$('leave').onclick=leaveRadio
$('seek').oninput=()=>{if(mixData){showTime=+$('seek').value*mixData.seconds/1000;if(radioPlaying)radioPlay();else showLabel()}}
$('saveLong').onclick=()=>{if(mixData){saveFile(mixData.wav,'给夜航者的歌-'+state.bpm+'BPM.wav');notify('已生成完整版 WAV · '+timecode(mixData.seconds))}}
$('reedit').onclick=()=>{leaveRadio();editor()}
