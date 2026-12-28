import * as THREE from 'three';
import { CAMP_OBJECTS, planToWorld, WORLD_SCALE } from './worldModel';
import { AERIAL_WATER_POLYGONS } from './sitePlan';

export function seeded(seed: number) {
  return () => (seed = seed * 16807 % 2147483647) / 2147483647;
}

// The same clusters produce the broken leaf silhouette and the mottled
// ground shade on devices that cannot afford an extra shadow render pass.
function leafTexture() {
  const rand = seeded(1741);
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const tau = Math.PI * 2;
  for (let i=0; i<114; i++) {
    const a = i * 2.4, r = Math.sqrt(rand()) * 98;
    const x = 128 + r*Math.cos(a), y = 131 + r*.88*Math.sin(a);
    const light = 39 + (210-y)*.34 + rand()*40;
    for (let j=0; j<58; j++) {
      const t = rand()*tau, d = Math.sqrt(rand())*24;
      const brightness = Math.floor(light + j*.96 + rand()*32);
      ctx.fillStyle = 'rgb('+brightness+','+brightness+','+Math.floor(brightness*.92)+')';
      ctx.beginPath();
      ctx.ellipse(x+d*Math.cos(t),y+d*Math.sin(t)-j*.17,2+rand()*5,1.3+rand()*2,t,0,tau);
      ctx.fill();
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

export function treeFrame(width:number, seed:number): THREE.Group {
  const group = new THREE.Group();
  const bark = new THREE.MeshStandardMaterial({ color:0x554331, roughness:1 });
  const rand = seeded(seed+1);
  const branch = (a: THREE.Vector3,b: THREE.Vector3,bottom:number,top:number) => {
    const delta = b.clone().sub(a);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(top,bottom,delta.length(),7),bark);
    mesh.position.copy(a).lerp(b,.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
    mesh.castShadow = true;
    group.add(mesh);
  };
  const top = new THREE.Vector3(rand()*.24-.12,1.6+width*.62,rand()*.22-.11);
  branch(new THREE.Vector3(),top,.152,.073);
  for(let i=0; i<7; i++) {
    const angle = i*2.4+rand()*.63;
    const start = top.clone().multiplyScalar(.57+.063*i);
    const end = start.clone().add(new THREE.Vector3(Math.cos(angle)*width*.36,.64+rand()*.6,Math.sin(angle)*width*.36));
    branch(start,end,.064,.029);
    branch(end,end.clone().add(new THREE.Vector3(Math.cos(angle+.44)*.48,.67,Math.sin(angle+.44)*.48)),.031,.008);
  }
  return group;
}

export function grove(high:boolean) {
  const rand = seeded(8842);
  const map = leafTexture();
  const leaves = new THREE.MeshBasicMaterial({map, side:THREE.DoubleSide, alphaTest:.44});
  const group = new THREE.Group();
  const dummy = new THREE.Object3D();
  const transforms: THREE.Matrix4[] = [];
  const colors: THREE.Color[] = [];
  const cluster = (x:number,y:number,z:number,w:number,h:number,tone:THREE.Color,planes:number) => {
    const angle = rand() * Math.PI;
    for (let i=0; i<planes; i++) {
      dummy.position.set(x,y,z);
      dummy.rotation.set(0,angle+i*Math.PI/planes,0);
      dummy.rotateX((rand()-.5)*.8);
      dummy.rotateZ((rand()-.5)*.45);
      dummy.scale.set(w,h,1);
      dummy.updateMatrix();
      colors.push(tone);
      transforms.push(dummy.matrix.clone());
    }
  };
  for (const [id,o] of Object.entries(CAMP_OBJECTS)) {
    const tree = id.includes('tree');
    if (!tree && !id.includes('hedge')) continue;
    const {x,z} = planToWorld({x:o.x+o.width/2,y:o.y+o.height/2});
    const w = o.width * WORLD_SCALE;
    const tone = new THREE.Color().setHSL(.213+rand()*.064,.46+rand()*.11,.23+rand()*.1);
    if (!tree) {
      const n = Math.ceil(w/.31);
      for(let j=0;j<n;j++) cluster(x+w*((j+.5)/n-.5),.49,z+.08*rand(),.94,1.24+rand()*.29,tone,2);
      continue;
    }
    const height = 2.35 + w*.44;
    for(let i=0;i<(high?13:9);i++){
      const a=i*2.4, level=i/(high?13:9);
      const r=(.24+rand()*.24)*w*(1-level*.77);
      const size=(.70+rand()*.35)*w;
      cluster(x+Math.cos(a)*r,height+w*level*.54+rand()*.43,z+Math.sin(a)*r,
        size,size*(.85+rand()*.43),tone.clone().multiplyScalar(.74+level*.80),high?3:2);
    }
  }
  // Flat Rhine plain. A mixed deciduous tree line sits beyond the banks.
  for(let i=0;i<342;i++) {
    const a = rand()*Math.PI*2;
    const boundary = Math.min(56/Math.abs(Math.cos(a)),40/Math.abs(Math.sin(a)));
    const waterSide = Math.cos(a)<-.75 || Math.sin(a)>.58;
    const r=(waterSide?78:boundary)+rand()*12;
    const h = 3+rand()*(waterSide ? 5 : 6);
    cluster(Math.cos(a)*r,h*.36,Math.sin(a)*r,6+rand()*7,h*1.54,
      new THREE.Color().setHSL(.22+rand()*.10,.42,.18+rand()*.13),2);
  }
  const cards = new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),leaves,transforms.length);
  for (let i=0;i<transforms.length;i++) {
    cards.setMatrixAt(i,transforms[i]);
    cards.setColorAt(i,colors[i]);
  }
  group.add(cards);
  // Narrow grass and rushes along the water. Keep the centre of the beach open.
  const blades = new THREE.BufferGeometry();
  const positions:number[] = [], rgb:number[] = [];
  for (const polygon of AERIAL_WATER_POLYGONS) {
    for(let j=1;j<polygon.points.length;j++) {
      const a = planToWorld(polygon.points[j-1]), b = planToWorld(polygon.points[j]);
      if (a.x === b.x && a.x === -52 || a.z === b.z && a.z === -36) continue;
      for(let i=0;i<Math.hypot(a.x-b.x,a.z-b.z)*.65;i++) {
        const f=rand(), px=a.x+(b.x-a.x)*f, pz=a.z+(b.z-a.z)*f;
        if(pz>-1 && pz<17 && px<-37) continue;
        for(let k=0;k<32;k++){
          const x=px+rand()-.5,z=pz+rand()-.5,h=.15+rand()*.62;
          positions.push(x-.018,.015,z,x+.018,.015,z+.035,x+rand()*.24-.12,h,z+rand()*.2);
          rgb.push(.04,.08,.019,.04,.08,.019,.22,.33,.06);
        }
      }
    }
  }
  blades.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  blades.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  group.add(new THREE.Mesh(blades,new THREE.MeshStandardMaterial({side:THREE.DoubleSide,vertexColors:true})));
  return { group, leaves, map };
}
