import { animateFace } from './camper';
import * as THREE from 'three';
import { CAMP_RETURN, SPAWN, SITE_ID } from './sitePlan';
import { RELATIONSHIP_CHARACTERS } from '../game/content';
import { GameStore, type StorageAdapter } from '../game/state/GameStore';
import { Story } from './story';
import { Ambience } from './ambience';
import { podiumPhoto } from './podium';
import { advance,bond,clip,consume,migrate,note,opens,quiet,register,registrationTime,stamp,toilet,untilRest,warn,weekend,type Weekend } from './weekend';
import { circleIntersectsAabb, moveCircle, type AabbCollider } from './collision';
import { THIRD_PERSON_CHARACTERS, THIRD_PERSON_INTERACTIONS, type ThirdPersonInteraction } from './content';
import { GuidedWalk, CampNavigation, interactionRange, PLAYER_RADIUS } from './navigation';
import { bindOrbit, ThirdPersonInput } from './input';
import {
  THIRD_PERSON_PROGRESS_KEY,
  completeCampfire,
  circuitScore,
  finishCircuit,
  completeQuestInteraction,
  currentObjective,
  isGateOpen,
  loadProgress,
  meetFriend,
  recordActivity,
  saveProgress,
  type ThirdPersonProgress,
} from './progression';
import { ThirdPersonUi, type DialogueChoice } from './ui';
import { AdriaWorld3D, createPlayerModel, type GraphicsQuality } from './world';
import { createGateCollider, createStaticColliders, planToWorld, WORLD_BOUNDS, worldToPlan } from './worldModel';
import './styles.css';

const THIRD_PERSON_GAME_KEY = 'tales-blaue-adria-third-person-state-v1';
const SAVE_INTERVAL = 1.5;
const MINIMAP_INTERVAL = 0.09;

interface NearbyTarget {
  id: string;
  label: string;
  distance: number;
  type: 'interaction' | 'npc';
  interaction?: ThirdPersonInteraction;
}

class ThirdPersonGame {
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(55, 1, 0.08, 130);
  private readonly renderer: THREE.WebGLRenderer;
  private readonly world: AdriaWorld3D;
  private readonly player = createPlayerModel();
  private readonly input: ThirdPersonInput;
  private readonly raycaster = new THREE.Raycaster();
  private readonly staticColliders = createStaticColliders();
  private readonly gate = createGateCollider();
  private readonly closedColliders = [...this.staticColliders, this.gate];
  private readonly navigation = new CampNavigation(this.staticColliders, this.gate);
  private trailUntil = 0;
  private readonly walk = new GuidedWalk();
  private followView = false;
  private readonly store = new GameStore(new ThirdPersonStorage());
  private readonly ambient=new Ambience();
  private readonly week: Weekend;
  private readonly story: Story;
  private progress: ThirdPersonProgress;
  private playerYaw = Math.PI;
  private cameraYaw = 0;
  private cameraPitch = 0.32;
  private desiredYaw = 0;
  private desiredPitch = .32;
  private zoom = 5.1;
  private coverYaw = .83;
  private coverPitch = .57;
  private coverRadius = 16.8;
  private coverMoved = false;
  private stride = 0;
  private readonly cameraTarget = new THREE.Vector3();
  private readonly cameraRay = new THREE.Vector3();
  private readonly hits: THREE.Intersection[] = [];
  private readonly blockers: THREE.Mesh[] = [];
  private readonly reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private needsRender = true;
  private nearbyChoices: NearbyTarget[] = [];
  private selectedId: string | null = null;
  private lastNearbyX = NaN;
  private lastNearbyZ = NaN;
  private cameraDistance = 5.1;
  private started = false;
  private modalOpen = true;
  private nearby: NearbyTarget | null = null;
  private lastTime = performance.now();
  private saveAccumulator = 0;
  private timeAccumulator = 0;
  private minimapAccumulator = 0;
  private movementBlend = 0;
  private frame = 0;

