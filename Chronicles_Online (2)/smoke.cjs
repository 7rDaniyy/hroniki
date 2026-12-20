const fs=require('fs'),vm=require('vm'),html=fs.readFileSync('game.html','utf8');
global.window=global;global.self=global;global.addEventListener=global.requestAnimationFrame=()=>{};
global.innerWidth=1366;global.innerHeight=768;global.devicePixelRatio=1;
vm.runInThisContext(html.split('<script>/* The MIT License')[1].split('</script>')[0].replace(/^/,'/* The MIT License'));
let els={};
function el(){
 let o={style:{},dataset:{},getAnimations:()=>[],getBoundingClientRect:()=>({width:200,height:200,x:0,y:0,left:0,top:0}),classList:{contains:()=>false,add(){},remove(){},toggle(){}},querySelector:()=>null,getContext:el,createImageData:()=>({data:new Uint8Array(409600)}),createLinearGradient:el,createRadialGradient:el,toDataURL:()=>'',textContent:'',getAttribute:()=>null,scrollTop:0,innerHTML:'',valueOf:()=>0};
 return new Proxy(o,{get:(a,k)=>k in a?a[k]:()=>{}})
}
global.document={body:el(),getElementById:i=>els[i]??=el(),createElement:el,querySelector:el,querySelectorAll:()=>[],addEventListener(){},hidden:false};
global.localStorage={getItem:k=>localStorage[k],setItem:(k,v)=>localStorage[k]=v,removeItem:k=>delete localStorage[k]};
THREE.WebGLRenderer=function(){return Object.assign(el(),{capabilities:{getMaxAnisotropy:()=>1},shadowMap:{},getPixelRatio:()=>1})};
global.engine=require('./combat.cjs')
global.assert=require('node:assert/strict')
vm.runInThisContext('const F ='+html.split('<script>\nconst F =')[1].split('</script>')[0]+fs.readFileSync('tests.js','utf8'))
process.exit()
