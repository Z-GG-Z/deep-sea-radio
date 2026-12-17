module.exports=async({ev,send,size,fs,click,wait})=>{
 const dir='work/takes';fs.mkdirSync(dir,{recursive:true})
 const capture=async (i)=>{let {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:96,fromSurface:true,captureBeyondViewport:false});fs.writeFileSync(dir+'/'+i+'.jpg',Buffer.from(data,'base64'))}
 await size(360,640,3)
 await ev("localStorage.removeItem(storage)")
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`
  let frames=[]
  window.requestAnimationFrame=fn=>{frames.push(fn);return 1}
  let tickNow=0
  function advance(ms){tickNow+=ms;let f=frames.splice(0);for(let item of f)item(tickNow);for(let a of document.getAnimations()){a.pause();a.currentTime=tickNow;}}
  function centerOf(id){let b=document.getElementById(id).getBoundingClientRect();return [3*(b.left+b.width/2),3*(b.top+b.height/2)]}
 `})
 await send('Page.reload');await wait(750)
 await ev(`let css=document.createElement('style');css.textContent='*{transition:none!important} #tuning{bottom:18%;padding:14px 17px} #modal.wide{padding:21px 17px} #tuning,#modal,#toast{animation:none!important} .home #hero{top:47%} #toast{bottom:24.7%} .obj span{opacity:1}'; document.head.append(css);tickNow=performance.now();advance(33);advance(33)`)
 console.log('positions',await ev('[mode, W,H,pixel,centerOf("start")]'))
 const metrics={}
 const record=async(i,step=33.3333)=>{
  metrics[i]=await ev(`advance(${step});[mode,...centerOf('start'),...($('obj0')?centerOf('obj0'):[0,0]),...centerOf('band'),...centerOf('needle'),...centerOf('tuning')]`)
  if(i%12===0)console.log(i,metrics[i][0])
  await capture(i)
 }
 for(let i=108;i<162;i++){await record(i)}
 await click('#start')
 await ev('tickNow=performance.now()+1300;advance(16);advance(16);advance(16)')
 console.log('start',await ev('[mode,found(),centerOf("obj0")]'))
 for(let i=162;i<252;i++){
  if(i===176)await click('#obj0')
  if(i>=194&&i<=212)await ev(`$('tuner').value=${Math.round(156+556*((i-194)/18)**1.2)};$('tuner').dispatchEvent(new Event("input"))`)
  await record(i,i>=176&&i<194?60:33.3333)
 }
 console.log('caught',await ev('[mode,found()]'))
 fs.writeFileSync('work/positions.json',JSON.stringify(metrics))
 await ev('cancelTune();state.found.fill(true);state.end=true;state.bpm=100;refreshHud();editor();paused=true;deferred.length=0;advance(50);')
 await wait(250)
 for(let j=0;j<16;j++){
  await ev(`deferred.push([0,${j}]);advance(300)`)
  await capture('grid'+j)
 }
 await ev('localStorage.removeItem(storage)')
 console.log('ready')
}