  constructor(private readonly ui: ThirdPersonUi) {
    this.progress = loadProgress(localStorage);
    const existing = localStorage.getItem(THIRD_PERSON_PROGRESS_KEY);
    this.week=this.progress.weekend??(existing?migrate(this.progress,this.store.snapshot()):weekend());
    this.progress.weekend=this.week;
    this.story=new Story(ui,this.progress,()=>this.commitWeek(),(id,cb)=>{
      this.ui.showActivity(id,0,round=>{cb(round.score);return this.week.last},true);
    },()=>this.requestReset(),group=>group?podiumPhoto(this.renderer,this.week):this.capture());

    const quality = selectQuality();
    this.scene.background = new THREE.Color(0x88b5c3);
    this.scene.fog = new THREE.FogExp2(0x7fa5a4, quality === 'high' ? 0.012 : 0.016);
    this.renderer = new THREE.WebGLRenderer({
      canvas: ui.canvas,
      antialias: quality === 'high',
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = quality === 'high';
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // Give small faces additional pixels on high-density phones without increasing
    // the render budget on larger displays in the low quality preset.
    const phoneRatio = THREE.MathUtils.clamp(Math.sqrt(770000 / (innerWidth * innerHeight)), 1.15, 1.55);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, quality === 'high' ? 1.65 : phoneRatio));

    this.world = new AdriaWorld3D(this.scene, quality);
    for (const root of this.world.cameraBlockers) {
      root.traverse(node => { if (node instanceof THREE.Mesh) this.blockers.push(node); });
    }
    this.scene.add(this.player);
    const spawn = this.safeSpawn(this.progress.player ?? this.defaultSpawn());
    this.player.position.set(spawn.x, 0, spawn.z);
    this.playerYaw = spawn.yaw;
    this.player.rotation.y = spawn.yaw;
    this.desiredYaw = this.cameraYaw = spawn.yaw + Math.PI + (this.progress.player ? 0 : -.31);
    this.world.playerShadow.position.set(spawn.x, 0.025, spawn.z);
    this.world.applyProgress(this.progress, isGateOpen(this.progress));
    this.setObjectiveTarget();

    this.input = new ThirdPersonInput(
      ui.canvas,
      ui.joystick,
      ui.joystickKnob,
      ui.sprintButton,
      () => this.contextAction(),
      () => this.toggleMenu(),
      () => this.cycleAction(),
      () => this.faceObjective(),
      () => ui.toggleMap(),
    );
    this.input.setEnabled(false);
    const rotateCover = (dx: number, dy: number, zoom: number) => {
      this.coverMoved = true;
      ui.cover.classList.add('explored');
      this.coverYaw -= dx;
      this.coverPitch = THREE.MathUtils.clamp(this.coverPitch - dy, .30, 1.23);
      this.coverRadius = THREE.MathUtils.clamp(this.coverRadius + zoom * 2, 8, 25);
      this.needsRender = true;
    };
    const coverEnabled = () => !this.started && !ui.cover.inert && !ui.arcade.openNow;
    bindOrbit(ui.cover, coverEnabled, rotateCover);
    ui.cover.addEventListener('keydown', event => {
      if (!coverEnabled() || event.altKey || event.metaKey || event.ctrlKey) return;
      const x = Number(event.code === 'ArrowRight') - Number(event.code === 'ArrowLeft');
      const y = Number(event.code === 'ArrowUp') - Number(event.code === 'ArrowDown');
      if (!x && !y) return;
      event.preventDefault();
      rotateCover(x * .1, y * .065, 0);
    });
    ui.cover.addEventListener('wheel', event => {
      if (coverEnabled() && ui.cover.scrollHeight <= ui.cover.clientHeight) {
        rotateCover(0, 0, THREE.MathUtils.clamp(event.deltaY * .006, -.8, .8));
      }
    }, { passive: true });
    this.ui.canvas.addEventListener('wheel', (event) => {
      if (!this.modalOpen) this.zoom = THREE.MathUtils.clamp(this.zoom + THREE.MathUtils.clamp(event.deltaY * .006, -.8, .8), 2.2, 8);
    }, { passive: true });
    this.ui.canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      this.setModalOpen(true);
      this.ui.showWebGlFailure('Der Browser hat den WebGL-Kontext verloren. Lade die Seite neu mit reduzierter Grafik.');
    });
    window.addEventListener('resize', () => this.resize());
    window.visualViewport?.addEventListener('resize', () => this.resize());
    window.addEventListener('pagehide', () => this.persist());
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) return;
      this.persist();
      if (this.started && !this.modalOpen) this.ui.showMenu();
    });
    this.resize();
    this.refreshHud();
    this.ui.showStart(Boolean(localStorage.getItem(THIRD_PERSON_PROGRESS_KEY)));
    this.frame = requestAnimationFrame((time) => this.loop(time));
  }

  start(): void {
    this.started = true;
    this.ui.hideStart();
    this.ambient.start();
    this.trailUntil = performance.now() + 12000;
    this.clearCoverFraming();
    this.setModalOpen(false);
    this.needsRender = true;
    this.updateNearby();
    this.minimapAccumulator = MINIMAP_INTERVAL;
    this.persist();
    this.story.begin();
  }

  setModalOpen(open: boolean): void {
    if (open) this.stopWalk();
    this.modalOpen = open;
    this.input?.setEnabled(this.started && !open);
  }

  toggleMenu(): void {
    if (this.ui.handleEscape() || !this.started) return;
    this.persist();
    this.ui.showMenu();
  }

  requestReset(): void {
    this.ui.showDialogue(
      '3D-SPIELSTAND',
      'Wirklich von vorn beginnen?',
      'Dein Fortschritt und deine Bestwerte auf diesem Gerät werden gelöscht.',
      [
        { label: 'Abbrechen', action: () => this.ui.hideDialog() },
        {
          label: '3D-Spielstand löschen', tone: 'danger', action: () => {
            this.started = false;
            localStorage.removeItem(THIRD_PERSON_PROGRESS_KEY);
            localStorage.removeItem(THIRD_PERSON_GAME_KEY);
            window.location.reload();
          },
        },
      ],
    );
  }

  useItem(id: string): void {
    if (!this.started || !this.ui.bagOpen) return;
    this.story.use(Number(id));
  }

  debugSnapshot(): Record<string, unknown> {
    return {
      site: SITE_ID,
      weekend:{...this.week,photos:this.week.photos.length},
      started: this.started,
      walking: this.walk.active,
      nearby: this.nearby?.id ?? null,
      activity: this.ui.arcade.state,
      modalOpen: this.modalOpen,
      objective: currentObjective(this.progress).id,
      objectiveTarget: currentObjective(this.progress).targetId,
      questIndex: this.progress.questIndex,
      gateOpen: isGateOpen(this.progress),
      player: { x: this.player.position.x, z: this.player.position.z },
      npcCount: this.world.npcObjects.size,
      interactionCount: this.world.interactionObjects.size,
      coverYaw: this.coverYaw,
      zoom: this.zoom,
      camera: { yaw: this.cameraYaw, pitch: this.cameraPitch, distance: this.cameraDistance },
      renderCalls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles,
      contextLost: this.renderer.getContext().isContextLost(),
      startVisible: !document.getElementById('start-overlay')?.hidden,
      progressSaved: Boolean(localStorage.getItem(THIRD_PERSON_PROGRESS_KEY)),
      gameSaved: Boolean(localStorage.getItem(THIRD_PERSON_GAME_KEY)),
      legacySaveTouched: Boolean(localStorage.getItem('tales-blaue-adria-save-v1')),
    };
  }

  debugTeleportToObjective(): boolean {
    const target = this.world.interactionTargetPosition(currentObjective(this.progress).targetId);
    if (!target) return false;
    this.player.position.set(target.x, 0, target.z);
    this.world.playerShadow.position.set(target.x, 0.025, target.z);
    this.updateNearby();
    return true;
  }

  debugTeleportToPlan(x: number, y: number): void {
    const target = planToWorld({ x, y });
    this.player.position.set(target.x, 0, target.z);
    this.world.playerShadow.position.set(target.x, 0.025, target.z);
    this.updateNearby();
  }

  debugPersist(): void {
    this.persist();
  }

  debugStep(frameCount = 1): void {
    const frames = Math.max(1, Math.min(120, Math.floor(frameCount)));
    for (let index = 0; index < frames; index += 1) {
      const delta = 1 / 60;
      if (this.started && !this.modalOpen) {
        this.updateCameraInput(delta);
        this.updateMovement(delta);
        this.updateGameTime(delta);
        this.updateNearby();
      }
      this.updateCamera(delta);
      this.world.update(performance.now() / 1000, delta, this.player.position, this.started);
      if (index === frames - 1) this.renderer.render(this.scene, this.camera);
    }
  }

  contextAction(): void {
    if (!this.started || this.modalOpen) return;
    if(this.story.outing){this.story.action();return}
    if (this.walk.active) this.stopWalk();
    else if (this.nearby) this.interact();
    else this.walkToObjective();
  }

  walkToObjective(): void {
    if (!this.started || this.modalOpen) return;
    const target = currentObjective(this.progress).targetId;
    if (!target) return;
    this.selectedId = null;
    this.lastNearbyX = NaN;
    this.updateNearby();
    if (this.nearby?.id === target) { this.faceObjective(); return; }
    this.walk.start(this.navigation.route(this.player.position));
    this.followView = !this.reducedMotion;
    if (!this.walk.active) {
      this.ui.showToast('Geh einen Schritt ins Freie und versuch es noch einmal.', 'warn');
      return;
    }
    this.faceObjective();
    this.ui.setWalking(true);
  }

  private stopWalk(): void {
    this.walk.stop();
    this.followView = false;
    this.ui.setWalking(false);
  }

  interact(): void {
    if (!this.started || this.modalOpen || !this.nearby) return;
    if(this.story.at(this.nearby.id))return;
    if (this.nearby.type === 'npc') this.handleNpc(this.nearby.id);
    else if (this.nearby.interaction?.kind === 'story') this.handleStory(this.nearby.interaction);
    else if (this.nearby.interaction?.kind === 'minigame') this.handleActivity(this.nearby.interaction);
    else if (this.nearby.interaction) this.handleService(this.nearby.interaction);
  }

  private loop(time: number): void {
    this.frame = requestAnimationFrame((next) => this.loop(next));
    if (document.hidden) return;
    if (this.ui.arcade.draw(time,this.renderer,this.camera.aspect,this.reducedMotion)) {
      this.lastTime = time;
      this.needsRender = true;
      return;
    }
    if(this.started&&this.story.outing){
      const dt=Math.max(0,Math.min(.08,(time-this.lastTime)/1000));
      this.lastTime=time;
      if(!this.modalOpen||this.needsRender){
        this.story.draw(this.renderer,this.camera.aspect,this.input,this.modalOpen?0:dt);
        this.needsRender=false;
      }
      return;
    }
    if(this.started&&!this.modalOpen)this.story.check();
    if (!this.needsRender && this.modalOpen &&
      (this.started || this.reducedMotion || time - this.lastTime < 50)) return;
    this.needsRender = false;
    const delta = Math.min(0.05, Math.max(0, (time - this.lastTime) / 1000));
    this.lastTime = time;
    if (this.started && !this.modalOpen) {
      this.updateCameraInput(delta);
      this.updateMovement(delta);
      this.updateGameTime(delta);
      this.updateNearby();
      this.saveAccumulator += delta;
      if (this.saveAccumulator >= SAVE_INTERVAL) {
        this.saveAccumulator = 0;
        const prev = this.progress.player;
        if (!prev || prev.x !== this.player.position.x || prev.z !== this.player.position.z || prev.yaw !== this.playerYaw) this.persist();
      }
    }
    this.updateCamera(delta);
    this.world.update(time / 1000, delta, this.player.position, this.started);
    if(this.started&&!this.modalOpen){
      const inBeam=this.world.onPatrol&&this.world.npcObjects.get('olli')!.position.distanceTo(this.player.position)<4;
      this.ambient.update(this.week.now%1440,this.movementBlend>.4,inBeam);
      if(inBeam&&this.week.attention>65&&!this.week.flags.patrolNotice){
        this.week.flags.patrolNotice=true;
        this.ui.showToast('Ollis Lichtkegel · Jetzt lieber leise bleiben.','warn');
      }
    }
    this.minimapAccumulator += delta;
    if (this.started && this.minimapAccumulator >= MINIMAP_INTERVAL) {
      this.minimapAccumulator = 0;
      this.updateMap(time);
    }
    this.renderer.render(this.scene, this.camera);
  }

  private updateMap(time: number): void {
    const targetId = currentObjective(this.progress).targetId;
    const target = this.world.interactionTargetPosition(targetId);
    const route = this.navigation.route(this.player.position);
    this.world.showTrail(this.player.position, this.started && (this.walk.active || time < this.trailUntil) ? route : []);
    this.ui.updateMinimap(this.player.position, this.cameraYaw, target, route, this.nearby?.id === targetId);
  }

  refreshMap(): void { this.updateMap(performance.now()); }

  faceObjective(): void {
    if (this.modalOpen) return;
    const p = this.player.position;
    const route = this.navigation.route(p);
    const target = route.find(q => Math.hypot(p.x-q.x,p.z-q.z)>.15) ?? this.world.interactionTargetPosition(currentObjective(this.progress).targetId);
    this.trailUntil = performance.now() + 8500;
    this.minimapAccumulator = MINIMAP_INTERVAL;
    const yaw = target && Math.hypot(p.x-target.x,p.z-target.z) > .1
      ? Math.atan2(p.x - target.x, p.z - target.z) : this.playerYaw + Math.PI;
    this.desiredYaw = this.cameraYaw + Math.atan2(Math.sin(yaw-this.cameraYaw), Math.cos(yaw-this.cameraYaw));
    this.desiredPitch = route.length > 1 ? .57 : .32;
  }

  private updateCameraInput(delta: number): void {
    const look = this.input.consumeLook(delta);
    if (look.x || look.y) this.followView = false;
    this.desiredYaw -= look.x;
    this.zoom = THREE.MathUtils.clamp(this.zoom + look.zoom, 2.2, 8);
    this.desiredPitch = THREE.MathUtils.clamp(this.desiredPitch - look.y, -.095, 1.22);
    this.cameraYaw = THREE.MathUtils.damp(this.cameraYaw, this.desiredYaw, 24, delta);
    this.cameraPitch = THREE.MathUtils.damp(this.cameraPitch, this.desiredPitch, 24, delta);
  }

  private updateMovement(delta: number): void {
    const movement = this.input.movement();
    if(this.week.energy<20&&!this.week.buffs.Kaffee)movement.sprint=false;
    const inputLength = Math.min(1, Math.hypot(movement.x, movement.forward));
    const colliders: AabbCollider[] = isGateOpen(this.progress) ? this.staticColliders : this.closedColliders;
    if (this.walk.active && inputLength) this.stopWalk();
    if (this.walk.active) {
      const prev = this.player.position;
      const next = this.walk.advance(prev, delta * (movement.sprint ? 4.65 : 3.55), colliders);
      const dx = next.x - prev.x, dz = next.z - prev.z;
      if (Math.hypot(dx, dz) > .0001) {
        this.playerYaw = dampAngle(this.playerYaw, Math.atan2(dx, dz), 13, delta);
        this.player.rotation.y = this.playerYaw;
        if (this.followView) this.desiredYaw = dampAngle(this.desiredYaw, this.playerYaw + Math.PI, 4, delta);
      }
      this.player.position.set(next.x, 0, next.z);
      this.world.playerShadow.position.set(next.x, .025, next.z);
      this.movementBlend = THREE.MathUtils.damp(this.movementBlend, 1, 10, delta);
      this.animatePlayer(delta, movement.sprint);
      this.updateNearby();
      if (!this.walk.active || this.nearby?.id === currentObjective(this.progress).targetId) {
        const arrived = this.nearby?.id === currentObjective(this.progress).targetId;
        if (arrived && this.followView) this.faceObjective();
        this.stopWalk();
        if (!arrived) this.ui.showToast('Der Weg ist blockiert. Geh kurz selbst weiter.', 'warn');
      }
      return;
    }
    if (!inputLength) {
      this.movementBlend = THREE.MathUtils.damp(this.movementBlend, 0, 15, delta);
      this.animatePlayer(delta, false);
      return;
    }
    const forwardX = -Math.sin(this.cameraYaw);
    const forwardZ = -Math.cos(this.cameraYaw);
    const rightX = Math.cos(this.cameraYaw);
    const rightZ = -Math.sin(this.cameraYaw);
    const directionX = rightX * movement.x + forwardX * movement.forward;
    const directionZ = rightZ * movement.x + forwardZ * movement.forward;
    const speed = (movement.sprint ? 4.65 : 2.95)*(1-this.week.alcohol*.003-this.week.high*.0015);
    const next = moveCircle(
      { x: this.player.position.x, z: this.player.position.z },
      { x: directionX * speed * delta, z: directionZ * speed * delta },
      PLAYER_RADIUS,
      colliders,
      WORLD_BOUNDS,
    );
    const moved = Math.hypot(next.x - this.player.position.x, next.z - this.player.position.z) > 0.0001;
    this.player.position.x = next.x;
    this.player.position.z = next.z;
    this.world.playerShadow.position.x = next.x;
    this.world.playerShadow.position.z = next.z;
    this.movementBlend = THREE.MathUtils.damp(this.movementBlend, moved ? inputLength : 0, 10, delta);
    if (moved) {
      const targetYaw = Math.atan2(directionX, directionZ);
      this.playerYaw = dampAngle(this.playerYaw, targetYaw, 13, delta);
      this.player.rotation.y = this.playerYaw;
    }
    this.animatePlayer(delta, movement.sprint && moved);
  }

  private animatePlayer(delta: number, sprinting: boolean): void {
    animateFace(this.player,this.reducedMotion?0:performance.now()*.001);
    const knees = this.player.userData.knees as THREE.Group[];
    const arms = this.player.userData.arms as THREE.Group[];
    const legs = this.player.userData.legs as THREE.Group[];
    const body = this.player.userData.body as THREE.Group;
    const cadence = sprinting ? 12.5 : 8.2;
    const second=performance.now()/1000;
    body.rotation.z=this.reducedMotion?0:Math.sin(second*2.7)*this.week.alcohol*.0016;
    body.rotation.x=this.week.hunger*.0009+this.week.high*.001;
    if(!this.reducedMotion&&this.week.bladder>=70)this.stride+=delta*4;
    this.stride += delta * cadence * this.movementBlend;
    const amplitude = this.movementBlend * (sprinting ? 0.72 : 0.52);
    arms.forEach((arm, index) => { arm.rotation.x = THREE.MathUtils.damp(arm.rotation.x, Math.sin(this.stride + index * Math.PI) * amplitude, 18, delta); });
    legs.forEach((leg, index) => { leg.rotation.x = THREE.MathUtils.damp(leg.rotation.x, Math.sin(this.stride + (index + 1) * Math.PI) * amplitude, 18, delta); });
    knees.forEach((knee,i)=>{ knee.rotation.x=Math.max(0,Math.sin(this.stride+i*Math.PI-1.1))*amplitude*1.2; });
    body.position.y = Math.abs(Math.sin(this.stride)) * this.movementBlend * 0.035;
  }

  private updateCamera(delta: number): void {
    if (!this.started) {
      const yaw = this.coverYaw + (this.coverMoved || this.reducedMotion ? 0 : Math.sin(performance.now() / 10500) * .065);
      const r = this.coverRadius * Math.cos(this.coverPitch);
      this.camera.position.set(-16.5 + r * Math.sin(yaw), 1.2 + this.coverRadius * Math.sin(this.coverPitch), 10.8 + r * Math.cos(yaw));
      this.camera.lookAt(-16.5, 1.2, 10.8);
      return;
    }
    const target = this.cameraTarget.copy(this.player.position);
    target.y = 1.16;
    const horizontal = Math.cos(this.cameraPitch);
    const ray = this.cameraRay.set(Math.sin(this.cameraYaw) * horizontal, Math.sin(this.cameraPitch), Math.cos(this.cameraYaw) * horizontal);
    this.raycaster.set(target, ray);
    this.raycaster.far = Math.max(this.zoom, this.cameraDistance) + .25;
    this.hits.length = 0;
    this.raycaster.intersectObjects(this.blockers, false, this.hits);
    const clearance = this.hits.length ? Math.max(.18, this.hits[0].distance - .24) : Infinity;
    this.cameraDistance = Math.min(clearance, THREE.MathUtils.damp(this.cameraDistance, this.zoom, 9, delta));
    this.player.visible = this.cameraDistance > .82;
    this.camera.position.copy(target).addScaledVector(ray, this.cameraDistance);
    this.camera.lookAt(target);
  }

  private updateGameTime(delta: number): void {
    this.timeAccumulator += delta;
    if(this.timeAccumulator>=5){
      const before=currentObjective(this.progress).id,minutes=Math.floor(this.timeAccumulator/5);
      this.timeAccumulator-=5*minutes;
      const prev=this.week.last;
      advance(this.week,minutes);
      if(before!==currentObjective(this.progress).id)this.setObjectiveTarget();
      else this.refreshHud();
      this.persist();
      if(this.week.last!==prev)this.ui.showToast(this.week.last);
    }
  }

  cycleAction(): void {
    if (this.modalOpen || this.walk.active || this.nearbyChoices.length < 2) return;
    const index = this.nearbyChoices.findIndex(item => item.id === this.nearby?.id);
    this.nearby = this.nearbyChoices[(index + 1) % this.nearbyChoices.length];
    this.selectedId = this.nearby.id;
    this.ui.setInteraction(this.nearby, this.nearbyChoices.length);
  }

  private updateNearby(): void {
    const { x, z } = this.player.position;
    if (x === this.lastNearbyX && z === this.lastNearbyZ) return;
    this.lastNearbyX = x;
    this.lastNearbyZ = z;
    const objective = currentObjective(this.progress);
    const gateOpen = isGateOpen(this.progress);
    const candidates: NearbyTarget[] = [];
    for (const interaction of THIRD_PERSON_INTERACTIONS) {
      if (interaction.requiresGate && !gateOpen) continue;
      if (interaction.kind === 'story' && interaction.id !== objective.targetId) continue;
      const point = planToWorld(interaction);
      const distance = Math.hypot(point.x - this.player.position.x, point.z - this.player.position.z);
      const radius = interactionRange(interaction.radius);
      if (distance <= radius) candidates.push({
        id: interaction.id,
        label: objective.id.startsWith('week-')&&interaction.id===objective.targetId ? objective.title : interaction.label,
        distance,
        type: 'interaction',
        interaction,
      });
    }
    for (const character of THIRD_PERSON_CHARACTERS) {
      if (candidates.some((candidate) => candidate.id === character.id)) continue;
      const npc = this.world.npcObjects.get(character.id);
      if (!npc) continue;
      const distance = npc.position.distanceTo(this.player.position);
      if (distance <= interactionRange()) candidates.push({ id: character.id, label: `Mit ${character.name} sprechen`, distance, type: 'npc' });
    }
    candidates.sort((a, b) => {
      const aObjective = a.id === objective.targetId ? -1 : 0;
      const bObjective = b.id === objective.targetId ? -1 : 0;
      return aObjective - bObjective || a.distance - b.distance;
    });
    const selected = this.selectedId && candidates.find(item => item.id === this.selectedId);
    if (!selected) this.selectedId = null;
    const next = selected || candidates[0] || null;
    if (next?.label !== this.nearby?.label || candidates.length !== this.nearbyChoices.length) {
      this.ui.setInteraction(next, candidates.length);
    }
    this.nearbyChoices = candidates;
    this.nearby = next;
  }

  private handleStory(interaction: ThirdPersonInteraction): void {
    const w=this.week,id=interaction.id,story=storyCopy(id);
    const complete=(message:string,minutes=0)=>{
      if(!completeQuestInteraction(this.progress,id))return;
      advance(w,minutes);
      if(id!=='gundula')note(w,message);
      this.ui.hideDialog();this.commitWeek();this.ui.showToast(message,'good');
    };
    if(id==='gundula'){
      const options:DialogueChoice[]=[];
      const choice=(key:keyof typeof registrationTime,label:string)=>{
        const end=w.now+registrationTime[key];
        options.push({label,detail:'Bis '+stamp(end)+(quiet(end)?' · Auto bleibt draußen':''),tone:key==='list'?'primary':'neutral',
          action:()=>{if(register(w,key))complete(w.last)}});
      };
      if(w.bag[0])choice('gift','Eine Batida de Coco überreichen');
      choice('list','Reservierung zeigen und ruhig bleiben');
      choice('andre','André die Liste vorlesen lassen');
      choice('ronny','Ronny reden lassen');
      this.ui.showDialogue('Rezeption · 25 €',story.title,'Gundula · Wie viele Personen seid ihr tatsächlich?\nOlli · Und wie viele davon sind Musikboxen?',options);return;
    }
    if(id==='firstBeer'){
      this.ui.showDialogue('Am Zeltkreis','Auf das Wochenende!','Lars hebt sein Glas. „Ich hab den Stuhl schon mal aufgeklappt. Der Rest ergibt sich.“',
        [3,2,1].filter(i=>i===3||w.bag[i]).map(i=>({
          label:i===1?'Bier':i===2?'Alkoholfreies Bier':'Wasser',tone:i===3?'primary':'neutral',
          action:()=>{if(!consume(w,i))w.bladder=clip(w.bladder+10);complete('Basislager fertig. Wo ist André?',4)}
        })));return;
    }
    const duration=this.progress.questIndex<3?1:id==='taucherplatz'?8:20;
    const noisy=this.progress.questIndex>=3;
    if(noisy&&untilRest(w.now)<duration){
      const next=opens(w.now+untilRest(w.now));
      this.ui.showDialogue('Platzordnung',quiet(w.now)||'Gleich ist Ruhe','Der Aufbau kann erst um '+stamp(next)+' weitergehen. Leise Gespräche und Essen sind möglich.',[
        {label:'Warten bis '+stamp(next),tone:'primary',action:()=>{advance(w,next-w.now);this.commitWeek();this.handleStory(interaction)}},
        {label:'Zu Fuß weiter',action:()=>this.ui.hideDialog()}]);return;
    }
    this.ui.showDialogue(story.kicker,story.title,story.text,[{label:story.action,tone:'primary',detail:'Bis '+stamp(w.now+duration),action:()=>complete(story.toast,duration)}]);
  }

  private handleNpc(id: string): void {
    const relationship = RELATIONSHIP_CHARACTERS.find((character) => character.id === id);
    const visual = THIRD_PERSON_CHARACTERS.find((character) => character.id === id);
    if (!relationship && !visual) return;
    const objective = currentObjective(this.progress);
    const firstMeeting = objective.id === 'meet-' + id;
    if(id==='ronny'&&(this.week.friends.ronny??40)<35&&!this.week.flags.rival){
      this.ui.showDialogue('Rivalen-Ronny','„Das mit dem Koffer war Absicht.“','Er hat drei Gegenargumente und einen Campingstuhl dabei.',[
        {label:'Frustduell annehmen',action:()=>{this.ui.hideDialog();this.handleActivity(THIRD_PERSON_INTERACTIONS.find(t=>t.id==='ronnyBattle')!)}},
        {label:'Frieden anbieten',action:()=>{this.week.flags.rival=true;bond(this.week,id,18);this.ui.hideDialog();this.commitWeek()}}
      ]);return;
    }
    const choices: DialogueChoice[] = [
      {
        label: firstMeeting ? 'Zum Zeltkreis schicken' : 'Kurz weiterreden',
        tone: 'primary',
        action: () => {
          if (firstMeeting && meetFriend(this.progress, id)) {
            this.world.applyProgress(this.progress, true);
          }
          bond(this.week,id,firstMeeting?15:6);
          advance(this.week,5);
          saveProgress(localStorage, this.progress);
          this.ui.hideDialog();
          this.setObjectiveTarget();
          this.refreshHud();
          this.ui.showToast(firstMeeting ? `${relationship?.name ?? visual?.name} ist wieder Teil der Gruppe.` : 'Beziehung gepflegt. Zumindest technisch.', 'good');
        },
      },
      { label: 'Später', action: () => this.ui.hideDialog() },
    ];
    this.ui.showDialogue(
      relationship?.nickname.toUpperCase() ?? visual?.role ?? 'CAMPINGPLATZ',
      relationship?.name ?? visual?.name ?? id,
      relationship?.line ?? visual?.dialogue ?? 'Ein bedeutungsvoller Blick in Richtung Getränkekiste.',
      choices,
    );
  }

  private handleService(interaction: ThirdPersonInteraction): void {
    const objective = currentObjective(this.progress);
    if (interaction.id === 'homeTent') {
      this.ui.showDialogue('Pause','Eine Stunde schlafen?','Bis '+stamp(this.week.now+60)+' · Wettkämpfe laufen währenddessen weiter.',[
        {label:'Schlafen',tone:'primary',action:()=>{advance(this.week,60,true);this.ui.hideDialog();this.commitWeek()}}
      ]);
      return;
    }
    if (interaction.id === 'sanitary') {
      toilet(this.week);this.commitWeek();
      this.ui.showToast('Sanitärstopp erledigt. Würde bleibt im positiven Bereich.', 'good');
      return;
    }
    if (interaction.id === 'campfire') {
      const first = completeCampfire(this.progress);
      if (first) {
        this.week.phase='secret';
        this.commitWeek();
        this.story.at('campfire');
        return;
      }
      if (!this.progress.campfireComplete) {
        this.ui.showDialogue('FEUERSTELLE', 'Noch fehlen Leute', objective.text, [
          { label: 'Weitersuchen', tone: 'primary', action: () => this.ui.hideDialog() },
        ]);
      } else if (finishCircuit(this.progress)) {
        this.persist();
        this.setObjectiveTarget();
        this.ui.showDialogue('PLATZRUNDE · 6/6', 'Meister der Blauen Adria',
          'Mit ' + circuitScore(this.progress) + ' von 600 Punkten holt ihr den goldenen Campingbecher. Uli graviert eure Namen mit dem Zelthering ein.',
          [{label:'Am See bleiben',tone:'primary', action:() => this.ui.hideDialog()}]);
      } else {
        const choices: DialogueChoice[] = [
          {label:'Eine halbe Stunde ausruhen', action:() => { advance(this.week,30,true);this.commitWeek();this.ui.hideDialog(); }},
          {label:'Weiter erkunden', action:() => this.ui.hideDialog()},
        ];
        if (this.progress.circuit === 'off') choices.unshift({
          label:'Platzrunde starten', detail:'Sechs Stationen am See. Deine bisherigen Bestwerte zählen mit.', tone:'primary',
          action:() => { this.progress.circuit = 'active'; this.persist(); this.setObjectiveTarget(); this.ui.hideDialog(); },
        });
        this.ui.showDialogue(first ? 'TEAM GEBILDET' : 'AM LAGERFEUER', first ? 'Alle wieder am Feuer' : 'Eine kurze Pause',
          first ? 'Fünf Freunde und ein Zeltkreis. Die anderen wetten, dass ihr keine sechs Spiele gewinnt.' : objective.text, choices);
      }
      return;
    }
    if (interaction.id === 'noticeBoard') {
      this.ui.showDialogue(objective.kicker, objective.title, objective.text, [
        { label: 'Ziel weiter verfolgen', tone: 'primary', action: () => this.ui.hideDialog() },
      ]);
      return;
    }
    this.ui.showDialogue('ORT ENTDECKT', interaction.label, 'Von hier aus kannst du den Campingplatz weiter erkunden.', [
      { label: 'Weiter', tone: 'primary', action: () => this.ui.hideDialog() },
    ]);
  }

  private handleActivity(interaction: ThirdPersonInteraction): void {
    const w=this.week;
    if(!['hedge','maslHole'].includes(interaction.id)&&untilRest(w.now)<15){
      const next=opens(w.now+untilRest(w.now));
      this.ui.showDialogue('Ruhezeit','Die Wiese macht Pause','Nächster Start ab '+stamp(next),[
        {label:'Warten',action:()=>{advance(w,next-w.now);this.ui.hideDialog();this.commitWeek()}}]);return;
    }
    const previous = this.progress.activityResults[interaction.id];
    this.ui.showActivity(interaction.id, previous?.best ?? 0, (round) => {
      recordActivity(this.progress, interaction.id, round.score);
      advance(w,round.id==='hedge'?5:15);
      if(round.id==='hedge'){
        w.bladder*=1-round.relieved;
        if(round.caught)warn(w,'hedge-'+w.now,'An der Hecke erwischt');
      }else if(round.id==='maslHole')w.high=clip(w.high+(round.score>=58?42:20));
      else if(round.id==='ronnyBattle')bond(w,'ronny',round.score>=58?10:-10);
      w.energy=clip(w.energy-6);w.hunger=clip(w.hunger+3);
      if(round.score>=58)w.hype=clip(w.hype+15);
      this.commitWeek();
    });
  }

  private refreshHud(): void {
    const objective = currentObjective(this.progress);
    this.world.setTime(this.week.now%1440);
    this.world.gateAccess(isGateOpen(this.progress)&&!quiet(this.week.now));
    this.world.onPatrol=this.week.paid&&quiet(this.week.now)==='Nachtruhe';
    this.ui.updateHud(this.week,this.progress,objective);
  }

  private setObjectiveTarget(): void {
    const objective = currentObjective(this.progress);
    this.world.setActiveTarget(objective.targetId, this.progress.activityResults);
    const radius = THIRD_PERSON_INTERACTIONS.find(t => t.id === objective.targetId)?.radius;
    this.navigation.setTarget(this.world.interactionTargetPosition(objective.targetId), interactionRange(radius), !isGateOpen(this.progress));
    this.stopWalk();
    this.trailUntil = performance.now() + 12000;
    this.world.showTrail(this.player.position, []);
    this.selectedId = null;
    this.lastNearbyX = NaN;
    this.updateNearby();
    this.minimapAccumulator = MINIMAP_INTERVAL;
    this.refreshHud();
    this.updateMap(performance.now());
  }

  private persist(): void {
    if (!this.started) return;
    this.progress.player = { x: this.player.position.x, z: this.player.position.z, yaw: this.playerYaw };
    saveProgress(localStorage, this.progress);
    const plan = worldToPlan(this.player.position);
    this.store.setWorldPosition(plan.x, plan.y);
  }

  private clearCoverFraming(): void {
    this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
  }

  private resize(): void {
    this.needsRender = true;
    const width = Math.max(1, this.ui.canvas.clientWidth);
    const height = Math.max(1, this.ui.canvas.clientHeight);
    this.camera.aspect = width / height;
    if (!this.started) {
      // Keep the fire circle clear of the title in either orientation.
      const portrait = width <= 680 && height >= width;
      this.camera.setViewOffset(width, height, portrait ? 0 : -width * .205, portrait ? height * .21 : 0, width, height);
    }
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  }

  private commitWeek(){
    this.persist();
    this.world.applyProgress(this.progress,isGateOpen(this.progress));
    this.setObjectiveTarget();
    this.needsRender=true;
  }

  private capture(){
    this.renderer.render(this.scene,this.camera);
    const copy=document.createElement('canvas');
    copy.width=480;copy.height=Math.round(480/this.camera.aspect);
    copy.getContext('2d')!.drawImage(this.ui.canvas,0,0,copy.width,copy.height);
    return copy.toDataURL('image/jpeg',.72);
  }
  private defaultSpawn(): { x: number; z: number; yaw: number } {
    const point = planToWorld(isGateOpen(this.progress) ? CAMP_RETURN : SPAWN);
    return { ...point, yaw: Math.PI / 2 };
  }

  private safeSpawn(spawn: { x: number; z: number; yaw: number }): { x: number; z: number; yaw: number } {
    const clamped = moveCircle(spawn, { x: 0, z: 0 }, PLAYER_RADIUS, [], WORLD_BOUNDS);
    if ((isGateOpen(this.progress) ? this.staticColliders : this.closedColliders).some((collider) => circleIntersectsAabb(clamped, PLAYER_RADIUS, collider))) return this.defaultSpawn();
    return { ...clamped, yaw: Number.isFinite(spawn.yaw) ? spawn.yaw : Math.PI / 2 };
  }
}

