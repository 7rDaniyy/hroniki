const crypto=require('node:crypto')
const nickname=s=>String(s||'').replace(/[^а-яА-ЯёЁa-zA-Z0-9 _-]/g,'').trim().slice(0,14)
function elo(rows){
 const changes=rows.map(()=>0)
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
  const a=rows[i],b=rows[j]
  const actual=a.points===b.points?.5:a.points>b.points?1:0
  const d=Math.round(20*(actual-1/(1+10**((b.rating-a.rating)/400))))
  changes[i]+=d;changes[j]-=d
 }
 return changes
}
function service(db,verify,config){
 const player=id=>db.collection('players').doc(id),owner=uid=>db.collection('accounts').doc(uid)
 const pub=({id,name,rating,games})=>({id,name,rating,games})
 async function identify(req){
  let raw=req.headers.authorization
  if(!raw?.startsWith('Bearer '))throw Error('login')
  let u=await verify(raw.slice(7))
  if(!u.email_verified)throw Error('verify')
  let doc=owner(u.uid)
  let id=await db.runTransaction(async tx=>{
   let a=await tx.get(doc);if(a.exists)return a.data().id
   let code
   do{code=String(crypto.randomInt(10000000,100000000))}while((await tx.get(player(code))).exists)
   tx.set(doc,{id:code})
   tx.set(player(code),{id:code,name:nickname(u.name)||'Странник'+code.slice(-3),rating:1000,games:0,friends:[],requests:[]})
   return code
  })
  return {uid:u.uid,id}
 }
 async function api(user,m,online){
  const me=player(user.id),vault=db.collection('saves').doc(user.uid)
  if(m.action==='pull')return (await vault.get()).data()||{rev:0}
  if(m.action==='push'){
   if(typeof m.data!=='string'||Buffer.byteLength(m.data)>320000)throw Error('size')
   return db.runTransaction(async t=>{
    let prev=(await t.get(vault)).data(),rev=prev?.rev||0
    if(rev!==m.rev)throw Error('conflict')
    t.set(vault,{rev:rev+1,data:m.data});return {rev:rev+1}
   })
  }
  if(m.action==='rename'){
   let name=nickname(m.name);if(!name)throw Error('name')
   await me.update({name});return {name}
  }
  if(m.action==='leaders'){
   let snap=await db.collection('players').orderBy('rankedScore','desc').limit(50).get()
   return snap.docs.map(d=>pub(d.data())).filter(p=>p.games)
  }
  if(m.action==='social'){
   let self=(await me.get()).data()
   let people=[...new Set([...self.friends,...self.requests])]
   let rows=people.length?await db.getAll(...people.map(player)):[]
   return {me:pub(self),friends:rows.filter(d=>d.exists).map(d=>({...pub(d.data()),online:online(d.id),request:self.requests.includes(d.id)}))}
  }
  if(!/^[0-9]{8}$/.test(m.target)||typeof m.target!=='string'||m.target===user.id)throw Error('id')
  let other=player(m.target)
  if(m.action==='find'){
   let p=await other.get();if(!p.exists)throw Error('id');return pub(p.data())
  }
  return db.runTransaction(async tx=>{
   let a=(await tx.get(me)).data(),b=(await tx.get(other)).data()
   if(!b)throw Error('id')
   const drop=(ids,k)=>ids.filter(i=>i!==k)
   if(m.action==='request'){
    if(a.friends.includes(b.id)||a.requests.includes(b.id)||b.requests.includes(a.id))throw Error('already')
    if(b.requests.length>=40)throw Error('full')
    tx.update(other,{requests:[...b.requests,a.id]})
   }else if(m.action==='accept'){
    if(!a.requests.includes(b.id))throw Error('id')
    if(a.friends.length>=80||b.friends.length>=80)throw Error('full')
    tx.update(me,{requests:drop(a.requests,b.id),friends:[...a.friends,b.id]})
    tx.update(other,{friends:[...b.friends,a.id]})
   }else if(m.action==='remove'){
    tx.update(me,{requests:drop(a.requests,b.id),friends:drop(a.friends,b.id)})
    tx.update(other,{requests:drop(b.requests,a.id),friends:drop(b.friends,a.id)})
   }else throw Error('action')
   return {ok:true}
  })
 }
 async function settle(m){
  let real=m.players.filter(p=>p.user)
  if(real.length<2)return {}
  return db.runTransaction(async tx=>{
   const receipt=db.collection('results').doc(m.id)
   let old=await tx.get(receipt);if(old.exists)return old.data()
   let rows=await Promise.all(real.map(async p=>({...((await tx.get(player(p.user.id))).data()),points:p.rankedPoints||0})))
   let delta=elo(rows),result={}
   rows.forEach((p,i)=>{
    const rating=p.rating+delta[i]
    tx.update(player(p.id),{rating,rankedScore:rating,games:p.games+1});result[p.id]={rating,delta:delta[i]}
   })
   tx.set(receipt,result);return result
  })
 }
 return {config,api,identify,settle,read:async user=>(await player(user.id).get()).data()}
}
function setup(){
 const fs=require('node:fs')
 const secretPath='/etc/secrets/firebase-admin.json'
 const key=process.env.FIREBASE_SERVICE_ACCOUNT||(fs.existsSync(secretPath)?fs.readFileSync(secretPath,'utf8'):null)
 if(!key&&!process.env.GOOGLE_APPLICATION_CREDENTIALS)return null
 const {initializeApp,cert,applicationDefault}=require('firebase-admin/app')
 const {getAuth}=require('firebase-admin/auth'),{getFirestore}=require('firebase-admin/firestore')
 const {apiKey,authDomain,projectId,appId}=process.env.FIREBASE_WEB_CONFIG?JSON.parse(process.env.FIREBASE_WEB_CONFIG):require('./firebase-web.json')
 if(!apiKey||!authDomain||!projectId||!appId)throw Error('Firebase web config incomplete')
 const details=key?JSON.parse(key):null
 if(details&&details.project_id!==projectId)throw Error('Firebase project mismatch')
 const credential=details?cert(details):applicationDefault()
 const app=initializeApp({credential,projectId})
 return service(getFirestore(app),token=>getAuth(app).verifyIdToken(token,true),{apiKey,authDomain,projectId,appId})
}
module.exports={setup,service,elo}
