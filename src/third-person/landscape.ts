import * as THREE from 'three';
import { PITCHES, ROUTES, AERIAL_SITE_POLYGONS, AERIAL_WATER_POLYGONS } from './sitePlan';
import { CAMP_OBJECTS, WORLD_SCALE } from './worldModel';

function randomStream(seed: number) {
  return () => (seed = seed * 16807 % 2147483647) / 2147483647;
}

// One top-facing surface instead of overlapping, coplanar areas and separate road boxes.
export function campsiteGround(high: boolean): THREE.Mesh {
  const rand = randomStream(132);
  const c = document.createElement('canvas');
  c.width = high ? 3072 : 1536;
  c.height = Math.round(c.width * 1800 / 2600);
  const g = c.getContext('2d')!;
  g.scale(c.width / 2600, c.height / 1800);
  g.fillStyle = '#739358';
  g.fillRect(0, 0, 2600, 1800);
  for (const polygon of [...AERIAL_SITE_POLYGONS, ...AERIAL_WATER_POLYGONS]) {
    g.beginPath();
    for (const p of polygon.points) g.lineTo(p.x, p.y);
    g.closePath();
    g.fillStyle = polygon.id === 'arrival-apron' ? '#9a9682' :
      polygon.id.includes('beach') ? '#eed293' : '#' + polygon.fill.toString(16).padStart(6, '0');
    g.fill();
  }
  for (let i = 0; i < 1750; i++) {
    g.beginPath();
    g.ellipse(rand()*2600, rand()*1800, 10 + rand()*65, 6 + rand()*33, rand(), 0, Math.PI*2);
    g.fillStyle = rand() > .5 ? '#f5da780e' : '#1f4b350b';
    g.fill();
  }
  g.lineCap = 'round';
  g.lineJoin='round';
  for(const plot of PITCHES) {
    const {x,y}=plot.center;
    g.fillStyle='#648844'; g.fillRect(x-36,y-25,72,50);
    g.strokeStyle='#c6c976'; g.lineWidth=1.6; g.strokeRect(x-36,y-25,72,50);
    g.fillStyle='#f9edbd'; g.font='bold 11px sans-serif'; g.textAlign='center';
    g.fillText(String(plot.number),x,y+24);
  }
  for(const edge of [true,false]) for(const road of ROUTES) {
    g.beginPath();
    for(const a of road.points) g.lineTo(a.x,a.y);
    g.strokeStyle=edge?'#59492e52':road.surface==='asphalt'?'#666d72':road.surface==='sand'?'#f5dba1':'#ccb187';
    g.lineWidth=road.width+(edge?3:0);g.stroke();
  }
  g.fillStyle='#eee6c5';
  for(let x=1944; x<=2250; x+=51) g.fillRect(x,252,1.8,66);
  for(let y=461; y<593; y+=24) g.fillRect(1843-(y-461)*.18,y,2,12);
  for (let i = 0; i < 78000; i++) {
    g.fillStyle = i % 2 ? '#f7e6ac2a' : '#28371f26';
    g.fillRect(rand()*2600, rand()*1800, 1 + rand()*4, 1 + rand()*2);
  }
  for (const p of Object.values(CAMP_OBJECTS)) {
    if (!p.width || !p.height) continue;
    g.save();
    g.translate(p.x + p.width * .56, p.y + p.height * .54);
    g.scale(p.width * .95, p.height * .96);
    const gradient = g.createRadialGradient(0, 0, .22, 0, 0, .88);
    gradient.addColorStop(0, '#172c227d'); gradient.addColorStop(1, '#172c2200');
    g.fillStyle = gradient; g.fillRect(-1,-1,2,2);
    g.restore();
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = high ? 8 : 2;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(2600 * WORLD_SCALE, 1800 * WORLD_SCALE), new THREE.MeshStandardMaterial({ map, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  return ground;
}

export function buildHorizon(scene: THREE.Scene, daylight: { value:number }): void {
  const rand = randomStream(768);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(115, 32, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms:{daylight},
    vertexShader: `varying vec3 direction;
      void main(){direction=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 direction; uniform float daylight;
      void main(){
        vec3 d=normalize(direction);
        float sun=max(0.,dot(d,normalize(vec3(.76,.173,-.63))));
        vec3 sky=mix(vec3(1.,.80,.53),vec3(.095,.46,.88),smoothstep(-.025,.34,d.y));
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
  const dummy = new THREE.Object3D();
  const hills = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1), new THREE.MeshStandardMaterial({ flatShading:true }), 42);
  for (let i = 0; i < hills.count; i++) {
    const a = i * 2.4, r = 80 + rand()*15;
    dummy.position.set(Math.sin(a)*r,-2,Math.cos(a)*r);
    dummy.rotation.y = a;
    dummy.scale.set(12+rand()*11, 5 + rand()*8, 10 + rand()*8);
    dummy.updateMatrix(); hills.setMatrixAt(i,dummy.matrix);
    hills.setColorAt(i, new THREE.Color(i%2 ? 0x4f706b : 0x628b6c));
  }
  scene.add(hills);
  // Low scrub breaks up the boundary between the playable clearing and the forest.
  const scrub = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0), new THREE.MeshStandardMaterial({flatShading:true}), 560);
  for (let i=0;i<scrub.count;i++) {
    const side = i%2;
    const x = side === 0 ? 53+rand()*5 : rand()*91-40;
    const z = side === 0 ? rand()*43-34 : -36.5-rand()*3;
    const scale=.17+rand()*.63;
    dummy.position.set(x,0,z);
    dummy.rotation.y=rand()*6;
    dummy.scale.set(scale*1.35,scale,scale);
    dummy.updateMatrix();
    scrub.setMatrixAt(i,dummy.matrix);
    scrub.setColorAt(i, new THREE.Color().setHSL(.23+rand()*.12,.37,.11+rand()*.12));
  }
  scene.add(scrub);
  const trees = new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,7), new THREE.MeshStandardMaterial({flatShading:true}), 840);
  for (let i = 0; i < trees.count; i+=2) {
    const a = rand()*Math.PI*2;
    const boundary=Math.min(56/Math.abs(Math.cos(a)),40/Math.abs(Math.sin(a)));
    const waterSide=Math.cos(a)<-.75 || Math.sin(a)>.58;
    const r=(waterSide?78:boundary)+rand()*12;
    const h = 1.65+rand()*3.2;
    for (let tier=0;tier<2;tier++) {
      dummy.position.set(Math.cos(a)*r, h*(.32+tier*.32), Math.sin(a)*r);
      dummy.rotation.y = a; dummy.scale.set(h*(.34-tier*.09),h*.74,h*(.34-tier*.09));
      dummy.updateMatrix(); trees.setMatrixAt(i+tier,dummy.matrix);
      trees.setColorAt(i+tier, new THREE.Color().setHSL(.32+rand()*.1,.33,.09+tier*.04+rand()*.08));
    }
  }
  scene.add(trees);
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
