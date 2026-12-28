import { moveCircle, circleIntersectsAabb, type AabbCollider, type Point2 } from './collision';
import { WORLD_BOUNDS as bounds, WORLD_SCALE } from './worldModel';

export const PLAYER_RADIUS = .27;
const step = WORLD_SCALE * 5;
const columns = Math.round((bounds.maxX-bounds.minX) / step);
const rows = Math.round((bounds.maxZ-bounds.minZ) / step);

export function interactionRange(radius?:number):number {
  return radius === undefined ? 1.25 : Math.max(.92, radius * WORLD_SCALE);
}

function point(index: number): Point2 {
  return {x:bounds.minX+(index%columns+.5)*step, z:bounds.minZ+(Math.floor(index/columns)+.5)*step};
}

function indexOf(p: Point2): number {
  return Math.floor((p.z-bounds.minZ)/step)*columns + Math.floor((p.x-bounds.minX)/step);
}

const distance = (a:Point2,b:Point2) => Math.hypot(a.x-b.x,a.z-b.z);
const solid = -2, unseen = -1;

// Reverse search from every walkable interaction position. Build the distance
// field once per objective so walking off the route never requires a new search.
export class CampNavigation {
  private readonly field = new Int32Array(columns * rows);
  private readonly queue = new Int32Array(columns * rows);
  private readonly blocked = new Uint8Array(columns * rows);
  private target: Point2 | null = null;
  private range = 0;
  private gateClosed = false;

  constructor(private readonly obstacles: AabbCollider[], private readonly gate: AabbCollider) {
    // Rasterize each collider only inside its local bounding box.
    const pad=PLAYER_RADIUS+.025;
    for(let i=0;i<this.field.length;i++){
      const p=point(i);
      if(p.x<bounds.minX+pad || p.x>bounds.maxX-pad ||
         p.z<bounds.minZ+pad || p.z>bounds.maxZ-pad) this.blocked[i]=1;
    }
    for(const c of obstacles) {
      const left=Math.max(0,Math.floor((c.minX-pad-bounds.minX)/step));
      const right=Math.min(columns-1,Math.floor((c.maxX+pad-bounds.minX)/step));
      const top=Math.max(0,Math.floor((c.minZ-pad-bounds.minZ)/step));
      const bottom=Math.min(rows-1,Math.floor((c.maxZ+pad-bounds.minZ)/step));
      for(let y=top;y<=bottom;y++) for(let x=left;x<=right;x++){
        const i=y*columns+x;
        if(circleIntersectsAabb(point(i),pad,c)) this.blocked[i]=1;
      }
    }
  }

  setTarget(target:Point2|null, range:number, closed:boolean):void {
    this.target=target;
    this.range=range;
    this.gateClosed=closed;
    if (!target) return;
    let end=0;
    for(let i=0;i<this.field.length;i++) {
      const p=point(i);
      if(this.blocked[i] || (closed && circleIntersectsAabb(p,PLAYER_RADIUS+.012,this.gate))) {
        this.field[i]=solid;
      } else if (distance(p,target) < range-.045) {
        this.field[i]=i;
        this.queue[end++]=i;
      } else this.field[i]=unseen;
    }
    const offsets = [1,-1,columns,-columns];
    for(let cursor=0;cursor<end;cursor++){
      const i=this.queue[cursor];
      for(const offset of offsets){
        const next=i+offset;
        if(this.field[next]!==unseen) continue;
        this.field[next]=i;
        this.queue[end++]=next;
      }
    }
  }

  // Shortcut through open areas only if the whole player fits, including at corners.
  private clear(a:Point2,b:Point2):boolean {
    const n=Math.ceil(distance(a,b)/.06);
    const p={x:a.x,z:a.z};
    for(let i=1;i<=n;i++){
      p.x=a.x+(b.x-a.x)*i/n;
      p.z=a.z+(b.z-a.z)*i/n;
      if(this.gateClosed && circleIntersectsAabb(p,PLAYER_RADIUS,this.gate)) return false;
      for(const c of this.obstacles) if(circleIntersectsAabb(p,PLAYER_RADIUS+.006,c)) return false;
    }
    return true;
  }

  route(from:Point2):Point2[] {
    if (!this.target || distance(from,this.target) <= this.range) return [];
    let i=indexOf(from);
    if(!(this.field[i]>=0)){
      let best=Infinity;
      const origin=i;
      for(let dx=-2;dx<=2;dx++) for(let dz=-2;dz<=2;dz++) {
        const j=origin+dx+dz*columns;
        if(!(this.field[j]>=0)) continue;
        const p=point(j), d=distance(from,p);
        if(d<best && this.clear(from,p)){ i=j;best=d; }
      }
      if(!Number.isFinite(best)) return [];
    }
    const bends:Point2[]=[];
    let dir=0;
    while(this.field[i]!==i){
      const offset=this.field[i]-i;
      if(dir && dir!==offset) bends.push(point(i));
      dir=offset;
      i=this.field[i];
    }
    bends.push(point(i));
    const route:Point2[]=[];
    let start=from;
    for(let j=0;j<bends.length;j++){
      let k=bends.length-1;
      while(k>j && !this.clear(start,bends[k])) k--;
      start=bends[k];
      route.push(start);
      j=k;
    }
    return route;
  }
}

// Follow the same waypoints as the map. Stop short of the object and leave
// the actual choice to the player. A path is discarded on any manual input.
export class GuidedWalk {
  private remaining: Point2[] = [];
  private stalled = 0;

  get active(): boolean { return this.remaining.length > 0; }

  start(route: Point2[]): void {
    this.remaining = [...route];
    this.stalled = 0;
  }

  stop(): void { this.remaining = []; }

  advance(from: Point2, metres: number, obstacles: readonly AabbCollider[]): Point2 {
    let pos = { x: from.x, z: from.z };
    while (metres > 0 && this.active) {
      const goal = this.remaining[0];
      const d = distance(pos, goal);
      if (d < .001) { this.remaining.shift(); continue; }
      // Small substeps prevent axis separation near fences at low frame rates.
      const stride = Math.min(d, metres, .025);
      const next = moveCircle(pos, {
        x: (goal.x - pos.x) * stride / d,
        z: (goal.z - pos.z) * stride / d,
      }, PLAYER_RADIUS, obstacles, bounds);
      const left = distance(next, goal);
      this.stalled = left > d - stride * .05 ? this.stalled + stride : 0;
      pos = next;
      metres -= stride;
      if (left < .001) this.remaining.shift();
      if (this.stalled > .45) this.stop();
    }
    return pos;
  }
}
