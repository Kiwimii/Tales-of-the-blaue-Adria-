import { shell, icon } from './shell';
import {
  ROUTES, PITCHES, MAP_LABELS, GATE,
  AERIAL_SITE_POLYGONS,
  AERIAL_WATER_POLYGONS,
  NPC_PLACEMENTS,
  AERIAL_FENCE_SEGMENTS,
  type PlanPoint,
} from './sitePlan';
import { Arcade } from './games/arcade';
import type { GameId, Round } from './games/round';
import {condition,euro,prelude,quiet,stamp,stock,untilRest,type Weekend} from './weekend';
import type { Point2 } from './collision';
import type { QuestObjective, ThirdPersonProgress } from './progression';
import { THIRD_PERSON_INTERACTIONS, type ThirdPersonInteraction } from './content';
import { CAMP_OBJECTS, FIRE_CIRCLE, worldToPlan } from './worldModel';

export interface DialogueChoice {
  label: string;
  detail?: string;
  tone?: 'primary' | 'neutral' | 'danger';
  action: () => void;
}

export interface UiEvents {
  action: () => void;
  walk: () => void;
  refreshMap: () => void;
  cycle: () => void;
  face: () => void;
  menu: () => void;
  start: () => void;
  reset: () => void;
  useItem: (id: string) => void;
  modalChange: (open: boolean) => void;
}

export class ThirdPersonUi {
  readonly canvas: HTMLCanvasElement;
  readonly joystick: HTMLElement;
  readonly joystickKnob: HTMLElement;
  readonly cover: HTMLElement;
  readonly actionButton: HTMLButtonElement;
  readonly sprintButton: HTMLButtonElement;
  readonly menuButton: HTMLButtonElement;

