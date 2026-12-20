const fs=require('fs'),vm=require('vm');
let code=fs.readFileSync('combat.cjs','utf8').replace('LP=syn(sides[0]);LE=syn(sides[1]);','LP=testLeft;LE=testRight;')
let scope={module:{},performance}
vm.runInNewContext(code,scope)
let totals={}
for(let s of [1,2,3])for(let n of [1,2,3]){
 let counts={fl:0,fr:0,nt:0,sh:0},keys=Object.keys(counts)
 for(let j=0;j<40;j++){
 let team=[0,1,2,3].map(k=>({s,h:(j*7+k*11)%32}))
 for(let a of keys)for(let b of keys)if(a!==b){
 scope.testLeft={[a]:n};scope.testRight={[b]:n}
 const d=scope.module.exports.simulate({teams:[team,team],seed:j*7511+s}).diff
 if(d>0)counts[a]++;else if(d<0)counts[b]++;else {counts[a]+=.5;counts[b]+=.5}
 }
 }
 totals[s+'-'+n]=Object.fromEntries(keys.map(k=>[k,Math.round(counts[k]/2.4)]))
}
console.table(totals)
