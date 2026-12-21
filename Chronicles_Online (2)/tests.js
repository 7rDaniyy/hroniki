startNew();rnd=4;ref();assert.equal(offer.length,3);let old=offer.join();offer=[];assert(restore());assert.equal(offer.join(),old);takeLoot(0);
sel=G[1][2];selp();wear(0,0);assert.equal(sel.gear.length,1);wear(0,1);assert.equal(bag.length,1);
bag=[21,33,38];wear(0);wear(0);wear(0);save();restore();assert.equal(G[1][2].gear.length,2);
fight();activate(U[0],21);assert(U[0].ready[21]);while(busy)step();finishEnd();sel=G[1][2];sellSel();assert.equal(bag.length,3);
console.log('offline OK')
startNew();let d={teams:[[{h:27,s:2,gear:[38]}],[{h:9,s:2,gear:[32]}]],seed:7,a:0,b:1,sign:1};
receive({type:'draft',slot:0,round:2,cards:[d.teams[0],d.teams[1]],scores:[{name:'a',slot:0},{name:'b',slot:1}]});
receive({type:'duel',duel:d,start:0,stamp:0});assert.equal(spd,3);speed();pauseGame();assert.equal(spd,3);assert.equal(paused,false);while(busy)step();console.log('online OK',tick)
for(let h=0;h<32;h++){
 clrFX();clr();let m={...d,teams:[[{h,s:2,gear:[16,26,32]}],[{h:(h+1)%32,s:2,gear:[37]}]]};
 deployDuel(m);for(let u of U){u.hp=Math.floor(u.mx*.45);u.y=u.t==='p'?4:3}
 for(let i=0;i<21;i++){if(busy)step();anim(.05,i*100);for(let f of FX)f.u(f.m,i/21)}
}
console.log('32 animations OK')
for(let s of [1,2,3])for(let i=0;i<8;i++){
 clrFX();clr();let m={...d,teams:[0,1].map(k=>[0,1,2,3].map(j=>({h:(i*4+j+k*7)%32,s,gear:j===0?[i+8*(s-1)*2]:[]}))),seed:i+431};
 let expected=engine.simulate(m);deployDuel(m);while(busy)step();
 assert.equal(tick,expected.tick);assert.equal(alive('p').reduce((s,u)=>s+u.hp,0)-alive('e').reduce((s,u)=>s+u.hp,0),expected.diff)
}
console.log('client & server in sync')
online=false;startNew();sel=G[1][2];B[1]={h:0,s:1,gear:[11]};B[0]={h:0,s:1,gear:[12]};sel.gear=[21];merge();assert.equal(sel.s,2);assert.deepEqual(sel.gear,[21]);assert.deepEqual(bag.sort(),[11,12]);
let unit=mk('p',27,2,4,4),en=[mk('e',0,1,1,4),mk('e',0,1,0,4)];U=[unit,...en];for(let o of U)mkv(o,o.x,o.y,o.t);
unleashed(unit,ultTargets(unit,en,en[0]));assert.equal(en[0].st,18);assert(en[0].hp<en[0].mx);assert.equal(en[1].st,0);assert.equal(en[1].hp,en[1].mx);
assert.equal(new Set(relics.map(d=>relicGlyph(d.id))).size,40);
console.log('merge, loot, Oracle OK')
for(let h=0;h<32;h++)for(let big of [false,true]){
 clrFX();let source={h,v:{g:{position:new THREE.Vector3(0,0,0)}}}
 spellFX(source,big,[new THREE.Vector3(.2,.3,.4),new THREE.Vector3(-1,.3,1)])
 assert(FX[0].m.children.length>0)
 for(let t of [.01,.23,.47,.8,1]){
  for(let f of FX)f.u(f.m,t)
  const motes=FX.flatMap(f=>f.m.children).find(m=>m.geometry?.isInstancedBufferGeometry)?.geometry
  assert(motes && motes.instanceCount<=112)
  if(t<1)assert(motes.instanceCount>0)
  for(const name of ['seedPos','form','style','lightInk'])
   assert(motes.attributes[name].array.subarray(0,motes.instanceCount*4).every(Number.isFinite))
  FX[0].m.updateMatrixWorld(true)
  FX[0].m.traverse(m=>assert(m.matrixWorld.elements.every(Number.isFinite)))
 }
}
console.log('64 spell rigs OK')
assert.deepEqual([...new Set(H.map(q=>q.c))].sort(),[1,2,3,4,5])
let starts=new Set()
for(let i=0;i<20;i++){startNew();starts.add(shop.join());assert(shop.every(h=>H[h].c===1))}
assert(starts.size>14)
for(let i=0;i<8;i++){
 assert.equal(OD[i].reduce((a,b)=>a+b),100)
 let counts=[0,0,0,0,0]
 for(let j=0;j<50000;j++)counts[H[pk1(i+1)].c-1]++
 assert(counts.every((n,k)=>Math.abs(n/500-OD[i][k])<1.6))
 if(i)for(let k=1;k<5;k++)assert(OD[i].slice(k).reduce((a,b)=>a+b)>=OD[i-1].slice(k).reduce((a,b)=>a+b))
}
console.log('400000 rolls, 20 opening shops OK')
openHome();lobby();assert($('cfg').innerHTML.includes('socialSheet'))
paintSocial('profile');assert($('cfg').innerHTML.includes('Профиль'))
myParty={code:'7ABC00',leader:true,list:['Тест'],until:0}
paintSocial('friends');assert($('groupView').innerHTML.includes('7ABC00'))
for(let el of ['cfg','groupView','sp','citUI','fac'])for(let m of $(el).innerHTML.matchAll(/onclick="([^"]*)"/g))new Function('event',m[1])
console.log('panel markup OK')
myParty=null;needsLogin=true;identity=null;onlineMenu();assert($('citPlay').innerHTML.includes('Войти и играть'))
identity={uid:'test'};onlineMenu();assert($('citPlay').innerHTML.includes('Играть онлайн'))
drawParty();assert($('groupView').innerHTML.includes('Быстрый поиск'))
for(let m of $('groupView').innerHTML.matchAll(/onclick="([^"]*)"/g))new Function('event',m[1])
console.log('Account menu and invite actions OK')
online=false;needsLogin=false;identity=null;startNew()
assert(!VS.some(v=>v.o.t==='e'));assert.equal($('opp').innerHTML,'')
sel=G[1][2];sel.gear=[0,5,8];bag=[];save();assert(restore())
assert.deepEqual(G[1][2].gear,[0,5]);assert.deepEqual(bag,[8])
sel=G[1][2];selp();assert.equal((sockets(sel).match(/data-slotgear/g)||[]).length,2)
assert($('rack').innerHTML.includes('class="worn"'))
for(let page=0;page<6;page++){guide(page);assert($('cfg').innerHTML.includes('lessonArt'))}
for(let t=0;t<5;t++){catalog(t);assert.equal(($('cfg').innerHTML.match(/<article>/g)||[]).length,8)}
closeDlg();fight();assert($('opp').innerHTML.includes('enemyLinks'))
console.log('Scouting, save migration, inventory, atlas and lessons OK')

