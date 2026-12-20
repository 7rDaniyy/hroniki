const assert=require('node:assert/strict')
const {spawn}=require('node:child_process')
async function run(hosted){
 let env={...process.env,PORT:'3435',HOST:'127.0.0.1'}
 for(let k of ['FIREBASE_SERVICE_ACCOUNT','GOOGLE_APPLICATION_CREDENTIALS','RENDER'])delete env[k]
 if(hosted)env.RENDER='true'
 const child=spawn(process.execPath,['server.cjs'],{env,stdio:'inherit'})
 const get=path=>fetch('http://127.0.0.1:3435'+path,{signal:AbortSignal.timeout(6000)})
 try{
  for(let n=0;n<40;n++){try{if((await get('/health')).ok)break}catch{}await new Promise(r=>setTimeout(r,50))}
  let cfg=await (await get('/config')).json()
  assert.deepEqual(cfg,hosted?{waiting:true}:null)
  let stream=await get('/stream')
  if(hosted){assert.equal(stream.status,401);return}
  let reader=stream.body.getReader(),buffer=''
  async function next(){
   while(!buffer.includes('\n'))buffer+=new TextDecoder().decode((await reader.read()).value)
   let i=buffer.indexOf('\n'),m=JSON.parse(buffer.slice(0,i));buffer=buffer.slice(i+1);return m
  }
  let hello=await next()
  await fetch('http://127.0.0.1:3435/cmd',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:hello.id,action:'quick'})})
  const group=await next(),queued=await next()
  assert.equal(queued.code,group.code);assert(queued.until>0);await reader.cancel()
 }finally{child.kill();await new Promise(resolve=>child.once('exit',resolve))}
}
run(false).then(()=>run(true)).then(()=>console.log('Queue and hosted login gate OK'))
