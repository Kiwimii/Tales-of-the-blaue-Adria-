import * as T from 'three';
import { camper } from '../camper';
import { batchScenery } from '../landscape';
import { character, glow, gold, mesh, cylinder, cream, navy, pose, red, ring, shade, teal } from './set';
import { bushes, type Round } from './round';

function zelthecke(g:T.Group){
  const leaves=new T.Group();
  g.add(leaves);
  const colors=[0x23583e,0x467742,0x356544,0x559653,0x83a942];
  for(let i=-16;i<=16;i++){
    const x=i*.28;
    const h=.34+Math.cos(i*13.8)*.047;
    const bush=mesh(leaves,new T.IcosahedronGeometry(.45,1),colors[Math.abs(i)%3],x,h,-.69);
    bush.scale.set(1,1.1,.94);
    bush.rotation.z=i;
    for(let j=0;j<7;j++){
      const angle=Math.PI*j/7;
      const y=h+.48*Math.cos(angle),z=-.69+.41*Math.sin(angle);
      const leaf=mesh(leaves,new T.IcosahedronGeometry(.135,0),colors[Math.abs(i*9+j*3)%5],x+.08*Math.sin(i+j),y,z);
      leaf.scale.set(1.05,.8,.93);
      if((j+3*i)%9===0)mesh(leaves,new T.SphereGeometry(.035,6,5),0xff8e64,x,y+.05,z+.126);
    }
  }
  for(const part of leaves.children)part.userData.rigid=true;
  batchScenery(leaves,true);
}

function olli(g:T.Group){
  // Olli patrols the hedge. Uli is a different character at the gate.
  const man=camper({name:'Olli',role:'Kontrollgang',shirt:0x4994c3,skin:0xe4ac80,hair:0x523329,trousers:navy},true);
  for(const side of [-1,1]){
    const whisker=mesh(man.userData.body,new T.SphereGeometry(.04,8,6),0x523329,side*.037,1.835,.271);
    whisker.scale.set(1.23,.56,.47);
    whisker.rotation.z=-side*.24;
  }
  shade(man,.41,0,.014,0);
  g.add(man);
  return man;
}