// Check rotation with real camera projection, including the reserve row and screen cutout offsets.
{
 const old={...view}
 for(const [a,b] of [[1,0],[0,1],[0,-1],[-1,0]]){
   const w=780,h=360,scale=.82
   Object.assign(view,{w,h,a,b,scale,x:27+(a<0?w:b>0?h:0)*scale,y:4+(a<0?h:b<0?w:0)*scale})
   let event=(x,y)=>({clientX:view.x+(a*x-b*y)*scale,clientY:view.y+(b*x+a*y)*scale})
   topY=45;lowY=h-8;areaW=510;cam.aspect=w/h;camU()
   for(let i=0;i<8;i++)for(let j of [4,5,6,7,9]){
     let p=new THREE.Vector3(i-3.5,0,j===9?5:j-3.5).project(cam)
     const e=event((p.x+1)*w/2,(1-p.y)*h/2)
     assert.deepEqual(cell(e),j===9?{b:i}:{x:i,y:j})
   }
 }
 Object.assign(view,old)
 console.log('Touch projection OK: four orientations, 160 board and reserve positions')
}

// Raycast against the actual globe, occluders and animated eyelids in head coordinates.
function testPortrait(model,h,fine){
  const rig=model.rig, {eyes,cranium,lids,face,gaze}=rig
  assert.equal(eyes.length,2)
  assert.equal(lids.parent,face)
  assert.equal(cranium.parent,face)
  assert.equal(lids.geometry.morphAttributes.position.length,4)
  for(const name of ['position','normal'])for(const m of lids.geometry.morphAttributes[name]){
    assert(m.array.every(Number.isFinite))
    assert.equal(m.count,lids.geometry.attributes.position.count)
  }
  measurePortrait(model,h,fine)
  const [offset,height]=(portraitRedesign[h]??heads[h]).eyes
  assert.equal(cranium.material,h===4?faceSkin:softPortraitSkin)
  if(h===8){cranium.geometry.computeBoundingBox();assert(cranium.geometry.boundingBox.min.y>-.36,"Dryad lower face length")}
  const ray=new THREE.Raycaster()
  const solids=face.children.filter(m=>!m.userData.ol)
  function firstHit(x,y){
    ray.set(face.localToWorld(new THREE.Vector3(x,y,1)),new THREE.Vector3(0,0,-1).transformDirection(face.matrixWorld))
    return ray.intersectObjects(solids,true)[0]?.object
  }
  for(const d of [-1,1]){
    const eye=eyes[d===1?1:0]
    assert.equal(eye.parent,face)
    assert.equal(eye.children[0].name,'Cornea')
    assert.equal(eye.position.x,d*offset)
    const p=eye.geometry.attributes.position
    let near=-Infinity,far=Infinity
    for(let i=0;i<p.count;i++){
      near=Math.max(near,p.getZ(i));far=Math.min(far,p.getZ(i))
    }
    assert(near>.09&&far<-.1)
    const centre=eye.position.clone()
    for(const blink of [0,.5,1]){
      gaze.set(.145,-.07,blink)
      posePortrait(rig)
      model.g.updateMatrixWorld(true)
      assert(eye.position.equals(centre)&&eye.rotation.y>.08&&eye.rotation.x!==0)
      for(const x of [-.035,0,.035]){
        const first=firstHit(centre.x+x,height)
        if(blink===0)assert(first===eye||first?.parent===eye,'globe occluded '+[h,fine,d,x])
        if(blink===1)assert(first===lids,'blink leaked '+[h,fine,d,x])
      }
      for(const [x,y] of [[.094,0],[-.091,0],[0,.057],[0,-.061]]){
        const surface=firstHit(centre.x+x*d,height+y)
        assert(surface===lids||surface===cranium,'socket leak '+[h,fine,d,blink,x,y])
      }
    }
  }
  gaze.set(0,0,0);posePortrait(rig)
}


