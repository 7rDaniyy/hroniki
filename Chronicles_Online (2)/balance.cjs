const e=require('./combat.cjs'),{simulate,H,relics,odds,drawLoot}=e,assert=require('node:assert/strict');
assert.equal(H.length,32);assert.equal(relics.length,40);
for(let [t,p] of odds.entries()){
 assert.equal(p.reduce((a,b)=>a+b),100);
 for(let i=0;i<1000;i++){let g=drawLoot((t+1)*4);assert.equal(new Set(g).size,3);assert(g.every(n=>p[n>>3]>0))}
}
let count=0,time=0,limit=0;
for(let s of [1,2,3]){
 let w=H.map(()=>0)
 for(let h=0;h<32;h++){
 for(let j=0;j<32;j++){
 let a=[{h,s},{h:3,s},{h:17,s}],b=[{h:j,s},{h:3,s},{h:17,s}];
 for(let flip=0;flip<2;flip++){
 const r=simulate({teams:flip?[b,a]:[a,b],seed:123+h+j});
 assert(Number.isFinite(r.diff));count++;time+=r.tick;limit+=+(r.tick===600);w[h]+=r.diff===0?.5:+(flip?r.diff<0:r.diff>0)
 }
 }
 }
 console.log(s,w.join(' '))
}
console.log({count,mean:time/count/10,limit})
for(let id=0;id<40;id++)for(let h=0;h<32;h++){
 let a=[{h,s:2,gear:[id]},{h:27,s:2}],b=[{h:5,s:2},{h:12,s:2,gear:[39-id]}];
 let d={teams:[a,b],seed:1};
 assert.deepEqual(simulate(d),simulate(d))
}
console.log('equipment OK')
