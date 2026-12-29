import * as T from 'three';
import { camper } from './camper';
import { THIRD_PERSON_CHARACTER_BY_ID } from './content';
import { standings,type Weekend } from './weekend';

// Shoot a landscape photo even if the device is held upright.
export function podiumPhoto(renderer:T.WebGLRenderer,w:Weekend){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1.6,.1,40);
  scene.background=new T.Color(0x102e42);
  camera.position.set(0,2.1,7.3);
  camera.lookAt(0,1.46,0);
  const light=new T.DirectionalLight(0xffe6c6,2.5);
  light.position.set(-5,7,5);
  scene.add(light,new T.HemisphereLight(0xc8edff,0xa68879,1.9));
  function box(x:number,y:number,z:number,a:number,b:number,c:number,color:number){
    const part=new T.Mesh(new T.BoxGeometry(a,b,c),new T.MeshStandardMaterial({color}));
    part.position.set(x,y,z);scene.add(part);return part;
  }
  box(0,-.07,0,20,.14,18,0x356453);
  const board=standings(w);
  const ids=['','ronny','susi','jule','rene','lars','andre','masl'];
  const medals=[0xffcd46,0xd3e7ed,0xe68c47];
  for(let i=0;i<8;i++){
    const player=board[i].i;
    const person=camper(THIRD_PERSON_CHARACTER_BY_ID[ids[player]]??{
      skin:0xe2a478,shirt:0xe7b04d,trousers:0x243c4d,hair:0x3a291f,name:'',role:''
    },false);
    const x=[0,-1.23,1.23,-2.36,2.36,-3.24,3.24,0][i];
    const y=[.87,.58,.29][i]??0;
    const z=i<3?0:i===7?-2:-.55;
    person.position.set(x,y,z);person.rotation.y=-x*.125;scene.add(person);
    if(i===7){person.position.set(2.94,0,-1.8)}
    if(i>2)continue;
    for(let j=0;j<3-i;j++){
      const h=.29*j;
      box(x,h+.14,z,1.18,.27,.87,0x9e3524);
      box(x,h+.26,z,1.22,.045,.93,0xe06335);
      for(let k=-4;k<=4;k++)box(x+k*.12,h+.12,z+.44,.028,.22,.025,0xd85435);
      box(x,h+.14,z+.46,.27,.086,.02,0x481e19);
    }
    const medal=new T.Mesh(new T.CylinderGeometry(.124,.124,.05,30),new T.MeshStandardMaterial({color:medals[i]}));
    medal.rotation.x=Math.PI/2;medal.position.set(x,y+1.01,.26);scene.add(medal);
    for(const dir of [-1,1])box(x+dir*.06,y+1.16,.22,.045,.29,.04,0x23acac).rotation.z=-dir*.44;
    for(let j=0;j<=i;j++)box(x+(j-i/2)*.105,y/2,.51,.063,.2,.04,medals[i]);
  }
  for(let i=-14;i<=14;i++){
    const x=i*.34,y=3.12+x*x*.046;
    box(x,y,-1.6,.37,.025,.02,0x061117).rotation.z=x*.09;
    const bulb=new T.Mesh(new T.SphereGeometry(.062,10,8),new T.MeshBasicMaterial({color:[0xffd457,0xff9672,0x72ffe6][(i+15)%3]}));
    bulb.position.set(x,y-.07,-1.6);scene.add(bulb);
  }
  for(let i=0;i<93;i++){
    const x=Math.sin(i*31.7)*4.7;
    box(x,1.8+1.8*Math.sin(i*24),-1.6-Math.cos(i)*.45,.04,.11,.015,medals[i%3]).rotation.z=i;
  }
  const size=renderer.getSize(new T.Vector2()),ratio=renderer.getPixelRatio();
  const photo=document.createElement('canvas');photo.width=800;photo.height=500;
  try{
    renderer.setPixelRatio(1);renderer.setSize(800,500,false);
    renderer.render(scene,camera);
    const ctx=photo.getContext('2d')!;
    ctx.drawImage(renderer.domElement,0,0);
    ctx.fillStyle='#ffde88';ctx.font='bold 30px Fraunces, Georgia';ctx.textAlign='center';
    ctx.fillText('Blaue Adria   ·   Sauf-Olympiade',400,53);
    ctx.fillStyle='#fff7da';ctx.font='bold 21px "DM Sans", sans-serif';
    for(const [i,x] of [400,270,530].entries())ctx.fillText(board[i].name,x,454);
    return photo.toDataURL('image/jpeg',.84);
  }finally{
    renderer.setPixelRatio(ratio);renderer.setSize(size.x,size.y,false);
    scene.traverse(m=>{if(m instanceof T.Mesh){m.geometry.dispose();for(const mat of [m.material].flat())mat.dispose()}});
  }
}