// Check projected eye centres directly against front-facing triangles in the head's local space.
function testSockets(model,h,fine){
  const rig=model.rig
  if(!rig.gaze)return
  if(humanFaces.includes(h))return testPortrait(model,h,fine)
  const [offset,y,,,,clip]=socketsById[h]
  for(const x of [-offset,offset]){
    let surface=-Infinity,front=-Infinity
    for(const mesh of rig.face.children){
      if(!mesh.geometry||mesh.userData.ol)continue
      const {position:p,finishType:flag}=mesh.geometry.attributes
      for(let j=0;j<p.count;j+=3){
        const ax=p.getX(j),ay=p.getY(j)
        const bx=p.getX(j+1)-ax,by=p.getY(j+1)-ay,cx=p.getX(j+2)-ax,cy=p.getY(j+2)-ay
        const det=bx*cy-cx*by
        if(det<=1e-10)continue
        const u=((x-ax)*cy-(y-ay)*cx)/det,v=(bx*(y-ay)-by*(x-ax))/det
        if(u<-.00001||v<-.00001||u+v>1.00001)continue
        const z=(1-u-v)*p.getZ(j)+u*p.getZ(j+1)+v*p.getZ(j+2)
        if(flag?.getZ(j)===-1)surface=Math.max(surface,z)
        front=Math.max(front,z)
      }
    }
    assert(surface>clip&&surface>=front-.0001,'Obscured eye '+[h,fine,x,surface,front].join(' '))
  }
}

