import * as T from 'three';
import { batchScenery } from '../landscape';
import { animateFace, camper } from '../camper';
import { THIRD_PERSON_CHARACTER_BY_ID } from '../content';
import type { GameId } from './round';

export const gold=0xffbc41, teal=0x16a997, cream=0xffedc4, red=0xe04d38, navy=0x122f37;
export function mesh(parent:T.Object3D, shape:T.BufferGeometry, color:number,x:number,y:number,z:number){
  const part=new T.Mesh(shape,new T.MeshStandardMaterial({color,roughness:.72}));
  part.position.set(x,y,z);
  part.castShadow=part.receiveShadow=true;
  parent.add(part);
  return part;
}
export function box(parent:T.Object3D,color:number,w:number,h:number,d:number,x:number,y:number,z:number){
  return mesh(parent,new T.BoxGeometry(w,h,d),color,x,y,z);
}
export function cylinder(parent:T.Object3D,color:number,r:number,h:number,x:number,y:number,z:number){
  return mesh(parent,new T.CylinderGeometry(r,r,h,18),color,x,y,z);
}
export function ring(parent:T.Object3D,color:number,r:number,t:number,x:number,y:number,z:number){
  const m=mesh(parent,new T.TorusGeometry(r,t,6,40),color,x,y,z);
  m.rotation.x=Math.PI/2;
  return m;
}
export function glow(part:T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>,v=.6){
  part.material.emissive.copy(part.material.color);
  part.material.emissiveIntensity=v;
  return part;
}
export function shade(parent:T.Object3D,radius:number,x:number,y:number,z:number){
  const m=new T.Mesh(new T.CircleGeometry(radius,24),new T.MeshBasicMaterial({color:0x102124,transparent:true,opacity:.31,depthWrite:false}));
  m.position.set(x,y,z);
  m.rotation.x=-Math.PI/2;
  parent.add(m);return m;
}
export function character(root:T.Object3D,id:string,x:number,z:number){
  const npc=THIRD_PERSON_CHARACTER_BY_ID[id];
  const model=camper(npc ?? {skin:0xe2a478,shirt:0xe7b04d,trousers:0x243c4d,hair:0x3a291f,name:'',role:''},true);
  model.position.set(x,0,z);
  shade(model,.41,0,.014,0);
  root.add(model);
  return model;
}
export function pose(model:T.Group,clock:number,walking:number,left=0,right=0){
  animateFace(model,clock);
  const {arms,legs,body,knees}=model.userData;
  const stride=Math.sin(clock*10)*walking;
  body.position.y=.008*Math.sin(clock*2)+Math.abs(stride)*.045;
  for(let i=0;i<2;i++){
    knees[i].rotation.x=Math.max(0,Math.sin(clock*10+i*Math.PI-1.1))*walking*.82;
    legs[i].rotation.x=(i===0?-1:1)*stride*.69;
    arms[i].rotation.x=(i===0?1:-1)*stride*.68-(i===0?left:right);
  }
}
export function cup(parent:T.Object3D,color:number){
  const model=new T.Group();
  parent.add(model);
  const wall=mesh(model,new T.CylinderGeometry(.145,.097,.285,36,1,true),color,0,0,0);
  wall.material.side=T.DoubleSide;
  wall.material.roughness=.38;
  // Screen-printed sunrise on the front, just above the lower band.
  const badge=mesh(model,new T.CircleGeometry(.039,22),cream,0,.003,.124);
  badge.rotation.x=-.165;
  const stamp=mesh(model,new T.CircleGeometry(.021,20),color,0,.003,.126);
  stamp.rotation.x=-.165;
  box(model,color,.07,.009,.006,0,-.006,.126);
  cylinder(model,0x522728,.095,.01,0,-.139,0);
  ring(model,cream,.145,.011,0,.1425,0);
  for(const y of [-.09,-.07,.079,.098])ring(model,color,.121+.168*y,.0045,0,y,0);
  ring(model,cream,.098,.005,0,-.133,0);
  return model;
}

