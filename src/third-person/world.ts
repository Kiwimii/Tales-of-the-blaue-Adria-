import { domeTent, caravan, estate } from './campingModels';
import * as THREE from 'three';
import { batchScenery, buildHorizon, campsiteGround } from './landscape';
import type { Point2 } from './collision';
import { campingEquipment, laidCable } from './equipment';
import { games, type GameId } from './games/round';
import type { ThirdPersonProgress } from './progression';
import { grove, treeFrame } from './grove';
import { camper } from './camper';
import {
  AERIAL_WATER_POLYGONS, LANDMARK_PLACEMENTS,
  ARRIVAL_CAR_POSITION,
  ARRIVAL_STORY_PLACEMENTS,
  BEACH_GATE, AERIAL_FENCE_SEGMENTS, GATE, GATE_WIDTH,
  FRIEND_CAMP_CENTER,
  TAUCHER_CAR_POSITION,
  type Placement,
  type PlanPoint,
} from './sitePlan';
import { RELATIONSHIP_CHARACTERS } from '../game/content';
import { THIRD_PERSON_CHARACTERS, THIRD_PERSON_INTERACTIONS, type ThirdPersonInteraction } from './content';
import { CAMP_OBJECTS, FIRE_CIRCLE, planToWorld, WORLD_SCALE } from './worldModel';

export type GraphicsQuality = 'low' | 'high';

const MATERIALS = {
  wood: new THREE.MeshStandardMaterial({ color: 0x744b2d, roughness: 0.92 }),
  darkWood: new THREE.MeshStandardMaterial({ color: 0x3e2d22, roughness: 1 }),
  metal: new THREE.MeshStandardMaterial({ color: 0x7f8a8b, roughness: 0.55, metalness: 0.3 }),
  stone: new THREE.MeshStandardMaterial({ color: 0x77766f, roughness: 1 }),
  hedge: new THREE.MeshStandardMaterial({ color: 0x2d461f, roughness: 1 }),
};

export class AdriaWorld3D {
  readonly root = new THREE.Group();
  readonly cameraBlockers: THREE.Object3D[] = [];
  readonly npcObjects = new Map<string, THREE.Group>();
  readonly interactionObjects = new Map<string, THREE.Group>();
  readonly interactionById = new Map<string, ThirdPersonInteraction>();
  readonly playerShadow: THREE.Mesh;

  private readonly trail = new THREE.InstancedMesh(
    new THREE.CircleGeometry(.075, 10).rotateX(-Math.PI/2),
    new THREE.MeshBasicMaterial({color:0xffcd38, toneMapped:false}), 48,
  );
  private readonly trailMatrix = new THREE.Matrix4();
  private readonly labels: THREE.Sprite[] = [];
  private readonly labelPoint = new THREE.Vector3();
  private readonly animated: Array<(time: number, delta: number) => void> = [];
  private readonly targetBeacon = new THREE.Group();
  private readonly daylight = { value: 1 };
  private readonly sun = new THREE.DirectionalLight(0xffefc4);
  private readonly ambient = new THREE.HemisphereLight(0xd6edff, 0x344125);
  private readonly shades: THREE.InstancedMesh;
  private readonly hatch = new THREE.Group();
  private readonly cable = laidCable();
  private readonly powerLamp = new THREE.Mesh(new THREE.SphereGeometry(.052,10,6),new THREE.MeshBasicMaterial({color:0xff5436}));
  private readonly gatePivot = new THREE.Group();
  private readonly markerMaterial = new THREE.MeshBasicMaterial({ color: 0xd9bd61, transparent: true, opacity: 0.52, depthWrite: false });
  private activeTargetId: string | null = null;
  private patrol=false;
  get onPatrol(){return this.patrol}
  set onPatrol(value:boolean){
    if(value===this.patrol)return;
    this.patrol=value;
    const olli=this.npcObjects.get('olli')!;
    if(!value)setAtPlan(olli,THIRD_PERSON_CHARACTERS.find(c=>c.id==='olli')!);
    this.patrolBeam.visible=value;
    this.updateOlliShadow(olli);
  }
  private readonly patrolBeam=new THREE.Mesh(
    new THREE.ConeGeometry(.68,3.8,14,1,true),
    new THREE.MeshBasicMaterial({color:0xffe5a1,transparent:true,opacity:.2,depthWrite:false,side:THREE.DoubleSide}));
  private readonly olliIndex=THIRD_PERSON_CHARACTERS.findIndex(c=>c.id==='olli');
  private readonly shadowTransform=new THREE.Matrix4().makeRotationX(-Math.PI/2);
  private updateOlliShadow(olli:THREE.Group){
    this.shades.setMatrixAt(this.olliIndex,this.shadowTransform.setPosition(olli.position.x,.019,olli.position.z));
    this.shades.instanceMatrix.needsUpdate=true;
  }