// Compare the actual jaw and chin geometry across heroes and detail levels.
const portraitProfiles=new Map()
function measurePortrait(model,h,fine){
  const rig=model.rig, p=rig.cranium.geometry.attributes.position
  const band=[-.26,-.161,-.094]
  const widths=band.map(()=>0)
  // Sample the same lateral position along two shared rings of the facial mesh.
  const cheek=[null,null,null]
  let bottom=Infinity,top=-Infinity
  for(let i=0;i<p.count;i++){
    const x=Math.abs(p.getX(i)), y=p.getY(i)
    bottom=Math.min(bottom,y);top=Math.max(top,y)
    for(let j=0;j<band.length;j++)if(Math.abs(y-band[j])<1e-6){
      widths[j]=Math.max(x,widths[j])
      const z=p.getZ(i),error=Math.abs(x-.18)
      if(z>.2&&(!cheek[j]||error<cheek[j].error))cheek[j]={error,z}
    }
  }
  assert(widths.every(x=>x>.13&&x<.36))
  const relief=cheek[2].z-cheek[1].z
  assert(widths[0]/widths[2]<.90,'soft jaw contour '+h)
  assert(relief>.035&&relief<.10,'cheekbone projection '+h+' '+relief)
  const colors=rig.cranium.geometry.attributes.color
  assert.equal(colors.count,p.count,'portrait color coverage '+h)
  assert(colors.array.every(v=>Number.isFinite(v)&&v>=0&&v<=1.15),'portrait color bounds '+h)
  const [jaw]=portraitStyle[h]
  assert(jaw!==0,'missing individual jaw styling '+h)
  const eyeLine=(rig.eyes[0].position.y-bottom)/(top-bottom)
  assert(eyeLine>.47&&eyeLine<.53,'eye line '+h+' '+eyeLine)
  const height=(top-bottom)*rig.face.scale.y
  const total=rig.face.position.y+top*rig.face.scale.y
  assert(total/height>4.1&&total/height<5.55,'head proportion '+h+' '+total/height)
  const shape=[bottom,...widths].map(x=>Math.round(x*1000)).join('/')
  if(fine){
    const arena=portraitProfiles.get(h)
    assert.equal(shape,arena.shape,'portrait mismatch '+h)
    assert(Math.abs(relief-arena.relief)<.008,'cheek mismatch '+h)
  }
  else{
    assert(!Array.from(portraitProfiles.values()).some(p=>p.shape===shape),'reused jaw profile '+h)
    portraitProfiles.set(h,{shape,relief})
  }
}

