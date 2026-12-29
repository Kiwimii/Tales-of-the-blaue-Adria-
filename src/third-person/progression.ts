import {goal, type Weekend} from './weekend';
import { SITE_ID } from './sitePlan';
export const THIRD_PERSON_PROGRESS_KEY = 'tales-blaue-adria-third-person-progress-v1';

export const REUNION_IDS = ['andre', 'rene', 'lars', 'danny', 'gregor'] as const;
export type ReunionId = (typeof REUNION_IDS)[number];

export interface QuestObjective {
  id: string;
  targetId: string | null;
  kicker: string;
  title: string;
  text: string;
}

export interface ActivityResult {
  attempts: number;
  best: number;
  completed: boolean;
}

export interface ThirdPersonProgress {
  version: 1;
  siteId?: string;
  weekend?: Weekend;
  questIndex: number;
  completedInteractions: string[];
  metFriends: ReunionId[];
  campfireComplete: boolean;
  circuit: 'off' | 'active' | 'finished';
  activityResults: Record<string, ActivityResult>;
  player: { x: number; z: number; yaw: number } | null;
  updatedAt: number;
}

export const ARRIVAL_QUEST: readonly QuestObjective[] = [
  {
    id: 'trunk', targetId: 'trunk', kicker: 'ANKUNFT · 1/9', title: 'Kofferraum öffnen',
    text: 'Geh zum blauen Wagen auf dem Parkplatz.',
  },
  {
    id: 'reservationBoard', targetId: 'reservationBoard', kicker: 'ANKUNFT · 2/9', title: 'Reservierung finden',
    text: 'Prüfe die Reservierung am Schwarzen Brett vor der Rezeption.',
  },
  {
    id: 'gundula', targetId: 'gundula', kicker: 'ANKUNFT · 3/9', title: 'Mit Gundula und Olli reden',
    text: 'Sprich mit Gundula und Olli. Danach kann sich die Schranke widerwillig öffnen.',
  },
  {
    id: 'taucherplatz', targetId: 'taucherplatz', kicker: 'ANKUNFT · 4/9', title: 'Zum Taucherplatz',
    text: 'Durch die Schranke, dann rechts auf den Rundweg. Der Taucherplatz liegt am Strandtor.',
  },
  {
    id: 'powerBox', targetId: 'powerBox', kicker: 'ANKUNFT · 5/9', title: 'Strom anschließen',
    text: 'Verbinde den Stromkasten neben dem Zeltplatz.',
  },
  {
    id: 'drinks', targetId: 'drinks', kicker: 'ANKUNFT · 6/9', title: 'Getränke ausladen',
    text: 'Lade die Getränkekisten aus dem Wagen.',
  },
  {
    id: 'tents', targetId: 'tents', kicker: 'ANKUNFT · 7/9', title: 'Zelte aufbauen',
    text: 'Nimm die Zeltsäcke aus dem Wagen.',
  },
  {
    id: 'cable', targetId: 'cable', kicker: 'ANKUNFT · 8/9', title: 'Kabel verlegen',
    text: 'Platziere die Kabeltrommel zwischen Wagen und Stromkasten.',
  },
  {
    id: 'firstBeer', targetId: 'firstBeer', kicker: 'ANKUNFT · 9/9', title: 'Gemeinsam anstoßen',
    text: 'Stoßt am Zeltkreis an. Wasser zählt auch.',
  },
] as const;

export function createDefaultProgress(now = Date.now()): ThirdPersonProgress {
  return {
    version: 1,
    siteId: SITE_ID,
    questIndex: 0,
    completedInteractions: [],
    metFriends: [],
    campfireComplete: false,
    circuit: 'off',
    activityResults: {},
    player: null,
    updatedAt: now,
  };
}

export function loadProgress(storage: Pick<Storage, 'getItem'>, now = Date.now()): ThirdPersonProgress {
  try {
    const raw = storage.getItem(THIRD_PERSON_PROGRESS_KEY);
    if (!raw) return createDefaultProgress(now);
    return normalizeProgress(JSON.parse(raw), now);
  } catch {
    return createDefaultProgress(now);
  }
}

