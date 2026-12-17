module.exports=async({ev,send,wait,fs})=>{
 const opt=process.argv[3]||'proof',root='work/',read=(name)=>fs.readFileSync(root+name),enc=(name)=>read(name).toString('base64')
 fs.mkdirSync(root+'frames',{recursive:true})
 await send('Page.addScriptToEvaluateOnNewDocument',{source:"window.requestAnimationFrame=()=>-1;"})
 await send('Page.reload');await wait(600)
 const t=Date.now()
 await ev('window.levels='+read('levels.json')+';window.posdata='+read('positions.json')+';window.svgSrc='+JSON.stringify(read('../src/boat.svg').toString('utf8'))+';0')
 await ev(read('../video/cine.js').toString('utf8')+'\n'+read('../video/cuts.js').toString('utf8'))
 await ev('movie.load()')
 await ev('movie.asset("art","data:image/png;base64,'+enc('../video/keyart.png')+'")')
 console.log('assets ready',await ev('movie.dim()'),(Date.now()-t)/1000)
 const full=opt==='render'
 const list=full?Array.from({length:811},(_,i)=>i-1):opt==='proof'?[0,22,62,93,116,149,176,185,204,218,234,256,277,305,337,351,366,390,419,434,459,474,503,557,600,637,670,699,732,771,803,-1]:opt.split(',').map(Number)
 if(!full) fs.mkdirSync('work/proof',{recursive:true})
 let ng=0
 for(const f of list){
  let tag=null
  if(f>=108&&f<252)tag=f
  if(f>=378&&f<450)tag='grid'+Math.floor((f-378)/9)%16
  const take=tag===null?'null':'"data:image/jpeg;base64,'+enc('takes/'+tag+'.jpg')+'"'
  const image=await ev('movie.out('+f+','+take+','+(full||f===-1?1:0)+')')
  let fname=f===-1?'work/cover.jpg':'work/'+(full?'frames':'proof')+'/'+('000'+f).slice(-4)+'.jpg'
  fs.writeFileSync(fname,Buffer.from(image,'base64'))
  if(++ng%90===0)console.log('frames',ng,'elapsed',Math.round((Date.now()-t)/1000))
 }
 console.log('finished',ng,(Date.now()-t)/1000)
}
