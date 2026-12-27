import * as T from 'three';
import { flightPoint } from '../pong';
import { goals, pins, cupPositions, Round, type GameId } from './round';
import { lakeside, character, pose, box, mesh, ring, shade, cylinder, cup, table, glow, gold, cream, teal, red, navy } from './set';

type Paint = (r:Round)=>void;
const lerp = T.MathUtils.lerp;
const clamp = (x:number) => T.MathUtils.clamp(x,0,1);
const TAU=Math.PI*2;
const palette=[0xff7959,0x53cab9,0xf5bd47];

export class Arena {
  readonly scene=new T.Scene();
  readonly camera=new T.PerspectiveCamera(42,1,.05,95);
  private readonly time:{value:number};
  private readonly paint:Paint;
  private readonly ray=new T.Raycaster();
  private readonly face=new T.Plane(new T.Vector3(0,1,0),-.76);
  private readonly at=new T.Vector3();
  private readonly sparks=new T.InstancedMesh(new T.OctahedronGeometry(.034),
    new T.MeshBasicMaterial({color:0xffffff}),32);
  private readonly transform=new T.Object3D();
  private readonly focal=new T.Vector3();
  private readonly eye=new T.Vector3();
  private aspect=0;
  private span=3;
  private fov=40;
  constructor(readonly id:GameId,high:boolean,private readonly reduced:boolean){
    this.time=lakeside(this.scene,id,high);
    this.scene.add(this.sparks);
    this.sparks.frustumCulled=false;
    for(let i=0;i<32;i++) this.sparks.setColorAt(i,new T.Color([cream,gold,teal,red][i%4]));
    const group=new T.Group();
    this.scene.add(group);
    this.paint=this[id](group);
  }

  private frame(eye:T.Vector3, center:T.Vector3, fov:number, span:number){
    this.eye.copy(eye);
    this.camera.position.copy(eye);
    this.camera.lookAt(center);
    this.focal.copy(center);
    this.span=span;
    this.fov=fov;
  }

  draw(r:Round,renderer:T.WebGLRenderer,aspect:number){
    if(this.aspect!==aspect){
      this.aspect=aspect;
      const c=this.camera;
      const distance=this.eye.distanceTo(this.focal);
      const horizontal=2*Math.atan(this.span/(2*distance*aspect))*180/Math.PI;
      c.fov=Math.max(this.fov+(aspect>1.8?4:0), horizontal);
      c.aspect=aspect;
      c.updateProjectionMatrix();
      // Leave space below the action for controls without distorting the arena.
      c.projectionMatrix.elements[9]+=aspect>1.8?.136:.105;
      c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    }
    if(this.id==='hedge'){
      const pan=this.reduced?0:clamp((1.28-aspect)*1.95)*(r.distance-.5)*4.65;
      this.camera.position.x=this.eye.x+pan;
    }
    this.time.value=this.reduced?0:r.clock;
    this.sparks.visible=false;
    this.paint(r);
    renderer.render(this.scene,this.camera);
  }

  boardPoint(x:number,y:number){
    this.ray.setFromCamera(new T.Vector2(x*2-1,1-y*2),this.camera);
    const p=this.ray.ray.intersectPlane(this.face,this.at);
    if(!p||Math.abs(p.x)>1.4||Math.abs(p.z)>1.32)return null;
    return {x:T.MathUtils.clamp(p.x,-1.12,1.12),z:T.MathUtils.clamp(p.z,-1.02,1.02)};
  }

  private burst(x:number,y:number,z:number,t:number){
    if(this.reduced||t<0||t>1)return;
    const o=this.transform;
    for(let i=0;i<32;i++){
      const a=i*2.39, d=(.54+i%7*.1)*t;
      o.position.set(x+Math.cos(a)*d,y+(.5+i%5*.19)*4*t*(1-t),z+Math.sin(a)*d);
      o.scale.set(1-t,2*(1-t),.54*(1-t));
      o.rotation.set(i+t*7,a,t*11);o.updateMatrix();this.sparks.setMatrixAt(i,o.matrix);
    }
    this.sparks.instanceMatrix.needsUpdate=true;
    this.sparks.visible=true;
  }