  private readonly objectiveKicker: HTMLElement;
  private readonly objectiveTitle: HTMLElement;
  private readonly objectiveText: HTMLElement;
  private readonly objectiveDistance: HTMLElement;
  private readonly bearing: HTMLElement;
  private readonly terrain = document.createElement('canvas');
  private readonly clock: HTMLElement;
  private readonly condition: HTMLElement;
  private readonly bag: HTMLElement;
  private readonly mapCard: HTMLElement;
  private readonly hud: HTMLElement;
  private walking = false;
  private objective: QuestObjective | null = null;
  private interaction: { id: string; label: string } | null = null;
  private choiceCount = 0;
  private readonly interactionLabel: HTMLElement;
  private readonly toast: HTMLElement;
  private readonly live: HTMLElement;
  private readonly minimap: HTMLCanvasElement;
  private readonly minimapContext: CanvasRenderingContext2D;
  private readonly meters: Record<string, HTMLElement>;
  private readonly inventory: HTMLElement;
  private readonly startCopy: HTMLElement;
  private readonly dialog: HTMLElement;
  private readonly dialogKicker: HTMLElement;
  private readonly dialogTitle: HTMLElement;
  private readonly dialogText: HTMLElement;
  private readonly dialogChoices: HTMLElement;
  readonly arcade: Arcade;
  private readonly menu: HTMLElement;
  private toastTimer = 0;
  constructor(root: HTMLElement, private readonly events: UiEvents) {
    root.innerHTML = shell();
    this.canvas = required(root, '#third-person-canvas', HTMLCanvasElement);
    this.joystick = required(root, '#mobile-joystick', HTMLElement);
    this.joystickKnob = required(root, '#mobile-joystick-knob', HTMLElement);
    this.cover = required(root, '#start-overlay', HTMLElement);
    this.actionButton = required(root, '#mobile-action', HTMLButtonElement);
    this.sprintButton = required(root, '#mobile-sprint', HTMLButtonElement);
    this.menuButton = required(root, '#open-menu', HTMLButtonElement);
    this.objectiveKicker = required(root, '#objective-kicker', HTMLElement);
    this.objectiveTitle = required(root, '#objective-title', HTMLElement);
    this.objectiveText = required(root, '#objective-text', HTMLElement);
    this.objectiveDistance = required(root, '#objective-distance', HTMLElement);
    this.bearing = required(root, '#bearing', HTMLElement);
    this.clock = required(root, '#hud-clock', HTMLElement);
    this.condition = required(root, '#hud-condition', HTMLElement);
    this.bag = required(root, '#bag-overlay', HTMLElement);
    this.mapCard = required(root, '.minimap-card', HTMLElement);
    this.hud = required(root, '#hud', HTMLElement);
    this.interactionLabel = required(root, '#interaction-label', HTMLElement);
    this.toast = required(root, '#toast', HTMLElement);
    this.live = required(root, '#aria-live', HTMLElement);
    this.minimap = required(root, '#minimap', HTMLCanvasElement);
    const minimapContext = this.minimap.getContext('2d');
    if (!minimapContext) throw new Error('Minimap canvas context unavailable.');
    this.minimapContext = minimapContext;
    this.inventory = required(root, '#quick-inventory', HTMLElement);
    this.startCopy = required(root, '#start-copy', HTMLElement);
    this.dialog = required(root, '#dialog-overlay', HTMLElement);
    this.dialogKicker = required(root, '#dialog-kicker', HTMLElement);
    this.dialogTitle = required(root, '#dialog-title', HTMLElement);
    this.dialogText = required(root, '#dialog-text', HTMLElement);
    this.dialogChoices = required(root, '#dialog-choices', HTMLElement);
    this.arcade = new Arcade(required(root,'#activity-overlay',HTMLElement), open => {
      events.modalChange(open || this.isModalOpen);
      if(!open && !this.isModalOpen) this.canvas.focus();
    });
    for(const id of ['#start-games','#menu-games']) {
      const button = required(root,id,HTMLButtonElement);
      button.addEventListener('click',()=>this.arcade.training(button));
    }
    this.menu = required(root, '#menu-overlay', HTMLElement);
    this.meters = Object.fromEntries(
      ['energy', 'hunger', 'hype', 'bladder', 'alcohol', 'highness'].map((id) => [id, required(root, `[data-meter="${id}"]`, HTMLElement)]),
    );

    this.menuButton.addEventListener('click', events.menu);
    this.actionButton.addEventListener('click', events.action);
    required(root, '#start-3d', HTMLButtonElement).addEventListener('click', events.start);
    required(root, '#start-reset', HTMLButtonElement).addEventListener('click', events.reset);
    required(root, '#menu-resume', HTMLButtonElement).addEventListener('click', () => this.hideMenu());
    required(root, '#menu-reset', HTMLButtonElement).addEventListener('click', events.reset);
    required(root, '#dialog-close', HTMLButtonElement).addEventListener('click', () => this.hideDialog());
    for (const id of ['#minimap', '#start-map', '#open-map', '#map-close']) {
      required(root, id, HTMLElement).addEventListener('click', () => this.toggleMap());
    }
    this.minimap.addEventListener('keydown', event => {
      if (['Enter', 'Space'].includes(event.code)) {
        event.preventDefault();
        event.stopPropagation();
        this.toggleMap();
      }
    });
    this.mapCard.addEventListener('click', event => {
      if (event.target === this.mapCard && this.mapOpen) this.toggleMap();
    });
    required(root, '#map-go', HTMLButtonElement).addEventListener('click', () => {
      this.toggleMap();
      events.walk();
    });
    required(root, '#go-instead', HTMLButtonElement).addEventListener('click', events.walk);
    for (const id of ['#open-bag', '#bag-close']) {
      required(root, id, HTMLButtonElement).addEventListener('click', () => this.toggleBag());
    }
    this.bag.addEventListener('click', e => { if (e.target === this.bag) this.toggleBag(); });
    window.addEventListener('keydown', event => {
      if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.code === 'KeyB' && (this.bagOpen || !this.isModalOpen)) this.toggleBag();
      if (event.code === 'KeyM' && (this.mapOpen || !this.cover.hidden && this.dialog.hidden && !this.arcade.openNow)) {
        event.stopImmediatePropagation();
        this.toggleMap();
      }
    });
    window.addEventListener('resize', () => {
      if (this.mapOpen) this.events.refreshMap();
    });
    required(root, '#cycle-action', HTMLButtonElement).addEventListener('click', events.cycle);
    required(root, '#face-objective', HTMLButtonElement).addEventListener('click', events.face);
    const quality = required(root, '#quality', HTMLSelectElement);
    quality.value = new URLSearchParams(location.search).get('quality') || 'auto';
    quality.addEventListener('change', () => {
      const url = new URL(location.href);
      if (quality.value === 'auto') url.searchParams.delete('quality');
      else url.searchParams.set('quality', quality.value);
      location.replace(url.href);
    });
    this.renderInventory();
  }

  get isModalOpen(): boolean {
    return this.mapOpen || this.bagOpen || !this.dialog.hidden || this.arcade.openNow || !this.menu.hidden || !this.cover.hidden;
  }

  private get mapOpen(): boolean { return this.mapCard.classList.contains('expanded'); }
  get bagOpen(): boolean { return !this.bag.hidden; }

  toggleBag(): void {
    if(document.body.dataset.trip==='true')return;
    this.bag.hidden = !this.bag.hidden;
    this.events.modalChange(this.isModalOpen);
    (this.bagOpen ? required(this.bag, '#bag-close', HTMLButtonElement) : this.canvas).focus();
  }

  toggleMap(): void {
    if(document.body.dataset.trip==='true')return;
    if (!this.mapOpen && this.cover.hidden && this.isModalOpen) return;
    this.mapCard.classList.toggle('expanded');
    this.mapCard.setAttribute('role', this.mapOpen ? 'dialog' : 'complementary');
    this.mapCard.setAttribute('aria-modal', String(this.mapOpen));
    this.minimap.setAttribute('aria-label', this.mapOpen ? 'Platzplan schließen' : 'Platzplan vergrößern');
    this.events.modalChange(this.isModalOpen);
    this.events.refreshMap();
    if (this.mapOpen) required(this.mapCard, '#map-close', HTMLButtonElement).focus();
    else if (!this.cover.hidden) required(this.cover, '#start-map', HTMLButtonElement).focus();
    else this.canvas.focus();
  }

  // Keep the focus inside the visible layer, including nested reset prompts.
  syncLayers(): void {
    const active = [this.dialog, document.getElementById('activity-overlay')!, this.bag,
      this.menu, ...(this.mapOpen ? [this.mapCard] : []), this.cover].find(layer => !layer.hidden);
    for (const layer of [this.hud, this.mapCard, this.cover, this.menu, this.bag, this.canvas]) {
      layer.inert = !!active && active !== layer;
    }
  }

  handleEscape(): boolean {
    if (this.arcade.openNow) { this.arcade.close(); return true; }
    if (!this.dialog.hidden) { if (!this.hud.hidden) this.hideDialog(); return true; }
    if (this.bagOpen) { this.toggleBag(); return true; }
    if (this.mapOpen) { this.toggleMap(); return true; }
    if (!this.menu.hidden) { this.hideMenu(); return true; }
    return false;
  }

  showStart(hasSave: boolean): void {
    this.startCopy.textContent = hasSave
      ? 'Weiter mit „' + this.objectiveTitle.textContent + '“'
      : '100 Euro, drei Tage und eine Musikbox. Erst zum Markt, dann an den See.';
    required(this.cover, '#start-3d span', HTMLElement).textContent = hasSave ? 'Weiterspielen' : 'Wochenende starten';
    required(this.hud, '.touch-help', HTMLElement).hidden = hasSave;
    required(this.cover, '#start-reset', HTMLButtonElement).hidden = !hasSave;
    this.cover.hidden = false;
    this.events.modalChange(true);
    required(this.cover, '#start-3d', HTMLButtonElement).focus({preventScroll:true});
  }

  hideStart(): void {
    this.cover.hidden = true;
    window.setTimeout(() => { required(this.hud, '.touch-help', HTMLElement).hidden = true; }, 5400);
    this.events.modalChange(this.isModalOpen);
    this.canvas.focus();
  }

  updateHud(w: Weekend, progress: ThirdPersonProgress, objective: QuestObjective): void {
    this.arcade.records=progress.activityResults;
    const mapKey = progress.metFriends.join(',');
    if (this.terrain.dataset.friends !== mapKey) {
      this.drawTerrain(progress);
      this.terrain.dataset.friends = mapKey;
    }
    if (this.objective?.id !== objective.id) {
      this.objective = objective;
      this.live.textContent = objective.title;
      this.renderActions();
    }
    this.objectiveKicker.textContent = objective.kicker;
    required(this.mapCard, '#map-title', HTMLElement).textContent = objective.title;
    this.objectiveTitle.textContent = objective.title;
    if (!this.mapOpen) this.objectiveText.textContent = objective.text;
    this.clock.textContent = stamp(w.now);
    this.condition.textContent = stamp(w.now)+' · '+condition(w)+' · '+euro(w.cash);
    for(const [id,meter] of Object.entries(this.meters)){
      const value=id==='highness'?w.high:w[id as 'energy'|'bladder'|'hunger'|'alcohol'|'hype'];
      setMeter(meter,value,Math.round(value)+' %',id!=='energy');
      if(id==='hype')meter.dataset.warning='false';
    }
    const warning=w.bladder>=85?'Dringend zum WC':w.bladder>=50?'WC suchen':w.hunger>=75?'Hunger':w.energy<=25?'Erschöpft':'';
    const rest=quiet(w.now)||(untilRest(w.now)<=20?'Ruhe in '+untilRest(w.now)+' min':'');
    const status=required(this.hud,'#week-status',HTMLElement);
    status.dataset.urgent=String(!!warning);
    status.textContent=[stamp(w.now),rest,warning||('Blicke '+Math.round(w.attention)+' · '+w.warnings.length+'/3 ⚑')].filter(Boolean).join('  ·  ');
    required(this.hud,'#open-bag',HTMLElement).classList.toggle('warning',!!warning);
    this.renderInventoryCounts(w);
    if(prelude(w))this.objectiveKicker.textContent=stamp(w.now)+(w.phase==='drive'?' · ANFAHRT':' · EINKAUF');
    document.documentElement.dataset.gateOpen = progress.questIndex >= 3 && !quiet(w.now) ? 'true' : 'false';
  }

  setInteraction(interaction: ThirdPersonInteraction | { id: string; label: string } | null, count = 0): void {
    this.interaction = interaction;
    this.choiceCount = count;
    this.renderActions();
  }

  setWalking(active: boolean): void {
    if (active === this.walking) return;
    this.walking = active;
    this.renderActions();
  }

  private renderActions(): void {
    const target = this.objective?.targetId;
    const nearby = this.interaction;
    const ready = nearby && nearby.id === target;
    required(this.hud, '#cycle-action', HTMLButtonElement).hidden = this.walking || this.choiceCount < 2;
    required(this.hud, '#go-instead', HTMLButtonElement).hidden = this.walking || !nearby || !target || !!ready;
    this.actionButton.hidden = !this.walking && !nearby && !target;
    this.actionButton.classList.toggle('walking', this.walking);
    this.interactionLabel.textContent = this.walking ? 'Anhalten' : nearby?.label ?? 'Zum Ziel laufen';
    required(this.actionButton, '#action-icon', HTMLElement).innerHTML = icon(this.walking ? 'stop' : nearby ? 'arrow' : 'route');
    required(this.hud, '#face-objective', HTMLButtonElement).hidden = !target;
  }

  showToast(message: string, tone: 'good' | 'warn' | 'neutral' = 'neutral'): void {
    window.clearTimeout(this.toastTimer);
    this.toast.textContent = message;
    this.toast.dataset.tone = tone;
    this.toast.classList.add('visible');
    this.live.textContent = message;
    this.toastTimer = window.setTimeout(() => this.toast.classList.remove('visible'), 3200);
  }

  showDialogue(kicker: string, title: string, text: string, choices: DialogueChoice[]): void {
    this.dialog.classList.remove('market','challenge','phone-view');
    this.dialog.querySelector('.insert')?.remove();
    this.dialog.scrollTop=0;
    this.dialogText.removeAttribute('data-over');
    this.dialogTitle.parentElement!.scrollTop=0;
    this.dialogKicker.textContent = kicker;
    this.dialogTitle.textContent = title;
    this.dialogText.textContent = text;
    this.dialogChoices.replaceChildren();
    for (const choice of choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `dialog-choice ${choice.tone ?? 'neutral'}`;
      const strong = document.createElement('strong');
      strong.textContent = choice.label;
      button.append(strong);
      if (choice.detail) {
        const small = document.createElement('small');
        small.textContent = choice.detail;
        button.append(small);
      }
      button.addEventListener('click', () => choice.action(), { once: true });
      this.dialogChoices.append(button);
    }
    this.dialog.hidden = false;
    this.events.modalChange(true);
    this.dialogChoices.querySelector<HTMLButtonElement>('button')?.focus({preventScroll:true});
  }

  hideDialog(): void {
    this.dialog.hidden = true;
    this.events.modalChange(this.isModalOpen);
    if (!this.menu.hidden) required(this.menu,'#menu-resume',HTMLButtonElement).focus();
    else if (!this.cover.hidden) required(this.cover,'#start-3d',HTMLButtonElement).focus();
    else this.canvas.focus();
  }

  showMenu(): void {
    this.menu.hidden = false;
    this.events.modalChange(true);
    window.setTimeout(() => required(this.menu, '#menu-resume', HTMLButtonElement).focus(), 0);
  }

  hideMenu(): void {
    this.menu.hidden = true;
    this.events.modalChange(this.isModalOpen);
    this.canvas.focus();
  }

  showActivity(id:string,best:number,onFinished:(round:Round)=>string|void,tournament=false):void {
    this.arcade.open(id as GameId,best,onFinished,tournament);
  }

  updateMinimap(player: { x: number; z: number }, yaw: number, target: Point2 | null, route: Point2[], reachable: boolean): void {
    const next = route[0] ?? target;
    const dx = next ? next.x - player.x : 0;
    const dz = next ? next.z - player.z : 0;
    let distance = Math.hypot(dx,dz);
    for(let i=1;i<route.length;i++) distance+=Math.hypot(route[i].x-route[i-1].x,route[i].z-route[i-1].z);
    const arrow = this.bearing;
    arrow.style.transform = 'rotate(' + (Math.atan2(dx,-dz) + yaw) + 'rad)';
    arrow.hidden = !target || reachable;
    this.objectiveDistance.textContent = !target ? 'Freie Tour' : reachable ? 'Am Ziel' : distance.toFixed(1).replace('.', ',') + ' m';
    const context = this.minimapContext;
    const expanded = this.mapOpen;
    if (expanded) {
      this.objectiveText.textContent = reachable && this.cover.hidden
        ? 'Du bist am Ziel. Schließe die Karte, um die Aktion auszuführen.'
        : this.objective?.text ?? '';
      required(this.mapCard, '#map-go', HTMLButtonElement).hidden = !this.cover.hidden || !target || reachable;
      this.mapCard.classList.toggle('no-target', !target);
    }
    const scale=this.minimap.width/(expanded ? (this.minimap.clientWidth<500 ? 345 : 450) : 240);
    const map = (point: PlanPoint) => ({ x: point.x / 2600 * this.minimap.width, y: point.y / 1800 * this.minimap.height });
    context.drawImage(this.terrain,0,0);
    if(expanded) {
      context.save();
      context.textAlign='center';
      context.textBaseline='middle';
      const size=this.minimap.clientWidth<540?29:21;
      for(const {point,text,water} of MAP_LABELS) {
        const pos=map(point);
        context.font=(water?'italic 600 ':'bold ')+size+'px DM Sans, sans-serif';
        context.lineJoin='round';
        context.strokeStyle=water?'#1e6381':'#19382c';
        context.fillStyle=water?'#cff2f6':'#fff9e6';
        context.lineWidth=6;
        context.strokeText(text,pos.x,pos.y);
        context.fillText(text,pos.x,pos.y);
      }
      context.restore();
    }
    const gate=map(GATE);
    context.fillStyle=document.documentElement.dataset.gateOpen==='true'?'#65f0ba':'#f7734d';
    context.fillRect(gate.x-10,gate.y-3,20,6);
    context.lineWidth = 1.25*scale;
    if (document.documentElement.dataset.gateOpen === 'true') {
      for (const point of THIRD_PERSON_INTERACTIONS) {
        if (point.kind !== 'minigame') continue;
        const pos = map(point);
        const won=this.arcade.records[point.id]?.completed;
        context.fillStyle=won?'#ffdc76':'#73eed4';
        context.strokeStyle='#104340';
        context.beginPath();
        context.arc(pos.x,pos.y,(won?4:3)*scale,0,Math.PI*2);
        context.fill();
        context.stroke();
        if(won){
          context.beginPath();
          context.moveTo(pos.x-2.7*scale,pos.y);context.lineTo(pos.x-.6*scale,pos.y+2*scale);
          context.lineTo(pos.x+2.7*scale,pos.y-2.1*scale);context.stroke();
        }
      }
    }
    this.drawRoute(context, map, player, yaw, target, route);
  }

  private drawTerrain(progress:ThirdPersonProgress): void {
    this.terrain.width = this.minimap.width;
    this.terrain.height = this.minimap.height;
    const context = this.terrain.getContext('2d')!;
    const width = this.minimap.width;
    const height = this.minimap.height;
    context.clearRect(0, 0, width, height);
    context.fillStyle = '#476644';
    context.fillRect(0, 0, width, height);
    const map = (point: PlanPoint): { x: number; y: number } => ({ x: point.x / 2600 * width, y: point.y / 1800 * height });

    for (const polygon of AERIAL_SITE_POLYGONS) {
      context.beginPath();
      polygon.points.forEach((point, index) => {
        const next = map(point);
        if (index === 0) context.moveTo(next.x, next.y);
        else context.lineTo(next.x, next.y);
      });
      context.closePath();
      context.fillStyle='#'+polygon.fill.toString(16).padStart(6,'0');
      context.fill();
    }
    for (const polygon of AERIAL_WATER_POLYGONS) {
      context.beginPath();
      polygon.points.forEach((point, index) => {
        const next = map(point);
        if (index === 0) context.moveTo(next.x, next.y);
        else context.lineTo(next.x, next.y);
      });
      context.closePath();
      context.fillStyle = '#2c7187';
      context.fill();
    }
    context.lineCap = 'round';
    context.lineJoin='round';
    for (const road of ROUTES) {
      context.beginPath();
      for(const point of road.points) {
        const next=map(point);
        context.lineTo(next.x,next.y);
      }
      context.strokeStyle=road.surface==='asphalt'?'#646e75':road.surface==='sand'?'#f4d89b':'#f4e3ba';
      context.lineWidth=Math.max(2,road.width/2600*width);
      context.stroke();
    }
    for (const plot of PITCHES) {
      const pos=map(plot.center);
      context.fillStyle='#739356';
      context.fillRect(pos.x-11,pos.y-7,22,14);
    }
    for (const [id,o] of Object.entries(CAMP_OBJECTS)) {
      if(o.width<18 && o.height<18) continue;
      const pos=map(o);
      const w=o.width/2600*width, h=o.height/1800*height;
      context.fillStyle=id.includes('tree')||id.includes('hedge')?'#30573d':
        id.includes('tent')?'#b55931':id.includes('camper')?'#f3edda':'#8c5440';
      if(id.includes('tree')){
        context.beginPath();context.arc(pos.x+w/2,pos.y+h/2,w/2,0,Math.PI*2);context.fill();
      }else context.fillRect(pos.x,pos.y,w,h);
    }
    for (const fence of AERIAL_FENCE_SEGMENTS) {
      const a=map(fence.a), b=map(fence.b);
      context.strokeStyle=fence.id.startsWith('driveway')?'#f7d190':'#4b4330';context.lineWidth=2;
      context.beginPath();context.moveTo(a.x,a.y);context.lineTo(b.x,b.y);context.stroke();
    }
    context.fillStyle = 'rgba(255,255,255,.72)';
    const met = new Set<string>(progress.metFriends);
    for (const [id,npc] of Object.entries(NPC_PLACEMENTS)) {
      const point = map(met.has(id) ? FIRE_CIRCLE[id] ?? npc : npc);
      context.beginPath();
      context.arc(point.x, point.y, 3.2, 0, Math.PI * 2);
      context.fill();
    }

  }

  private drawRoute(context:CanvasRenderingContext2D, map:(p:PlanPoint) => PlanPoint, player:{x:number; z:number}, yaw:number, target:Point2|null, route:Point2[]): void {
    const scale=this.minimap.width/(this.minimap.closest('.expanded')?440:280);
    const origin = map(worldToPlan(player));
    if (target) {
      const point = map(worldToPlan(target));
      context.save();
      context.setLineDash([3*scale,3*scale]);
      context.strokeStyle = '#fff39a';
      context.shadowColor='#362106';context.shadowBlur=4;
      context.lineWidth = 1.6*scale;
      context.beginPath();
      context.moveTo(origin.x,origin.y);
      for (const step of route) {
        const pos=map(worldToPlan(step));
        context.lineTo(pos.x,pos.y);
      }
      context.lineTo(point.x,point.y);
      context.stroke();
      context.restore();
      context.fillStyle = '#ffcd53';
      context.strokeStyle = '#563916';
      context.beginPath();
      context.arc(point.x,point.y,7*scale,0,Math.PI*2);
      context.fill();
      context.stroke();
      context.strokeStyle = '#ffdc73';
      context.lineWidth = 2.5*scale;
      context.beginPath();
      context.arc(point.x, point.y, 6*scale, 0, Math.PI * 2);
      context.stroke();
    }

    const playerPoint = origin;
    context.save();
    context.translate(playerPoint.x, playerPoint.y);
    context.rotate(-yaw);
    context.scale(scale,scale);
    context.strokeStyle = '#073448';
    context.lineWidth = 3;
    context.fillStyle = '#fffefa';
    context.beginPath();
    context.moveTo(0, -6);
    context.lineTo(4.3, 4.5);
    context.lineTo(-4.3, 4.5);
    context.closePath();
    context.stroke();
    context.fill();
    context.restore();
  }

  showWebGlFailure(message: string): void {
    this.cover.hidden = true;
    this.hud.hidden = true;
    this.mapCard.hidden = true;
    required(this.dialog, '#dialog-close', HTMLButtonElement).hidden = true;
    this.showDialogue('TECHNISCHER HINWEIS', '3D braucht WebGL 2', 'Öffne das Spiel in einem aktuellen Browser mit eingeschalteter Grafikbeschleunigung. ' + (message.includes('verloren') ? message : ''), [
      { label: 'Mit reduzierter Grafik neu laden', tone: 'primary', action: () => {
        const url = new URL(location.href);
        url.searchParams.set('quality', 'low');
        location.href = url.href;
        location.reload();
      } },
    ]);
  }

  private renderInventory(): void {
    this.inventory.replaceChildren();
    stock.forEach(([label,,description],i)=>{
      const button=document.createElement('button');
      button.dataset.item=String(i);
      button.innerHTML='<span>·</span><span>'+label+'<small>'+description+'</small></span><b></b>';
      button.onclick=()=>this.events.useItem(String(i));
      this.inventory.append(button);
    });
  }
  private renderInventoryCounts(w:Weekend){
    this.inventory.querySelectorAll<HTMLButtonElement>('[data-item]').forEach((button,i)=>{
      button.disabled=!w.bag[i];
      button.querySelector('b')!.textContent=w.bag[i]+'×';
    });
    this.bag.querySelector('.bag-help')!.textContent=Object.entries(w.buffs).map(([k,v])=>k+' bis '+stamp(v)).join(' · ')||'Zum Benutzen oder Prüfen antippen';
  }
}

function setMeter(root: HTMLElement, value: number, label: string, inverse = false): void {
  const normalized = Math.max(0, Math.min(100, value));
  const fill = root.querySelector<HTMLElement>('i b');
  const output = root.querySelector<HTMLElement>('strong');
  if (fill) fill.style.width = `${normalized}%`;
  if (output) output.textContent = label;
  root.dataset.warning = String(inverse ? normalized >= 72 : normalized <= 28);
}

function required<T extends Element>(root: ParentNode, selector: string, constructor: { new(...args: never[]): T }): T {
  const element = root.querySelector(selector);
  if (!(element instanceof constructor)) throw new Error(`Required UI element missing: ${selector}`);
  return element;
}
