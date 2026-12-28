import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

function part(root:THREE.Object3D, shape:THREE.BufferGeometry, color:number, x:number,y:number,z:number) {
  const mesh = new THREE.Mesh(shape, new THREE.MeshStandardMaterial({color,roughness:.72}));
  mesh.position.set(x,y,z);
  mesh.castShadow = true;
  root.add(mesh);
  return mesh;
}

function panel(root:THREE.Object3D,color:number,w:number,h:number,d:number,x:number,y:number,z:number,r=0) {
  return part(root, r ? new RoundedBoxGeometry(w,h,d,1,r) : new THREE.BoxGeometry(w,h,d),color,x,y,z);
}

function tube(root:THREE.Group, points:THREE.Vector3[], color:number, radius:number) {
  const line = new THREE.CatmullRomCurve3(points);
  part(root,new THREE.TubeGeometry(line,points.length*2,radius,5,false),color,0,0,0);
}

export function domeTent(w:number, d:number, seed:number) {
  const group = new THREE.Group();
  const color = [0xbe662f,0x597156,0x446171,0xdaa54c,0x3a6e71][seed%5];
  const height = 1.02 + (seed%4)*.06;
  const skin = new THREE.SphereGeometry(1,24,10,0,Math.PI*2,0,Math.PI/2);
  const tent = part(group,skin,color,0,.045,0);
  tent.scale.set(.55*w,height,.57*d);
  const skirt = part(group,new THREE.CylinderGeometry(.996,1,.145,24),0x293736,0,.085,0);
  skirt.scale.set(.55*w,1,.57*d);
  for(const side of [-1,1]) {
    const arc = Array.from({length:13},(_,i)=>{
      const a=i/12*Math.PI;
      return new THREE.Vector3(Math.cos(a)*w*.395,.05+Math.sin(a)*(height+.01),Math.cos(a)*d*.41*side);
    });
    tube(group,arc,0x31332b,.018);
    for(const z of [-1,1]){
      const peg = new THREE.Vector3(side*w*.54,.04,z*d*.54);
      tube(group,[peg,new THREE.Vector3(side*w*.327,height*.59,z*d*.35)],0xe4c589,.006);
      part(group,new THREE.CylinderGeometry(.015,.017,.1,5),0x96948d,peg.x,.05,peg.z);
    }
  }
  // The door follows the curvature of the rain fly, including the zipper.
  const entrance = (u:number,t:number) => {
    const x = u * .48, y = .11 + Math.sqrt(1-u*u)*t*.65;
    return new THREE.Vector3(x*w*.55, .045+y*height, Math.sqrt(1-x*x-y*y)*d*.575);
  };
  const points = [], indices:number[] = [];
  for(let i=0;i<=16;i++) for(let j=0;j<=5;j++) {
    points.push(entrance((i-8)/8,j/5));
    const k=i*6+j;
    if(i>0 && j>0) indices.push(k-7,k-6,k,k-7,k,k-1);
  }
  const front=new THREE.BufferGeometry().setFromPoints(points);
  front.setIndex(indices); front.computeVertexNormals();
  part(group,front,0x19262a,0,0,.008);
  tube(group,points.filter((_,i)=>i%6===5),0xf3cb70,.015);
  panel(group,0x3d413b,.8,.025,.42,0,.02,d*.55);
  const vent = part(group,new THREE.SphereGeometry(1,16,5,0,Math.PI*2,0,Math.PI*.5),0x3d4945,0,height-.014,0);
  vent.scale.set(w*.236,.15,d*.23);
  return group;
}

function wheel(root:THREE.Group,x:number,z:number,r:number){
  for(const [scale,depth,tone] of [[1,.165,0x162023],[.63,.18,0xc0c0b9],[.48,.19,0x485059],[.28,.2,0xc8cbc6]]){
    const tire=part(root,new THREE.CylinderGeometry(r*scale,r*scale,depth,18),tone,x,r,z);
    tire.rotation.x=Math.PI/2;
  }
}