export function normalizeProgress(value: unknown, now = Date.now()): ThirdPersonProgress {
  const input = value && typeof value === 'object' ? value as Partial<ThirdPersonProgress> : {};
  const completedInteractions = Array.isArray(input.completedInteractions)
    ? [...new Set(input.completedInteractions.filter((entry): entry is string => typeof entry === 'string'))]
    : [];
  const metFriends = Array.isArray(input.metFriends)
    ? [...new Set(input.metFriends.filter((entry): entry is ReunionId => REUNION_IDS.includes(entry as ReunionId)))]
    : [];
  const player = input.siteId === SITE_ID && validPlayer(input.player) ? { x: input.player.x, z: input.player.z, yaw: input.player.yaw } : null;
  const activityResults: Record<string, ActivityResult> = {};
  if (input.activityResults && typeof input.activityResults === 'object') {
    for (const [id, raw] of Object.entries(input.activityResults)) {
      if (!raw || typeof raw !== 'object') continue;
      const result = raw as Partial<ActivityResult>;
      activityResults[id] = {
        attempts: clampInteger(result.attempts, 0, 999),
        best: clampNumber(result.best, 0, 100),
        completed: Boolean(result.completed),
      };
    }
  }
  return {
    version: 1,
    siteId: SITE_ID,
    ...(input.weekend?.version===1 && Array.isArray(input.weekend.bag) && Array.isArray(input.weekend.results) && Number.isFinite(input.weekend.now) ? {weekend:input.weekend}:{}),
    questIndex: clampInteger(input.questIndex, 0, ARRIVAL_QUEST.length),
    completedInteractions,
    metFriends,
    campfireComplete: Boolean(input.campfireComplete),
    circuit: input.campfireComplete && (input.circuit === 'active' || input.circuit === 'finished') ? input.circuit : 'off',
    activityResults,
    player,
    updatedAt: Number.isFinite(input.updatedAt) ? Number(input.updatedAt) : now,
  };
}

export function saveProgress(storage: Pick<Storage, 'setItem'>, progress: ThirdPersonProgress, now = Date.now()): void {
  progress.updatedAt = now;
  storage.setItem(THIRD_PERSON_PROGRESS_KEY, JSON.stringify(progress));
}

export const CIRCUIT = [
  ['flipCup','Flip Cup am Zeltkreis'], ['hedge','In die Hecke brunsen'],
  ['ronnyBattle','Frustduell gegen Ronny'], ['beerPong','Beer Pong auf der großen Zeltwiese'],
  ['maslHole','Komm ans Loch bei Masl'], ['flunkyball','Flunkyball am Strand'],
] as const;

export function circuitScore(progress: ThirdPersonProgress): number {
  return CIRCUIT.reduce((total,[id]) => total + (progress.activityResults[id]?.best ?? 0), 0);
}

export function finishCircuit(progress: ThirdPersonProgress): boolean {
  if (!progress.campfireComplete || progress.circuit !== 'active' || !CIRCUIT.every(([id]) => progress.activityResults[id]?.completed)) return false;
  progress.circuit = 'finished';
  return true;
}

