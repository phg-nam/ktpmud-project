// Read only. Measures the HTML response, not database health or page interaction.
import {createHash} from 'node:crypto'
import {setTimeout as wait} from 'node:timers/promises'
const results=[]
for (let i=0; i<3; i++){
  if(i) await wait(1000)
  const time=new Date().toISOString(), start=performance.now()
  const res=await fetch('https://ngocdieu.vercel.app/', {
    signal:AbortSignal.timeout(12000),redirect:'error',credentials:'omit'
  })
  const bytes=Buffer.from(await res.arrayBuffer())
  const elapsed_ms=+(performance.now()-start).toFixed(1)
  const root=bytes.toString().includes('id="root"')
  results.push({time,status:res.status,bytes:bytes.length,elapsed_ms,root,
    hash:createHash('sha256').update(bytes).digest('hex')})
  if(!root || res.status!==200)process.exitCode=1
}
console.log(JSON.stringify(results,null,2))