class ThirdPersonStorage implements StorageAdapter {
  getItem(): string | null { return localStorage.getItem(THIRD_PERSON_GAME_KEY); }
  setItem(_key: string, value: string): void { localStorage.setItem(THIRD_PERSON_GAME_KEY, value); }
  removeItem(): void { localStorage.removeItem(THIRD_PERSON_GAME_KEY); }
}

function storyCopy(id: string): { kicker: string; title: string; text: string; action: string; toast: string; flags: string[] } {
  const copy: Record<string, ReturnType<typeof storyCopy>> = {
    trunk: { kicker: 'KOFFERRAUM', title: 'Alles dabei, Planung nicht', text: 'Getränke, Zeltsäcke und Kabeltrommel sind da. Der Plan, wer was trägt, offenbar nicht.', action: 'Kofferraum öffnen', toast: 'Kofferraum geöffnet. Die Verantwortung ist jetzt sichtbar.', flags: ['thirdPersonTrunkOpened'] },
    gundula: { kicker: 'REZEPTION', title: 'Die Schranke hat zwei Namen', text: 'Gundula sucht euren Namen auf der Liste. Uli hat den Schlüssel zur Schranke. Wen überzeugt ihr zuerst?', action: '', toast: '', flags: [] },
    reservationBoard: { kicker: 'SCHWARZES BRETT', title: 'Gefunden zwischen Regeln', text: 'Die Reservierung steht tatsächlich auf der Liste. Direkt unter einem Hinweis, dass Spaß ab 22 Uhr nur schriftlich erlaubt ist.', action: 'Reservierung markieren', toast: 'Reservierung gefunden. Jetzt zur Platzleitung.', flags: ['reservationSolved'] },
    taucherplatz: { kicker: 'TAUCHERPLATZ', title: 'Das Basislager', text: 'Der Wagen, die Zelte und der Stromkasten bilden eine logische Versorgungskette. Das ist für diese Gruppe bereits verdächtig professionell.', action: 'Wagen abstellen', toast: 'Taucherplatz erreicht. Als Nächstes braucht der Platz Strom.', flags: ['thirdPersonCampReached'] },
    powerBox: { kicker: 'STROMKASTEN', title: 'Spannung ohne Dialog', text: 'Kabel prüfen, Stecker setzen, Sicherung hoch. Zum ersten Mal heute löst Technik ein Problem ohne Meinung.', action: 'Strom verbinden', toast: 'Strom liegt an. Die Kabeltrommel liegt weiterhin im Weg.', flags: ['powerConnected'] },
    drinks: { kicker: 'GETRÄNKEKISTEN', title: 'Prioritäten in Glas', text: 'Die Kisten sind schwer, aber kulturell unverhandelbar.', action: 'Getränke ausladen', toast: 'Getränke ausgeladen. Die Gruppe spürt Hoffnung.', flags: ['drinksUnloaded'] },
    tents: { kicker: 'ZELTSÄCKE', title: 'Fünf Dächer, viele Meinungen', text: 'Die Zelte kommen in den offenen Ring um die Feuerstelle. Fluchtwege bleiben frei, Ausreden nicht.', action: 'Zeltsäcke verteilen', toast: 'Zelte verteilt. Niemand hat dieselbe Anleitung gelesen.', flags: ['tentsUnloaded'] },
    cable: { kicker: 'KABELTROMMEL', title: 'Die rote Lebensader', text: 'Die Trommel gehört zwischen Wagen und Stromkasten, ohne den Weg zur Stolperfalle zu erklären.', action: 'Kabel sauber verlegen', toast: 'Kabel liegt. Uli hätte es anders gemacht, weiß aber nicht wie.', flags: ['cablePlaced'] },
    firstBeer: { kicker: 'ERSTES BIER', title: 'Der Platz ist gegründet', text: 'Ein leises Zischen, ein kurzer Blick in die Runde und plötzlich ist aus Geometrie ein Wochenende geworden.', action: 'Erstes Bier öffnen', toast: 'Das erste Bier ist offen. Jetzt fehlt nur noch die Gruppe.', flags: ['firstBeerOpened'] },
  };
  return copy[id] ?? { kicker: 'ANKUNFT', title: 'Nächster Schritt', text: 'Die Aufgabe wartet.', action: 'Erledigen', toast: 'Aufgabe erledigt.', flags: [] };
}

