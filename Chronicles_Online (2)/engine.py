s=open('game.html').read()
def cut(a,b):return s[s.index(a):s.index(b,s.index(a))]
code=cut('const F =','let ST =')+cut('const syn =','function toast(')+cut('function mk(t,','const cu =')+cut('function prepareMotion','function meleeTrace')+cut('function step()','// Контактная')+cut('const dist = (a, b)','function end(diff')+cut('let duelSeed=0;', 'let online=false,wire')
code+="""
let tick,queue,U,UL,LP,LE,busy,shk,result,prevHit=Infinity,online=true,paused=false;
const nil=()=>{},modal=()=>false,pp=o=>o,cl=()=>0,mkv=o=>o.v={},soundscape=nil,meleeTrace=nil,missile=nil,updateActive=nil,ringfx=nil,pillar=nil,flare=nil,burst=nil,num=nil,stat=nil,topbar=nil,toast=nil,spellFX=nil;
function end(diff){busy=0;result={diff,tick}}
function simulate(d){deployDuel(d);while(busy)step();return result}
module.exports={simulate,H,drawLoot,relics,odds,deployDuel,getUnits:()=>U,unleashed,ultTargets,step,hit,passives,activate,kit,arm,atkScale,K};
"""
open('combat.cjs','w').write(code)
