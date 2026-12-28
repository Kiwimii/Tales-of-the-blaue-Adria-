import * as T from 'three';
import { flightPoint } from '../pong';
import { cupPositions, flipRings, gateDistance, Round, type GameId } from './round';
import { hedgeScene } from './hedge';
import { maslScene } from './masl';
import { lakeside, character, pose, box, mesh, ring, shade, cylinder, cup, table, glow, gold, cream, teal, red, navy } from './set';

type Paint = (r:Round)=>void;
const lerp = T.MathUtils.lerp;
const clamp = (x:number) => T.MathUtils.clamp(x,0,1);
const palette=[0xff7959,0x53cab9,0xf5bd47];

function trajectory(g:T.Group){
  const trail=new T.InstancedMesh(new T.SphereGeometry(.011,8,6),new T.MeshBasicMaterial({color:cream}),24);
  const m=new T.Matrix4();trail.frustumCulled=false;g.add(trail);
  return (visible:boolean,lock:boolean,point:(u:number)=>{x:number;y:number;z:number})=>{
    trail.visible=visible;
    if(!visible)return;
    trail.material.color.setHex(lock?0x60ffe1:0xfff4bf);
    for(let i=0;i<24;i++){
      const p=point((i+1)/24);
      trail.setMatrixAt(i,m.makeTranslation(p.x,p.y,p.z));
    }
    trail.instanceMatrix.needsUpdate=true;
  };
}

export class Arena {
  readonly scene=new T.Scene();
  readonly camera=new T.PerspectiveCamera(42,1,.05,95);
  private readonly time:{value:number};
  private readonly paint:Paint;
  private readonly headPositions=[new T.Vector3(),new T.Vector3()];
  private readonly screenPoint=new T.Vector3();
  private readonly sparks=new T.InstancedMesh(new T.OctahedronGeometry(.034),
    new T.MeshBasicMaterial({color:0xffffff}),32);
  private readonly transform=new T.Object3D();
  private readonly focal=new T.Vector3();
  private readonly eye=new T.Vector3();
  private aspect=0;
  private racing=false;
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

  private verticalShift(aspect:number,racing:boolean){
    switch(this.id){
      case 'beerPong':return aspect<.9 ? -.025 : -.012;
      case 'flipCup':return aspect<.9 ? .018 : .049;
      case 'ronnyBattle':return -.09;
      case 'maslHole':return aspect<.8 ? -.14 : -.082;
      case 'hedge':return -.006;
      case 'flunkyball':if(!racing)return -.065;
    }
    return aspect>1.8 ? .136 : .105;
  }

  draw(r:Round,renderer:T.WebGLRenderer,aspect:number){
    const racing=r.id==='flunkyball'&&r.hit&&r.phase!=='flight';
    if(this.aspect!==aspect||this.racing!==racing){
      this.racing=racing;
      this.aspect=aspect;
      const c=this.camera;
      const distance=racing?Math.hypot(5.8,5.91-.76):this.eye.distanceTo(this.focal);
      const horizontal=2*Math.atan((racing?4.27:this.span)/(2*distance*aspect))*180/Math.PI;
      c.fov=Math.max((racing?38:this.fov)+(aspect>1.8?4:0), horizontal);
      c.aspect=aspect;
      c.updateProjectionMatrix();
      // Leave space below the action for controls without distorting the arena.
      c.projectionMatrix.elements[9]+=this.verticalShift(aspect,racing);
      c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    }
    this.time.value=this.reduced?0:r.clock;
    this.sparks.visible=false;
    this.paint(r);
    renderer.render(this.scene,this.camera);
  }

  // Use the same camera and target planes for the HUD and for pointer input.
  // Normalized screen positions keep both in sync when the phone is rotated.
  private screen(x:number,y:number,z:number){
    const p=this.screenPoint.set(x,y,z).project(this.camera);
    return {x:(1+p.x)/2,y:(1-p.y)/2};
  }

