// Проверка бизнес-логики на локальном адаптере данных без сетевых вызовов.
const {service,elo}=require('./accounts.cjs'),assert=require('node:assert/strict')
const docs=new Map()
function read(ref){return {id:ref.id,exists:docs.has(ref.path),data:()=>structuredClone(docs.get(ref.path))}}
const put=(ref,data)=>docs.set(ref.path,structuredClone(data))
const update=(ref,data)=>put(ref,{...read(ref).data(),...data})
const db={
 collection:key=>({doc:id=>{let ref={id,path:key+'/'+id,get:async()=>read(ref),update:data=>update(ref,data)};return ref}}),
 runTransaction:fn=>fn({get:async ref=>read(ref),update,set:put}),getAll:async(...refs)=>refs.map(read)
}
async function test(){
 const s=service(db,async name=>({uid:name,name,email_verified:name!=='pending'}),{})
 const member=name=>s.identify({headers:{authorization:'Bearer '+name}})
 await assert.rejects(member('pending'),/verify/)
 const a=await member('Алиса'),b=await member('Макс'),c=await member('Джон')
 assert.equal((await member('Алиса')).id,a.id)
 const call=(user,action,target,extra={})=>s.api(user,{action,target,...extra},x=>x===b.id)
 assert.equal((await call(a,'find',b.id)).name,'Макс')
 await call(a,'request',b.id)
 assert.equal((await call(b,'social')).friends[0].request,true)
 await call(b,'accept',a.id)
 assert.equal((await call(a,'social')).friends[0].online,true)
 assert.equal((await call(b,'social')).friends[0].request,false)
 assert.deepEqual(await call(a,'push',null,{rev:0,data:'foo'}),{rev:1})
 await assert.rejects(call(a,'push',null,{rev:0,data:'bar'}),/conflict/)
 assert.equal((await call(a,'pull')).data,'foo');assert.equal((await call(c,'pull')).data,undefined)
 let match={id:'game',players:[{user:a,rankedPoints:3},{user:b,rankedPoints:0},{points:9},{}]}
 let first=await s.settle(match);assert.equal(first[a.id].rating,1010)
 assert.deepEqual(await s.settle(match),first);assert.equal((await s.read(a)).games,1)
 assert.equal(first[b.id].rating,990)
 await call(a,'remove',b.id);assert.equal((await call(b,'social')).friends.length,0)
 assert.deepEqual(elo([{rating:1000,points:3},{rating:1000,points:3}]),[0,0])
 console.log('Profiles, inbox, friends, save isolation, conflict handling and Elo OK')
}
test().catch(e=>{console.error(e);process.exitCode=1})
