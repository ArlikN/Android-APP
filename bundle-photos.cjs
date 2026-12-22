// Download scaled Pexels illustrations once per build. Allow offline fallback for missing files.
const fs = require('node:fs')
const photos = require('./www/photos.js')
fs.mkdirSync('www/photos', {recursive:true})
const jobs = [...photos]
let count=0
async function worker(){
  while(jobs.length){
    const id=jobs.shift()
    for(let attempt=0;attempt<3;attempt++){
      try{
        const res=await fetch(photos.url(id),{signal:AbortSignal.timeout(10000)})
        if(!res.ok) throw Error(res.status)
        const buf=Buffer.from(await res.arrayBuffer())
        if(buf[0]!==255 || buf[1]!==216 || buf.length<1000) throw Error('Expected JPEG')
        fs.writeFileSync('www/photos/'+id+'.jpg',buf)
        count++
        break
      }catch(err){ console.warn(id,err.message); await new Promise(resolve=>setTimeout(resolve,500)) }
    }
  }
}
Promise.all(Array.from({length:5},worker)).then(()=>{
  fs.appendFileSync('www/photos.js','\nPHOTO_IDS.bundled=true;\n')
  console.log('Bundled photos',count,'/',photos.length)
})