  placeTarget(r:Round,marker:HTMLElement,impact:HTMLElement){
    const bottle=r.id==='flunkyball',flip=r.id==='flipCup';
    const {x,z}=bottle?{x:r.bottle,z:-1.085}:flip?r.flipGoal:r.cup;
    const h=bottle?.43:flip?.80:1.055;
    const radius=bottle?.235:flip?.215:.172;
    const center=this.screen(x,h,z);
    const edge=this.screen(x+radius,h,z);
    const top=bottle?this.screen(x,.93,z):this.screen(x,h,z-radius);
    marker.style.left=100*center.x+'%';
    marker.style.top=100*center.y+'%';
    marker.style.width=200*(edge.x-center.x)+'%';
    marker.style.height=200*(center.y-top.y)+'%';
    if(!impact.hidden){
      const p=bottle?this.screen(r.x,r.y,z):this.screen(r.impactX,h,r.y);
      impact.style.left=100*p.x+'%';
      impact.style.top=100*p.y+'%';
    }
  }

  placeOrigin(r:Round,origin:HTMLElement){
    const p=this.screen(r.flipStart,.94,.54);
    const edge=this.screen(r.flipStart+.197,.94,.54);
    origin.style.left=100*p.x+'%';
    origin.style.top=100*p.y+'%';
    origin.style.width=200*(edge.x-p.x)+'%';
  }

  flipPoint(r:Round,dx:number,dy:number){
    // A swipe from the moving cup to the ring must actually land there.
    const start=this.screen(r.flipStart,.94,.54);
    this.ray.setFromCamera(new T.Vector2((start.x+dx)*2-1,1-(start.y+dy)*2),this.camera);
    this.plane.setComponents(0,1,0,-.8);
    if(this.ray.ray.intersectPlane(this.plane,this.world))r.aim(this.world.x,this.world.z);
  }

