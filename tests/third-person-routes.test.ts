import { it, expect } from 'vitest';
import { THIRD_PERSON_CHARACTERS, THIRD_PERSON_INTERACTIONS } from '../src/third-person/content';
import { createGateCollider, createStaticColliders, FIRE_CIRCLE, planToWorld, WORLD_BOUNDS, WORLD_SCALE } from '../src/third-person/worldModel';
import { CampNavigation, GuidedWalk, PLAYER_RADIUS, interactionRange } from '../src/third-person/navigation';
import { moveCircle, circleIntersectsAabb } from '../src/third-person/collision';
import { SPAWN, GATE, BEACH_GATE, FRIEND_CAMP_CENTER, CAMP_RETURN, AERIAL_WATER_POLYGONS, OBJECT_PLACEMENTS } from '../src/third-person/sitePlan';

// Exercise the real movement resolver on a walkable grid. Teleporting to a quest
// would also pass when its trigger is buried inside a building.
for (const open of [false, true]) {
  it('can walk to every available destination with the gate ' + (open ? 'open' : 'closed'), () => {
    const colliders = createStaticColliders();
    if (!open) colliders.push(createGateCollider());
    const spawn = planToWorld(SPAWN);
    const radius = PLAYER_RADIUS;
    expect(colliders.filter(c => circleIntersectsAabb(spawn,radius,c))).toEqual([]);
    const width = 260, height = 180, step = WORLD_SCALE * 10;
    const seen = new Uint8Array(width * height);
    const sx=Math.round(SPAWN.x/10), sy=Math.round(SPAWN.y/10);
    const queue = [sy*width+sx];
    const targets = [
      ...THIRD_PERSON_INTERACTIONS.filter(t => open || !t.requiresGate).map(t => ({id:t.id, ...planToWorld(t), reach:Math.max(.92,t.radius*WORLD_SCALE)})),
      ...(open ? THIRD_PERSON_CHARACTERS.map(t => ({ id:t.id, ...planToWorld(t),reach:1.25 })) : []),
    ];
    for (let cursor=0; cursor<queue.length && targets.length; cursor++) {
      const index = queue[cursor];
      const p = {x:spawn.x+(index%width-sx)*step,z:spawn.z+(Math.floor(index/width)-sy)*step};
      for (let i=targets.length-1;i>=0;i--) {
        const t=targets[i];
        if (Math.hypot(p.x-t.x,p.z-t.z)<t.reach) targets.splice(i,1);
      }
      for (const offset of [-1,1,-width,width]) {
        const dest=index+offset;
        if (dest<0 || dest>=seen.length || seen[dest]) continue;
        const delta={x:offset%width*step, z:Math.trunc(offset/width)*step};
        const next=moveCircle(p,delta,radius,colliders,WORLD_BOUNDS);
        if (Math.hypot(p.x+delta.x-next.x,p.z+delta.z-next.z)<1e-6) {
          queue.push(dest);
          seen[dest]=1;
        }
      }
    }
    expect(targets.map(t=>t.id)).toEqual([]);
  });
}

it('the highlighted paths can actually be followed with collision enabled', () => {
  const statics=createStaticColliders(), gate=createGateCollider();
  const nav=new CampNavigation(statics,gate);
  let p=planToWorld(SPAWN);
  for(const entry of [...THIRD_PERSON_INTERACTIONS,...THIRD_PERSON_CHARACTERS]){
    const target=planToWorld(entry);
    const reach=interactionRange('radius' in entry ? entry.radius : undefined);
    const closed='radius' in entry && ['trunk','reservationBoard','gundula'].includes(entry.id);
    nav.setTarget(target,reach,closed);
    const colliders=closed?[...statics,gate]:statics;
    for(const next of nav.route(p)){
      const dx=next.x-p.x, dz=next.z-p.z, steps=Math.ceil(Math.hypot(dx,dz)/.03);
      for(let i=0;i<steps;i++){
        p=moveCircle(p,{x:dx/steps,z:dz/steps},PLAYER_RADIUS,colliders,WORLD_BOUNDS);
      }
    }
    expect(Math.hypot(p.x-target.x,p.z-target.z),entry.id).toBeLessThanOrEqual(reach);
  }
});

it('places all five friends around the actual fire and clear of furniture',()=>{
  const colliders=createStaticColliders();
  const campfire=THIRD_PERSON_INTERACTIONS.find(item=>item.id==='campfire')!;
  const center=planToWorld(campfire);
  expect(Object.keys(FIRE_CIRCLE)).toHaveLength(5);
  for(const [id,spot] of Object.entries(FIRE_CIRCLE)){
    const p=planToWorld(spot);
    expect(colliders.filter(c=>circleIntersectsAabb(p,PLAYER_RADIUS,c)),id).toEqual([]);
    expect(Math.hypot(center.x-p.x,center.z-p.z)).toBeLessThan(1.5);
  }
});