// Sample the rendered joints, including rotations inherited from shoulders and elbows.
function checkCostume(model,h){
  const rig=model.rig,point=new THREE.Vector3()
  const at=(joint,x=0,y=0,z=0)=>model.b.worldToLocal(joint.localToWorld(point.set(x,y,z))).clone()
  if(rig.cape){
    const p=rig.cape.children[0].geometry.attributes.position
    let collar=false
    for(let i=0;i<p.count;i++)if(p.getY(i)>.006&&p.getZ(i)+rig.cape.position.z>.04)collar=true
    assert(collar,'missing yoke '+h)
  }
  if(H[h].f==='nt'||h===13||h===24)assert(rig.gaze)
  if([13,15,31].includes(h))assert(rig.earL.parent===rig.face&&rig.earR.parent===rig.face)
  if(h===10)assert(rig.bud.parent===rig.face)
  const arms=rig.chains
  if(arms){
    assert.equal(arms.length,2)
    for(const c of arms){
      assert(c.palm.parent===c.elbow&&c.elbow.parent===c.arm)
      assert(c.arm.parent===model.b)
    }
    for(const key of ['blade','rightKnife','staff','grip'])if(rig[key])assert.equal(rig[key].parent,rig.rightPalm)
    for(const key of ['bow','shield','leftKnife'])if(rig[key])assert.equal(rig[key].parent,rig.leftPalm)
  }
  let tap=Infinity,smile=0,raised=0
  for(let i=0;i<=100;i++){
    const action=i<80?null:{name:H[h].anim.attack,p:(i-80)/20}
    choreograph(model,h,i*.11,0,0,action)
    model.g.updateMatrixWorld(true)
    if(rig.cranium){
      const blend=rig.cranium.morphTargetInfluences
      smile=Math.max(smile,blend[0]);raised=Math.max(raised,blend[1])
    }
    if(!action&&![2,10,18,23].includes(h)){
      for(const leg of model.lm)if(leg.sole){
        let y=Infinity
        for(const v of leg.sole)y=Math.min(y,point.copy(v).applyMatrix4(leg.p.matrixWorld).y)
        assert(Math.abs(y)<.048,'stance '+[h,i,y])
      }
    }
    if(!arms)continue
    for(const c of arms){
      const grip=at(c.palm),elbow=at(c.elbow)
      assert(Math.abs(elbow.distanceTo(grip)-c.lower)<.00001)
      assert(Math.abs(elbow.distanceTo(at(c.arm))-c.upper)<.00001)
      if([4,16,17,25].includes(h)){
        for(const p of [grip,elbow,elbow.clone().lerp(grip,.5)])
          assert(Math.hypot(p.x,p.z)-c.bulk*.4>.265,'arm too close to torso '+[h,i])
      }
    }
    if(rig.grip){
      const handle=rig.handle
      assert(at(rig.grip,...handle.toArray()).distanceTo(at(rig.leftPalm))<.001,'two-handed grip '+[h,i])
    }
    if(rig.bow){
      assert(at(rig.arrow).distanceTo(at(rig.rightPalm))<.001,'nock '+i)
      for(const string of rig.string)assert(at(string,0,-.5).distanceTo(at(rig.arrow))<.001)
    }
    if(rig.shield){
      const boss=at(rig.shield,0,0,.42)
      const blade=new THREE.Line3(at(rig.blade,0,.35),at(rig.blade,0,1.08))
      tap=Math.min(tap,blade.closestPointToPoint(boss,true,point).distanceTo(boss))
    }
  }
  if(rig.shield)assert(tap<.103,'shield salute '+[h,tap])
  if(rig.eyes)assert(smile>.4&&raised>.3,'expression '+h)
}


// Face integration across both LODs, even after reusing cached parts.
assert.equal(new Set(legends).size,H.length)
assert(legends.every(s=>s.length>55&&s.length<200))
for(let h=0;h<32;h++){
 for(const fine of [false,true]){
   const model=build(h,fine)
   testSockets(model,h,fine)
   checkCostume(model,h)
   if(h===2){
     const {pinionL,pinionR}=model.rig
     assert(pinionL&&pinionR&&pinionL.parent!==pinionR.parent)
     choreograph(model,h,0,0)
     const first=pinionL.rotation.z
     choreograph(model,h,.5,0)
     assert(Math.abs(first-pinionL.rotation.z)>.1)
     assert(Math.abs(pinionL.rotation.z+pinionR.rotation.z)<1e-6)
   }
   const head=model.rig.face
   const skin=head.children.find(m=>m.geometry?.attributes.finishType)
   assert(skin)
   assert.equal(!!model.rig.gaze,!sightless.has(h))
   if(humanFaces.includes(h)){
     assert(!skin.geometry.attributes.finishType.array.some((value,j)=>j%3===2&&value===-1))
     assert(model.rig.eyes.every(eye=>eye.parent===head))
   }else if(model.rig.gaze){
     assert(skin.geometry.attributes.finishType.array.some((value,j)=>j%3===2&&value===-1))
     assert.notEqual(skin.material,vertexMat)
   }
   let blink=0,glance=0
   for(let j=0;j<320;j++){
     choreograph(model,h,j/40,.123)
     if(!model.rig.gaze)continue
     blink=Math.max(blink,model.rig.gaze.z)
     glance=Math.max(glance,Math.abs(model.rig.gaze.x))
   }
   if(model.rig.gaze)assert((h===30?blink===0:blink>.93)&&glance>.06,'idle '+h)
   model.g.updateMatrixWorld(true)
   model.g.traverse(m=>{
     assert(m.matrixWorld.elements.every(Number.isFinite))
     if(m.geometry&&!m.userData.ol)for(const data of Object.values(m.geometry.attributes)){
       assert.equal(data.count,m.geometry.attributes.position.count)
       assert(data.array.every(Number.isFinite))
     }
   })
   model.om.dispose()
 }
}
console.log('32 portraits, 3D sockets, blink occlusion, facial expressions, grips, foot contact and codex OK')
