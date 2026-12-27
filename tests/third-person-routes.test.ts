import { it, expect } from 'vitest';
import { THIRD_PERSON_CHARACTERS, THIRD_PERSON_INTERACTIONS } from '../src/third-person/content';
import { createGateCollider, createStaticColliders, FIRE_CIRCLE, planToWorld, WORLD_BOUNDS, WORLD_SCALE } from '../src/third-person/worldModel';
import { CampNavigation, PLAYER_RADIUS, interactionRange } from '../src/third-person/navigation';
import { moveCircle, circleIntersectsAabb } from '../src/third-person/collision';
import { ARRIVAL_STORY_PLACEMENTS } from '../src/game/aerialCampgroundPlan';

// Exercise the real movement resolver on a walkable grid. Teleporting to a quest
// would also pass when its trigger is buried inside a building.
for (const open of [false, true]) {
  it('can walk to every available destination with the gate ' + (open ? 'open' : 'closed'), () => {
    const colliders = createStaticColliders();
    if (!open) colliders.push(createGateCollider());
    const trunk = ARRIVAL_STORY_PLACEMENTS.trunk;
    const spawn = planToWorld({x:trunk.x-145,y:trunk.y+10});
    const radius = PLAYER_RADIUS;
    expect(colliders.filter(c => circleIntersectsAabb(spawn,radius,c))).toEqual([]);
    const width = 260, height = 180, step = WORLD_SCALE * 10;
    const seen = new Uint8Array(width * height);
    const queue = [161*width+75];
    const targets = [
      ...THIRD_PERSON_INTERACTIONS.filter(t => open || !t.requiresGate).map(t => ({id:t.id, ...planToWorld(t), reach:Math.max(.92,t.radius*WORLD_SCALE)})),
      ...(open ? THIRD_PERSON_CHARACTERS.map(t => ({ id:t.id, ...planToWorld(t),reach:1.25 })) : []),
    ];
    for (let cursor=0; cursor<queue.length && targets.length; cursor++) {
      const index = queue[cursor];
      const p = {x:spawn.x+(index%width-75)*step,z:spawn.z+(Math.floor(index/width)-161)*step};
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
  let p=planToWorld({x:755,y:1610});
  for(const entry of [...THIRD_PERSON_INTERACTIONS,...THIRD_PERSON_CHARACTERS]){
    const target=planToWorld(entry);
    const reach=interactionRange('radius' in entry ? entry.radius : undefined);
    const closed=['trunk','reservationBoard','gundula'].includes(entry.id);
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