  constructor(private readonly scene: THREE.Scene, private readonly quality: GraphicsQuality) {
    this.root.name = 'adria-3d-world';
    this.trail.count = 0;
    this.trail.frustumCulled = false;
    this.scene.add(this.root,this.trail);
    this.playerShadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.34, 24),
      new THREE.MeshBasicMaterial({ color: 0x08120e, transparent: true, opacity: 0.21, depthWrite: false }),
    );
    this.playerShadow.rotation.x = -Math.PI / 2;
    this.playerShadow.position.y = 0.025;
    this.root.add(this.playerShadow);
    this.shades = new THREE.InstancedMesh(this.playerShadow.geometry,this.playerShadow.material,THIRD_PERSON_CHARACTERS.length);
    this.root.add(this.shades);
    this.build();
    this.patrolBeam.visible=false;
    this.patrolBeam.position.set(.32,.89,2.1);
    this.patrolBeam.rotation.x=-1.24;
    this.npcObjects.get('olli')!.add(this.patrolBeam);
    batchScenery(this.root);
    this.root.traverse(node => { if (node instanceof THREE.Sprite) this.labels.push(node); });
    this.root.updateMatrixWorld(true);
  }

  update(time: number, delta: number, player: THREE.Vector3, playing: boolean): void {
    this.targetBeacon.visible = playing && Boolean(this.activeTargetId);
    for (const [id, group] of this.interactionObjects) group.visible = playing && (id === this.activeTargetId || group.userData.kind !== 'story');
    for (const label of this.labels) {
      this.labelPoint.setFromMatrixPosition(label.matrixWorld);
      const distance = Math.hypot(this.labelPoint.x-player.x,this.labelPoint.z-player.z);
      const active = label.parent?.name === 'npc:' + this.activeTargetId || label.parent?.name === 'quest-prop:' + this.activeTargetId;
      const gear = label.parent?.name.startsWith('quest-prop:');
      const limit = label.parent?.userData.atFire ? 1.65 : label.parent?.userData.kind==='minigame' ? 3.8 : 6.4;
      label.visible = playing && (active || (!gear && distance < limit));
      label.material.opacity = active ? 1 : Math.min(1, Math.max(0, (limit-distance)*(limit<4?2.4:.55)));
    }
    for (const animate of this.animated) animate(time, delta);
    if(playing&&this.patrol){
      const olli=this.npcObjects.get('olli')!,center=planToWorld(FRIEND_CAMP_CENTER);
      olli.position.set(center.x+2.6*Math.sin(time*.4),0,center.z-2.9);
      olli.rotation.y=.72*Math.cos(time*.4);
      this.updateOlliShadow(olli);
    }
    if (this.targetBeacon.visible) {
      const pulse = 1 + Math.sin(time * 3.2) * 0.05;
      this.targetBeacon.scale.setScalar(pulse);
      this.targetBeacon.rotation.y += delta * 0.75;
    }
  }

  showTrail(player:Point2, route:Point2[]):void {
    let count = 0, prev = player, gap = .42;
    for(const next of route){
      const dx=next.x-prev.x, dz=next.z-prev.z, d=Math.hypot(dx,dz);
      while (d > 0 && gap <= d && count < 48) {
        this.trail.setMatrixAt(count++,this.trailMatrix.makeTranslation(prev.x+dx*gap/d,.044,prev.z+dz*gap/d));
        gap+=.32;
      }
      prev=next;
      gap-=d;
      if(count===48) break;
    }
    this.trail.count = count;
    this.trail.visible = count > 0;
    if(count) this.trail.instanceMatrix.needsUpdate = true;
  }

  setActiveTarget(id: string | null, results: ThirdPersonProgress['activityResults']): void {
    this.activeTargetId = id;
    const interaction = id ? this.interactionById.get(id) : undefined;
    const npc = id ? this.npcObjects.get(id) : undefined;
    if (!interaction && !npc) {
      this.targetBeacon.visible = false;
    } else {
      const world = interaction ? planToWorld(interaction) : npc!.position;
      this.targetBeacon.position.set(world.x, 0.12, 'z' in world ? world.z : 0);
      this.targetBeacon.visible = true;
    }
    for (const [interactionId, group] of this.interactionObjects) {
      const ring = group.userData.ring as THREE.Mesh | undefined;
      if (!(ring?.material instanceof THREE.MeshBasicMaterial)) continue;
      const active = interactionId === id;
      ring.material.opacity = active ? 0 : (group.userData.kind === 'minigame' ? 0.42 : 0.18);
      const won=results[interactionId]?.completed ?? false;
      ring.material.color.setHex(active||won ? 0xffd96f : group.userData.kind === 'minigame' ? 0x65d6c4 : 0xb6aa79);
      const sign=group.userData.sign as THREE.Sprite|undefined;
      if(sign) sign.material.color.setHex(won?0xffdb73:0x79f4d0);
      group.visible = active || group.userData.kind === 'minigame' || group.userData.kind === 'service';
    }
  }

  applyProgress(progress: ThirdPersonProgress, gateOpen: boolean): void {
    this.gatePivot.userData.open = gateOpen;
    for (const id of progress.metFriends) {
      const npc = this.npcObjects.get(id);
      if (!npc || !FIRE_CIRCLE[id]) continue;
      setAtPlan(npc,FIRE_CIRCLE[id]);
      npc.userData.atFire = true;
      const {x,z} = planToWorld(FRIEND_CAMP_CENTER);
      npc.rotation.y = Math.atan2(x-npc.position.x,z-npc.position.z);
      this.shades.setMatrixAt(THIRD_PERSON_CHARACTERS.findIndex(c=>c.id===id),
        new THREE.Matrix4().makeRotationX(-Math.PI/2).setPosition(npc.position.x,.019,npc.position.z));
      this.shades.instanceMatrix.needsUpdate = true;
    }
    const done = (id:string) => progress.completedInteractions.includes(id);
    this.hatch.userData.open = done('trunk');
    this.cable.visible = done('cable');
    this.powerLamp.material.color.setHex(done('powerBox') ? 0x61ff88 : 0xfc5639);
    for(const id of ['tents','drinks','firstBeer']) {
      const equipment = this.root.getObjectByName('quest-prop:' + id);
      if (equipment) equipment.visible = !done(id);
    }
  }

  interactionTargetPosition(id: string | null): THREE.Vector3 | null {
    if (!id) return null;
    const interaction = this.interactionById.get(id);
    if (interaction) {
      const world = planToWorld(interaction);
      return new THREE.Vector3(world.x, 0, world.z);
    }
    const npc = this.npcObjects.get(id);
    return npc ? npc.position.clone() : null;
  }

  private build(): void {
    this.buildLighting();
    buildHorizon(this.scene,this.daylight);
    const forest = grove(this.quality==='high');
    this.root.add(forest.group, campsiteGround(this.quality === 'high', forest.map.image));
    this.animated.push(() => forest.leaves.color.setScalar(.21+this.daylight.value*.92));
    this.buildWater();
    this.buildObjects();
    this.buildArrivalProps();
    this.buildCampfire();
    // The large meadow has a separate communal hearth, away from the quest fire.
    const pit=new THREE.Group();
    for(let i=0;i<14;i++){
      const stone=new THREE.Mesh(new THREE.DodecahedronGeometry(.15),MATERIALS.stone);
      stone.position.set(Math.sin(i*Math.PI/7)*.56,.09,Math.cos(i*Math.PI/7)*.56);
      pit.add(stone);
    }
    const ash=new THREE.Mesh(new THREE.CylinderGeometry(.54,.54,.04,24),MATERIALS.darkWood);
    ash.position.y=.025;pit.add(ash);
    pit.userData.rigid=true;
    setAtPlan(pit,LANDMARK_PLACEMENTS.meadowFire);
    this.root.add(pit);
    this.buildGate();
    this.buildFences();
    this.buildNpcs();
    this.buildInteractions();
    this.buildTargetBeacon();

  }

  gateAccess(open:boolean){this.gatePivot.userData.open=open}
  setTime(minutes:number):void {
    const h = minutes / 60;
    const day = THREE.MathUtils.smoothstep(h,4.75,7) * (1-THREE.MathUtils.smoothstep(h,18,21));
    this.daylight.value = day;
    this.ambient.intensity = .92 + day * .94;
    this.sun.intensity = .65 + day * (this.quality === 'high' ? 2.55 : 1.95);
    this.sun.color.setHex(0x9ebdff).lerp(new THREE.Color(0xffefc4),day);
    this.scene.fog?.color.setHex(0x203653).lerp(new THREE.Color(0x99b0b3),day);
  }

  private buildLighting(): void {
    this.scene.add(this.ambient);
    const sun = this.sun;
    this.setTime(420);
    sun.position.set(33, 39, -19);
    sun.castShadow = this.quality === 'high';
    if (sun.shadow) {
      sun.shadow.mapSize.set(1536, 1536);
      sun.shadow.camera.left = -54;
      sun.shadow.camera.right = 54;
      sun.shadow.camera.top = 46;
      sun.shadow.camera.bottom = -46;
      sun.shadow.camera.near = 1;
      sun.shadow.camera.far = 118;
      sun.shadow.normalBias = .032;
      sun.shadow.bias = -0.0008;
    }
    this.scene.add(sun);
  }

  private buildWater(): void {
    for (const polygon of AERIAL_WATER_POLYGONS) {
      // Continue the lake to the distant bank behind the playable shore.
      const material = new THREE.ShaderMaterial({
        uniforms: { seconds: { value: 0 }, daylight:this.daylight },
        vertexShader: `varying vec3 p;
          void main(){
            p=(modelMatrix*vec4(position,1.)).xyz;
            gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
          }`,
        fragmentShader: `varying vec3 p;
          uniform float seconds, daylight;
          void main(){
            float shift = .82*sin(p.z*5.+seconds)+1.2*sin(p.x*4.4+p.z*2.7-seconds);
            float wave = sin(7.7*p.x + 8.2*p.z + seconds*1.35 + shift)
                       + .46*sin(p.z*22.+p.x*18.-seconds*.91+shift*2.7);
            vec3 eye = normalize(p-cameraPosition);
            float light = max(0.,dot(eye,normalize(vec3(.76,-.21,-.63))));
            float depth = smoothstep(27.,48.,max(-p.x,p.z*1.1)+.18*wave);
            vec3 color=mix(vec3(.06,.52,.52),vec3(.025,.20,.37),depth);
            color=mix(color,vec3(.26,.65,.79),.37*pow(1.-abs(eye.y),4.));
            float horizon=smoothstep(.0,.13,abs(eye.y)+.015*wave);
            color=mix(vec3(.06,.13,.106)+vec3(.02)*sin(eye.x*67.+wave*1.7),color,horizon);
            color+=vec3(.013,.032,.036)*wave;
            color+=vec3(1.,.79,.45)*pow(light,30.)*(.14+.65*smoothstep(.97,1.41,wave));
            color=mix(color,vec3(.12,.29,.39),smoothstep(14.,52.,distance(p,cameraPosition))*.53);
            gl_FragColor=vec4(color * mix(vec3(.095,.12,.25),vec3(1.),daylight),1.);
            #include <colorspace_fragment>
          }`,
      });
      const shore = [...polygon.points];
      // Extend the distant banks without moving the shoreline vertices.
      if(polygon.id==='main-lake') shore.push({x:-1300,y:1066.5},{x:-1300,y:-800},{x:283.5,y:-800});
      if(polygon.id==='south-bay') shore.push({x:-1300,y:1705.5},{x:-1300,y:1201.5});
      if(polygon.id==='jaegerweiher') shore.push({x:2600,y:2850},{x:639,y:2850});
      const water = polygonMesh(shore, material, .025);
      water.name = `water:${polygon.id}`;
      this.root.add(water);
      const shoreline = polygon.id === 'main-lake' ? polygon.points.slice(1) :
        polygon.id === 'jaegerweiher' ? polygon.points.slice(0,-1) : polygon.points;
      const ripples = new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1), new THREE.MeshBasicMaterial({ color:0xb1f2eb, transparent:true, opacity:.48 }), 92);
      const transform = new THREE.Object3D();
      transform.rotation.x = -Math.PI/2;
      for(let i=0;i<ripples.count;i++) {
        const j=i%(shoreline.length-1), a=shoreline[j], b=shoreline[j+1];
        const f=(i*37%91)/91, d=6+(i*23%54);
        const point=planToWorld({x:a.x+(b.x-a.x)*f-(polygon.id==='jaegerweiher'?0:d),
          y:a.y+(b.y-a.y)*f+(polygon.id==='jaegerweiher'?d:0)});
        transform.position.set(point.x,.06,point.z);
        transform.scale.set(.05+(i%9)*.026,.018,1);
        transform.updateMatrix(); ripples.setMatrixAt(i,transform.matrix);
      }
      this.root.add(ripples);
      this.animated.push((time) => {
        material.uniforms.seconds.value = time;
        ripples.position.z = .065*Math.sin(time*.67);
        ripples.material.opacity = .42+.13*Math.sin(time*1.52);
      });
    }
  }

  private buildObjects(): void {
    for (const [id, placement] of Object.entries(CAMP_OBJECTS)) {
      if (!placement.width || !placement.height) continue;
      const object = createWorldObject(id, placement, this.quality);
      if (!object) continue;
      object.name = `object:${id}`;
      object.userData.rigid = true;
      this.root.add(object);
      if (isCameraBlocker(id)) this.cameraBlockers.push(object);
    }
  }

  private buildArrivalProps(): void {
    this.addCar(ARRIVAL_CAR_POSITION, 0x356886, 'arrival-car', Math.PI / 2);
    this.addCar(TAUCHER_CAR_POSITION, 0x6e3136, 'taucher-car', 0);
    const labels = {powerBox:'STROM', drinks:'GETRÄNKE', tents:'ZELTE', cable:'KABEL', firstBeer:'ERSTES BIER'} as const;
    for(const id of Object.keys(labels) as Array<keyof typeof labels>) {
      const group = campingEquipment(id);
      const sprite = createTextSprite(labels[id], '#fff3c7', 'rgba(20,28,23,.82)', 48);
      sprite.position.y = id==='powerBox' ? 1.36 : .78;
      sprite.scale.set(1.2,.3,1);
      group.add(sprite);
      setAtPlan(group,ARRIVAL_STORY_PLACEMENTS[id]);
      group.name = 'quest-prop:' + id;
      this.root.add(group);
    }
    setAtPlan(this.powerLamp,ARRIVAL_STORY_PLACEMENTS.powerBox,1.08);
    this.root.add(this.cable,this.powerLamp);

    const board = createSign('RESERVIERUNG', 1.15, 0.7, 0x5b3f29);
    setAtPlan(board, ARRIVAL_STORY_PLACEMENTS.reservationBoard);
    this.root.add(board);
  }

  private addCar(point: PlanPoint, color: number, id: string, yaw: number): void {
    const group = estate(color, id === 'arrival-car' ? this.hatch : undefined);
    const world = planToWorld(point);
    group.position.set(world.x, 0, world.z);
    group.rotation.y = yaw;
    group.name = id;
    group.userData.rigid = true;
    this.root.add(group);
    this.cameraBlockers.push(group);
    if (id === 'arrival-car') {
      // The car is merged with the static scenery. Keep its hinge independent.
      const pivot = new THREE.Group();
      pivot.position.copy(group.position); pivot.rotation.y=yaw;
      pivot.add(this.hatch);this.root.add(pivot);
      this.animated.push((_time,delta) => {
        this.hatch.rotation.z=THREE.MathUtils.damp(this.hatch.rotation.z,this.hatch.userData.open ? -1.82 : 0,7,delta);
      });
    }
  }

  private buildCampfire(): void {
    const group = new THREE.Group();
    const stone = new THREE.MeshStandardMaterial({ color: 0x77736d, roughness: 1 });
    for (let index = 0; index < 10; index += 1) {
      const angle = (index / 10) * Math.PI * 2;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 0), stone);
      rock.scale.set(1.2, 0.65, 0.9);
      rock.position.set(Math.cos(angle) * 0.42, 0.09, Math.sin(angle) * 0.42);
      rock.castShadow = true;
      group.add(rock);
    }
    for (const angle of [-0.62, 0.62]) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.7, 10), MATERIALS.darkWood);
      log.rotation.z = Math.PI / 2;
      log.rotation.y = angle;
      log.position.y = 0.16;
      group.add(log);
    }
    const flameMaterial = new THREE.MeshBasicMaterial({ color: 0xff9a38, transparent: true, opacity: 0.9 });
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.72, 10), flameMaterial);
    flame.position.y = 0.55;
    group.add(flame);
    const core = new THREE.Mesh(new THREE.ConeGeometry(.148,.57,9),new THREE.MeshBasicMaterial({color:0xffec8b}));
    core.position.set(.079,.45,.086);
    group.add(core);
    const sparks = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.016),
      new THREE.MeshBasicMaterial({color:0xffba57}),22);
    const ember = new THREE.Matrix4();
    group.add(sparks);
    this.animated.push(time => {
      for(let i=0;i<sparks.count;i++){
        const age = (time*(.54+i*.012)+i*.618)%1;
        const radius = .11+age*.26;
        ember.makeScale(1-age,2*(1-age),1-age);
        ember.setPosition(Math.sin(i*15+age)*radius,.36+1.23*age,Math.cos(i+age*2)*radius);
        sparks.setMatrixAt(i,ember);
      }
      sparks.instanceMatrix.needsUpdate = true;
    });
    const light = new THREE.PointLight(0xff7a2f, this.quality === 'high' ? 2.1 : 1.25, 5.5, 2);
    light.position.y = 0.72;
    group.add(light);
    setAtPlan(group, FRIEND_CAMP_CENTER);
    group.name = 'landmark:campfire';
    this.root.add(group);
    this.animated.push((time) => {
      const flicker = 0.88 + Math.sin(time * 9.5) * 0.09 + Math.sin(time * 16.2) * 0.04;
      core.scale.y = .84 + Math.cos(time*12.7)*.21;
      flame.scale.set(flicker, 0.9 + Math.sin(time * 12.7) * 0.12, flicker);
      light.intensity = ((this.quality === 'high' ? 2 : 1.2) + (1-this.daylight.value)*4.5) * flicker;
    });
  }

  private buildGate(): void {
    const world = planToWorld(GATE), length=GATE_WIDTH*WORLD_SCALE;
    const postMaterial = new THREE.MeshStandardMaterial({ color: 0x424b46, roughness: 0.65, metalness: 0.35 });
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.45, 0.22), postMaterial);
    post.position.set(world.x - length/2, 0.72, world.z);
    post.castShadow = true;
    this.root.add(post);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(length, 0.13, 0.14), new THREE.MeshStandardMaterial({ color: 0xece4cc, roughness: 0.7 }));
    arm.position.set(length/2, 0, 0);
    arm.castShadow = true;
    for (let index = 0; index < 5; index += 1) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.138, 0.145), new THREE.MeshBasicMaterial({ color: 0xb83e35 }));
      stripe.position.set(length * (.12 + index * .19), 0, 0.003);
      this.gatePivot.add(stripe);
    }
    this.gatePivot.add(arm);
    this.gatePivot.position.set(world.x - length/2, 1.22, world.z);
    this.root.add(this.gatePivot);
    this.cameraBlockers.push(post, arm);
    this.animated.push((_time, delta) => {
      const target = this.gatePivot.userData.open ? Math.PI / 2 : 0;
      this.gatePivot.rotation.z = THREE.MathUtils.damp(this.gatePivot.rotation.z, target, 5.5, delta);
    });
  }

  private buildFences(): void {
    const material = new THREE.MeshStandardMaterial({ color: 0x66553f, roughness: 0.9 });
    for (const segment of AERIAL_FENCE_SEGMENTS) {
      const a=planToWorld(segment.a), b=planToWorld(segment.b);
      const center={x:(a.x+b.x)/2,z:(a.z+b.z)/2};
      const fence = new THREE.Group();
      const length = Math.hypot(b.x-a.x,b.z-a.z);
      fence.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);
      for (let offset = -length / 2; offset <= length / 2; offset += 1.25) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.15, 0.11), material);
        post.position.set(0, 0.58, offset);
        post.castShadow = true;
        fence.add(post);
      }
      const driveway=segment.id.startsWith('driveway');
      for (const y of driveway ? [0.8] : [0.38, 0.83]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, length), driveway ? new THREE.MeshStandardMaterial({color:0xf5ebca}) : material);
        rail.position.y = y;
        fence.add(rail);
        if(driveway) for(let i=0;i<5;i++){
          const stripe=new THREE.Mesh(new THREE.BoxGeometry(.102,.102,length/10),new THREE.MeshStandardMaterial({color:0xb83e35}));
          stripe.position.set(0,y,length*((i+.5)/5-.5)); fence.add(stripe);
        }
      }
      fence.position.set(center.x, 0, center.z);
      fence.userData.rigid = true;
      this.root.add(fence);
      this.cameraBlockers.push(fence);
    }
    const gateCenter = planToWorld(BEACH_GATE);
    const label = createTextSprite('STRANDTOR', '#fff5cc', 'rgba(48,38,25,.84)', 44);
    label.position.set(gateCenter.x, 1.55, gateCenter.z);
    label.scale.set(1.45, 0.35, 1);
    this.root.add(label);
  }

  private buildNpcs(): void {
    const relationshipById = new Map(RELATIONSHIP_CHARACTERS.map((character) => [character.id, character]));
    for (const visual of THIRD_PERSON_CHARACTERS) {
      const relationship = relationshipById.get(visual.id);
      const group = camper({
        skin: visual.skin,
        shirt: visual.shirt,
        trousers: visual.trousers,
        hair: visual.hair,
        name: visual.name,
        role: relationship?.nickname ?? visual.role,
      }, false);
      const tag = createTextSprite(visual.name, '#fff3ce', 'rgba(11,35,34,.86)', 60);
      tag.position.y = 2.59; tag.scale.set(1.73,.405,1); group.add(tag);
      const world = planToWorld(visual);
      group.position.set(world.x, 0, world.z);
      const matrix = new THREE.Matrix4().makeRotationX(-Math.PI/2);
      matrix.setPosition(world.x,.019,world.z);
      this.shades.setMatrixAt(this.npcObjects.size, matrix);
      group.rotation.y = (seededAngle(visual.id) - .5) * 1.35;
      group.name = `npc:${visual.id}`;
      this.root.add(group);
      this.npcObjects.set(visual.id, group);
      const offset = seededAngle(visual.id) * Math.PI;
      this.animated.push((time, delta) => {
        group.scale.y = group.scale.x + Math.sin(time * 1.45 + offset) * .004;
        const dx = this.playerShadow.position.x - group.position.x, dz = this.playerShadow.position.z - group.position.z;
        if (dx * dx + dz * dz < 5) {
          const angle = Math.atan2(dx, dz) - group.rotation.y;
          group.rotation.y += Math.atan2(Math.sin(angle),Math.cos(angle)) * (1-Math.exp(-delta*5));
        }
      });
    }
  }

  private buildInteractions(): void {
    for (const interaction of THIRD_PERSON_INTERACTIONS) {
      this.interactionById.set(interaction.id, interaction);
      const group = new THREE.Group();
      const ringMaterial = this.markerMaterial.clone();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.045, 8, 32), ringMaterial);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.055;
      group.add(ring);
      const world = planToWorld(interaction);
      group.position.set(world.x, 0, world.z);
      group.userData.ring = ring;
      group.userData.kind = interaction.kind;
      group.name = `interaction:${interaction.id}`;
      this.root.add(group);
      this.interactionObjects.set(interaction.id, group);
      if (interaction.kind === 'minigame') {
        const icon = createTextSprite(games[interaction.id as GameId][0], '#ffffff', 'rgba(5,32,34,.91)', 49);
        icon.position.y=interaction.id==='flipCup'||interaction.id==='beerPong'?1.22:.86;
        icon.scale.set(1.63,.357,1);
        group.userData.sign=icon;
        group.add(icon);
      }
    }
  }

  private buildTargetBeacon(): void {
    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xffd96f, transparent: true, opacity: 0.92, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.021, 8, 40), ringMaterial);
    ring.rotation.x = Math.PI / 2;
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.29, 6), new THREE.MeshBasicMaterial({ color: 0xffdf7c }));
    arrow.position.y = 2.12;
    arrow.rotation.x = Math.PI;
    this.targetBeacon.add(ring, arrow);
    this.targetBeacon.visible = false;
    this.root.add(this.targetBeacon);
  }


}

