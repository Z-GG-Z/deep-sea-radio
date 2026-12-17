const {spawn}=require('child_process'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url')
const opt=process.argv.slice(2), wait=ms=>new Promise(r=>setTimeout(r,ms))
process.chdir(path.resolve(__dirname,'..'))
const jobsByName={playtest:'../test/playtest.cjs',shoot:'../video/shoot.cjs',film:'../video/film.cjs'}
if(!Object.hasOwn(jobsByName,opt[0]))throw new Error('Choose playtest, shoot or film')
fs.mkdirSync('work',{recursive:true})
const dir=path.resolve('work','radio-profile')
const browser=process.env.BROWSER_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const p=spawn(browser,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-sync','--disable-extensions','--disable-component-update','--mute-audio','--hide-scrollbars','--remote-debugging-port=0','--user-data-dir='+dir,'about:blank'],{stdio:['ignore','ignore','pipe','pipe','pipe'],windowsHide:true})
let socket,sid,id=0,data='',jobs=new Map()
p.on('error',e=>{console.error(e.message);process.exit(1)})
p.stderr.on('data',d=>{if(opt.includes('verbose'))console.log(d.toString().slice(0,500))})
p.on('exit',code=>{if(code) console.log('browser exited',code)})
function send(method,params={},sessionId=sid){return new Promise((resolve,reject)=>{jobs.set(++id,[resolve,reject]);socket.send(JSON.stringify({method,params,id,sessionId:sessionId||undefined}))})}
function message(d){data+=d+String.fromCharCode(0);let pos;while((pos=data.indexOf('\0'))!=-1){let m=JSON.parse(data.slice(0,pos));data=data.slice(pos+1);if(m.id&&jobs.has(m.id)){const [res,rej]=jobs.get(m.id);jobs.delete(m.id);m.error?rej(m.error):res(m.result)}else if(m.method==='Runtime.exceptionThrown') console.log('ERROR',m.params.exceptionDetails.exception?.description);else if(m.method==='Runtime.consoleAPICalled')console.log(m.params.args.map(a=>a.value).join(' '))}}
async function ev(expression){let r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true,userGesture:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description);return r.result.value}
async function capture(name){const s=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});fs.writeFileSync('work/'+name+'.png',Buffer.from(s.data,'base64'))}
async function size(width,height,deviceScaleFactor=1){await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor,mobile:false});await wait(200)}
async function click(x,y){if(typeof x==='string')[x,y]=await ev('(()=>{let b=document.querySelector('+JSON.stringify(x)+').getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]})()');for(let type of ['mouseMoved','mousePressed','mouseReleased'])await send('Input.dispatchMouseEvent',{type,x,y,button:'left',clickCount:1})}
async function key(key,code=key){for(let type of ['keyDown','keyUp'])await send('Input.dispatchKeyEvent',{type,key,code})}
const timer=setTimeout(()=>{console.error('Timeout');p.kill();process.exit(1)},600000)
;(async()=>{try{
let ws=await new Promise(resolve=>p.stderr.on('data',b=>{let u=b.toString().match(/ws:\/\/[^\s]+/);if(u)resolve(u[0])})); socket=new WebSocket(ws);socket.onmessage=m=>message(m.data);await new Promise(r=>{socket.onopen=r; socket.onerror=e=>{if (socket.readyState!==3)console.error(e.error)}});const {targetId}=await send('Target.createTarget',{url:'about:blank'});sid=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId
await send('Runtime.enable');await send('Page.enable');await size(1440,850)
{const url=pathToFileURL(path.resolve('index.html')).href;await send('Page.navigate',{url});await wait(850);await require(jobsByName[opt[0]])({ev,send,size,capture,click,key,wait,url,fs})}
}catch(e){console.error(e);process.exitCode=1}finally{clearTimeout(timer);send('Browser.close',{},null).catch(()=>{});setTimeout(()=>p.kill(),1800).unref()}})()
