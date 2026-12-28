import { animateFace } from '../camper';
import * as T from 'three';
import { THIRD_PERSON_CHARACTER_BY_ID } from '../content';
import { batchScenery } from '../landscape';
import { character, glow, gold, mesh, red, ring, teal, cream, cylinder } from './set';
import type { Round } from './round';

const V=T.Vector3;
const up=new V(0,1,0);
const skin=THIRD_PERSON_CHARACTER_BY_ID.masl.skin;
const shirt=THIRD_PERSON_CHARACTER_BY_ID.masl.shirt;
const nailColor=new T.Color(skin).lerp(new T.Color(0xffdfc4),.48).getHex();

function limb(g:T.Group,color:number,r1:number,r2:number){
  const m=mesh(g,new T.CylinderGeometry(r2,r1,1,18),color,0,0,0);
  const d=new V();
  return (a:T.Vector3,b:T.Vector3)=>{
    d.subVectors(b,a);
    m.position.copy(a).addScaledVector(d,.5);
    m.scale.y=d.length();
    m.quaternion.setFromUnitVectors(up,d.normalize());
  };
}

// A hollow between cupped palms with a continuous rim around the opening.
// Fingers curl across the front, from the index at the top to the pinky at the bottom.
function hand(parent:T.Group,side:number){
  const g=new T.Group();
  parent.add(g);
  const palm=mesh(g,new T.SphereGeometry(1,24,16),skin,.153,-.044,-.035);
  palm.scale.set(.108,.151,.117);palm.rotation.z=-.42;
  const wrist=mesh(g,new T.SphereGeometry(1,18,12),skin,.218,-.122,-.074);
  wrist.scale.set(.088,.09,.089);
  function finger(coords:number[][],radius:number,thumb=false){
    const points=coords.map(([x,y,z])=>new V(x,y,z));
    const curve=new T.CatmullRomCurve3(points);
    const tip=points[points.length-1];
    mesh(g,new T.TubeGeometry(curve,19,radius,12,false),skin,0,0,0);
    mesh(g,new T.SphereGeometry(radius,16,10),skin,tip.x,tip.y,tip.z);
    const nail=mesh(g,new T.SphereGeometry(1,14,9),nailColor,tip.x+.009,tip.y+.002,tip.z+radius*.986);
    nail.scale.set(radius*.76,radius*.56,radius*.15);
    nail.rotation.z=thumb?-.18:.07;
    nail.rotation.y=-.09;
    for(const t of [.4,.68]){
      const p=curve.getPoint(t);
      const crease=mesh(g,new T.SphereGeometry(1,8,7),new T.Color(skin).multiplyScalar(.69).getHex(),p.x,p.y,p.z);
      crease.scale.set(.0016,radius*.42,.001);
      crease.position.z+=radius*.98;
    }
  }
  finger([[.18,-.03,.024],[.137,.042,.063],[.095,.084,.093],[.041,.095,.102]],.044,true);
  finger([[.195,.017,-.011],[.157,.015,.062],[.103,-.026,.108],[.031,-.04,.107]],.034);
  finger([[.22,-.029,-.014],[.178,-.049,.069],[.113,-.092,.106],[.029,-.105,.109]],.033);
  finger([[.235,-.077,-.029],[.184,-.108,.049],[.112,-.149,.092],[.03,-.163,.095]],.03);
  finger([[.236,-.126,-.047],[.184,-.164,.02],[.113,-.2,.063],[.039,-.212,.077]],.026);
  for(const p of g.children)p.userData.rigid=true;
  batchScenery(g,true);
  g.scale.x=side;
  return g;
}