export function caravan(w:number,d:number,seed:number){
  const root=new THREE.Group();
  const stripe=[0x476965,0x965340,0x374b69][seed%3];
  panel(root,0xe1dfd0,w,1.51,d,0,.99,0,.14);
  panel(root,0xecefe2,.45,.08,.42,-.22,1.768,0);
  for(const side of [-1,1]) {
    const z=d*.5*side;
    panel(root,stripe,w-.07,.122,.022,0,.8,z);
    panel(root,0x554d42,w-.1,.036,.03,0,.65,z);
    wheel(root,-.18,z-.05*side,.224);
    panel(root,0x454947,w*.39,.51,.04,-w*.16,1.21,z);
    panel(root,0x416679,w*.35,.43,.048,-w*.16,1.21,z);
    panel(root,0x5c7e84,.026,.43,d*.55,w*.5*side,1.21,0);
  }
  panel(root,0xa39e8d,.51,1.32,.04,w*.243,.95,d*.51);
  panel(root,0xe6e1d3,.458,1.276,.05,w*.243,.95,d*.516);
  panel(root,0x3b5965,.33,.365,.06,w*.243,1.32,d*.519);
  panel(root,0x463e37,.07,.07,.07,w*.243-.15,.89,d*.52);
  return root;
}

// A compact estate, oriented along local +X. Its tailgate is a separate
// transform because the rest of the vehicle is batched with the scenery.
export function estate(color:number, hatch?:THREE.Group) {
  const root=new THREE.Group();
  const dark=0x202929, glass=0x26424d, trim=0xb9c2b9;
  panel(root,color,3.54,.63,1.53,0,.598,0,.15);
  panel(root,dark,3.45,.17,1.54,0,.365,0,.065);
  panel(root,color,2.54,.61,1.44,-.386,1.099,0,.165);
  panel(root,color,1.02,.16,1.48,1.209,.85,0,.063);
  panel(root,glass,.066,.656,1.318,.982,1.129,0).rotation.z=.62;
  panel(root,color,2.358,.106,1.395,-.435,1.385,0,.046);
  for(const side of [-1,1]) {
    for(const x of [-1.128,1.13]){
      wheel(root,x,side*.73,.314);
      const arch=part(root,new THREE.TorusGeometry(.343,.029,5,20,Math.PI),dark,x,.314,side*.774);
      arch.scale.y=1.02;
    }
    const z=.718*side;
    for(const x of [-1.19,-.45,.305]){
      panel(root,0x131f25,.723,.461,.041,x,1.141,z);
      panel(root,glass,.649,.379,.042,x,1.151,z*1.004);
      panel(root,0x52727d,.649,.067,.042,x,1.295,z*1.009);
      if (x> -1) {
        panel(root,trim,.156,.036,.045,x-.19,.826,.76*side);
        panel(root,0x26373a,.012,.43,.024,x-.36,.653,.765*side);
      }
    }
    panel(root,dark,2.45,.04,.05,-.42,.915,.743*side);
    panel(root,color,.196,.12,.199,.657,1.012,.829*side,.039);
    panel(root,0xe1dcbb,.126,.159,.405,1.716,.705,side*.524,.042);
    panel(root,0xbe3829,.116,.237,.338,-1.726,.73,side*.58,.033);
    panel(root,trim,2.13,.052,.045,-.384,1.477,.535*side);
    panel(root,0x1d2b2c,1.412,.058,.081,-.365,1.526,.42*side);
    panel(root,dark,.082,.347,.9,-.35+side*.424,1.696,0,.032);
    for(const x of [-1.21,.42]) panel(root,dark,.135,.091,.07,x,1.445,.535*side);
    panel(root,dark,.084,.173,1.46,side*1.74,.423,0,.035);
  }
  panel(root,0xb86532,1.324,.335,.864,-.35,1.695,0,.08);
  panel(root,dark,.047,.208,.866,1.764,.656,0);
  for(const y of [.60,.665,.73])panel(root,trim,.021,.015,.78,1.797,y,0);
  panel(root,0xdedfd2,.024,.111,.478,1.805,.449,0);
  panel(root,glass,.035,.418,1.26,-1.644,1.124,0).rotation.z=-.143;
  const rear=hatch??new THREE.Group();
  rear.position.set(-1.782,.926,0);
  panel(rear,color,.061,.469,1.05,0,-.238,0,.029);
  panel(rear,0xf5ebcc,.018,.112,.474,-.04,-.245,0);
  panel(rear,trim,.034,.028,.561,-.04,-.121,0);
  if(!hatch) root.add(rear);
  return root;
}
