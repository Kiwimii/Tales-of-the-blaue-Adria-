import {
  ARRIVAL_STORY_PLACEMENTS,
  LANDMARK_PLACEMENTS,
  NPC_PLACEMENTS,
  type PlanPoint,
} from './sitePlan';
import { RELATIONSHIP_CHARACTERS } from '../game/content';


export type ThirdPersonInteractionKind = 'story' | 'service' | 'minigame' | 'landmark';

export interface ThirdPersonInteraction extends PlanPoint {
  id: string;
  label: string;
  kind: ThirdPersonInteractionKind;
  radius: number;
  requiresGate?: boolean;
}

export interface ThirdPersonCharacter extends PlanPoint {
  id: string;
  name: string;
  role: string;
  dialogue: string;
  shirt: number;
  trousers: number;
  skin: number;
  hair: number;
}

const supplemental = [
  { id: 'olli', name: 'Olli', role: 'Platzwart', dialogue: 'Ich höre die Box schon, bevor ihr auf Verbinden drückt.', color: '#54836a' },
  { id: 'susi', name: 'Susi', role: 'Becherstrategin', dialogue: 'Ein guter Wurf ist noch keine Persönlichkeit. Aber er hilft beim Einstieg.', color: '#c45f79' },
  { id: 'jule', name: 'Jule', role: 'Strandläuferin', dialogue: 'Erst Wasser, dann Heldengeschichte. Die Reihenfolge ist nicht verhandelbar.', color: '#3d8c82' },
  { id: 'kira', name: 'Kira', role: 'Nachtfotografin', dialogue: 'Das Licht hier ist besser als die Gespräche. Noch.', color: '#4e4b82' },
];

const source = [
  ...RELATIONSHIP_CHARACTERS.map((character) => ({
    id: character.id,
    name: character.name,
    role: character.nickname,
    dialogue: character.line,
    color: character.color,
  })),
  ...supplemental,
];

export const THIRD_PERSON_CHARACTERS: ThirdPersonCharacter[] = source.flatMap((character, index) => {
  const point = NPC_PLACEMENTS[character.id];
  if (!point) return [];
  return [{
    ...character,
    ...point,
    shirt: parseColor(character.color, 0x557f70),
    trousers: [0x263849, 0x38343d, 0x293f39][index % 3],
    skin: [0xe2a478, 0xd79b70, 0xc98c63, 0xe8b58b][index % 4],
    hair: [0x39291f, 0x5c3825, 0x222326, 0x6d5844][index % 4],
  }];
});

export const THIRD_PERSON_CHARACTER_BY_ID = Object.fromEntries(
  THIRD_PERSON_CHARACTERS.map((character) => [character.id, character]),
) as Record<string, ThirdPersonCharacter>;

export const THIRD_PERSON_INTERACTIONS: ThirdPersonInteraction[] = [
  point('trunk', 'Kofferraum öffnen', 'story', ARRIVAL_STORY_PLACEMENTS.trunk, 30),
  point('reservationBoard', 'Liste prüfen', 'story', ARRIVAL_STORY_PLACEMENTS.reservationBoard, 29),
  point('gundula', 'Mit Gundula und Olli reden', 'story', ARRIVAL_STORY_PLACEMENTS.gundula, 32),
  point('taucherplatz', 'Wagen abstellen', 'story', ARRIVAL_STORY_PLACEMENTS.taucherplatz, 33, true),
  point('powerBox', 'Stromkasten verbinden', 'story', ARRIVAL_STORY_PLACEMENTS.powerBox, 30, true),
  point('drinks', 'Getränke ausladen', 'story', ARRIVAL_STORY_PLACEMENTS.drinks, 26, true),
  point('tents', 'Zeltsäcke ausladen', 'story', ARRIVAL_STORY_PLACEMENTS.tents, 26, true),
  point('cable', 'Kabeltrommel platzieren', 'story', ARRIVAL_STORY_PLACEMENTS.cable, 26, true),
  point('firstBeer', 'Gemeinsam anstoßen', 'story', ARRIVAL_STORY_PLACEMENTS.firstBeer, 26, true),
  point('homeTent', 'Im eigenen Zelt ruhen', 'service', LANDMARK_PLACEMENTS.homeTent, 27, true),
  point('sanitary', 'Sanitärgebäude', 'service', LANDMARK_PLACEMENTS.sanitary, 29, true),
  point('hedge', 'In die Hecke brunsen', 'minigame', LANDMARK_PLACEMENTS.hedge, 34, true),
  point('campfire', 'Feuerstelle und Team', 'landmark', LANDMARK_PLACEMENTS.campfire, 33, true),
  point('noticeBoard', 'Schwarzes Brett', 'landmark', LANDMARK_PLACEMENTS['notice-board'], 29),
  point('flipCup', 'Flip Cup am Zeltkreis', 'minigame', LANDMARK_PLACEMENTS.flipCup, 32, true),
  point('beerPong', 'Beer Pong auf der großen Zeltwiese', 'minigame', LANDMARK_PLACEMENTS.beerPong, 33, true),
  point('flunkyball', 'Flunkyball am Strand', 'minigame', LANDMARK_PLACEMENTS.flunkyball, 36, true),
  point('maslHole', 'Masls „Komm ans Loch“', 'minigame', NPC_PLACEMENTS.masl, 33, true),
  point('ronnyBattle', 'Frustduell gegen Ronny', 'minigame', NPC_PLACEMENTS.ronny, 31, true),
];

function parseColor(value: string, fallback: number): number {
  const normalized = value.startsWith('#') ? value.slice(1) : value;
  const parsed = Number.parseInt(normalized, 16);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function point(
  id: string,
  label: string,
  kind: ThirdPersonInteractionKind,
  position: PlanPoint,
  radius: number,
  requiresGate = false,
): ThirdPersonInteraction {
  return { id, label, kind, ...position, radius, requiresGate };
}