  private beerPong(g:T.Group):Paint{
    this.frame(new T.Vector3(0,2.13,3.54),new T.Vector3(0,1.17,0),40,1.96);
    table(g,1.68,2.82,.77);
    const balls=cupPositions.map(({x,z},i)=>{
      const m=cup(g,red);m.position.set(x,.9125,z);
      ring(g,cream,.183,.007,x,.778,z);
      const halo=glow(ring(g,gold,.17,.014,x,1.057,z),1.2);
      return {m,halo,i};
    });
    for(const s of [-1,1]){
      box(g,gold,.02,.006,.42,.68*s,.772,.95);
      box(g,gold,.02,.006,.15,.61*s,.772,.95);
    }
    const ball=mesh(g,new T.SphereGeometry(.047,24,16),0xffd24f,0,1,0);
    const shadow=shade(g,.066,0,.779,0);
    const cross=glow(ring(g,cream,.054,.009,0,1.074,0));
    const trail=new T.InstancedMesh(new T.SphereGeometry(.0135,8,6),new T.MeshBasicMaterial({color:0xfff0ae}),17);
    const m=new T.Matrix4();trail.frustumCulled=false;g.add(trail);
    return r=>{
      const active=r.phase==='aim'||r.phase==='power'||r.phase==='ready';
      const t=r.phase==='flight'?r.elapsed:active?0:1.16;
      const x=r.phase==='ready'?0:r.currentAim,z=r.phase==='ready'?-.46:r.currentDepth;
      for(const entry of balls){
        const sunk=(r.scores[entry.i]??0)>=58 || (entry.i===r.stage&&r.hit&&t>.74);
        entry.halo.visible=entry.i===r.stage&&!sunk;
        const wall=entry.m.children[0];
        if(wall instanceof T.Mesh)wall.material.color.setHex(sunk?teal:entry.i===r.stage?gold:red);
        entry.m.position.y=.9125;
        if(sunk&&entry.i===r.stage)entry.m.position.y+=.05*Math.sin(Math.PI*clamp((t-.74)/.26));
      }
      const aim=.5+x/.66, power=.5-(z+.84)/.66;
      const p=flightPoint(aim,power,Math.min(.74,t));
      if(t>.74){
        const u=t-.74;
        if(r.hit) p.y=Math.max(.82,p.y-4*u);
        else {
          const bounce=Math.max(0,u-.056);
          p.y=Math.max(.818,1.055-4.1*u,.818+1.57*bounce-4.905*bounce*bounce);
          p.x+=Math.sign(x-r.cup.x||.01)*u*.36;p.z+=u*.8;
        }
      }
      ball.position.set(p.x,p.y,p.z);
      shadow.position.set(p.x,.78,p.z);shadow.visible=!r.hit||t<.74;
      cross.visible=active;cross.position.set(x,1.075,z);
      trail.visible=active;
      if(active){
        for(let i=0;i<17;i++){
          const dot=flightPoint(aim,power,(i+1)*.74/18);
          trail.setMatrixAt(i,m.makeTranslation(dot.x,dot.y,dot.z));
        }
        trail.instanceMatrix.needsUpdate=true;
      }
      if(r.hit&&t>=.74)this.burst(x,1.04,z,(t-.74)*1.7);
    };
  }

