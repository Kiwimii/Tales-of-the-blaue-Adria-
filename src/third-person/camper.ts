import * as THREE from 'three';
import { batchScenery } from './landscape';

export interface PersonStyle {
  skin: number;
  shirt: number;
  trousers: number;
  hair: number;
  name: string;
  role: string;
}

// Local +Z is forward. Each moving limb rotates at the shoulder or hip.
export function camper(style: PersonStyle, player: boolean): THREE.Group {
  const root = new THREE.Group();
  const materials = new Map<number, THREE.MeshStandardMaterial>();
  function part(parent: THREE.Group, shape: THREE.BufferGeometry, color: number, x:number,y:number,z:number) {
    if (!materials.has(color)) materials.set(color,new THREE.MeshStandardMaterial({ color, roughness:.84 }));
    const mesh = new THREE.Mesh(shape, materials.get(color));
    mesh.position.set(x,y,z); mesh.castShadow = true; mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function box(parent: THREE.Group, color:number,x:number,y:number,z:number,w:number,h:number,d:number) {
    return part(parent,new THREE.BoxGeometry(w,h,d),color,x,y,z);
  }
  const {skin,shirt,trousers,hair} = style;
  const dark = 0x242636, sole = 0xf0dfbb;
  const body = new THREE.Group();
  root.add(body);
  const torso = part(body,new THREE.CapsuleGeometry(.229,.398,4,10),shirt,0,1.28,0);
  torso.scale.set(1.13,.89,.76);
  part(body,new THREE.CylinderGeometry(.13,.135,.18,10),skin,0,1.66,0);
  const face = new THREE.Group();
  body.add(face);
  const head = part(face,new THREE.SphereGeometry(.262,16,12),skin,0,1.91,.013);
  head.scale.set(.98,1.06,1);
  const bald = style.name.startsWith('Uli');
  if (!bald) {
    const cap = part(face,new THREE.SphereGeometry(.279,14,9,0,2*Math.PI,0,1.54),hair,0,1.98,-.01);
    cap.rotation.x = -.3;
    part(face,new THREE.SphereGeometry(.25,12,8),hair,0,1.94,-.064).scale.set(1,.76,1);
    for (const x of [-.16,0,.16]) {
      const lock = part(face,new THREE.DodecahedronGeometry(.114),hair,x,2.104 - Math.abs(x)*.27,.13);
      lock.rotation.z = .6 + x;
    }
  }
  const arms: THREE.Group[] = [], legs: THREE.Group[] = [];
  for (const side of [-1,1]) {
    const eye = part(face,new THREE.SphereGeometry(.032,8,6),dark,side*.102,1.923,.258);
    eye.scale.y = 1.32;
    part(face,new THREE.SphereGeometry(.009,6,4),0xfffafa,side*.102-.007,1.937,.289);
    box(face,hair,side*.102,1.996,.241,.09,.019,.02).rotation.z = side*(style.name.startsWith('Gundula') ? .28 : -.08);
    part(face,new THREE.SphereGeometry(.057,8,6),skin,.24*side,1.892,.015);
    const arm = new THREE.Group();
    arm.position.set(side*.27,1.49,0); arm.rotation.z=side*.086;
    part(arm,new THREE.CapsuleGeometry(.109,.13,3,8),shirt,0,-.08,0);
    part(arm,new THREE.CapsuleGeometry(.072,.312,3,8),skin,0,-.4,.02);
    part(arm,new THREE.SphereGeometry(.08,8,6),skin,0,-.60,.036);
    const leg = new THREE.Group();
    leg.position.set(side*.125,.935,0);
    part(leg,new THREE.CapsuleGeometry(.119,.27,3,8),trousers,0,-.165,0);
    part(leg,new THREE.CapsuleGeometry(.086,.308,3,8),skin,0,-.588,.01);
    part(leg,new THREE.CylinderGeometry(.091,.096,.11,8),sole,0,-.73,.005);
    box(leg,dark,0,-.82,.05,.22,.15,.345);
    box(leg,sole,0,-.906,.05,.223,.045,.348);
    box(leg,sole,0,-.745,.106,.14,.012,.034);
    arms.push(arm); legs.push(leg); root.add(arm,leg);
    if (player) {
      box(body,0x443624,side*.148,1.396,0,.057,.46,.37);
      box(body,0x95602e,side*.135,1.29,-.327,.04,.35,.03);
      box(body,0xf5c664,side*.135,1.291,-.348,.058,.055,.013);
    }
  }
  part(face,new THREE.SphereGeometry(.042,8,5),skin,0,1.872,.272);
  box(face,0x7d463a,0,1.802,.252,.088,.014,.013);
  face.scale.setScalar(.68);
  face.position.y=.515;
  if (player) {
    box(body,0x305355,0,1.28,-.20,.407,.505,.218);
    box(body,0x467674,0,1.458,-.227,.43,.153,.197);
    box(body,0x274448,0,1.124,-.327,.255,.112,.046);
    box(body,0xe8c988,0,1.477,-.331,.099,.056,.015);
  }
  // Keep the five animated pivots, but draw each rigid segment in one pass.
  for (const joint of player ? [body, ...arms, ...legs] : [root]) {
    for (const part of joint.children) part.userData.rigid = true;
    batchScenery(joint, true);
  }
  root.scale.setScalar(.86);
  if (player) root.userData = { arms, legs, body };
  return root;
}
