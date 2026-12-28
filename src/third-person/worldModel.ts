import {
  AERIAL_FENCE_SEGMENTS,
  AERIAL_WATER_POLYGONS,
  ARRIVAL_CAR_POSITION,
  GATE, GATE_WIDTH,
  FRIEND_CAMP_CENTER,
  OBJECT_PLACEMENTS,
  TAUCHER_CAR_POSITION,
  type Placement,
  type PlanPoint,
} from './sitePlan';
import { colliderFromCenter, type AabbCollider, type MovementBounds } from './collision';


export const WORLD_SCALE = 0.04;
export const PLAN_CENTER = { x: 1300, y: 900 } as const;
export const WORLD_BOUNDS: MovementBounds = {
  minX: (0 - PLAN_CENTER.x) * WORLD_SCALE,
  maxX: (2600 - PLAN_CENTER.x) * WORLD_SCALE,
  minZ: (0 - PLAN_CENTER.y) * WORLD_SCALE,
  maxZ: (1800 - PLAN_CENTER.y) * WORLD_SCALE,
};

export function planToWorld(point: PlanPoint): { x: number; z: number } {
  return {
    x: (point.x - PLAN_CENTER.x) * WORLD_SCALE,
    z: (point.y - PLAN_CENTER.y) * WORLD_SCALE,
  };
}

export function worldToPlan(point: { x: number; z: number }): PlanPoint {
  return {
    x: point.x / WORLD_SCALE + PLAN_CENTER.x,
    y: point.z / WORLD_SCALE + PLAN_CENTER.y,
  };
}

export const CAMP_OBJECTS = OBJECT_PLACEMENTS;

// Keep the circle in metres so its radius does not depend on map scale.
const fire = planToWorld(FRIEND_CAMP_CENTER);
export const FIRE_CIRCLE = Object.fromEntries(
  ['andre','rene','lars','danny','gregor'].map((id,i)=>{
    const angle=(i+.5)*2*Math.PI/5;
    return [id, worldToPlan({x:fire.x+Math.sin(angle)*1.02, z:fire.z+Math.cos(angle)*1.02})];
  }),
) as Record<string,PlanPoint>;

export function createStaticColliders(): AabbCollider[] {
  const objects = Object.entries(CAMP_OBJECTS).flatMap(([id, placement]) => {
    if (!placement.width || !placement.height || isDecorative(id)) return [];
    const footprint = objectFootprint(id, placement);
    const center = planToWorld({
      x: placement.x + placement.width / 2,
      y: placement.y + placement.height / 2,
    });
    return [colliderFromCenter(
      `object:${id}`,
      center.x,
      center.z,
      footprint.width * WORLD_SCALE,
      footprint.depth * WORLD_SCALE,
      footprint.height,
      footprint.height > 0.8,
    )];
  });

  const fences = AERIAL_FENCE_SEGMENTS.map(({id,a,b}) => {
    const start=planToWorld(a), end=planToWorld(b);
    return {
      ...colliderFromCenter('fence:'+id,(start.x+end.x)/2,(start.z+end.z)/2,
        Math.abs(end.x-start.x)+.12,Math.abs(end.z-start.z)+.12,1.15),
      vertices:[start,end], thickness:.06,
    };
  });

  // Preserve coves and peninsulas. A bounding box is only the broad phase.
  const water = AERIAL_WATER_POLYGONS.map(({id,points}) => {
    const vertices=points.map(planToWorld);
    const xs=vertices.map(p=>p.x), zs=vertices.map(p=>p.z);
    return {id:'water:'+id, vertices, minX:Math.min(...xs), maxX:Math.max(...xs),
      minZ:Math.min(...zs), maxZ:Math.max(...zs), height:0, cameraBlocking:false};
  });

  const cars = [
    ['arrival', ARRIVAL_CAR_POSITION, 0.92, 1.85],
    ['taucher', TAUCHER_CAR_POSITION, 1.85, 0.92],
  ] as const;
  const carColliders = cars.map(([id, point, width, depth]) => {
    const center = planToWorld(point);
    return colliderFromCenter(`car:${id}`, center.x, center.z, width, depth, 1.25);
  });

  return [...objects, ...fences, ...water, ...carColliders];
}

export function createGateCollider(): AabbCollider {
  const center = planToWorld(GATE);
  return colliderFromCenter('story:arrival-gate', center.x, center.z, GATE_WIDTH * WORLD_SCALE, .18, 1.35);
}

export function distanceInWorld(a: PlanPoint, b: { x: number; z: number }): number {
  const world = planToWorld(a);
  return Math.hypot(world.x - b.x, world.z - b.z);
}

function objectFootprint(id: string, placement: Placement): { width: number; depth: number; height: number } {
  const width = placement.width ?? 30;
  const depth = placement.height ?? 30;
  if (id.includes('tree')) return {width:5,depth:5,height:2.6};
  if (id.includes('lantern') || id.includes('sign')) return {width:4,depth:4,height:1.25};
  if (id.includes('hedge')) return {width,depth:Math.max(depth,12),height:.8};
  if (id.includes('tent')) return {width:width*.67,depth:depth*.64,height:1.35};
  if (id.includes('camper')) return { width: width * 0.9, depth: depth * 0.82, height: 1.75 };
  if (id.includes('rock')) return { width: width * 0.7, depth: depth * 0.7, height: 0.7 };
  if (id.includes('bench') || id.includes('table')) return { width: width * 0.82, depth: depth * 0.82, height: 0.72 };
  if (id.includes('dock')) return { width: width * 0.95, depth: depth * 0.75, height: 0.25 };
  return { width: width, depth: depth, height: isBuilding(id) ? 2.2 : 1.1 };
}

function isBuilding(id: string): boolean {
  return ['hotel-', 'reception', 'sanitary', 'clubhouse', 'party', 'lifeguard', 'kiosk', 'workshop', 'wood-shed', 'shelter', 'stage'].some((part) => id.includes(part));
}

function isDecorative(id: string): boolean {
  return id.includes('flowerbed') || id.includes('fence') || id === 'north-fence';
}