export function createPlayerModel(): THREE.Group {
  const group = camper({
    skin: 0xe2a478,
    shirt: 0xe7b04d,
    trousers: 0x243c4d,
    hair: 0x3a291f,
    name: '',
    role: '',
  }, true);
  group.name = 'player';
  return group;
}

function createWorldObject(id: string, placement: Placement, quality: GraphicsQuality): THREE.Group | null {
  const center = {
    x: placement.x + (placement.width ?? 0) / 2,
    y: placement.y + (placement.height ?? 0) / 2,
  };
  const width = Math.max(0.2, (placement.width ?? 30) * WORLD_SCALE);
  const depth = Math.max(0.2, (placement.height ?? 30) * WORLD_SCALE);
  let group: THREE.Group;
  if (id.includes('tree')) group = treeFrame(Math.max(width, depth), Math.abs(hash(id))%90000);
  else if (id.includes('hedge')) group = createHedge(width, depth);
  else if (id.includes('tent')) group = domeTent(width * .86, depth * .88, Math.abs(hash(id)));
  else if (id.includes('camper')) group = caravan(width * .96, depth * .94, Math.abs(hash(id)));
  else if (id.includes('bench')) group = createBench(width, depth);
  else if (id.includes('table')) group = createTable(width, depth);
  else if (id.includes('lantern')) group = createLantern();
  else if (id.includes('sign')) group = createSign(labelForObject(id), Math.max(0.7, width), 0.52, 0x5b412a);
  else if (id.includes('rock')) group = createRock(width, depth);
  else if (id.includes('dock')) group = createDock(width, depth);
  else if (id.includes('flowerbed')) group = createFlowerbed(width, depth, quality);
  else if (id.includes('stage')) group = createStage(width, depth);
  else if (id === 'party') group = createPartyTent(width, depth);
  else if (isBuildingId(id)) group = createBuilding(id, width, depth);
  else if (id.includes('fence')) return null;
  else group = createCrate(width, depth);
  if ((id.startsWith('tent-') && !id.includes('hedge')) || id==='home-tent') {
    group.rotation.y=Math.atan2(FRIEND_CAMP_CENTER.x-center.x,FRIEND_CAMP_CENTER.y-center.y);
  }
  setAtPlan(group, center);
  return group;
}

