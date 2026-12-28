import * as THREE from 'three';
import { PITCHES, ROUTES, AERIAL_SITE_POLYGONS, AERIAL_WATER_POLYGONS } from './sitePlan';
import { CAMP_OBJECTS, WORLD_SCALE } from './worldModel';

import { seeded as randomStream } from './grove';
import { ARRIVAL_CAR_POSITION, TAUCHER_CAR_POSITION } from './sitePlan';

// Close-up grain uses a second UV scale. Its mipmaps fade out in the distance.
function soilGrain() {
  const rand = randomStream(72);
  const c = document.createElement('canvas');
  c.width=c.height=256;
  const g=c.getContext('2d')!;
  g.fillStyle='#999';
  g.fillRect(0,0,256,256);
  for(let i=0;i<22000;i++) {
    const x=rand()*256,y=rand()*256;
    g.fillStyle=i%2?'#ffffff5a':'#0d0a0354';
    g.fillRect(x,y,.5+rand()*1.8,.5+rand()*1.2);
  }
  for(let i=0;i<2600;i++) {
    const x=rand()*256,y=rand()*256;
    g.beginPath();
    g.moveTo(x,y);g.lineTo(x+2-rand()*4,y+1+rand()*4);
    g.strokeStyle=i%2?'#fffbdd62':'#26151057';
    g.stroke();
  }
  const texture=new THREE.CanvasTexture(c);
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  texture.anisotropy=4;
  return texture;
}

