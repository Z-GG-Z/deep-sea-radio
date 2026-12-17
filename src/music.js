// The station score. Both the live sequencer and offline bounce use the same voices.
function stationInstruments(){
  const rate=44100, tau=2*Math.PI, sin=Math.sin, exp=Math.exp, cache=new Map()
  const defaults=[
    '1001001010000100','1000100100101001','1000000010000000',
    '0010011000100111','1000001010010000','1000100000101000'
  ]
  const pattern=()=>defaults.map(s=>Array.from(s,Number))
  // Dmaj9 / A(add9) / C#m7 / F#m9 / Dmaj9 / Bm11 / E6 / Amaj9
  const harmony=[
    [38,54,57,61,64],[33,52,57,59,61],[37,52,56,59,64],[30,52,56,57,61],
    [38,54,57,61,64],[35,50,54,57,64],[40,52,56,59,61],[33,52,56,59,61]]
  const air=[
    [76,73,71,69,73,71,66,69],[71,69,64,69,73,76,73,71],
    [73,71,68,64,68,71,73,76],[68,69,73,71,68,64,61,64],
    [69,73,76,78,76,73,71,69],[66,69,73,71,69,64,66,71],
    [68,69,71,73,76,73,71,68],[69,71,73,76,73,69,64,71]]
  function random(seed){return ()=>{seed=Math.imul(1664525,seed)+1013904223|0;return (seed>>>0)/4294967296}}
  function voice(i,n){
    const k=i*256+n
    if(cache.has(k)) return cache.get(k)
    const dur=[3.25,2.5,5.5,.48,1.85,.8,3.4,1.2,5][i], f=440*2**((n-69)/12)
    const data=new Float32Array(Math.floor(rate*dur)),rnd=random(k+1729)
    let last=0,lp=0,bp=0
    for(let j=0;j<data.length;j++){
      const t=j/rate,a=t*tau*f, fade=Math.min(1,(dur-t)*5),z=rnd()*2-1
      let v=0
      switch(i){
        case 0: // struck glass
          v=(sin(a+.55*sin(2.001*a)*exp(-8*t))*.71*exp(-1.85*t)+.15*sin(2.006*a)*exp(-3*t)+.075*sin(5.027*a)*exp(-6*t)+.092*sin(a*.501)*exp(-2.4*t))*Math.min(t*180,1); break
        case 1: // felt tines
          v=(sin(a+.84*sin(a*2)*exp(-8*t))*.65+.22*sin(a*1.002)+.07*sin(4.01*a)*exp(-5*t))*exp(-2.1*t)*Math.min(1,t*150);break
        case 2: // soft detuned choir
          v=(.45*sin(a+.28*sin(t*3.5))+.235*sin(a*1.005)+.16*sin(a*.996)+.08*sin(a*2.003)+.056*sin(a*3))*Math.min(1,t*1.4)*exp(-.78*Math.max(0,t-1.45));break
        case 3: // two different brushed textures
          lp+=.48*(z-lp);bp+=.24*(lp-bp)
          v=(lp-bp)*exp(-t*(n===1?18:39))*Math.min(1,t*580)+.035*sin(t*tau*4290)*exp(-45*t)
          break
        case 4:
          v=(.65*sin(a+.16*sin(a)*exp(-t*4))+.23*sin(a*2)+.085*sin(3*a)*exp(-t*3))*Math.min(1,t*31)*exp(-t*1.65);break
        case 5:
          if(n===1){lp+=.12*(z-lp); v=(.53*lp+.21*sin(1174*t)*exp(-12*t)+.08*sin(2411*t))*exp(-14*t)*Math.min(t*420,1)}
          else v=(.85*sin(305*t+12*(1-exp(-36*t)))+.13*sin(607*t))*exp(-7*t)*Math.min(t*420,1)
          break
        case 6: // sonar
          v=sin(a+.35*sin(t*9))*(.42+.58*exp(-t*6))*exp(-t*1.55)*Math.min(t*65,1);break
        case 7: // bubble
          v=sin(a*(1+.85*t))*exp(-t*14)*Math.min(t*100,1);break
        case 8: // distant call
          v=(sin(a*.87+f*.077*sin(2.35*t)+.15*sin(19*t))+.22*sin(a*1.74+f*.154*sin(2.35*t)))*Math.sin(Math.PI*t/dur)**2; break
      }
      data[j]=v*fade
    }
    cache.set(k,data);return data
  }
  function step(idx,sec,pat,on,play){
    const b=Math.floor(idx/8)%8,p=idx%8,s=idx%16,ch=harmony[b],vel=p%4===0?1:p%2?.77:.89
    for(let i=0;i<6;i++){
      if(!pat[i][s]||!on[i]) continue
      const emit=(n,g,x=0,d=0)=>play(i,n,g*vel,x,d)
      switch(i){
        case 0: emit(air[b][p],.154,p%3?.19:-.23);break
        case 1:
          emit(ch[[1,2,3,4,3,2,3,4][p]],.166,-.32)
          if(p===0||p===4)emit(ch[p===0?2:4],.093,.32,.032)
          break
        case 2:for(let j=1;j<=4;j++)emit(ch[j],.092,[-.4,.28,.48,-.24][j-1],.035*j);break
        case 3:emit(p===2?1:0,.117,p%2?.46:-.23,p%2?.014:0);break
        case 4: emit(ch[0]+(p===6?7:p===3?12:0),.29);break
        case 5: emit(p===4?1:0,p===4?.34:.315,p===4?-.14:0);break
      }
    }
  }
  function pan(x){return [Math.sqrt((1-x)/2),Math.sqrt((1+x)/2)]}
  // A two-channel ocean bed. Low-pass rolling noise, with no recordings.
  function ocean(n,seed){
    let r=random(seed),brown=0,slow=0,drift=0
    const a=new Float32Array(n)
    for(let j=0;j<n;j++){
      brown+=.022*(r()*2-1-brown);slow+=(brown-slow)*.006;drift+=(slow-drift)*.015
      a[j]=((slow-drift)*.68+(brown-slow)*.071)*(.77+.21*sin(j*tau/n*3+seed)+.12*sin(j*tau/n*5))*Math.min(1,j/4000,(n-j)/4000)
    }return a
  }
  function render(pat,on,bpm,special=false){
    const sec=30/bpm, count=special?256:64, length=Math.ceil((count*sec+4.4)*rate)
    const l=new Float32Array(length),r=new Float32Array(length)
    function add(start,i,n,g,x=0,delay=0){
      const a=voice(i,n),off=Math.floor((start+delay)*rate),[pl,pr]=pan(x),m=Math.min(length-off,a.length)
      for(let t=0;t<m;t++){l[off+t]+=a[t]*g*pl;r[off+t]+=a[t]*g*pr}
    }
    for(let j=0;j<count;j++){
      const bar=Math.floor(j/8)
      const active=on.map((a,i)=>a&&(!special||bar>=[2,0,4,12,8,16][i]&&bar<[31,32,32,28,29,27][i]))
      let grid=pat
      if(special&&bar>=16&&bar<24){
        grid=pat.map(row=>row.slice());if(pat[0].some(Boolean)){grid[0][5]=1;grid[0][13]=0;grid[0][14]=1}
        if(pat[1].some(Boolean))grid[1][3]=1
        if(pat[3].some(Boolean))grid[3][11]=1
        if(pat[5].some(Boolean))grid[5][7]=1
      }
      step(j,sec,grid,active,(...a)=>add(j*sec,...a))
      if(special){
        if([0,64,126,224].includes(j))add(j*sec,6,81,.095,-.43)
        if([26,110,219].includes(j))add(j*sec,8,j===110?52:45,.085,.39)
        if(j%64===57)for(let k=0;k<7;k++)add(j*sec,7,68+(k*7%13),.038,(k-3)*.23,k*.117)
        if(j===248)add(j*sec,0,81,.135,-.08)
      }
    }
    if(special){
      const a=ocean(length,17),b=ocean(length,25)
      for(let j=0;j<length;j++){l[j]+=a[j]*.44;r[j]+=b[j]*.44}
    }
    // A damped cross delay followed by diffuse early reflections
    const gap=Math.round(sec*1.5*rate)
    let dl=0,dr=0,peak=.0001
    for(let j=gap;j<length;j++){
      dl+=.27*(l[j-gap]-dl); dr+=.27*(r[j-gap]-dr)
      l[j]+=.24*dr; r[j]+=.24*dl
    }
    for(let ms of [43.7,59.41,73.1,97.63,126.31,179.1]){
      let d=Math.floor(ms*.001*rate),u=new Float32Array(d),v=new Float32Array(d+73),a=0,b=0
      for(let j=0;j<length;j++){
        a+=.26*(u[j%d]-a); b+=.26*(v[j%(d+73)]-b)
        u[j%d]=r[j]+b*.58;v[j%(d+73)]=l[j]+a*.58
        l[j]+=a*.051;r[j]+=b*.051
      }
    }
    for(let j=0;j<length;j++){peak=Math.max(peak,Math.abs(l[j]),Math.abs(r[j]))}
    const gain=Math.min(4,1.48/peak)
    const buffer=new ArrayBuffer(44+length*4), h=new DataView(buffer)
    const label=(p,s)=>{for(let j=0;j<s.length;j++)h.setUint8(p+j,s.charCodeAt(j))}
    label(0,'RIFF');h.setUint32(4,36+length*4,true);label(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,2,true)
    h.setUint32(24,rate,true);h.setUint32(28,rate*4,true);h.setUint16(32,4,true);h.setUint16(34,16,true);label(36,'data');h.setUint32(40,length*4,true)
    for(let j=0;j<length;j++){
      const k=Math.min(1,(length-j)/(rate*2.8))*32100
      h.setInt16(44+j*4,Math.tanh(l[j]*gain)*k,true);h.setInt16(46+j*4,Math.tanh(r[j]*gain)*k,true)
    }
    return buffer
  }
  return {rate,pattern,voice,step,render,ocean,random,air,harmony}
}
const Music=stationInstruments()
if(typeof module!=='undefined')module.exports=Music