function smoke(g:T.Group){
  // Soft translucent wisps, with local positions relative to the glowing tip or the aperture.
  const geometry=new T.PlaneGeometry(1,1);
  const wisps=Array.from({length:24},()=>{
    const material=new T.ShaderMaterial({
      transparent:true,depthWrite:false,
      uniforms:{density:{value:0}},
      vertexShader:`varying vec2 p;
        void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`uniform float density; varying vec2 p;
        void main(){
          float a=max(0.,1.-dot(p,p));
          gl_FragColor=vec4(.87,.94,1.,density*a*a);
          #include <colorspace_fragment>
        }`
    });
    const m=new T.Mesh(geometry,material);
    g.add(m);return m;
  });
  return (clock:number,pull:number,cough:number)=>{
    for(let i=0;i<wisps.length;i++){
      const m=wisps[i];
      const tip=i<12;
      const t=(clock*(tip?.47:1.04)+i/12)%1;
      const size=tip?.045+.141*t:.08+t*(.24+.4*cough);
      if(tip)m.position.set(.298+t*.069+.072*Math.sin(11*t-clock*2.15)*Math.sin(t*2.4),-.181+.59*t,.422+.046*t);
      else m.position.set(Math.sin(7*t+clock*2)*t*(.049+cough*.26),.023+.06*t+.19*cough*t,.15+.66*t);
      m.scale.set(size,size*(tip?1.86:1.38),1);
      m.material.uniforms.density.value=(tip?.35*(1-.68*pull):.18*pull+.32*cough)*Math.sin(Math.PI*t);
      m.visible=m.material.uniforms.density.value>.003;
    }
  };
}

export function maslScene(g:T.Group,reduced:boolean){
  const masl=character(g,'masl',0,0);
  masl.scale.setScalar(.9);
  for(const arm of masl.userData.arms)arm.visible=false;
  const hands=new T.Group();
  g.add(hands);
  // Back of the cupped hands, seen in shadow through the opening.
  const hollow=mesh(hands,new T.SphereGeometry(1,28,16),0x5d3527,0,.026,-.036);
  hollow.scale.set(.13,.118,.053);
  const inside=mesh(hands,new T.SphereGeometry(1,24,14),0x231718,0,.026,-.003);
  inside.scale.set(.104,.086,.036);
  const clasp=mesh(hands,new T.SphereGeometry(1,20,12),0x935835,0,-.116,-.021);
  clasp.scale.set(.145,.116,.066);
  const arms=[-1,1].map(side=>{
    const shoulder=new V(side*.27,1.36,0);
    const elbow=new V(side*.397,1.075,.26);
    const wrist=new V();
    mesh(g,new T.SphereGeometry(.111,16,12),shirt,shoulder.x,shoulder.y,shoulder.z);
    limb(g,shirt,.115,.095)(shoulder,elbow);
    mesh(g,new T.SphereGeometry(.093,16,12),skin,elbow.x,elbow.y,elbow.z);
    const forearm=limb(g,skin,.091,.069);
    const band=limb(g,side===1?teal:0x423e47,.088,.087);
    const start=new V(),end=new V();
    hand(hands,side);
    return ()=>{
      wrist.set(side*.218,-.122,-.074).add(hands.position);
      forearm(elbow,wrist);
      band(start.lerpVectors(elbow,wrist,.56),end.lerpVectors(elbow,wrist,.73));
    };
  });

  // One end is gripped between the two pinkies. The other projects towards the camera.
  const joint=new T.Group();
  hands.add(joint);
  const root=new V(-.016,-.212,.053),tip=new V(.298,-.181,.422);
  const axis=tip.clone().sub(root).normalize();
  joint.position.copy(root);
  joint.quaternion.setFromUnitVectors(up,axis);
  const len=tip.distanceTo(root);
  mesh(joint,new T.CylinderGeometry(.026,.015,len,18),0xfff3d9,0,len*.5,0);
  cylinder(joint,0xc4915b,.018,.064,0,.033,0);
  cylinder(joint,0x684031,.027,.029,0,len-.027,0);
  const ember=glow(cylinder(joint,0xff5423,.027,.019,0,len-.009,0));
  const ash=mesh(joint,new T.IcosahedronGeometry(.025,1),0x726963,0,len+.003,0);
  ash.scale.y=.36;
  const heat=new T.PointLight(0xff7629,.06,.37);
  heat.position.copy(tip);hands.add(heat);
  const haze=smoke(hands);
  const opening=glow(ring(hands,gold,.074,.003,0,.024,.153),.52);
  const cursor=glow(ring(hands,cream,.074,.0026,0,.024,.159),.42);
  opening.rotation.x=cursor.rotation.x=0;
  const track=glow(ring(g,0xffffff,.052,.004,0,0,.78));
  track.rotation.x=0;
  const fill=new T.PointLight(0xffedcc,1.1,3);
  fill.position.set(.72,2.13,1.5);g.add(fill);
  return (r:Round)=>{
    const t=reduced?0:r.clock;
    animateFace(masl,t);
    const pulling=r.phase==='draw'&&r.held;
    const feedback=r.phase==='feedback';
    const pull=pulling&&r.aligned?1:feedback&&r.hit?Math.max(0,1-r.elapsed*3):0;
    const cough=feedback&&!r.hit?Math.sin(Math.PI*Math.min(1,r.elapsed)):0;
    const sway=reduced||r.phase==='draw'?0:.008*Math.sin(1.63*t);
    hands.position.set(r.holeX,1.408+sway-.06*cough+r.holeY,.613+(reduced?0:.026*pull));
    for(const arm of arms)arm();
    masl.userData.body.rotation.x=!reduced&&feedback&&r.hit?.048*Math.sin(Math.min(1,r.elapsed*1.5)*Math.PI):0;
    ember.material.emissiveIntensity=1+pull*3;
    heat.intensity=.025+pull*.14;
    haze(t,pull,reduced?0:cough);
    opening.visible=cursor.visible=track.visible=r.phase==='draw';
    track.position.set(r.x,1.432+r.y,.81);
    cursor.scale.setScalar(1.08+.08*Math.sin(4*t));
    const signal=r.aligned?teal:r.held?red:cream;
    track.material.color.setHex(signal);
    track.material.emissive.setHex(signal);
    cursor.material.color.setHex(signal);
    cursor.material.emissive.setHex(signal);
  };
}