function createBuilding(id: string, width: number, depth: number): THREE.Group {
  const group = new THREE.Group();
  const height = id.startsWith('hotel-') ? 6.1 : id === 'clubhouse' ? 2.65 : id.includes('lifeguard') ? 2.15 : 2.52;
  const wallColor = id === 'reception' ? 0xd6c89f : id === 'sanitary' ? 0xc8d3c6 : id.includes('kiosk') ? 0x9f684d : 0xb99d78;
  const wall = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.88 }));
  wall.position.y = height / 2;
  wall.castShadow = true;
  wall.receiveShadow = true;
  group.add(wall);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(width, depth) * 0.73, 0.62, 4), new THREE.MeshStandardMaterial({ color: id.startsWith('hotel-') ? 0x983f39 : 0x60443c, roughness: 0.92 }));
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(width/Math.max(width,depth),1,depth/Math.max(width,depth));
  roof.position.y = height + 0.31;
  roof.castShadow = true;
  group.add(roof);
  const door = new THREE.Mesh(new THREE.BoxGeometry(Math.min(0.89, width * 0.29), 1.95, 0.06), new THREE.MeshStandardMaterial({ color: 0x4a382c, roughness: 1 }));
  door.position.set(0, 0.978, depth / 2 + 0.035);
  group.add(door);
  for (const side of [-1, 1]) {
    const window = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(0.62, width * 0.2), 0.55), new THREE.MeshStandardMaterial({ color: 0x99c5cf, emissive: 0x102a30, emissiveIntensity: 0.25, roughness: 0.2 }));
    window.position.set(side * width * 0.27, 1.2, depth / 2 + 0.036);
    group.add(window);
  }
  if(id.startsWith('hotel-')){
    const glass=new THREE.MeshStandardMaterial({color:0x5c8791});
    for(const level of [1.32,4.32]){
      for(let j=0;j<Math.floor(width);j++){
        const pane=new THREE.Mesh(new THREE.BoxGeometry(.58,.88,.09),glass);
        pane.position.set((j-(Math.floor(width)-1)/2)*.94,level,-depth/2);
        group.add(pane);
        if(level>2){const back=pane.clone();back.position.z=depth/2;group.add(back);}
      }
      for(let j=0;j<Math.floor(depth);j++){
        const pane=new THREE.Mesh(new THREE.BoxGeometry(.09,.88,.55),glass);
        pane.position.set(width/2,level,(j-(Math.floor(depth)-1)/2)*.94);
        group.add(pane);
      }
    }
  }
  const trim = new THREE.MeshStandardMaterial({color:0xf2e5bf});
  for (const side of [-1,1]) {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(.065,.19,depth+.07),MATERIALS.darkWood);
    skirt.position.set(side*width/2,.095,0); group.add(skirt);
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(.14,.125,depth+.2),MATERIALS.wood);
    fascia.position.set(side*width/2,height,0); group.add(fascia);
    const pane = new THREE.Mesh(new THREE.BoxGeometry(.075,.72,depth*.53),new THREE.MeshStandardMaterial({color:0x3e7180}));
    pane.position.set(side*width/2,1.12,0); group.add(pane);
    for(const y of [.75,1.48]) {
      const sill = new THREE.Mesh(new THREE.BoxGeometry(.127,.062,depth*.61),trim);
      sill.position.set(side*width/2,y,0); group.add(sill);
    }
    for (const z of [-.27,0,.27]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(.10,.74,.046),trim);
      bar.position.set(side*width/2,1.12,z*depth); group.add(bar);
    }
  }
  const label = createTextSprite(labelForObject(id), '#fff3cf', 'rgba(34,34,27,.83)', 44);
  label.position.set(0, height + 0.82, 0);
  label.scale.set(Math.min(2.6, Math.max(1.25, width * 0.8)), 0.36, 1);
  group.add(label);
  return group;
}