// One top-facing surface instead of overlapping, coplanar areas and separate road boxes.
export function campsiteGround(high: boolean, leaves: HTMLCanvasElement): THREE.Mesh {
  const rand = randomStream(132);
  const c = document.createElement('canvas');
  c.width = high ? 3072 : 1536;
  c.height = Math.round(c.width * 1800 / 2600);
  const g = c.getContext('2d')!;
  g.scale(c.width / 2600, c.height / 1800);
  g.fillStyle = '#5c763b';
  g.fillRect(0, 0, 2600, 1800);
  for (const polygon of [...AERIAL_SITE_POLYGONS, ...AERIAL_WATER_POLYGONS]) {
    g.beginPath();
    for (const p of polygon.points) g.lineTo(p.x, p.y);
    g.closePath();
    g.fillStyle = polygon.id === 'arrival-apron' ? '#868275' :
      polygon.id.includes('beach') ? '#d3bb89' : '#' + polygon.fill.toString(16).padStart(6, '0');
    g.fill();
  }
  for (let i = 0; i < 1750; i++) {
    g.beginPath();
    g.ellipse(rand()*2600, rand()*1800, 10 + rand()*65, 6 + rand()*33, rand(), 0, Math.PI*2);
    g.fillStyle = rand() > .5 ? '#f5da780e' : '#1f4b350b';
    g.fill();
  }
  // Patchy summer grass, foot traffic and faded ground near the pitches.
  for(let i=0;i<3500;i++) {
    const x=rand()*2600,y=rand()*1800,r=rand()*57+6;
    const stain=g.createRadialGradient(x,y,0,x,y,r);
    stain.addColorStop(0,rand()<.52?'#34230630':'#fff4ac2a');
    stain.addColorStop(1,'#755f2500');
    g.fillStyle=stain;
    g.fillRect(x-r,y-r,2*r,2*r);
  }
  g.lineCap = 'round';
  g.lineJoin='round';
  for(const plot of PITCHES) {
    const {x,y}=plot.center;
    g.fillStyle='#728541'; g.fillRect(x-36,y-25,72,50);
    g.strokeStyle='#c6c976'; g.lineWidth=1.6; g.strokeRect(x-36,y-25,72,50);
    g.fillStyle='#f9edbd'; g.font='bold 11px sans-serif'; g.textAlign='center';
    g.fillText(String(plot.number),x,y+24);
  }
  for(const edge of [true,false]) for(const road of ROUTES) {
    g.beginPath();
    for(const a of road.points) g.lineTo(a.x,a.y);
    g.strokeStyle=edge?'#59492e52':road.surface==='asphalt'?'#666d72':road.surface==='sand'?'#f5dba1':'#c1aa89';
    g.lineWidth=road.width+(edge?4:0);g.stroke();
    if (!edge && road.surface==='gravel') {
      g.lineWidth=road.width*.36;
      g.strokeStyle='#6b5b3822';g.stroke();
      for(let j=1;j<road.points.length;j++){
        const a=road.points[j-1], b=road.points[j];
        const d=Math.hypot(a.x-b.x,a.y-b.y);
        for(let i=0;i<d*2;i++){
          const f=rand(), offset=(rand()*.21+.4)*road.width*(i%2?1:-1);
          const x=a.x+(b.x-a.x)*f+(a.y-b.y)*offset/d;
          const y=a.y+(b.y-a.y)*f+(b.x-a.x)*offset/d;
          g.fillStyle=rand()<.5?'#77633e55':'#c3ab8079';
          g.fillRect(x,y,1+rand()*3,1+rand()*2);
        }
      }
    }
  }
  g.fillStyle='#eee6c5';
  for(let x=1944; x<=2250; x+=51) g.fillRect(x,252,1.8,66);
  for(let y=461; y<593; y+=24) g.fillRect(1843-(y-461)*.18,y,2,12);
  for (let i = 0; i < 78000; i++) {
    g.fillStyle = i % 2 ? '#f7e6ac2a' : '#28371f26';
    g.fillRect(rand()*2600, rand()*1800, 1 + rand()*4, 1 + rand()*2);
  }
  const shade=document.createElement('canvas');
  shade.width=shade.height=256;
  const paint=shade.getContext('2d')!;
  paint.drawImage(leaves,0,0);
  paint.globalCompositeOperation='source-in';paint.fillStyle='#13262b';paint.fillRect(0,0,256,256);
  for (const [id,p] of Object.entries(CAMP_OBJECTS)) {
    if (!p.width || !p.height) continue;
    if (id.includes('tree')) {
      const w=p.width;
      const x=p.x+w*.5, y=p.y+p.height*.5;
      g.save();
      g.translate(x,y);
      g.rotate(-.53);
      g.fillStyle='#152a223d';
      g.fillRect(-w,-1,w,3);
      g.globalAlpha=.52;
      g.drawImage(shade,-w*2.15,-w*.75,w*2.1,w*1.55);
      g.globalAlpha=.28;
      g.drawImage(shade,-w*1.75,-w*.83,w*1.66,w*1.49);
      g.restore();
    }
    g.save();
    g.translate(p.x + p.width * .56, p.y + p.height * .54);
    g.scale(p.width * .95, p.height * .96);
    const gradient = g.createRadialGradient(0, 0, .22, 0, 0, .88);
    gradient.addColorStop(0, '#172c227d'); gradient.addColorStop(1, '#172c2200');
    g.fillStyle = gradient; g.fillRect(-1,-1,2,2);
    g.restore();
  }
  for(const p of [ARRIVAL_CAR_POSITION, TAUCHER_CAR_POSITION]){
    g.save(); g.translate(p.x-5,p.y+4);
    g.rotate(p===ARRIVAL_CAR_POSITION?Math.PI/2:0);
    g.scale(82,39);
    const shadow=g.createRadialGradient(0,0,.24,0,0,.72);
    shadow.addColorStop(0,'#1c1c18cf');shadow.addColorStop(1,'#171b1800');
    g.fillStyle=shadow;g.fillRect(-1,-1,2,2);
    g.restore();
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = high ? 8 : 2;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(2600 * WORLD_SCALE, 1800 * WORLD_SCALE), new THREE.MeshStandardMaterial({ map, roughness: 1 }));
  const detail = soilGrain();
  ground.material.onBeforeCompile = shader => {
    shader.uniforms.detailMap = {value:detail};
    shader.fragmentShader='uniform sampler2D detailMap;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 uvDetail = vMapUv * vec2(52.,36.);
      float grain = texture2D(detailMap,uvDetail).r - .60;
      float fine = texture2D(detailMap,uvDetail*2.87).r - .60;
      float grass = smoothstep(.01,.11,diffuseColor.g - diffuseColor.r);
      diffuseColor.rgb *= (.88 + grain*.85 + fine*.4) * mix(vec3(1.),vec3(.76,.71,.64),grass);
    `);
  };
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  return ground;
}

export function buildHorizon(scene: THREE.Scene, daylight: { value:number }): void {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(115, 32, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms:{daylight},
    vertexShader: `varying vec3 direction;
      void main(){direction=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 direction; uniform float daylight;
      void main(){
        vec3 d=normalize(direction);
        float sun=max(0.,dot(d,normalize(vec3(.76,.173,-.63))));
        vec3 sky=mix(vec3(.92,.855,.68),vec3(.075,.35,.72),smoothstep(-.04,.43,d.y));
        vec2 uv=d.xz/(max(d.y,.02)+.08);
        float clouds=sin(uv.x*2.4+sin(uv.y*5.))+sin(uv.y*4.2+sin(uv.x))+.36*sin(uv.x*11.+uv.y*8.);
        sky=mix(sky,vec3(1.,.93,.84),.41*smoothstep(.54,1.87,clouds)*smoothstep(.035,.14,d.y));
        vec3 morning=sky+vec3(1.,.72,.28)*(pow(sun,22.)*.53+smoothstep(.9989,.9993,sun));
        vec3 night=mix(vec3(.065,.11,.21),vec3(.008,.014,.055),smoothstep(.0,.45,d.y));
        night+=vec3(.82,.88,1.)*(.13*pow(sun,84.)+smoothstep(.9992,.9994,sun));
        gl_FragColor=vec4(mix(night,morning,daylight),1.);
        #include <colorspace_fragment>
      }`,
  }));
  sky.renderOrder = -10;
  scene.add(sky);
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(240,240), new THREE.MeshStandardMaterial({ color:0x709458 }));
  grass.position.y = -.05; grass.rotation.x = -Math.PI/2;
  scene.add(grass);
  for (const [x,z,size] of [[-51,-10,1],[-56,-22,1.3],[-59,13,.78]]) {
    const boat = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.CylinderGeometry(1,.74,.36,9),new THREE.MeshStandardMaterial({color:0xb54b2a}));
    hull.scale.z=.43; hull.position.y=.12;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(.024,.033,2.52,6),new THREE.MeshStandardMaterial({color:0x69402a}));
    mast.position.y=1.46;
    boat.add(hull,mast);
    for(const side of [-1,1]) {
      const shape = new THREE.Shape();
      shape.moveTo(.04*side,.44); shape.lineTo(.9*side,.47); shape.lineTo(.04*side,side>0?2.59:2.17);
      const sail = new THREE.Mesh(new THREE.ShapeGeometry(shape),new THREE.MeshStandardMaterial({color:side>0?0xffefcf:0xf7a336,side:THREE.DoubleSide}));
      boat.add(sail);
    }
    boat.position.set(x,0,z); boat.rotation.y=-.84; boat.scale.setScalar(size);
    scene.add(boat);
  }
}

// Merge rigid props by spatial cell. Their original meshes remain available to the camera raycaster.
export function batchScenery(root: THREE.Group, joint = false): void {
  root.updateWorldMatrix(true,true);
  const inverse = root.matrixWorld.clone().invert();
  const local = new THREE.Matrix4();
  const cells = new Map<string, { positions:number[]; normals:number[]; colors:number[]; shadow:boolean }>();
  const v = new THREE.Vector3(), normalMatrix = new THREE.Matrix3();
  for (const model of root.children) {
    if (!model.userData.rigid) continue;
    const key = joint ? 'joint' : Math.floor(model.position.x / 7) + ',' + Math.floor(model.position.z / 7);
    model.traverse(mesh => {
      if (!(mesh instanceof THREE.Mesh) || !(mesh.material instanceof THREE.MeshStandardMaterial)) return;
      if (mesh.material.map || mesh.material.transparent || mesh.material.emissive.getHex() !== 0) return;
      const geo = mesh.geometry, p = geo.getAttribute('position'), n = geo.getAttribute('normal');
      if (!p || !n) return;
      const id = key + '-' + Number(mesh.castShadow);
      let cell = cells.get(id);
      if (!cell) { cell = {positions:[],normals:[],colors:[],shadow:mesh.castShadow}; cells.set(id, cell); }
      const c = mesh.material.color;
      local.multiplyMatrices(inverse,mesh.matrixWorld);
      normalMatrix.getNormalMatrix(local);
      for (let i=0, len=geo.index?.count ?? p.count; i<len; i++) {
        const k = geo.index ? geo.index.getX(i) : i;
        v.fromBufferAttribute(p,k).applyMatrix4(local); cell.positions.push(v.x,v.y,v.z);
        v.fromBufferAttribute(n,k).applyNormalMatrix(normalMatrix); cell.normals.push(v.x,v.y,v.z);
        cell.colors.push(c.r,c.g,c.b);
      }
      mesh.visible = false;
    });
  }
  if (joint) root.clear();
  const material = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.88, side:THREE.DoubleSide});
  for (const cell of cells.values()) {
    const geometry = new THREE.BufferGeometry();
    for (const [attribute,values] of [['position',cell.positions],['normal',cell.normals],['color',cell.colors]] as const) {
      geometry.setAttribute(attribute, new THREE.Float32BufferAttribute(values,3));
    }
    const mesh = new THREE.Mesh(geometry,material);
    mesh.castShadow = cell.shadow; mesh.receiveShadow = true;
    root.add(mesh);
  }
}