  private flipCup(g:T.Group):Paint{
    this.frame(new T.Vector3(.26,1.83,3.56),new T.Vector3(0,1.06,0),41,2.7);
    table(g,2.5,1.24,.79);
    const models=[0,1,2].map((i)=>{
      const x=(i-1)*.62;
      const m=cup(g,palette[i]);
      const mark=ring(g,cream,.225,.009,x,.798,-.186);
      const shadow=shade(g,.15,x,.803,.495);
      for(const sign of [-1,1]){
        const stripe=box(g,cream,.012,.003,.198,x+sign*.254,.792,.28);
        stripe.rotation.y=sign*.12;
      }
      return {m,x,mark,shadow};
    });
    const marker=glow(ring(g,gold,.191,.012,0,.802,.531));
    const spectators=[character(g,'andre',-1.42,-1.48),character(g,'rene',1.42,-1.48)];
    return r=>{
      for(const [i,{m,x,mark,shadow}] of models.entries()){
        const now=i===r.stage, finished=i<r.stage || now && ['feedback','done'].includes(r.phase);
        const t=finished?1:now&&r.phase==='flight'?clamp(r.elapsed/.82):0;
        const success=now?r.hit:r.scores[i]>=58;
        const arc=4*t*(1-t);
        const angle=success?Math.PI*3:Math.PI*(now&&r.value<r.flipGoal?2.5:3.5);
        const travel=now?r.value-r.flipGoal:0;
        const z=lerp(.54,-.185-travel*.36,t);
        m.rotation.x=-angle*t+(now&&r.held?r.value*.29:0);
        const settle=success&&t===1&&now&&r.phase==='flight'?.047*Math.abs(Math.sin((r.elapsed-.82)*18))*(1-clamp((r.elapsed-.82)/.33)):0;
        m.position.set(x,.946+arc*(.73+travel*.35)+settle,z);
        mark.material.color.setHex(finished?(success?teal:red):now?gold:cream);
        mark.material.emissive.setHex(now?0x9b6222:0);
        shadow.position.z=z;shadow.scale.setScalar(1-.55*arc);
        if(now&&success&&r.phase==='flight')this.burst(x,1,z,(r.elapsed-.82)*2);
      }
      marker.position.x=(r.stage-1)*.62;
      marker.visible=r.phase==='charge'||r.phase==='ready';
      marker.scale.setScalar(1+r.value*.15);
      spectators.forEach((npc,i)=>pose(npc,r.clock,0,r.hit?2.3:.36,r.hit?2.4:.24+i*.15));
    };
  }

  private flunkyball(g:T.Group):Paint{
    this.frame(new T.Vector3(0,1.72,5.86),new T.Vector3(0,.68,-.3),38,4.87);
    const bottle=new T.Group();g.add(bottle);
    bottle.position.z=-1.24;
    cylinder(bottle,0x276047,.132,.52,0,.26,0);
    mesh(bottle,new T.CylinderGeometry(.055,.132,.144,20),0x276047,0,.586,0);
    cylinder(bottle,0x235539,.055,.23,0,.736,0);
    cylinder(bottle,gold,.064,.043,0,.848,0);
    cylinder(bottle,cream,.136,.21,0,.29,0);
    cylinder(bottle,red,.138,.059,0,.294,0);
    ring(g,cream,.422,.024,0,.015,-1.24);
    for(const side of [-1,1]){
      box(g,cream,.046,.015,4.87,side*1.63,.011,.43);
      for(const end of [-1.94,2.8]){
        mesh(g,new T.ConeGeometry(.15,.43,10),0xf3722c,1.64*side,.211,end);
        cylinder(g,cream,.10,.057,1.64*side,.198,end);
      }
    }
    const runner=character(g,'jule',1,-1.91);
    const ball=mesh(g,new T.SphereGeometry(.135,24,16),0xf35d32,0,.47,1.75);
    for(const i of [0,1,2])ring(ball,cream,.134,.009,0,0,0).rotation.set(i===0?0:Math.PI/2,0,i===2?Math.PI/2:0);
    const shadow=shade(g,.12,0,.015,0);
    const aim=glow(ring(g,gold,.184,.023,0,.4,-1.09));
    aim.rotation.x=0;
    return r=>{
      const launch=r.phase==='flight',targeting=r.phase==='ready'||r.phase==='aim';
      const t=targeting?0:launch?clamp(r.elapsed/.68):1;
      const dx=targeting?(r.aim-.5)*2.65:r.direction;
      aim.visible=targeting;aim.position.x=dx;
      const roll=launch?Math.max(0,r.elapsed-.68):0;
      const z=lerp(2.16,-1.085,t)-roll*2;
      ball.visible=launch||targeting;
      ball.position.set(dx*t,.66-.35*t+2.27*t*(1-t)-Math.min(.17,roll*2),z);
      ball.rotation.x=-t*8;
      shadow.visible=ball.visible;shadow.position.set(ball.position.x,.014,z);
      bottle.rotation.x=r.hit?-Math.PI*.49*(launch?clamp((r.elapsed-.68)*4):1):0;
      bottle.position.y=.129*Math.abs(Math.sin(bottle.rotation.x));
      if(r.hit&&launch)this.burst(0,.13,-1.24,(r.elapsed-.68)*1.85);
      const progress=runner.userData.steps??0;
      const dt=Math.max(0,r.clock-(runner.userData.clock??0));
      runner.userData.clock=r.clock;
      runner.userData.steps=r.steps===0?0:T.MathUtils.damp(progress,r.steps,15,dt);
      runner.position.z=-1.91+runner.userData.steps*.43;
      runner.position.x=.98;
      pose(runner,r.clock,r.phase==='sprint'?1:0,r.phase==='stop'?2.4:0,r.phase==='stop'?2.5:0);
    };
  }

