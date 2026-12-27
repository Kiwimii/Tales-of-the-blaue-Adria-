import * as THREE from 'three';
import { batchScenery } from './landscape';
import { ARRIVAL_STORY_PLACEMENTS as points } from '../game/aerialCampgroundPlan';
import { planToWorld } from './worldModel';

type Item = 'powerBox'|'cable'|'drinks'|'firstBeer'|'tents';

function pieces(group: THREE.Group) {
  function add(shape:THREE.BufferGeometry, color:number, x:number,y:number,z:number){
    const mesh=new THREE.Mesh(shape,new THREE.MeshStandardMaterial({color}));
    mesh.position.set(x,y,z);
    mesh.castShadow = true;
    mesh.userData.rigid = true;
    group.add(mesh);
    return mesh;
  }
  const box=(c:number,x:number,y:number,z:number,w:number,h:number,d:number) => add(new THREE.BoxGeometry(w,h,d),c,x,y,z);
  const cylinder=(c:number,x:number,y:number,z:number,r:number,h:number) => add(new THREE.CylinderGeometry(r,r,h,12),c,x,y,z);
  function bottle(x:number,z:number){
    const c=0x5c3619;
    cylinder(c,x,.18,z,.045,.30);
    cylinder(c,x,.36,z,.023,.104);
    cylinder(0xf8c347,x,.413,z,.026,.014);
    cylinder(0xffe6a1,x,.228,z,.046,.09);
  }
  return {add,box,cylinder,bottle};
}

export function campingEquipment(id:Item) {
  const group = new THREE.Group();
  const {add,box,cylinder,bottle}=pieces(group);
  switch(id) {
    case 'powerBox':
      box(0x424e56,0,.26,0,.13,.52,.13);
      box(0x8c999d,0,.69,0,.55,.57,.23);
      box(0x3e4e53,0,.99,0,.6,.05,.28);
      for(const side of [-1,1]){
        box(0x273b40,0,.74,.12*side,.398,.17,.025);
        for (const x of [-.115,0,.115]) box(0xe4cc86,x,.74,.14*side,.066,.094,.035);
        cylinder(0x294574,0,.54,.128*side,.076,.085).rotation.x=Math.PI/2;
      }
      break;
    case 'drinks':
      box(0xe4982c,0,.098,0,.53,.19,.41);
      for(let i=0;i<4;i++) for(let j=0;j<3;j++) bottle((i-1.5)*.117,(j-1)*.12);
      for(const side of [-1,1]) box(0x9c461d,0,.151,.208*side,.54,.038,.023);
      break;
    case 'tents':
      for(let i=0;i<3;i++){
        const y=i===2?.328:.115,z=(i===2?0:i===0?-.122:.122);
        cylinder([0x477263,0xc96b37,0xf6b754][i],0,y,z,.114,.62).rotation.z=Math.PI/2;
        for(const x of [-.19,.19]) cylinder(0x352c29,x,y,z,.118,.04).rotation.z=Math.PI/2;
      }
      break;
    case 'firstBeer':
      bottle(0,0);
      break;
    case 'cable':
      box(0x292c34,0,.03,0,.46,.06,.36);
      for (let i=-3;i<=3;i++) add(new THREE.TorusGeometry(.164,.019,6,20),0xf47125,0,.24,i*.032);
      for(const side of [-1,1]){
        cylinder(0x3c4754,0,.24,side*.13,.204,.03).rotation.x=Math.PI/2;
        cylinder(0xe69639,0,.24,side*.15,.074,.025).rotation.x=Math.PI/2;
      }
      break;
  }
  batchScenery(group,true);
  return group;
}

export function laidCable():THREE.Mesh {
  const reel=planToWorld(points.cable), box=planToWorld(points.powerBox);
  const path = new THREE.CatmullRomCurve3([
    new THREE.Vector3(reel.x,.22,reel.z+.16),
    new THREE.Vector3(reel.x+.16,.038,reel.z+.21),
    new THREE.Vector3(box.x-.27,.032,box.z+.28),
    new THREE.Vector3(box.x,.071,box.z+.22),
    new THREE.Vector3(box.x,.54,box.z+.16),
  ]);
  return new THREE.Mesh(new THREE.TubeGeometry(path,28,.018,6,false),new THREE.MeshStandardMaterial({color:0xe75a1e}));
}