function createBench(width: number, depth: number): THREE.Group {
  const group = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(width, 0.12, Math.max(0.28, depth)), MATERIALS.wood);
  seat.position.y = 0.48;
  seat.castShadow = true;
  group.add(seat);
  for (const x of [-width * 0.36, width * 0.36]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.48, 0.12), MATERIALS.darkWood);
    leg.position.set(x, 0.24, 0);
    group.add(leg);
  }
  return group;
}

function createTable(width: number, depth: number): THREE.Group {
  const group = createBench(width, Math.max(0.38, depth));
  group.children[0].position.y = .78;
  for (const support of group.children.slice(1)) {
    support.scale.y = 1.55;
    support.position.y = .37;
  }
  return group;
}

function createLantern(): THREE.Group {
  const group = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1.55, 8), MATERIALS.metal);
  pole.position.y = 0.77;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffe3a1, emissive: 0xffa83c, emissiveIntensity: 1.4 }));
  bulb.position.y = 1.52;
  group.add(pole, bulb);
  return group;
}

function createSign(text: string, width: number, height: number, color: number): THREE.Group {
  const group = new THREE.Group();
  const board = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.1), new THREE.MeshStandardMaterial({ color, roughness: 0.9 }));
  board.position.y = 1.05;
  board.castShadow = true;
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.1, 0.1), MATERIALS.darkWood);
  post.position.y = 0.55;
  const label = createTextSprite(text, '#fff1c5', 'rgba(55,37,24,.92)', 46);
  group.add(post,board);
  for (const side of [-1,1]) {
    const face = new THREE.Mesh(new THREE.PlaneGeometry(width*.97,height*.64),
      new THREE.MeshBasicMaterial({map:label.material.map,transparent:true}));
    face.rotation.y = side > 0 ? 0 : Math.PI;
    face.position.set(0,1.05,.055*side);
    group.add(face);
  }
  return group;
}

