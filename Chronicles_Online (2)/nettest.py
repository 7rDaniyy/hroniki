import aiohttp,asyncio,json
async def run():
 async with aiohttp.ClientSession('http://127.0.0.1:3100') as s:
  async def recv(r,kind):
   while True:
    m=json.loads(await asyncio.wait_for(r.content.readline(),75))
    if m['type']==kind:return m
  a,b,c=[await s.get('/stream') for i in range(3)]
  ids={r:(await recv(r,'hello'))['id'] for r in (a,b,c)}
  async def cmd(r,action,**kw):
   async with s.post('/cmd',json=dict(action=action,id=ids[r],**kw)) as res:assert res.status==200
  await cmd(a,'create',name='Юлия');code=(await recv(a,'party'))['code']
  await cmd(b,'join',code=code,name='Кот');assert len((await recv(b,'party'))['list'])==2
  await cmd(c,'create',name='Solo')
  await cmd(a,'queue');await cmd(a,'cancel');await cmd(a,'queue');await cmd(c,'queue')
  for i in range(1,4):
   drafts=await asyncio.gather(*(recv(r,'draft') for r in ids))
   assert len(set(m['id'] for m in drafts))==1 and drafts[0]['round']==i and len(drafts[0]['scores'])==4
   for j,r in enumerate(ids):await cmd(r,'choose',index=j,round=i)
   duels=await asyncio.gather(*(recv(r,'duel') for r in ids))
   assert len(set(m['start'] for m in duels))==1
   assert len(set(m['duel']['seed'] for m in duels))==2
   print('ROUND',i,duels[0]['duel']['tick'],drafts[0]['scores'],flush=True)
  finals=await asyncio.gather(*(recv(r,'final') for r in ids))
  assert finals[0]['scores']==finals[1]['scores']==finals[2]['scores']
  print('PASSED',finals[0]['scores'])
asyncio.run(run())