export function hedgeScene(g:T.Group,reduced:boolean,heads:T.Vector3[]){
  zelthecke(g);
  const hero=character(g,'',-.56,.73);
  hero.rotation.y=2.26;
  for(let i=0;i<2;i++){
    const arm=hero.userData.arms[i];
    arm.rotation.z=i===0?.48:-.48;
    hero.userData.legs[i].rotation.z=i===0?-.044:.044;
  }
  const guards=[olli(g),character(g,'gundula',0,0)];
  const lamps=guards.map(guard=>{
    const torch=new T.Group();
    guard.add(torch);
    cylinder(torch,navy,.065,.28,0,0,0).rotation.x=Math.PI/2;
    cylinder(torch,0x46525b,.093,.076,0,0,.13).rotation.x=Math.PI/2;
    return glow(cylinder(torch,gold,.078,.01,0,0,.172),1.2);
  });
  const lampPos=new T.Vector3(),dir=new T.Vector3(),up=new T.Vector3(0,1,0);
  const light=new T.SpotLight(gold,11,6,.37,.45);
  g.add(light,light.target);
  const beam=new T.Mesh(new T.ConeGeometry(.54,1,30,1,true),
    new T.MeshBasicMaterial({transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide}));
  g.add(beam);
  const footprint=ring(g,gold,.54,.016,0,.021,0);
  // Stretch the stream from its fixed origin to the player's horizontal aim.
  const arc=new T.QuadraticBezierCurve3(
    new T.Vector3(0,.715,.62), new T.Vector3(.5,1.05,.21), new T.Vector3(1,.46,-.20));
  const stream=glow(mesh(g,new T.TubeGeometry(arc,22,.009,7,false),0xffda73,-.43,0,0),.57);
  const patches=bushes.map(x=>{
    const bush=new T.Group();bush.position.set(x,.46,-.038);g.add(bush);
    const leaves=Array.from({length:6},(_,i)=>{
      const a=i/6*Math.PI*2;
      const leaf=glow(mesh(bush,new T.SphereGeometry(.062,8,6),0x92be4a,.09*Math.cos(a),.09*Math.sin(a),0),.07);
      leaf.scale.set(1.46,.65,.29);leaf.rotation.z=a;
      return leaf;
    });
    const rim=glow(ring(bush,gold,.214,.011,0,0,.02),.58);
    rim.rotation.x=0;
    return {bush,leaves,rim};
  });
  const focusRing=glow(ring(g,cream,.079,.011,0,.46,.085));
  focusRing.rotation.x=0;
  const fireflies=new T.InstancedMesh(new T.SphereGeometry(.011,5,4),new T.MeshBasicMaterial({color:0xffe786}),28);
  fireflies.frustumCulled=false;g.add(fireflies);
  const drops=new T.InstancedMesh(new T.SphereGeometry(.014,6,4),new T.MeshBasicMaterial({color:0xffe69b}),24);
  drops.frustumCulled=false;
  g.add(drops);
  const dot=new T.Object3D();
  const fill=new T.PointLight(0xffcf83,1.8,3.8);
  fill.position.set(.9,1.65,1.54);
  g.add(fill);

  return (r:Round)=>{
    const clock=reduced?0:r.clock;
    const active=r.phase==='relieve'&&r.held;
    const side=r.inspection%2;
    const turn=r.caught?1:r.phase==='relieve'?T.MathUtils.smoothstep(r.turn,0,1):0;
    const color=r.beam==='danger'?red:r.beam==='warn'?gold:teal;
    pose(hero,clock,0,active?.52:.18,active?.52:.18);
    hero.userData.body.rotation.x=active?.065:0;
    patches.forEach(({bush,leaves,rim},i)=>{
      const done=r.relieved>=(i+1)/3,now=r.patch===i&&!done;
      bush.rotation.z=now?clock*.41:0;
      rim.visible=now;
      leaves.forEach(leaf=>{
        leaf.material.color.setHex(done?teal:now?gold:0x478443);
        leaf.material.emissiveIntensity=now?.65:done?.14:0;
      });
    });
    focusRing.position.x=r.x;
    focusRing.visible=r.phase==='relieve';
    focusRing.material.color.setHex(r.aligned?teal:cream);
    for(let i=0;i<28;i++){
      dot.position.set(3.2*Math.sin(i*12.3)+.12*Math.cos(clock*.8+i),.43+Math.cos(i*15)*.71+.65+.12*Math.sin(clock+i),-.56+Math.cos(i*7)*.98);
      dot.scale.setScalar(.6+.42*Math.sin(clock*1.52+i));
      dot.updateMatrix();fireflies.setMatrixAt(i,dot.matrix);
    }
    fireflies.instanceMatrix.needsUpdate=true;
    stream.scale.x=.43+r.x;
    hero.rotation.y=2.58-.38*r.x;
    stream.visible=drops.visible=active;
    if(active){
      for(let i=0;i<24;i++){
        const t=(clock*2.7+i*.618)%1;
        if(i<11){
          arc.getPoint(t,dot.position);dot.position.x=dot.position.x*stream.scale.x-.43;
        }else dot.position.set(r.x+.13*Math.cos(i*1.35)*t,.51+.55*t-.78*t*t,-.19+.23*t*Math.abs(Math.sin(i)));
        dot.scale.setScalar(i<11?1.12:1-t*.65);
        dot.updateMatrix();drops.setMatrixAt(i,dot.matrix);
      }
      drops.instanceMatrix.needsUpdate=true;
    }
    guards.forEach((npc,i)=>{
      const s=i===0?-1:1, focus=side===i?turn:0;
      const motion=clock*1.4+i*2.38;
      npc.position.set(s*(1.9+.3*Math.sin(motion)-.22*focus),0,-1.53);
      npc.rotation.y=T.MathUtils.lerp(s*(1.42+.26*Math.cos(motion)),Math.atan2(-.56-npc.position.x,2.26),focus);
      pose(npc,clock,reduced?0:.48*(1-focus),i===0?1.1+.44*focus:0,i===1?1.1+.44*focus:0);
      heads[i].copy(npc.position);heads[i].y=1.79;
      const arm=npc.userData.arms[i];
      const lamp=lamps[i];
      lamp.parent!.position.set(0,-.52,.04).applyEuler(arm.rotation).add(arm.position);
      lamp.material.emissive.setHex(side===i?color:gold);
      lamp.parent!.rotation.x=.35;
      if(side===i)lamp.getWorldPosition(lampPos);
    });
    light.color.setHex(color);
    light.position.copy(lampPos);
    const target=light.target.position;
    target.set(T.MathUtils.lerp((side?1:-1)*3.05,-.56,turn),.025,.73);
    footprint.position.copy(target);
    footprint.material.color.setHex(color);
    beam.material.color.setHex(color);
    beam.material.opacity=.065+.16*turn;
    dir.subVectors(lampPos,target);
    beam.position.copy(target).addScaledVector(dir,.5);
    beam.scale.y=dir.length();
    beam.quaternion.setFromUnitVectors(up,dir.normalize());
    light.visible=beam.visible=footprint.visible=r.phase==='relieve'||r.caught;
  };
}