function createRock(width: number, depth: number): THREE.Group {
  const group = new THREE.Group();
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(Math.max(width, depth) * 0.42, 0), MATERIALS.stone);
  rock.scale.set(width / Math.max(width, depth), 0.65, depth / Math.max(width, depth));
  rock.position.y = Math.max(width, depth) * 0.25;
  rock.castShadow = true;
  group.add(rock);
  return group;
}

function createDock(width: number, depth: number): THREE.Group {
  const group = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(width, 0.18, depth), MATERIALS.wood);
  deck.position.y = 0.14;
  deck.castShadow = true;
  deck.receiveShadow = true;
  group.add(deck);
  return group;
}

function createHedge(width: number, depth: number): THREE.Group {
  const group = new THREE.Group();
  const count = Math.max(3, Math.ceil(width / 0.48));
  for (let index = 0; index < count; index += 1) {
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 1), MATERIALS.hedge);
    bush.scale.set(1, 0.78 + (index % 2) * 0.13, Math.max(0.75, depth / 0.65));
    bush.position.set(-width / 2 + (index + 0.5) * width / count, 0.38, 0);
    bush.castShadow = true;
    group.add(bush);
  }
  return group;
}

function createFlowerbed(width: number, depth: number, quality: GraphicsQuality): THREE.Group {
  const group = new THREE.Group();
  const soil = new THREE.Mesh(new THREE.BoxGeometry(width, 0.08, depth), new THREE.MeshStandardMaterial({ color: 0x4b3829, roughness: 1 }));
  soil.position.y = 0.04;
  group.add(soil);
  const count = quality === 'high' ? 11 : 5;
  for (let index = 0; index < count; index += 1) {
    const flower = new THREE.Mesh(new THREE.SphereGeometry(0.055, 7, 5), new THREE.MeshBasicMaterial({ color: [0xe9858b, 0xf2d46f, 0xa886d5][index % 3] }));
    flower.position.set(-width / 2 + ((index * 41) % 100) / 100 * width, 0.18, -depth / 2 + ((index * 67) % 100) / 100 * depth);
    group.add(flower);
  }
  return group;
}