  placeLabels(olli:HTMLElement,gundula:HTMLElement){
    for(let i=0;i<2;i++){
      const label=i===0?olli:gundula;
      const p=this.screenPoint.copy(this.headPositions[i]).project(this.camera);
      label.style.left=(50+50*p.x)+'%';
      label.style.top=(50-50*p.y)+'%';
    }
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

  private readonly ray=new T.Raycaster();
  private readonly plane=new T.Plane();
  private readonly world=new T.Vector3();

  point(r:Round,x:number,y:number){
    this.ray.setFromCamera(new T.Vector2(x*2-1,1-y*2),this.camera);
    const p=this.world;
    if(r.id==='beerPong'){
      this.plane.setComponents(0,1,0,-1.055);
      if(this.ray.ray.intersectPlane(this.plane,p))r.aim(p.x,p.z);
      return;
    }
    const race=r.phase==='sprint'||r.phase==='race';
    const z=r.id==='hedge'?-.12:r.id==='maslHole'?.78:race?-1.91+clamp(r.elapsed/6)*4.37:-1.085;
    this.plane.setComponents(0,0,1,-z);
    if(!this.ray.ray.intersectPlane(this.plane,p))return;
    if(r.id==='maslHole')r.aim(p.x,p.y-1.432);
    else r.aim(p.x,p.y);
  }

  private beerPong(g:T.Group):Paint{
    this.frame(new T.Vector3(0,3.8,2.52),new T.Vector3(0,1.055,.02),49,2.24);
    table(g,1.68,2.82,.77);
    const balls=cupPositions.map(({x,z},i)=>{
      const m=cup(g,red);m.position.set(x,.9125,z);
      ring(g,cream,.171,.005,x,.778,z);
      const halo=glow(ring(g,gold,.17,.011,x,1.057,z),1.2);
      const liquid=cylinder(m,0xde8b38,.122,.009,0,.041,0);
      liquid.material.roughness=.15;
      return {m,halo,i};
    });
    const fans=[character(g,'andre',-1.015,-1.69),character(g,'jule',1.015,-1.69)];
    for(const s of [-1,1]){
      box(g,gold,.02,.006,.42,.68*s,.772,.95);
      box(g,gold,.02,.006,.15,.61*s,.772,.95);
    }
    const ball=mesh(g,new T.SphereGeometry(.047,24,16),0xffd24f,0,1,0);
    ball.material.roughness=.22;
    const shadow=shade(g,.066,0,.779,0);
    const cross=glow(ring(g,cream,.058,.009,0,1.071,0));
    const bounce=ring(g,teal,.09,.009,0,.782,0);
    const trail=trajectory(g);
    const pennant=new T.Group();g.add(pennant);
    cylinder(g,cream,.013,.51,.813,1.025,.04);
    pennant.position.set(.813,1.22,.04);
    const flag=mesh(pennant,new T.ConeGeometry(.062,.231,3),red,0,0,0);
    flag.rotation.z=-Math.PI/2;
    const arc=(r:Round,t:number)=>{
      const p=flightPoint(.5+r.impactX/.66,.5-(r.y+.84)/.66,t*.74);
      p.x-=r.drift*t*(1-t);
      if(r.bank){
        // The ball strikes the felt, then rebounds on a lower ballistic arc.
        const a=t<.42?t/.42:(t-.42)/.58;
        p.y=t<.42?lerp(1.22,.817,a)+.55*a*(1-a):lerp(.817,1.055,a)+1.55*a*(1-a);
      }
      return p;
    };
    return r=>{
      const active=r.phase==='aim'||r.phase==='ready';
      const t=r.phase==='flight'?r.elapsed:active?0:1.16;
      const wind=r.wind||.01;
      flag.position.x=.115*Math.sign(wind);flag.rotation.z=wind>0?-Math.PI/2:Math.PI/2;
      pennant.rotation.y=this.reduced?0:Math.sin(r.clock*6)*.25;
      pennant.rotation.z=r.wind===0?-1.39:0;
      for(const entry of balls){
        const index=r.cups.indexOf(entry.i),selected=index===r.stage;
        const sunk=index>=0&&(index<r.stage&&r.scores[index]>=58||selected&&r.hit&&t>.74);
        entry.halo.visible=selected&&!sunk;
        const wall=entry.m.children[0] as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>;
        wall.material.color.setHex(sunk?teal:selected?gold:red);
        entry.m.position.y=.9125;
        if(sunk&&selected)entry.m.position.y+=.05*Math.sin(Math.PI*clamp((t-.74)*4));
      }
      const p=arc(r,clamp(t/.74));
      if(t>.74){
        const u=t-.74;
        if(r.hit)p.y=Math.max(.992,p.y-4*u);
        else {
          const bounceTime=Math.max(0,u-.056);
          p.y=Math.max(.818,1.055-4.1*u,.818+1.57*bounceTime-4.905*bounceTime*bounceTime);
          p.x+=Math.sign(r.impactX-r.cup.x||.01)*u*.36;p.z+=u*.8;
        }
      }
      ball.position.set(p.x,p.y,p.z);
      shadow.position.set(p.x,.78,p.z);shadow.visible=!r.hit||t<.74;
      cross.visible=active&&r.touched;cross.position.set(r.impactX,1.077,r.y);
      cross.material.color.setHex(r.aligned?teal:cream);
      cross.material.emissive.setHex(r.aligned?teal:cream);
      bounce.visible=active&&r.bank;
      const touch=arc(r,.42);bounce.position.set(touch.x,.782,touch.z);
      trail(active&&r.touched,r.aligned,u=>arc(r,u));
      if(r.hit&&t>=.74)this.burst(r.impactX,1.04,r.y,(t-.74)*1.7);
      fans.forEach((f,i)=>{f.rotation.y=i?-.56:.56;pose(f,this.reduced?0:r.clock,0,r.hit?2.54:.16,r.hit?2.36:.44);});
    };
  }

  private flipCup(g:T.Group):Paint{
    this.frame(new T.Vector3(0,3.72,2.6),new T.Vector3(0,.84,0),46,2.35);
    table(g,2.5,1.4,.79);
    const models=[0,1,2].map((i)=>{
      const x=(i-1)*.62;
      const m=cup(g,palette[i]),target=flipRings[i];
      const mark=ring(g,cream,.207,.012,target.x,.799,target.z);
      ring(g,cream,.153,.003,target.x,.798,target.z);
      const shadow=shade(g,.15,x,.803,.495);
      for(const sign of [-1,1]){
        const stripe=box(g,cream,.012,.003,.198,x+sign*.254,.792,.28);
        stripe.rotation.y=sign*.12;
      }
      return {m,x,mark,shadow};
    });
    const marker=glow(ring(g,gold,.191,.012,0,.802,.54));
    const landing=glow(ring(g,cream,.114,.009,0,.808,0));
    const trail=trajectory(g);
    const spectators=[character(g,'andre',-1.005,-1.49),character(g,'rene',1.005,-1.49)];
    return r=>{
      const active=r.phase==='flip'||r.phase==='ready';
      const height=.39+.46*(.54-r.y);
      for(const [i,{m,x,mark,shadow}] of models.entries()){
        const now=i===r.stage, finished=i<r.stage||now&&['feedback','done'].includes(r.phase);
        const t=finished?1:now&&r.phase==='flight'?clamp(r.elapsed/.82):0;
        const success=now?r.hit:r.scores[i]>=58;
        const arc=4*t*(1-t);
        const end=r.landings[i];
        const angle=end?.angle??0;
        const spin=lerp(angle,success?Math.PI*3:Math.PI*(angle<Math.PI*3?2.5:3.5),T.MathUtils.smoothstep(t,.86,1));
        const z=lerp(.54,end?.z??.54,t);
        m.rotation.x=-spin*t+(now&&active&&r.touched?(.54-r.y)*.24:0);
        m.rotation.z=Math.sin(Math.PI*t)*((end?.x??x)-x);
        const settle=success&&t===1&&now&&r.phase==='flight'?.047*Math.abs(Math.sin((r.elapsed-.82)*18))*(1-clamp((r.elapsed-.82)/.33)):0;
        m.position.set(lerp(x,end?.x??x,t),.94+arc*height+settle,z);
        mark.material.color.setHex(finished?(success?teal:red):now?gold:cream);
        mark.material.emissive.setHex(now?0x9b6222:0);
        shadow.position.set(m.position.x,.803,z);shadow.scale.setScalar(1-.55*arc);
        if(now&&success&&r.phase==='flight')this.burst(m.position.x,1,z,(r.elapsed-.82)*2);
      }
      marker.position.x=r.flipStart;
      marker.visible=active;
      marker.scale.setScalar(this.reduced?1:1+.07*Math.sin(r.clock*4));
      landing.visible=active&&r.touched;
      landing.position.set(r.x,.81,r.y);
      landing.material.color.setHex(r.aligned?teal:cream);
      landing.material.emissive.setHex(r.aligned?teal:cream);
      trail(landing.visible,r.aligned,u=>({x:lerp(r.flipStart,r.x,u),y:.94+4*u*(1-u)*height,z:lerp(.54,r.y,u)}));
      spectators.forEach((npc,i)=>{npc.rotation.y=i?-.42:.42;pose(npc,this.reduced?0:r.clock,0,r.hit?2.3:.36,r.hit?2.4:.24+i*.15);});
    };
  }

  private flunkyball(g:T.Group):Paint{
    this.frame(new T.Vector3(0,2.65,5.48),new T.Vector3(0,.55,.45),34,3.1);
    const bottle=new T.Group();g.add(bottle);
    bottle.position.z=-1.24;
    cylinder(bottle,0x276047,.132,.52,0,.26,0);
    mesh(bottle,new T.CylinderGeometry(.055,.132,.144,20),0x276047,0,.586,0);
    cylinder(bottle,0x235539,.055,.23,0,.736,0);
    cylinder(bottle,gold,.064,.043,0,.848,0);
    cylinder(bottle,cream,.136,.21,0,.29,0);
    cylinder(bottle,red,.138,.059,0,.294,0);
    const base=ring(g,cream,.422,.024,0,.015,-1.24);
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
    const trail=trajectory(g);
    const path=new T.Group();g.add(path);
    const gates=gateDistance.map((distance,i)=>{
      const group=new T.Group();path.add(group);
      group.position.z=-1.91+distance*4.37;
      const gate=glow(box(group,gold,.94,.03,.19,0,.025,0),.35);
      const blockers=[-1,1].map(s=>{
        const ice=new T.Group();group.add(ice);
        box(ice,i===1?0x027e92:0xcf4834,.69,.32,.41,0,.18,0);
        box(ice,cream,.726,.078,.445,0,.362,0);
        box(ice,navy,.228,.045,.02,0,.29,.218);
        for(const x of [-.21,.21])box(ice,cream,.036,.105,.025,x,.283,.218);
        return ice;
      });
      for(const x of [-.38,.38]){
        const stripe=box(gate,navy,.03,.008,.127,x,.017,0);
        stripe.rotation.y=x<0?.35:-.35;
      }
      const shards=Array.from({length:7},()=>box(group,0xb7ecf6,.072,.077,.068,0,0,0));
      return {gate,blockers,shards};
    });
    for(let i=0;i<14;i++){
      for(let j=0;j<2;j++)box(path,(i+j)%2?navy:cream,.23,.015,.11,(i-6.5)*.23,.019,2.51+j*.11);
    }
    const cursor=glow(ring(path,teal,.29,.032,0,.04,0));
    const sand=new T.InstancedMesh(new T.IcosahedronGeometry(.04,0),new T.MeshStandardMaterial({color:0xffe6a8}),18);
    const m=new T.Object3D();sand.frustumCulled=false;path.add(sand);
    return r=>{
      const launch=r.phase==='flight',targeting=r.phase==='ready'||r.phase==='aim';
      const race=!launch&&!targeting&&r.hit;
      path.visible=race;
      bottle.visible=base.visible=!race;
      bottle.position.x=base.position.x=r.bottle;
      const t=targeting?0:launch?clamp(r.elapsed/.68):1;
      aim.visible=targeting&&r.touched;aim.position.set(r.x,r.y,-1.085);
      aim.material.emissive.setHex(r.aligned?teal:gold);aim.material.color.setHex(r.aligned?teal:gold);
      const roll=launch?Math.max(0,r.elapsed-.68):0;
      const arc=(u:number)=>({x:r.x*u,y:lerp(.66,r.y,u)+2.27*u*(1-u),z:lerp(2.16,-1.085,u)});
      trail(targeting&&r.touched,r.aligned,arc);
      const p=arc(t);
      ball.visible=launch||targeting;
      ball.position.set(p.x,Math.max(.135,p.y-4*roll*roll),p.z-roll*2);
      ball.rotation.x=-t*8;
      shadow.visible=ball.visible;shadow.position.set(ball.position.x,.014,ball.position.z);
      bottle.rotation.x=r.hit?-Math.PI*.49*(launch?clamp((r.elapsed-.68)*4):1):0;
      bottle.position.y=.129*Math.abs(Math.sin(bottle.rotation.x));
      if(r.hit&&launch)this.burst(r.bottle,.13,-1.24,(r.elapsed-.68)*1.85);
      const progress=r.phase==='sprint'?clamp(r.elapsed/6):r.phase==='done'&&race?1:0;
      const c=this.camera;
      if(race){
        c.position.set(0,5.8,5.91);
        c.lookAt(0,0,.76);
      }else{
        c.position.copy(this.eye);c.lookAt(this.focal);
      }
      runner.position.z=-1.91+progress*4.37;
      runner.position.x=race?r.runner:r.bottle>0?-1.03:1.03;
      runner.rotation.y=race?clamp(r.lane-r.runner+.5)-.5:0;
      pose(runner,this.reduced?0:r.clock,r.phase==='sprint'?1:0,progress===1?2.45:.08,progress===1?2.5:.12);
      if(!race)return;
      cursor.position.set(r.lane,.055,runner.position.z+.25);
      cursor.visible=progress<1;
      runner.userData.body.rotation.z=0;
      gates.forEach(({gate,blockers,shards},i)=>{
        gate.position.x=r.gates[i];
        const color=r.passed[i]===undefined?gold:r.passed[i]?teal:red;
        gate.material.color.setHex(color);gate.material.emissive.setHex(color);
        const lanes=[-.95,0,.95].filter(x=>x!==r.gates[i]);
        const miss=r.passed[i]===false;
        const closest=Math.abs(r.crossings[i]-lanes[0])<Math.abs(r.crossings[i]-lanes[1])?0:1;
        const elapsed=Math.max(0,(progress-gateDistance[i])*6);
        const t=clamp(elapsed/.55);
        blockers.forEach((b,j)=>{
          const kick=miss&&j===closest?1-(1-t)**3:0;
          b.position.set(lanes[j]+(j===0?-1:1)*.34*kick,.15*kick,.45*kick);
          b.rotation.set(kick*1.72,kick*.48,0);
        });
        if(miss&&t<1)runner.userData.body.rotation.z=Math.sin(t*Math.PI)*.34;
        shards.forEach((shard,j)=>{
          shard.visible=miss&&t<1&&!this.reduced;
          if(!shard.visible)return;
          shard.position.set(lanes[closest]+Math.cos(j*2.39)*t*.67,.35+3.6*t*(1-t),.14+t*.49*Math.sin(j));
          shard.rotation.set(t*9,j,5*t);
          shard.scale.setScalar(1-t);
        });
      });
      sand.visible=!this.reduced&&r.phase==='sprint';
      if(sand.visible){
        for(let i=0;i<18;i++){
          const a=(r.elapsed*2+i/18)%1;
          m.position.set(r.runner+Math.sin(i*37)*(.13+.16*a),.03+.49*a*(1-a),runner.position.z-.53*a);
          m.scale.setScalar(1-a);m.updateMatrix();sand.setMatrixAt(i,m.matrix);
        }
        sand.instanceMatrix.needsUpdate=true;
      }
    };
  }

  private hedge(g:T.Group):Paint{
    this.frame(new T.Vector3(0,2.14,5.36),new T.Vector3(0,.84,0),37,4.65);
    return hedgeScene(g,this.reduced,this.headPositions);
  }

  private maslHole(g:T.Group):Paint{
    this.frame(new T.Vector3(0,1.50,2.62),new T.Vector3(0,1.41,0),38,1.87);
    return maslScene(g,this.reduced);
  }

  private ronnyBattle(g:T.Group):Paint{
    this.frame(new T.Vector3(0,1.38,2.84),new T.Vector3(0,1.08,0),37,1.72);
    const ronny=character(g,'ronny',0,-.17);
    ronny.scale.setScalar(.87);
    const others=[character(g,'manni',-.97,-1.71),character(g,'susi',.97,-1.71)];
    const lights=[-1,1].map(side=>{
      const color=side===-1?0x40eadc:0xff704a;
      const base=new T.Group();g.add(base);
      base.position.set(1.14*side,0,.03);
      cylinder(base,navy,.135,.21,0,.11,0);
      cylinder(base,navy,.041,1.66,0,.84,0);
      return Array.from({length:10},(_,i)=>glow(box(base,color,.165,.099,.085,0,.31+.131*i,0),.18));
    });
    const rim=new T.PointLight(0xff3d24,1.8,3);
    rim.position.set(0,1.26,-.79);g.add(rim);
    const lectern=new T.Group();g.add(lectern);
    cylinder(lectern,navy,.165,.07,0,.064,.39);
    cylinder(lectern,0xa56f41,.024,1.05,0,.54,.39);
    const mic=mesh(lectern,new T.CapsuleGeometry(.048,.15,4,10),navy,0,1.119,.35);
    mic.rotation.x=1.3;
    mesh(lectern,new T.SphereGeometry(.073,12,8),0x6a7981,0,1.154,.248);
    ring(lectern,gold,.06,.008,0,1.132,.307).rotation.x=.26;
    lectern.position.x=-.19;
    const lamps=Array.from({length:24},(_,i)=>{
      const a=i/24*Math.PI*2;
      return glow(cylinder(g,i%2?gold:cream,.037,.04,Math.cos(a)*1.24,.052,Math.sin(a)*1.24-.11));
    });
    const spot=new T.PointLight(cream,1,4);
    spot.position.set(0,1.14,1.1);g.add(spot);
    const carpet=cylinder(g,0x943d43,1.35,.038,0,.021,-.11);
    ring(g,gold,1.245,.02,0,.042,-.11);
    carpet.receiveShadow=true;
    return r=>{
      const response=r.phase==='feedback'||r.phase==='done';
      const win=response&&(r.phase==='done'?r.score>=58:r.hit);
      const time=this.reduced?0:r.clock;
      const mood=r.duel.enemy/100;
      lamps.forEach((lamp,i)=>lamp.material.emissiveIntensity=.33+.52*(1+Math.cos(i*.785-time*4)));
      lights.forEach((row,i)=>row.forEach((lamp,j)=>{
        const on=j*10<(i?r.duel.enemy:r.duel.player);
        lamp.material.emissiveIntensity=on?1.45:.016;
        lamp.material.color.setHex(on?i?red:teal:i?0x713b38:0x2e6866);
      }));
      spot.color.setHex(response?win?0x49ffdd:0xff7752:cream);
      rim.intensity=1+mood*2;
      const wave=Math.sin(time*4+r.duel.topic);
      ronny.rotation.y=.23*Math.sin(time*1.6);
      ronny.userData.body.rotation.z=win?wave*.048:.016*wave;
      ronny.position.y=win?.085*Math.abs(wave):0;
      pose(ronny,time,0,win?2.45:.78+.63*wave,win?2.37:1.04-.67*wave);
      others.forEach((o,j)=>{
        o.rotation.y=j?-.66:.66;
        pose(o,time,0,win?2.47:.29,win?2.21:.14);
      });
      if(win&&r.phase==='feedback')this.burst(0,.83,.5,r.elapsed);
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
