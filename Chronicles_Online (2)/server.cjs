// Node.js 20+. Один процесс. Состояние частных групп и матчей хранится в памяти.
const http=require('node:http'),fs=require('node:fs'),crypto=require('node:crypto');
const accounts=require('./accounts.cjs').setup(),active=new Map(),playing=new Set();
const {H,simulate}=require('./combat.cjs');
const page=fs.readFileSync(__dirname+'/game.html'), people=new Map(), parties=new Map(), queue=new Set();
const random=n=>crypto.randomInt(n),token=()=>crypto.randomUUID(),now=Date.now;
const pick=a=>a[random(a.length)];
function send(p,type,data={}){
 if(p.out&&!p.out.destroyed)p.out.write(JSON.stringify({type,...data,stamp:now()})+'\n')
}
function notify(g){
 g.players.forEach((p,i)=>send(p,'party',{code:g.code,leader:i===0,list:g.players.map(x=>x.name),until:g.until||0}))
}
function leave(p){
 let g=p.g;if(!g)return;
 queue.delete(g);g.until=0;g.players=g.players.filter(x=>x!==p);p.g=null;
 if(g.players.length)notify(g);else parties.delete(g.code)
}
function handle(p,m){
 if(m.action==='quick'&&!p.g&&!p.match){
  handle(p,{action:'create',name:m.name})
  if(p.g)handle(p,{action:'queue'})
  return
 }
 if(p.user&&playing.has(p.user.id)&&!p.match)return send(p,'error',{msg:'Сначала дождись завершения текущего матча.'})
 if(p.match){
  if(m.action==='choose'&&p.match.open&&m.round===p.match.round&&Number.isInteger(m.index)&&m.index>=0&&m.index<3){
   if(p.readyStep)return;
   if(Array.isArray(m.picks)&&m.picks.length===5&&m.picks.every(i=>Number.isInteger(i)&&i>=0&&i<3)){
     p.picks=m.picks;p.readyStep=m.ready===true
   }else{p.picks=null;p.readyStep=true}
   p.choice=m.index;
   if(p.readyStep)send(p,'picked',{index:m.index})
  }
  return
 }
 if(m.action==='create'||m.action==='join'){
  let g;
  if(m.action==='create'){
   let code;do{code=crypto.randomBytes(3).toString('hex').toUpperCase()}while(parties.has(code));
   g={code,players:[]};parties.set(code,g)
  }else{
   g=parties.get(m.code);if(!g||g.until||g.players.length>=4||g===p.g)return send(p,'error',{msg:'Проверь код. Вход доступен до начала поиска.'})
  }
  leave(p);p.name=p.registered||String(m.name||'').replace(/[^а-яА-ЯёЁa-zA-Z0-9 _-]/g,'').trim().slice(0,14)||'Странник';
  g.players.push(p);p.g=g;notify(g);return
 }
 let g=p.g;if(!g)return;
 if(m.action==='leave'){leave(p);return}
 if(m.action==='invite'&&p.user&&!g.until){
  let q=active.get(m.target);
  if(!q||q.match||q.g===g)return send(p,'error',{msg:'Друг недоступен для приглашения.'})
  accounts.read(p.user).then(a=>{
   if(a.friends.includes(m.target)&&p.g===g&&!g.until){
    send(q,'invitation',{name:p.name,code:g.code});send(p,'notice',{msg:'Приглашение отправлено'})
   }
  }).catch(()=>send(p,'error',{msg:'Не удалось отправить приглашение'}))
  return
 }
 if(g.players[0]!==p)return;
 if(m.action==='queue'&&!g.until){g.until=now()+12000;queue.add(g);notify(g)}
 if(m.action==='cancel'){g.until=0;queue.delete(g);notify(g)}
}
function matchmake(){
 for(let first of queue){
  let groups=[first],n=first.players.length;
  for(let g of queue)if(g!==first&&n+g.players.length<=4){groups.push(g);n+=g.players.length}
  if(n<4&&first.until>now())continue;
  let players=groups.flatMap(g=>g.players);
  for(let g of groups){queue.delete(g);parties.delete(g.code)}
  while(players.length<4)players.push({name:'Бот · '+['Лис','Сова','Гриф','Тур'][players.length]});
  let match={players,round:0,id:token()};
  players.forEach((p,i)=>{if(p.user)playing.add(p.user.id);Object.assign(p,{g:null,slot:i,points:0,rankedPoints:0,match})});
  draft(match)
 }
}
async function draft(m){
 let players=m.players;if(players.every(p=>!p.out)&&m.round<3){for(let p of players)if(p.user)playing.delete(p.user.id);return}
 let scores=players.map(p=>({name:p.name,points:p.points,slot:p.slot}));
 if(m.round===3){
  let changes={},failed=false
  if(accounts)try{changes=await accounts.settle(m)}catch{failed=true}
  for(let p of players){if(p.user)playing.delete(p.user.id);send(p,'final',{scores,failed,change:changes[p.user?.id]});p.match=null}
  return
 }
 m.round++;m.open=true;
 let cards=[0,1,2].map((_,j)=>[1,2,3,m.round===1?4:5].map((cost,k)=>{
  let ids=H.map((q,i)=>i).filter(i=>H[i].c===cost);
  return {h:pick(ids),s:m.round,gear:k===j?[random(8)+8*(m.round-1)*2]:[]}
 }));
 let until=now()+30000;
 for(let p of players){p.choice=null;p.picks=null;p.readyStep=false;send(p,'draft',{id:m.id,slot:p.slot,cards,round:m.round,scores,until})}
 let timer=setInterval(()=>{
  if(now()<until&&players.some(p=>p.out&&!p.readyStep))return;
  clearInterval(timer);m.open=false;
  for(let p of players){
    if(!p.out){
      const value=team=>{
        let f=team.map(o=>H[o.h].f),melee=team.filter(o=>H[o.h].r===1).length;
        return f.filter(x=>f.indexOf(x)!==f.lastIndexOf(x)).length*.35-Math.abs(2-melee)*.42+random(100)/100
      }
      p.team=cards.map(team=>({team,v:value(team)})).sort((a,b)=>b.v-a.v)[0].team
    }else if(p.picks){
      const gear=cards[p.picks[4]]
      p.team=gear.map((o,k)=>({...cards[p.picks[k]][k],gear:o.gear}))
    }else p.team=cards[p.choice??0]
  }
  let duels=[[[0,1],[2,3]],[[2,0],[1,3]],[[0,3],[1,2]]][m.round-1].map(([a,b])=>{
   let teams=[players[a].team,players[b].team],seed=random(2147483647);
   let {diff,tick}=simulate({teams,seed});
   if(players[a].user&&players[b].user){
    players[a].rankedPoints+=diff>0?3:diff===0?1:0
    players[b].rankedPoints+=diff<0?3:diff===0?1:0
   }
   players[a].points+=diff>0?3:diff===0?1:0;players[b].points+=diff<0?3:diff===0?1:0;
   return {a,b,teams,seed,tick,sign:Math.sign(diff)}
  });
  let start=now()+1100,duration=Math.max(...duels.map(d=>d.tick))*100/3+2400;
  for(let p of players)send(p,'duel',{start,duel:duels.find(d=>d.a===p.slot||d.b===p.slot)});
  setTimeout(()=>draft(m),duration+1100)
 },250)
}
setInterval(matchmake,400);
setInterval(()=>{for(let p of people.values())send(p,'ping')},12000);
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 if(req.url==='/'||req.url==='/game.html'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(page)}
 const json=(data,status=200)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data))}
 if(req.url==='/health')return json({ok:true,accounts:Boolean(accounts)})
 if(req.url==='/config'&&!accounts&&process.env.RENDER)return json({waiting:true})
 if(req.url==='/config')return json(accounts?.config||null)
 if(req.method==='POST'&&req.url==='/account'){
  if(!accounts)return json({error:'disabled'},503)
  try{
   if(req.headers['content-type']!=='application/json')throw Error()
   let raw='';req.setEncoding('utf8');for await(let c of req){raw+=c;if(raw.length>355000)throw Error('size')}
   let user=await accounts.identify(req)
   return json(await accounts.api(user,JSON.parse(raw),id=>active.has(id)))
  }catch(e){return json({error:['verify','conflict','name','id','already','full','size'].includes(e.message)?e.message:'account'},400)}
 }
 if(req.method==='GET'&&req.url==='/stream'&&people.size<120){
  if((accounts||process.env.RENDER)&&!req.headers.authorization)return json({error:'login'},401)
  let user=null,registered=null
  if(req.headers.authorization){
   try{
    user=await accounts.identify(req);registered=(await accounts.read(user)).name
    if(active.has(user.id)||playing.has(user.id))return json({error:'duplicate'},409)
   }catch{return json({error:'login'},401)}
  }
  res.writeHead(200,{'Content-Type':'application/x-ndjson','X-Accel-Buffering':'no'});
  let p={id:token(),out:res,user,registered};if(user)active.set(user.id,p);people.set(p.id,p);send(p,'hello',{id:p.id});
  res.on('close',()=>{if(user)active.delete(user.id);p.out=null;people.delete(p.id);leave(p)});return
 }
 if(req.method==='POST'&&req.url==='/cmd'&&req.headers['content-type']==='application/json'){
  try{
   let raw='';req.setEncoding('utf8');for await(let c of req){raw+=c;if(raw.length>1024)throw Error()}
   let m=JSON.parse(raw),p=people.get(m.id);if(!p)throw Error();
   if(!p.next||now()>p.next){p.next=now()+1000;p.used=0}
   if(++p.used>12)throw Error();
   handle(p,m);res.end('ok')
  }catch{res.writeHead(400);res.end()}
  return
 }
 res.writeHead(404);res.end()
}).listen(Number(process.env.PORT||3000),process.env.HOST||'0.0.0.0')