function createStage(width: number, depth: number): THREE.Group {
  const group = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(width, 0.45, depth), MATERIALS.darkWood);
  deck.position.y = 0.22;
  deck.castShadow = true;
  group.add(deck);
  for (const x of [-width / 2 + 0.12, width / 2 - 0.12]) for (const z of [-depth / 2 + 0.12, depth / 2 - 0.12]) {
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.1, 0.1), MATERIALS.metal);
    pole.position.set(x, 1.25, z);
    group.add(pole);
  }
  return group;
}

function createPartyTent(width: number, depth: number): THREE.Group {
  const group = new THREE.Group();
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(width, depth) * 0.72, 0.72, 4), new THREE.MeshStandardMaterial({ color: 0xe5d8bc, roughness: 0.92, side: THREE.DoubleSide }));
  roof.rotation.y = Math.PI / 4;
  roof.scale.z = depth / Math.max(width, depth);
  roof.position.y = 2.05;
  roof.castShadow = true;
  group.add(roof);
  for (const x of [-width / 2 * 0.82, width / 2 * 0.82]) for (const z of [-depth / 2 * 0.82, depth / 2 * 0.82]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2, 8), MATERIALS.metal);
    pole.position.set(x, 1, z);
    group.add(pole);
  }
  return group;
}

