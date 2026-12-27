import * as THREE from 'three';

const RADIUS = .047;
const RIM = 1.055;
const FLIGHT = .74;
const GRAVITY = 9.81;
const CLEARANCE = .145 - RADIUS;

// The horizontal and depth controls each allow a small miss. At the rim
// the whole ball must fit inside the cup, including on diagonal throws.
export function throwResult(aim: number, strength: number) {
  const x = (aim - .5) * .66;
  const z = (.5 - strength) * .66;
  const miss = Math.hypot(x, z);
  const hit = miss <= CLEARANCE;
  const score = Math.max(0, Math.round(100 - miss / CLEARANCE * 42));
  return { x, z, hit, score: hit ? score : Math.min(57, score) };
}

export function flightPoint(aim: number, strength: number, time: number) {
  const { x, z } = throwResult(aim, strength);
  const fraction = time / FLIGHT;
  return {
    x: x * fraction,
    y: 1.22 + (RIM - 1.22) * fraction + GRAVITY * time * (FLIGHT - time) / 2,
    z: 1.07 + (z - 1.91) * fraction,
  };
}

export class PongTable {
  readonly root = new THREE.Group();
  readonly camera = new THREE.PerspectiveCamera(42,1,.04,130);
  private readonly ball = new THREE.Mesh(new THREE.SphereGeometry(RADIUS,18,12),
    new THREE.MeshStandardMaterial({color:0xffe78e, emissive:0x5d3713}));
  private readonly cursor = new THREE.Mesh(new THREE.RingGeometry(.042,.068,20),
    new THREE.MeshBasicMaterial({ color:0xffde69, side:THREE.DoubleSide }));
  private readonly shade = new THREE.Mesh(new THREE.CircleGeometry(.051,16),
    new THREE.MeshBasicMaterial({color:0x092e32,transparent:true,opacity:.54}));
  private readonly cup = new THREE.Mesh(new THREE.CylinderGeometry(.145,.097,.285,32,1,true),
    new THREE.MeshStandardMaterial({color:0xdb3c28, side:THREE.DoubleSide,roughness:.48}));

  constructor() {
    this.root.position.set(14.55,0,-2.65);
    this.root.rotation.y = -Math.PI / 2;
    this.root.add(this.camera,this.ball,this.shade,this.cup,this.cursor);
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.35,.105,2.52),
      new THREE.MeshStandardMaterial({color:0x11615c}));
    top.position.y = .7175;
    this.root.add(top);
    for (let i=0;i<15;i++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(3.12,.09,.33),new THREE.MeshStandardMaterial({color:i%2 ? 0x93603c:0xa16f47}));
      plank.position.set(0,.01,3.2-i*.34);
      this.root.add(plank);
    }
    for (const side of [-1,1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(.033,.014,2.5), new THREE.MeshStandardMaterial({color:0xffedbe}));
      rail.position.set(side*.627,.77,0);
      this.root.add(rail);
      for(const end of [-1,1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(.09,.74,.1),new THREE.MeshStandardMaterial({color:0x673a23}));
        leg.position.set(side*.58,.37,end*1.14);
        this.root.add(leg);
      }
    }
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.145,.012,8,36),new THREE.MeshStandardMaterial({color:0xfff3db}));
    rim.rotation.x=Math.PI/2;
    rim.position.y=.1425;
    this.cup.add(rim);
    this.cup.position.set(0,RIM-.1425,-.84);
    this.shade.rotation.x = this.cursor.rotation.x = -Math.PI/2;
    this.root.visible=false;
  }

  update(aspect:number, aim:number, strength:number, time:number) {
    this.root.visible = true;
    const c = this.camera;
    c.aspect = aspect;
    c.fov = aspect < .85 ? 53 : 42;
    c.position.set(0,2.24,3.04);
    c.rotation.set(aspect < .85 ? -.51 : -.466,0,0);
    c.updateProjectionMatrix();
    const result = throwResult(aim,strength);
    this.cursor.visible = time < 0;
    this.cursor.position.set(result.x,RIM+.016,-.84+result.z);
    const p = flightPoint(aim,strength,Math.min(FLIGHT,Math.max(0,time)));
    if (time > FLIGHT) {
      const t = time - FLIGHT;
      if (result.hit) p.y = Math.max(.82,RIM-3.85*t);
      else {
        const bounce = Math.max(0,t-.058);
        p.y = Math.max(.817, RIM - 4.1*t, .817 + 1.4*bounce - GRAVITY * bounce*bounce / 2);
        p.x += Math.sign(result.x || .01) * Math.min(.25,t*.6);
        p.z += Math.min(.48,t*.8);
      }
    }
    this.ball.position.set(p.x,p.y,p.z);
    this.shade.position.set(p.x,.78,p.z);
    this.shade.visible = time < FLIGHT || !result.hit;
    this.cup.material.color.setHex(time >= FLIGHT && result.hit ? 0x159763 : 0xe74932);
  }
}
