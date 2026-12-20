const {simulate,H}=require('./combat.cjs')
let seed=11,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>24)%32;
for(let s of [1,2,3]){
 let w=H.map(()=>0)
 for(let z=0;z<80;z++){
 let rest=Array.from({length:2+z%2},()=>({h:r(),s})),opp=[{h:r(),s},...rest]
 for(let h=0;h<32;h++){
 let a=[{h,s},...rest]
 for(let flip=0;flip<2;flip++){
 let d=simulate({teams:flip?[opp,a]:[a,opp],seed:z*3147+32}).diff
 w[h]+=d===0?.5:+(flip?d<0:d>0)
 }
 }
 }
 console.log(s,w.map(x=>Math.round(x/1.6)).join(' '))
}