function createCrate(width: number, depth: number): THREE.Group {
  const group = new THREE.Group();
  const crate = new THREE.Mesh(new THREE.BoxGeometry(width, Math.min(0.8, Math.max(0.25, depth)), depth), MATERIALS.wood);
  crate.position.y = Math.min(0.8, Math.max(0.25, depth)) / 2;
  crate.castShadow = true;
  group.add(crate);
  return group;
}

function polygonMesh(points: PlanPoint[], material: THREE.Material, y: number): THREE.Mesh {
  const shape = new THREE.Shape();
  points.forEach((point, index) => {
    const world = planToWorld(point);
    if (index === 0) shape.moveTo(world.x, -world.z);
    else shape.lineTo(world.x, -world.z);
  });
  shape.closePath();
  const geometry = new THREE.ShapeGeometry(shape);
  geometry.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = y;
  return mesh;
}

function createTextSprite(text: string, color: string, background: string, fontSize: number): THREE.Sprite {
  const lines = text.split('\n');
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = lines.length > 1 ? 160 : 112;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D context unavailable for labels.');
  context.fillStyle = background;
  roundedRect(context, 8, 8, canvas.width - 16, canvas.height - 16, 26);
  context.fill();
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  lines.forEach((line, index) => {
    context.font = `${index === 0 ? 700 : 600} ${index === 0 ? fontSize : Math.round(fontSize * 0.64)}px system-ui, sans-serif`;
    context.fillStyle = index === 0 ? color : '#bed4c6';
    context.fillText(line, canvas.width / 2, lines.length === 1 ? canvas.height / 2 : 56 + index * 56,canvas.width-45);
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: true, depthWrite: false }));
  return sprite;
}

function roundedRect(context: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number): void {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function setAtPlan(object: THREE.Object3D, point: PlanPoint, y = 0): void {
  const world = planToWorld(point);
  object.position.set(world.x, y, world.z);
}

function isBuildingId(id: string): boolean {
  return ['hotel-', 'reception', 'sanitary', 'clubhouse', 'lifeguard', 'kiosk', 'workshop', 'wood-shed', 'shelter'].some((part) => id.includes(part));
}

function isCameraBlocker(id: string): boolean {
  return isBuildingId(id) || id.includes('camper') || id.includes('tree') || id.includes('tent') || id === 'party';
}

function labelForObject(id: string): string {
  const labels: Record<string, string> = {
    'hotel-darstein':'HOTEL DARSTEIN','hotel-wing':'DARSTEIN', 'sanitary-east':'DAMEN · DUSCHE',
    'ranch-sign':'RANCHPLATZ','supply-sign':'VERSORGUNG', reception: 'REZEPTION', sanitary: 'HERREN · WC', clubhouse: 'ADRIA-KLAUSE', party: 'PARTYZELT',
    lifeguard: 'STRANDWACHE', workshop: 'WERKSTATT', 'wood-shed': 'HOLZLAGER', 'festival-kiosk': 'FESTKIOSK',
    'beach-kiosk': 'STRANDKIOSK', 'arrival-sign': 'BLAUE ADRIA', 'central-sign': 'TAUCHERPLATZ',
    'north-sign': 'DAUERCAMPER', 'festival-sign': 'GROSSE ZELTWIESE', 'beach-sign': 'STRAND', 'woodland-sign': 'SERVICEHOF', 'cove-sign': 'BUCHT',
  };
  return labels[id] ?? id.replaceAll('-', ' ').toUpperCase();
}

function hash(value: string): number {
  let result = 0;
  for (let index = 0; index < value.length; index += 1) result = ((result << 5) - result + value.charCodeAt(index)) | 0;
  return result;
}

function seededAngle(value: string): number {
  return (Math.abs(hash(value)) % 1000) / 1000;
}