  private hedge(g:T.Group):Paint{
    this.frame(new T.Vector3(0,2.45,7.3),new T.Vector3(0,.84,0),38,this.reduced?7.53:3.85);
    const hero=character(g,'',-2.85,.56);
    hero.rotation.y=Math.PI/2;
    const guards=[character(g,'uli',-1.46,-1.86),character(g,'gundula',1.46,-1.86)];
    for(let i=0;i<23;i++){
      const bush=mesh(g,new T.IcosahedronGeometry(.49,0),[0x23583e,0x467742,0x356544][i%3],(i-11)*.4,.43,-.71);
      bush.rotation.z=i;
    }
    const light=new T.SpotLight(gold,12,6,.45,.43);
    light.target.position.set(0,.1,.56);g.add(light,light.target);
    const beam=new T.Mesh(new T.ConeGeometry(.82,3.24,32,1,true),new T.MeshBasicMaterial({transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide}));
    const footprint=ring(g,gold,.73,.02,0,.021,0);g.add(beam);
    const up=new T.Vector3(0,1,0),dir=new T.Vector3();
    const flags=[-2.88,-.96,.96,2.88].map(x=>{
      cylinder(g,cream,.034,.59,x,.295,1.19);
      return glow(mesh(g,new T.SphereGeometry(.092,10,8),gold,x,.63,1.19));
    });
    return r=>{
      const x=-2.87+r.distance*5.74;
      hero.position.x=x;
      const moving=r.phase==='walk'&&r.held;
      hero.scale.y=moving?.67:.565;
      pose(hero,r.clock,moving?.65:0);
      const watch=r.phase==='walk'&&r.beam!=='safe';
      const alarm=r.phase==='feedback'||r.phase==='done'&&r.alarms>=3;
      const side=r.distance<.5?0:1;
      const guard=guards[side];
      guards.forEach((npc,i)=>{
        npc.rotation.y=watch&&side===i?Math.atan2(x-npc.position.x,2.4):i?1.86:-1.86;
        pose(npc,r.clock,0,side===i&&watch?1.31:0,0);
      });
      const state=alarm||r.beam==='danger'?red:r.beam==='warn'?gold:teal;
      beam.material.color.setHex(state);light.color.setHex(state);
      light.position.set(guard.position.x,1.31,-1.65);
      light.target.position.set(watch||alarm?x:guard.position.x+(side?1:-1)*1.73,.02,.56);
      footprint.position.copy(light.target.position);
      footprint.material.color.setHex(state);
      dir.subVectors(light.position,light.target.position);
      beam.position.copy(light.target.position).addScaledVector(dir,.5);
      beam.scale.y=dir.length()/3.24;
      beam.quaternion.setFromUnitVectors(up,dir.normalize());
      flags.forEach((f,i)=>{f.material.emissive.setHex(r.distance>=i/3?teal:gold);});
    };
  }