function dampAngle(current: number, target: number, lambda: number, delta: number): number {
  const difference = Math.atan2(Math.sin(target - current), Math.cos(target - current));
  return current + difference * (1 - Math.exp(-lambda * delta));
}

function selectQuality(): GraphicsQuality {
  const requested = new URLSearchParams(window.location.search).get('quality');
  if (requested === 'low' || requested === 'high') return requested;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  return reduced || coarse || memory <= 4 ? 'low' : 'high';
}

const app = document.getElementById('app');
if (!app) throw new Error('Third-person application root is missing.');

let game: ThirdPersonGame | null = null;
let ui: ThirdPersonUi;
ui = new ThirdPersonUi(app, {
  action: () => game?.contextAction(),
  walk: () => game?.walkToObjective(),
  refreshMap: () => game?.refreshMap(),
  cycle: () => game?.cycleAction(),
  face: () => game?.faceObjective(),
  menu: () => game?.toggleMenu(),
  start: () => game?.start(),
  reset: () => game?.requestReset(),
  useItem: (id) => game?.useItem(id),
  modalChange: (open) => { ui.syncLayers(); game?.setModalOpen(open); },
});

try {
  game = new ThirdPersonGame(ui);
  if (new URLSearchParams(window.location.search).get('smoke') === '1') {
    (window as Window & { __talesThirdPerson?: unknown }).__talesThirdPerson = {
      start: () => game?.start(),
      snapshot: () => game?.debugSnapshot(),
      teleportObjective: () => game?.debugTeleportToObjective(),
      teleportPlan: (x: number, y: number) => game?.debugTeleportToPlan(x, y),
      action: () => game?.interact(),
      persist: () => game?.debugPersist(),
      step: (frameCount?: number) => game?.debugStep(frameCount),
    };
  }
} catch (error) {
  console.error(error);
  ui.showWebGlFailure(error instanceof Error ? error.message : 'Unbekannter WebGL-Fehler.');
}
