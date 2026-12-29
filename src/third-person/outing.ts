import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createPlayerModel } from './world';
import { estate } from './campingModels';
import { batchScenery } from './landscape';
import { aisles, type Weekend } from './weekend';
import type { ThirdPersonInput } from './input';

const stops=[[ -2,3.8 ],[2,3.8],[-2,-1],[2,-1],[0,-5.7]];
const ink=0x183943, red=0xe35335, cream=0xffedc4, gold=0xffbf43;
const cube=new T.BoxGeometry();
const paint=new Map<number,T.MeshStandardMaterial>();
function box(parent:T.Object3D,x:number,y:number,z:number,a:number,b:number,c:number,color:number){
  if(!paint.has(color))paint.set(color,new T.MeshStandardMaterial({color,roughness:.8}));
  const m=new T.Mesh(cube,paint.get(color));
  m.scale.set(a,b,c);m.position.set(x,y,z);parent.add(m);return m;
}
function sign(parent:T.Object3D,text:string,x:number,y:number,z:number,width:number,bg='#11454a'){
  const canvas=document.createElement('canvas');canvas.width=640;canvas.height=112;
  const g=canvas.getContext('2d')!;
  g.fillStyle=bg;g.fillRect(0,0,640,112);
  g.fillStyle='#ffcf61';g.fillRect(0,102,640,10);
  g.fillStyle='#fff9df';g.textAlign='center';g.font='900 62px Arial';g.fillText(text,320,77,595);
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
  const m=new T.Mesh(new T.PlaneGeometry(width,width*.175),new T.MeshBasicMaterial({map:texture,toneMapped:false}));
  m.position.set(x,y,z);parent.add(m);return m;
}
// Bake the shop stock and roadside props into a handful of draw calls.
function batch(group:T.Group){
  for(const material of paint.values()){
    const boxes=group.children.filter((m):m is T.Mesh=>m instanceof T.Mesh&&m.geometry===cube&&m.material===material);
    if(!boxes.length)continue;
    const parts=boxes.map(m=>{m.updateMatrix();group.remove(m);return cube.clone().applyMatrix4(m.matrix)});
    group.add(new T.Mesh(mergeGeometries(parts),material));parts.forEach(p=>p.dispose());
  }
}
function car(){
  const g=new T.Group(),body=estate(0x217aa4);
  body.rotation.y=Math.PI/2;body.scale.setScalar(1.16);
  body.userData.rigid=true;g.add(body);
  batchScenery(g,true);
  box(g,0,.032,0,1.96,.008,4.1,0x41494b);return g;
}
function exterior(){
  const g=new T.Group();
  box(g,0,-.17,0,180,.3,180,0x92b567);
  box(g,0,0,20,10,.04,52,0x596068);
  box(g,15,0,0,36,.05,11,0x596068);
  for(let i=0;i<10;i++){
    box(g,0,.04,7+i*4,.14,.02,1.85,cream);
    for(const x of [-1,1]){
      const z=8+i*4;
      box(g,5*x,.1,z,.35,.2,4,0xd4c9ac);
      box(g,7*x,1,z,.36,2,.36,0x845030);
      for(let j=0;j<3;j++)box(g,7*x,2.4+j*.91,z,2.5-j*.5,1.5,2.5-j*.5,j===2?0x79a24e:0x427a49).rotation.y=i*.4+j;
      if(i%2===0){
        box(g,14*x,2,z,7,4,6,i%4?cream:0xe79860);
        box(g,14*x,4,z,8,.65,7,0xa14432);
        box(g,10.48*x,2,z,.05,1.8,3,ink);
      }
    }
  }
  for(const x of [-1,4,9,14,19,24,29]){
    box(g,x,1,-7,.42,2,.42,0x70442d);
    box(g,x,3.1,-7,3.5,3.5,3.5,0x477f4c).rotation.y=x;
  }
  sign(g,'MARKT   →',1.8,2.5,-4,6);
  box(g,1.8,1.1,-4.1,.2,2.2,.2,ink);
  for(let i=0;i<6;i++)box(g,6+i*3,.05,0,1.6,.02,.1,cream);
  box(g,36,3,0,7,6,24,cream);
  box(g,32.4,2,0,.2,4,14,ink);
  box(g,32,4,0,2,.42,24,red);
  for(let i=-6;i<=6;i+=2)box(g,32.2,1.8,i,.2,3.5,.12,cream);
  sign(g,'ADRIA  MARKT',32.25,5.08,0,10,'#b33a29').rotation.y=-Math.PI/2;
  for(const z of [-4.6,-1.3,2,5.3])box(g,25,.05,z,6,.02,.13,cream);
  box(g,25,.056,.35,5.9,.015,3.15,0xe0a12d);
  sign(g,'P   ·   HIER PARKEN',29,2.1,.35,5).rotation.y=-Math.PI/2;
  batch(g);return g;
}
function interior(){
  const g=new T.Group();
  box(g,0,-.17,0,24,.32,28,0xd8d2bb);
  for(let j=-10;j<=10;j++){
    box(g,j,0,0,.016,.01,24,0xb0a895);
    box(g,0,0,j,20,.01,.016,0xb0a895);
  }
  for(const x of [-8,8]){
    box(g,x,2,0,.3,5,21,0xc0dfce);
    box(g,x*.97,2.7,0,.2,.4,21,0x277274);
    for(let z=-9;z<10;z+=3)box(g,x*.94,1.25,z,.2,2.4,2.8,0x538998);
  }
  box(g,0,2.5,-9,24,5,.3,0x8db7ac);
  box(g,0,3,-8.8,24,.48,.1,ink);
  sign(g,'ADRIA  MARKT',0,4,-8.75,7,'#ad3925');
  for(const x of [-4,0,4]){
    box(g,x,.58,-7,2.85,1.16,1.1,red);
    box(g,x,1.2,-7,3,.1,1.15,ink);
    box(g,x+.78,1.55,-7,.69,.65,.35,ink);
    sign(g,x?'GESCHLOSSEN':'05   KASSE',x,2.18,-6.8,2.9);
  }
  for(let i=0;i<4;i++){
    const [sx,z]=stops[i],x=sx*1.94;
    box(g,x,1,z,1.4,2,3.9,ink);
    sign(g,'0'+(i+1)+'   '+aisles[i],x,2.46,z+1.97,3.4);
    for(let row=0;row<4;row++){
      const y=.18+row*.48;
      box(g,x,y,z,1.87,.09,4.6,cream);
      for(let j=-5;j<=5;j++){
        const color=[gold,red,0x639755,0x50b2c7,0xd97498,cream][(Math.floor((j+5)/3)+row+i)%6];
        box(g,x-Math.sign(x)*.8,y+.23,z+j*.39,.27,.39,.32,color);
        box(g,x+j*.13,y+.22,z+2.09,.12,.35,.29,color);
        if(!i)box(g,x+j*.13,y+.42,z+2.09,.07,.076,.08,cream);
      }
    }
    box(g,x,2.06,z,1.84,.12,4.6,red);
  }
  batch(g);return g;
}
export class Outing{
  scene=new T.Scene();
  camera=new T.PerspectiveCamera(54,1,.08,130);
  vehicle=car();shopper=createPlayerModel();outside=exterior();inside=interior();
  goal=-1; near=-1;assist=false;parked=false;
  private yaw=0;private pitch=.46;private distance=5.6;private phase='';
  private stride=0;
  private readonly cargo=new T.Group();
  constructor(){
    this.scene.background=new T.Color(0x9adbea);this.scene.fog=new T.Fog(0xc8e5d6,24,72);
    const sun=new T.DirectionalLight(0xffefd6,2.15);sun.position.set(6,9,4);
    this.scene.add(sun,new T.HemisphereLight(0xfffdfa,0xb7b9b1,1.8),this.outside,this.inside,this.vehicle,this.shopper);
    this.vehicle.position.set(2,0,34);this.shopper.position.set(0,0,7);this.shopper.rotation.y=Math.PI;
    const cart=new T.Group();
    box(cart,0,.39,.69,.66,.055,.83,0x78969b);
    for(const x of [-.32,.32]){
      box(cart,x,.81,.69,.045,.045,.86,0xd5e6db);
      for(let j=0;j<=7;j++)box(cart,x,.59,.27+j*.12,.022,.43,.022,0x8caaab);
    }
    for(const z of [.27,1.11])for(let j=0;j<=6;j++)box(cart,-.32+j*.106,.59,z,.022,.43,.022,0x8caaab);
    box(cart,0,.81,1.11,.7,.045,.045,0xd5e6db);
    for(let i=0;i<6;i++)box(this.cargo,(i%3-1)*.178,.55+(i%2)*.07,i<3?.54:.86,.16,.28+(i%2)*.15,.22,[gold,red,0x48a383][i%3]);
    cart.add(this.cargo);
    box(cart,0,.9,.28,.7,.085,.07,red);
    for(const x of [-.25,.25])for(const z of [.38,.91])box(cart,x,.19,z,.1,.29,.12,ink);
    this.shopper.add(cart);
  }
  get hint(){
    const p=this.vehicle.position;
    return this.parked?'Im goldenen Feld · jetzt parken':p.z>4?'Geradeaus bis zum Schild':p.x<6?'Rechts abbiegen →':'Bis zum goldenen Parkplatz';
  }
  draw(renderer:T.WebGLRenderer,aspect:number,w:Weekend,input:ThirdPersonInput,dt:number){
    const shop=w.phase==='shop',move=input.movement(),look=input.consumeLook(dt);
    this.inside.visible=this.shopper.visible=shop;
    if(shop){
      const count=w.cart.reduce((n,q)=>n+q,0);
      this.cargo.children.forEach((m,i)=>m.visible=i<count);
    }
    this.outside.visible=this.vehicle.visible=!shop;
    if(this.phase!==w.phase){
      this.phase=w.phase;
      if(w.phase==='pack'||w.phase==='cart'){this.vehicle.position.set(25,0,.35);this.vehicle.rotation.y=-Math.PI/2}
      this.yaw=shop?0:this.vehicle.rotation.y;
    }
    const model=shop?this.shopper:this.vehicle,p=model.position;
    const manual=Math.abs(move.x)+Math.abs(move.forward)>.12;
    if(manual){this.assist=false;this.goal=-1}
    if(w.phase==='drive'){
      if(this.assist){
        const target=p.z>3&&p.x<5?[2,0]:[25,.35];
        const angle=Math.atan2(p.x-target[0],p.z-target[1]);
        const diff=angle-model.rotation.y;
        model.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*Math.min(1,dt*6);
      }else model.rotation.y-=move.x*dt*1.85;
      const speed=(this.assist?1:move.forward)*dt*9;
      const x=p.x-Math.sin(model.rotation.y)*speed,z=p.z-Math.cos(model.rotation.y)*speed;
      if(z>=-3.8&&z<40&&(x>=-3.6&&x<3.6||z<=4&&x>=0&&x<30)){p.x=x;p.z=z}
      this.parked=Math.abs(p.x-25)<2.2&&Math.abs(p.z-.35)<1.45;
      if(this.parked)this.assist=false;
      this.yaw=model.rotation.y;
    }else if(shop){
      this.yaw-=look.x;
      this.pitch=T.MathUtils.clamp(this.pitch-look.y,.2,1.14);
      this.distance=T.MathUtils.clamp(this.distance+look.zoom,3,7);
      let dx=move.x*Math.cos(this.yaw)-move.forward*Math.sin(this.yaw);
      let dz=-move.x*Math.sin(this.yaw)-move.forward*Math.cos(this.yaw);
      if(this.goal>=0){
        const [x,z]=stops[this.goal];dx=x-p.x;dz=z-p.z;
        const norm=Math.hypot(dx,dz)||1;dx/=norm;dz/=norm;
        this.yaw=T.MathUtils.damp(this.yaw,0,6,dt);
      }
      if(dx||dz){
        const yaw=Math.atan2(dx,dz)-model.rotation.y;
        model.rotation.y+=Math.atan2(Math.sin(yaw),Math.cos(yaw))*Math.min(1,dt*14);
        p.x=T.MathUtils.clamp(p.x+dx*dt*4,-2.26,2.26);p.z=T.MathUtils.clamp(p.z+dz*dt*4,-5.9,7);
        this.stride+=dt*10;
        this.shopper.userData.legs.forEach((leg:T.Group,i:number)=>leg.rotation.x=.45*Math.sin(this.stride+Math.PI*i));
      }
      this.near=stops.findIndex(([x,z])=>Math.hypot(x-p.x,z-p.z)<1.45);
    }
    const cam=this.camera,angle=this.yaw,rad=shop?this.distance*Math.cos(this.pitch):aspect<.8?8:6;
    cam.aspect=aspect;cam.updateProjectionMatrix();
    cam.position.set(p.x+Math.sin(angle)*rad,shop?1+this.distance*Math.sin(this.pitch):4.5,p.z+Math.cos(angle)*rad);
    cam.lookAt(p.x-Math.sin(angle)*(shop?0:3),shop?1:1.1,p.z-Math.cos(angle)*(shop?0:3));
    renderer.render(this.scene,cam);
  }
  dispose(){
    const materials=new Set<T.Material>();
    this.scene.traverse(m=>{
      if(m instanceof T.Mesh){
        m.geometry.dispose();
        for(const mat of [m.material].flat())materials.add(mat);
      }
    });
    for(const m of materials){if(m instanceof T.MeshBasicMaterial)m.map?.dispose();m.dispose()}
  }
}
