import { describe, it, expect } from 'vitest';
import { GameStore } from '../src/game/state/GameStore';
import { applyStationResult } from '../src/third-person/games/results';
import { Round, games, THROW_SPAN, POWER_SPAN, type GameId, type Phase } from '../src/third-person/games/round';
import { CIRCUIT } from '../src/third-person/progression';

function advance(r:Round,seconds:number,fps=60){
  for(let n=0;n<Math.round(fps*seconds);n++)r.tick(1/fps);
}
function until(r:Round,phase:Phase){
  for(let n=0;n<600&&r.phase!==phase;n++)r.tick(1/60);
  expect(r.phase).toBe(phase);
}
function resolve(r:Round){
  const next=r.stage===2?'done':'feedback';
  until(r,next);
  if(next==='feedback')advance(r,1.05);
}
function play(id:GameId){
  const r=new Round(id,()=>.33);
  r.press();
  return r;
}

function memoryStore(){
  const data=new Map<string,string>();
  return new GameStore({getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)});
}

describe('3D stations',()=>{
  it('covers exactly the six games that count towards the circuit',()=>{
    expect(Object.keys(games).sort()).toEqual(CIRCUIT.map(([id])=>id).sort());
  });
  for(const fps of [30,60,120]){
    it('can land three independent flips at '+fps+' fps',()=>{
      const r=play('flipCup');
      for(let i=0;i<3;i++){
        r.press();
        while(r.value<r.flipGoal)r.tick(1/fps);
        r.release();
        expect(r.phase).toBe('flight');
        r.press();
        resolve(r);
      }
      expect(r.phase).toBe('done');
      expect(r.score).toBeGreaterThanOrEqual(97);
    });
  }
  it('does not throw on pointer cancellation or accept input after the result',()=>{
    const r=play('flipCup');
    r.press();advance(r,.5);r.cancelHold();r.release();
    expect(r.value).toBe(0);
    for(let i=0;i<3;i++){r.press();advance(r,2);r.release();resolve(r);}
    expect(r.score).toBeLessThan(58);
    const scores=[...r.scores];r.press();r.tick(1);
    expect(r.scores).toEqual(scores);
  });

  it('targets three physical cup centres and permits re-aiming before a throw',()=>{
    const r=play('beerPong');
    r.press();r.retryAim();
    expect(r.phase).toBe('aim');
    for(let i=0;i<3;i++){
      const target=.5+r.cup.x/THROW_SPAN;
      while(r.aim<target) r.tick(.01);
      r.press();
      while(r.power<.5-(r.cup.z+.71)/POWER_SPAN)r.tick(.01);
      r.press();
      expect(r.hit).toBe(true);
      resolve(r);
    }
    expect(r.score).toBeGreaterThan(98);
    expect(r.scores).toHaveLength(3);
  });
  it('rejects off-axis shots even at the correct distance',()=>{
    const r=play('beerPong');
    for(let i=0;i<3;i++){r.press();r.press();expect(r.hit).toBe(false);resolve(r);}
    expect(r.score).toBeLessThan(58);
  });
  it('requires a throw, eight alternating steps and a valid response',()=>{
    const r=play('flunkyball');
    advance(r,.77);r.press();until(r,'sprint');
    r.press(1);expect(r.steps).toBe(0);
    for(let i=0;i<8;i++){advance(r,.24);r.press(i%2);}
    until(r,'stop');
    advance(r,.18);r.press();
    expect(r.phase).toBe('done');
    expect(r.score).toBeGreaterThan(95);
  });
  it('does not award a win for a false start or timeout',()=>{
    const r=play('flunkyball');
    advance(r,.77);r.press();until(r,'sprint');
    for(let i=0;i<8;i++)r.press(i%2);
    r.press();
    expect(r.phase).toBe('done');
    expect(r.score).toBeLessThan(58);
    const slow=play('flunkyball');
    advance(slow,.77);slow.press();until(slow,'done');
    expect(slow.score).toBeLessThan(58);
    const missed=play('flunkyball');
    for(let i=0;i<3;i++){missed.press();advance(missed,1.2);}
    expect(missed.phase).toBe('done');
    expect(missed.score).toBe(0);
  });
  for(const fps of [20,60,120]){
    it('empties the bladder unseen with pauses for both guards at '+fps+' fps',()=>{
      const store=memoryStore();
      const r=play('hedge');
      const guards=new Set<string>();
      for(let i=0;i<fps*26&&r.phase==='relieve';i++){
        if(r.beam==='safe')r.press();else {r.release();guards.add(r.guard);}
        r.tick(1/fps);
      }
      expect(guards).toEqual(new Set(['Olli','Gundula']));
      expect(r.relieved).toBe(1);
      expect(r.caught).toBe(false);
      expect(r.score).toBeGreaterThanOrEqual(86);
      expect(r.phase).toBe('done');
      applyStationResult(store,r);
      expect(store.snapshot().needs.bladder).toBe(0);
      expect(store.snapshot().flags.hedgeCleanGetaway).toBe(true);
    });
  }
  it('stops immediately when spotted, even if an entire inspection fits inside one frame',()=>{
    for(const name of ['Olli','Gundula']){
      const store=memoryStore(),before=store.snapshot().needs.bladder;
      const r=play('hedge');
      if(name==='Gundula')r.tick(3.9);
      r.press();r.tick(10);
      expect(r.phase).toBe('done');
      expect(r.caught).toBe(true);
      expect(r.message).toContain(name);
      expect(r.score).toBeLessThan(58);
      expect(r.relieved).toBeGreaterThan(0);
      expect(r.relieved).toBeLessThan(1);
      applyStationResult(store,r);
      expect(store.snapshot().needs.bladder).toBeGreaterThan(0);
      expect(store.snapshot().needs.bladder).toBeLessThan(before);
    }
  });
  it('keeps progress on release, stops on cancellation and catches even a short tap while watched',()=>{
    const r=play('hedge');
    r.press();advance(r,1);r.cancelHold();
    const previous=r.relieved;
    advance(r,2);
    expect(r.relieved).toBe(previous);
    expect(r.beam).toBe('danger');
    r.press();r.release();
    expect(r.caught).toBe(true);
    expect(r.phase).toBe('done');
  });
  it('replays increasingly long emote sequences, including repeated calls',()=>{
    const r=play('ronnyBattle');
    for(let i=0;i<3;i++){
      expect(r.pattern).toHaveLength(i+2);
      r.press(2);expect(r.answers).toEqual([]);
      until(r,'answer');
      for(const correct of r.pattern)r.press(correct);
      resolve(r);
    }
    expect(r.score).toBe(100);
    const wrong=play('ronnyBattle');
    for(let i=0;i<3;i++){
      until(wrong,'answer');for(const m of wrong.pattern)wrong.press((m+1)%3);resolve(wrong);
    }
    expect(wrong.score).toBe(0);
  });
  it('scores three timed draws at Masl and applies the established campaign effects',()=>{
    const store=memoryStore(), r=play('maslHole');
    expect(games.maslHole[2]).toContain('zwischen seinen kleinen Fingern');
    for(let i=0;i<3;i++){
      expect(r.phase).toBe('draw');
      r.press();
      while(r.value<r.drawGoal)r.tick(1/60);
      r.release();resolve(r);
    }
    expect(r.phase).toBe('done');
    expect(r.score).toBeGreaterThan(95);
    expect(store.snapshot().needs.highness).toBe(0);
    applyStationResult(store,r);
    expect(store.snapshot().needs.highness).toBe(42);
    expect(store.snapshot().flags.maslHoleMastered).toBe(true);
  });
  it('cancels a draw without spending the attempt and distinguishes short draws from coughing',()=>{
    const r=play('maslHole');
    r.press();advance(r,.65);r.cancelHold();r.release();
    expect(r.value).toBe(0);
    expect(r.scores).toEqual([]);
    r.press();advance(r,.18);r.release();
    expect(r.message).toContain('früh');
    resolve(r);
    for(let i=1;i<3;i++){
      r.press();until(r,'feedback');
      expect(r.message).toContain('Husten');
      r.release();resolve(r);
    }
    expect(r.phase).toBe('done');
    expect(r.scores).toEqual([0,0,0]);
    expect(r.score).toBe(0);
  });
});