  private maslHole(g:T.Group):Paint{
    this.frame(new T.Vector3(0,4.79,1.9),new T.Vector3(0,.76,0),52,3.2);
    table(g,2.55,2.35,.76);
    // Brass corner pins and inlaid diamonds frame the felt.
    for(const s of [-1,1]){
      for(const v of [-1,1])cylinder(g,gold,.031,.018,s*1.235,.876,v*1.09);
      for(let i=-3;i<=3;i++){
        box(g,cream,.033,.005,.033,s*1.24,.874,i*.28).rotation.y=Math.PI/4;
        box(g,cream,.033,.005,.033,i*.29,.874,s*1.14).rotation.y=Math.PI/4;
      }
    }
    const pockets=goals.map(({x,z})=>{
      cylinder(g,0x081d23,.159,.012,x,.763,z);
      return glow(ring(g,gold,.174,.017,x,.78,z));
    });
    for(const [x,z] of pins){
      cylinder(g,0xd38735,.112,.128,x,.823,z);
      cylinder(g,cream,.092,.02,x,.893,z);
      cylinder(g,navy,.064,.02,x,.905,z);
    }
    for(const s of [-1,1]){
      box(g,0xa8683a,.084,.144,2.35,s*1.24,.8,0);
      box(g,0xa8683a,2.42,.144,.084,0,.8,s*1.14);
    }
    const ball=mesh(g,new T.SphereGeometry(.08,24,16),0xffcd46,0,.84,0);
    ball.material.roughness=.24;
    const target=ring(g,cream,.068,.009,0,.776,0);
    ring(ball,cream,.079,.005,0,0,0);
    const shadow=shade(g,.081,0,.769,0);
    const circle=ring(g,cream,.209,.011,0,.786,0);
    return r=>{
      const goal=goals[r.stage];
      const sunk=r.phase==='feedback'||r.phase==='done';
      ball.rotation.x=r.ball.z/.08;
      ball.rotation.z=-r.ball.x/.08;
      ball.position.set(r.ball.x,.84,r.ball.z);
      ball.scale.setScalar(sunk?1-clamp(r.elapsed*4):1);
      shadow.position.set(r.ball.x,.77,r.ball.z);
      shadow.visible=!sunk;
      target.visible=!!r.target;
      if(r.target)target.position.set(r.target.x,.776,r.target.z);
      circle.position.set(goal.x,.79,goal.z);
      circle.scale.setScalar(this.reduced?1:1.13+.14*Math.sin(r.clock*4));circle.visible=!sunk;
      pockets.forEach((p,i)=>{
        const color=i<r.scores.length?teal:i===r.stage?gold:0x35585a;
        p.material.color.setHex(color);p.material.emissive.setHex(color);
        p.material.emissiveIntensity=i===r.stage?1.15:.2;
      });
      if(r.phase==='feedback')this.burst(goal.x,.8,goal.z,r.elapsed);
    };
  }

  private ronnyBattle(g:T.Group):Paint{
    this.frame(new T.Vector3(0,1.31,4.33),new T.Vector3(0,1.05,0),39,3.04);
    const ronny=character(g,'ronny',0,-.17);
    ronny.scale.setScalar(.87);
    const others=[character(g,'manni',-1.45,-1.71),character(g,'susi',1.45,-1.71)];
    const bulbs=palette.map((color,i)=>{
      const x=(i-1)*.65;
      cylinder(g,navy,.23,.47,x,.235,.39);
      cylinder(g,cream,.233,.047,x,.478,.39);
      return glow(cylinder(g,color,.204,.137,x,.567,.39));
    });
    const spot=new T.PointLight(cream,1,4);
    spot.position.set(0,1.14,1.1);g.add(spot);
    const carpet=cylinder(g,0x943d43,1.35,.038,0,.021,-.11);
    ring(g,gold,1.245,.02,0,.042,-.11);
    carpet.receiveShadow=true;
    return r=>{
      const i=r.phase==='answer'?(r.answers.at(-1)??-1):r.speaking;
      const win=r.phase==='feedback'&&r.hit;
      bulbs.forEach((b,j)=>{
        b.position.y=.567-(j===i?.075:0);
        b.material.emissiveIntensity=j===i?1.3:.07;
      });
      spot.color.setHex(i===-1?cream:palette[i]);
      ronny.rotation.y=i===-1?0:(i-1)*.38;
      pose(ronny,r.clock,0,i===0||i===1?2.14:.16,i===1||i===2?2.14:.16);
      others.forEach(o=>pose(o,r.clock,0,win?2.47:.29,win?2.21:.14));
      if(win)this.burst(0,.83,.5,r.elapsed);
    };
  }

  dispose(){
    const shapes=new Set<T.BufferGeometry>(),materials=new Set<T.Material>();
    this.scene.traverse(o=>{
      if(o instanceof T.Mesh){
        shapes.add(o.geometry);
        for(const m of Array.isArray(o.material)?o.material:[o.material])materials.add(m);
        if(o instanceof T.InstancedMesh)o.dispose();
      }
      if(o instanceof T.Light && 'shadow' in o) (o.shadow as T.LightShadow)?.dispose();
    });
    shapes.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
    this.scene.clear();
  }
}