export function table(root:T.Group,width:number,depth:number,y:number){
  box(root,0x72442c,width+.075,.115,depth+.07,0,y-.075,0);
  box(root,0x125555,width,.035,depth,0,y-.0175,0);
  const mark=new T.Group();root.add(mark);
  mark.position.set(0,y+.001,depth>2?.38:.148);
  const s=depth>2?.23:.126;
  for(let i=0;i<32;i++){
    const a=2*Math.PI*i/32;
    const ray=box(mark,i%4?0x38827c:0xe9b25e,.009,.001,s*(i%2?.28:.49),1.2*s*Math.sin(a),0,1.2*s*Math.cos(a));
    ray.rotation.y=a;
  }
  for(const k of [.63,.79,.9])ring(mark,0x469589,s*k,.003,0,0,0);
  for(const p of mark.children)p.userData.rigid=true;
  batchScenery(mark,true);
  box(root,gold,width+.079,.014,depth+.074,0,y-.067,0);
  for(let i=0;i<9;i++){
    const rivet=mesh(root,new T.SphereGeometry(.012,8,6),gold,(i-4)*width*.116,y-.099,depth/2+.039);
    rivet.scale.z=.52;
  }
  for(const s of [-1,1]){
    box(root,cream,.014,.003,depth-.08,(width/2-.044)*s,y,0);
    box(root,cream,width-.08,.003,.014,0,y,(depth/2-.044)*s);
    for(const v of [-1,1])box(root,navy,.115,y-.11,.115,(width/2-.14)*s,(y-.11)/2,(depth/2-.14)*v);
  }
}

function sail(parent:T.Group,x:number,z:number,scale:number){
  const g=new T.Group();
  g.position.set(x,.04,z);g.scale.setScalar(scale);g.rotation.y=-.5;
  parent.add(g);
  mesh(g,new T.CylinderGeometry(1,.74,.36,9),red,0,.13,0).scale.z=.45;
  cylinder(g,navy,.026,2.52,0,1.48,0);
  for(const side of [-1,1]){
    const shape=new T.Shape();
    shape.moveTo(side*.04,.44);shape.lineTo(side*.92,.47);shape.lineTo(.04*side,side>0?2.59:2.16);
    const m=mesh(g,new T.ShapeGeometry(shape),side===1?cream:gold,0,0,0);
    m.material.side=T.DoubleSide;
  }
}