export function currentObjective(progress: ThirdPersonProgress): QuestObjective {
  const base=baseObjective(progress);
  return progress.weekend?goal(progress.weekend,base):base;
}
function baseObjective(progress:ThirdPersonProgress):QuestObjective{
  const arrival = ARRIVAL_QUEST[progress.questIndex];
  if (arrival) return arrival;

  const missing = REUNION_IDS.find((id) => !progress.metFriends.includes(id));
  if (missing) {
    const number = progress.metFriends.length + 1;
    return {
      id: `meet-${missing}`,
      targetId: missing,
      kicker: `WIEDERSEHEN · ${number}/${REUNION_IDS.length}`,
      title: `Finde ${friendName(missing)}`,
      text: 'Lade die Freunde zum Lagerfeuer ein.',
    };
  }

  if (!progress.campfireComplete) {
    return {
      id: 'campfire', targetId: 'campfire', kicker: 'WIEDERSEHEN · FINALE', title: 'Alle ans Feuer',
      text: 'Trefft euch an der Feuerstelle im Zeltkreis und gründet das aktive Team.',
    };
  }

  if (progress.circuit === 'active') {
    const remaining = CIRCUIT.filter(([id]) => !progress.activityResults[id]?.completed);
    const next = remaining[0];
    const kicker = 'PLATZRUNDE · ' + (CIRCUIT.length - remaining.length) + '/' + CIRCUIT.length;
    return next
      ? {id:'play-' + next[0], targetId:next[0], kicker, title:next[1], text:'Schaffe mindestens 58 Punkte an jeder Station. Die Reihenfolge bestimmst du.'}
      : {id:'circuit-finish', targetId:'campfire', kicker, title:'Zurück ans Lagerfeuer', text:'Alle sechs Stationen geschafft. Am Feuer wartet die Siegerehrung.'};
  }
  if (progress.circuit === 'finished') {
    return {id:'free-roam', targetId:null, kicker:'PLATZRUNDE · 6/6', title:'Meister der Blauen Adria', text:'Deine Bestwerte ergeben ' + circuitScore(progress) + ' von 600 Punkten. Du kannst jede Station erneut spielen.'};
  }
  return {
    id: 'free-roam', targetId: null, kicker: 'FREIES WOCHENENDE', title: 'Die Blaue Adria gehört euch',
    text: 'Erkunde den See oder starte am Lagerfeuer die Platzrunde mit sechs Stationen.',
  };
}

export function completeQuestInteraction(progress: ThirdPersonProgress, interactionId: string): boolean {
  const objective = ARRIVAL_QUEST[progress.questIndex];
  if (!objective || objective.id !== interactionId) return false;
  if (!progress.completedInteractions.includes(interactionId)) progress.completedInteractions.push(interactionId);
  progress.questIndex += 1;
  return true;
}

export function meetFriend(progress: ThirdPersonProgress, id: string): boolean {
  if (!REUNION_IDS.includes(id as ReunionId) || progress.metFriends.includes(id as ReunionId)) return false;
  progress.metFriends.push(id as ReunionId);
  return true;
}

export function completeCampfire(progress: ThirdPersonProgress): boolean {
  if (progress.metFriends.length < REUNION_IDS.length || progress.campfireComplete) return false;
  progress.campfireComplete = true;
  return true;
}

export function recordActivity(progress: ThirdPersonProgress, id: string, score: number): ActivityResult {
  const previous = progress.activityResults[id] ?? { attempts: 0, best: 0, completed: false };
  const next = {
    attempts: previous.attempts + 1,
    best: Math.max(previous.best, clampNumber(score, 0, 100)),
    completed: previous.completed || score >= 58,
  };
  progress.activityResults[id] = next;
  return next;
}

export function isGateOpen(progress: ThirdPersonProgress): boolean {
  return progress.questIndex > ARRIVAL_QUEST.findIndex((objective) => objective.id === 'gundula');
}

export function friendName(id: ReunionId): string {
  return ({ andre: 'André', rene: 'René', lars: 'Lars', danny: 'Danny', gregor: 'Gregor' })[id];
}

function validPlayer(value: ThirdPersonProgress['player'] | undefined): value is NonNullable<ThirdPersonProgress['player']> {
  return Boolean(value && Number.isFinite(value.x) && Number.isFinite(value.z) && Number.isFinite(value.yaw));
}

function clampInteger(value: unknown, min: number, max: number): number {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? Math.max(min, Math.min(max, Math.floor(numeric))) : min;
}

function clampNumber(value: unknown, min: number, max: number): number {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? Math.max(min, Math.min(max, numeric)) : min;
}