it('seals the entire reception yard until permission is granted',()=>{
  const colliders=createStaticColliders(), gate=createGateCollider();
  const nav=new CampNavigation(colliders,gate);
  for (const point of [CAMP_RETURN, FRIEND_CAMP_CENTER, BEACH_GATE]) {
    const target=planToWorld(point);
    nav.setTarget(target,1,true);
    expect(nav.route(planToWorld(SPAWN))).toEqual([]);
    nav.setTarget(target,1,false);
    expect(nav.route(planToWorld(SPAWN)).length).toBeGreaterThan(0);
  }
  expect(circleIntersectsAabb(planToWorld(GATE),PLAYER_RADIUS,gate)).toBe(true);
});

it('keeps the southwest beach, campsite and northeast arrival in reference orientation',()=>{
  expect(SPAWN.x).toBeGreaterThan(GATE.x);
  expect(SPAWN.y).toBeLessThan(GATE.y);
  expect(BEACH_GATE.x).toBeLessThan(GATE.x);
  expect(OBJECT_PLACEMENTS['beach-kiosk'].x).toBeLessThan(FRIEND_CAMP_CENTER.x);
  expect(OBJECT_PLACEMENTS['beach-kiosk'].y).toBeGreaterThan(FRIEND_CAMP_CENTER.y);
  const lake=createStaticColliders().find(c=>c.id==='water:main-lake')!;
  expect(circleIntersectsAabb(planToWorld({x:100,y:300}),PLAYER_RADIUS,lake)).toBe(true);
  expect(circleIntersectsAabb(planToWorld({x:295,y:1000}),PLAYER_RADIUS,lake)).toBe(false);
  expect(AERIAL_WATER_POLYGONS).toHaveLength(3);
  for(const entry of [CAMP_RETURN,...THIRD_PERSON_CHARACTERS]){
    const p=planToWorld(entry);
    expect(createStaticColliders().filter(c=>circleIntersectsAabb(p,PLAYER_RADIUS,c)).map(c=>c.id),
      'id' in entry?String(entry.id):'camp return').toEqual([]);
  }
});

it('guides a player through arrival and the reunion at 20 fps without crossing obstacles',()=>{
  const walls=createStaticColliders(), gate=createGateCollider();
  const nav=new CampNavigation(walls,gate);
  const walk=new GuidedWalk();
  let player=planToWorld(SPAWN);
  const sequence=[
    ...THIRD_PERSON_INTERACTIONS.filter(t=>t.kind==='story'),
    ...['andre','rene','lars','danny','gregor'].map(id=>THIRD_PERSON_CHARACTERS.find(t=>t.id===id)!),
    ...THIRD_PERSON_INTERACTIONS.filter(t=>t.id==='campfire'||t.kind==='minigame'),
  ];
  for (const entry of sequence) {
    const target=planToWorld(entry);
    const reach=interactionRange('radius' in entry ? entry.radius : undefined);
    const closed=['trunk','reservationBoard','gundula'].includes(entry.id);
    nav.setTarget(target,reach,closed);
    const colliders=closed?[...walls,gate]:walls;
    walk.start(nav.route(player));
    for(let i=0;i<1100 && walk.active;i++){
      const before=player;
      player=walk.advance(player,3.55/20,colliders);
      if (Math.hypot(player.x-target.x,player.z-target.z)<=reach) walk.stop();
      if (Math.hypot(before.x-player.x,before.z-player.z)>.178) throw Error('Discontinuous step at '+entry.id);
      if (colliders.some(c=>circleIntersectsAabb(player,PLAYER_RADIUS,c))) throw Error('Collision at '+entry.id);
    }
    expect(Math.hypot(player.x-target.x,player.z-target.z),entry.id).toBeLessThanOrEqual(reach);
    expect(walk.active).toBe(false);
  }
});

it('honours cancellation and never walks through a barrier',()=>{
  const walk=new GuidedWalk();
  const wall={id:'wall',minX:1,minZ:-1,maxX:1.1,maxZ:1};
  walk.start([{x:2,z:0}]);
  const stopped=walk.advance({x:0,z:0},2,[wall]);
  expect(walk.active).toBe(false);
  expect(stopped.x).toBeLessThanOrEqual(1-PLAYER_RADIUS);
  walk.start([{x:0,z:2}]);walk.stop();
  expect(walk.advance(stopped,1,[])).toEqual(stopped);
});