// Each station gets its own light, depth cues and scenery, sharing the game's renderer.
export function lakeside(scene:T.Scene,id:GameId,high:boolean){
  const dusk=id==='hedge'||id==='ronnyBattle';
  const sunset=id==='flipCup'||id==='maslHole';
  const waterTime={value:0};
  const fixed=new T.Group();
  scene.add(fixed);
  const sky=new T.Mesh(new T.SphereGeometry(64,24,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{
      dusk:{value:dusk?1:0}, time:waterTime,
      top:{value:new T.Color(dusk?0x15204c:sunset?0x5377af:0x3799d9)},
      base:{value:new T.Color(dusk?0xd0799d:sunset?0xffba70:0xffe6be)},
    },
    vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 dir;uniform vec3 top,base;uniform float dusk,time;
      float hash(vec2 p) {return fract(sin(dot(mod(p,91.),vec2(23.41,77.13)))*3456.7);}
      float noise(vec2 p) {
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 n=normalize(dir);float sun=dot(n,normalize(vec3(.32,.134,-1.)));
        vec3 color=mix(base,top,smoothstep(-.06,.32,n.y));
        vec2 uv=n.xy/max(.4,-n.z);
        vec2 p=uv*vec2(4.,22.) + vec2(time*.013,5.);
        float cloud=noise(p)*.65+noise(p*2.7)*.23+noise(p*5.7)*.12;
        color=mix(color,mix(vec3(1.,.85,.68),vec3(.28,.19,.38),dusk),smoothstep(.52,.81,cloud)*smoothstep(.035,.18,n.y)*.45);
        vec2 grid=uv*78.;
        float star=hash(floor(grid));
        float twinkle=.74+.25*sin(2.*time+star*350.);
        color+=dusk*step(.91,star)*(1.-smoothstep(.018,.11,length(fract(grid)-.5)))*twinkle*smoothstep(.04,.31,n.y);
        color+=mix(vec3(1.,.62,.25),vec3(.21,.32,.6),dusk)*pow(max(0.,sun),88.)*.76+vec3(1.)*smoothstep(.9984,.9989,sun);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  }));
  scene.add(sky);
  const water=new T.Mesh(new T.PlaneGeometry(90,80),new T.ShaderMaterial({
    uniforms:{uTime:waterTime,deep:{value:new T.Color(dusk?0x233359:sunset?0x407282:0x14798f)},light:{value:new T.Color(dusk?0xa580ad:sunset?0xffc284:0x9fe5ec)}},
    vertexShader:`varying vec2 p;
      void main(){ p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`varying vec2 p;uniform vec3 deep,light;uniform float uTime;
      void main(){
        float shift=sin(p.x*3.1+uTime+p.y*.8)+cos(p.x*6.7-p.y*1.9+uTime);
        float wave=sin(p.y*6.+shift+uTime)*.58+cos(p.y*16.+p.x*3.4-uTime+shift)*.42;
        float glare=exp(-pow(abs(p.x-.28*p.y),2.)/8.);
        vec3 c=mix(deep,light,.13+wave*.06+.29*smoothstep(5.,29.,p.y)+glare*(.15+.66*smoothstep(.75,.99,wave)));
        float spark=sin(p.x*12.+p.y*4.+uTime*2.)*cos(p.y*18.-shift);
        c+=vec3(1.,.88,.59)*smoothstep(.68,.995,spark)*(.18+.82*glare);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  }));
  water.rotation.x=-Math.PI/2;water.position.y=-.13;scene.add(water);
  const fog=dusk?0x67618d:sunset?0xffcc9d:0xa5d3d9;
  scene.fog=new T.FogExp2(fog,.036);
  scene.add(new T.HemisphereLight(dusk?0xa7c3ff:0xfff8e6,0x6d637a,dusk?1.52:1.75));
  const sun=new T.DirectionalLight(dusk?0xffb788:0xffe7ba,dusk?1.9:2.72);
  sun.position.set(-4,7,3);sun.castShadow=high;
  Object.assign(sun.shadow.camera,{left:-7,right:7,bottom:-6,top:6,near:.5,far:23});
  sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.018;sun.shadow.bias=-.00032;
  scene.add(sun);
  const edge=new T.DirectionalLight(0xffcc8c,1.62);edge.position.set(1,3,-4);scene.add(edge);
  let seed=127;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=-6;i<=6;i++){
    const m=mesh(fixed,new T.IcosahedronGeometry(1,1),i%2?0x415e71:0x4c746d,i*5,-1,-27+rnd()*6);
    m.scale.set(8,2.35+rnd()*3.64,6);
  }
  for(const side of [-1,1]){
    for(let i=0;i<19;i++){
      const x=side*(4.7+rnd()*14),z=-12-rnd()*7,h=1.3+2.35*rnd();
      const island=mesh(fixed,new T.IcosahedronGeometry(1,1),i%2?0x395c47:0x52744d,x,-.32,z);
      island.scale.set(2.45,.49+rnd()*.16,1.33);
      mesh(fixed,new T.ConeGeometry(h*.28,h,7),i%2?0x205343:0x36705a,x,h*.45,z);
    }
  }
  const left=id==='flipCup'?-1.31:-3.15;
  sail(fixed,left,-7,.67);sail(fixed,5.25,-11,.93);
  if(id==='flunkyball'||id==='hedge'){
    const sand=id==='flunkyball';
    box(fixed,sand?0xeac288:0x486748,32,.24,16,0,-.12,3);
    if(sand){
      for(const x of [-3.45,3.45]){
        cylinder(fixed,cream,.04,1.86,x,.93,-2.62);
        for(let i=0;i<10;i++){
          const fabric=mesh(fixed,new T.CylinderGeometry(.065,1.04,.42,2,1,true,i*Math.PI/5,Math.PI/5),
            i%2?cream:x<0?red:teal,x,1.75,-2.62);
          fabric.material.side=T.DoubleSide;
        }
        cylinder(fixed,gold,.067,.11,x,1.99,-2.62);
        const towel=box(fixed,x<0?teal:red,.89,.013,1.64,x,.013,-1.7);
        towel.rotation.y=x<0?.43:-.43;
      }
    }
    for(let i=0;i<145;i++){
      const x=(rnd()-.5)*16,z=rnd()*8-4.8;
      if(Math.abs(x)<.68&&sand)continue;
      const stone=mesh(fixed,new T.IcosahedronGeometry(.02+rnd()*.043,0),sand?0xf9dfaa:0x89ae54,x,.004,z);
      stone.scale.y=.35;
    }
  }else{
    for(let i=0;i<23;i++){
      box(fixed,[0x9c5e40,0xb87850,0xbc845c][i%3],7,.13,.36,0,-.066,4.9-i*.367);
    }
    for(const s of [-1,1]){
      const x=s*2.4;
      for(const z of [-2.84,-.7,1.4]){
        cylinder(fixed,0x76462e,.095,.82,x,.38,z);
        for(let i=0;i<3;i++)ring(fixed,cream,.1,.016,x,.525+.033*i,z);
      }
      const chord = new T.CatmullRomCurve3([-2.84,-1.82,-.7,.34,1.4].map((z,i)=>new T.Vector3(x,i%2?.28:.56,z)));
      mesh(fixed,new T.TubeGeometry(chord,24,.024,5,false),cream,0,0,0);
    }
  }
  // Paper lanterns on the pier, with slatted caps and warm bulbs.
  if(id!=='hedge'&&id!=='flunkyball'){
    for(const s of [-1,1]){
      const x=s*2.4;
      for(const z of [-2.84,-.7,1.4]){
        cylinder(fixed,navy,.124,.05,x,.803,z);
        const lamp=glow(mesh(fixed,new T.SphereGeometry(.121,12,8),0xffbd66,x,.953,z),1.32);
        lamp.scale.y=1.27;
        cylinder(fixed,navy,.082,.041,x,1.096,z);
        for(const y of [.887,.954,1.02])ring(fixed,0xbb672c,.117,.006,x,y,z);
      }
    }
  }
  // Catenary of pennants over the play area.
  if(id!=='maslHole'){
    const h=id==='beerPong'?1.91:id==='hedge'?2.78:id==='flipCup'?1.75:id==='flunkyball'?2.02:2.47;
    const points=[];
    for(let i=-11;i<=11;i++){
      const x=i*.42,y=h+x*x*.035;
      points.push(new T.Vector3(x,y,-3.5));
      const triangle=new T.Shape();
      triangle.moveTo(-.154,0);triangle.lineTo(.14,0);triangle.lineTo(0,-.235);
      const flag=mesh(fixed,new T.ShapeGeometry(triangle),[red,gold,teal,cream][(i+12)%4],x,y,-3.5);
      flag.rotation.z=x*.07;
      if(dusk||sunset)glow(mesh(fixed,new T.SphereGeometry(.044,8,6),gold,x+.185,y-.035,-3.48),2);
    }
    mesh(fixed,new T.TubeGeometry(new T.CatmullRomCurve3(points),30,.012,5,false),navy,0,0,0);
    for(const s of [-1,1])cylinder(fixed,0x614236,.06,h+.95,s*4.62,(h+.95)/2-.08,-3.5);
  }
  for(const item of fixed.children) item.userData.rigid=true;
  batchScenery(fixed);
  return waterTime;
}
