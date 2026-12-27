import { describe, expect, it } from 'vitest';
import { ARRIVAL_QUEST, REUNION_IDS, CIRCUIT, finishCircuit, circuitScore, completeCampfire, completeQuestInteraction, createDefaultProgress, currentObjective, meetFriend, normalizeProgress, recordActivity } from '../src/third-person/progression';
import { THIRD_PERSON_INTERACTIONS } from '../src/third-person/content';
import { flightPoint, throwResult } from '../src/third-person/pong';

describe('weekend circuit', () => {
  function arrive() {
    const p = createDefaultProgress();
    for (const q of ARRIVAL_QUEST) completeQuestInteraction(p,q.id);
    for (const id of REUNION_IDS) meetFriend(p,id);
    completeCampfire(p);
    return p;
  }
  it('keeps free exploration available for earlier 3D saves', () => {
    const p = normalizeProgress({...arrive(), circuit:undefined});
    expect(currentObjective(p).targetId).toBeNull();
    expect(p.circuit).toBe('off');
    expect(finishCircuit(p)).toBe(false);
  });

  it('recognises all six games in any order and awards the ending once', () => {
    const p = arrive();
    const available = THIRD_PERSON_INTERACTIONS.filter(t=>t.kind==='minigame').map(t=>t.id);
    expect(CIRCUIT.map(([id])=>id).sort()).toEqual(available.sort());
    recordActivity(p,'flunkyball',100);
    p.circuit='active';
    for (const id of available.filter(id=>id!=='flunkyball')) recordActivity(p,id,58);
    expect(circuitScore(p)).toBe(390);
    expect(currentObjective(p).id).toBe('circuit-finish');
    expect(finishCircuit(p)).toBe(true);
    expect(finishCircuit(p)).toBe(false);
    expect(currentObjective(normalizeProgress(p)).id).toBe('free-roam');
  });

  it('cannot skip a station, lose a best score or end early', () => {
    const p=arrive();
    p.circuit='active';
    for (const [id] of CIRCUIT) recordActivity(p,id,id==='beerPong'?57:88);
    recordActivity(p,'flipCup',12);
    expect(circuitScore(p)).toBe(497);
    expect(currentObjective(normalizeProgress(p)).targetId).toBe('beerPong');
    expect(finishCircuit(p)).toBe(false);
  });

  it('scores the ball at the rim and checks clearance in both dimensions', () => {
    const a=flightPoint(.5,.5,0),b=flightPoint(.5,.5,.37),c=flightPoint(.5,.5,.74);
    expect(b.y).toBeGreaterThan(a.y);
    expect(c.y).toBeCloseTo(1.055);
    expect(c.z).toBeCloseTo(-.84);
    expect(throwResult(.5,.5).score).toBe(100);
    expect(throwResult(.6,.6).hit).toBe(true);
    expect(throwResult(.62,.62).score).toBeLessThan(58);
    expect(throwResult(.5,0).hit).toBe(false);
  });
});
