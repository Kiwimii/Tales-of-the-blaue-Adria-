import { describe, it, expect } from 'vitest';
import { Round, goals, pins, games, THROW_SPAN, POWER_SPAN, type GameId, type Phase } from '../src/third-person/games/round';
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
  it('allows sneaking during safe windows and penalises each alarm once',()=>{
    const r=play('hedge');
    for(let i=0;i<1300&&r.phase==='walk';i++){
      if(r.beam==='safe')r.press();else r.release();
      r.tick(1/60);
    }
    expect(r.score).toBe(100);
    expect(r.phase).toBe('done');
    const caught=play('hedge');
    for(let i=0;i<3;i++){
      caught.press();advance(caught,3.55);
      expect(caught.alarms).toBe(i+1);
    }
    expect(caught.phase).toBe('done');
    expect(caught.score).toBeLessThan(58);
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
  it('deflects the ball at the pins and keeps it inside the frame',()=>{
    const r=play('maslHole');
    r.axis.x=1;advance(r,.85,25);
    for(const [x,z] of pins)expect(Math.hypot(r.ball.x-x,r.ball.z-z)).toBeGreaterThanOrEqual(.19099);
    r.axis.z=1;advance(r,4);
    expect(Math.abs(r.ball.x)).toBeLessThanOrEqual(1.12);
    expect(Math.abs(r.ball.z)).toBeLessThanOrEqual(1.02);
  });
  it('can reach every pocket by steering around bumpers',()=>{
    const r=play('maslHole');
    for(const legs of [
      [[-.91,.78],[-.99,-.29]], [[-.94,.18],[.16,.19],[.32,.68]],[[.98,-.6]]
    ]){
      for(const [x,z] of legs){
        r.target={x,z};advance(r,1);
      }
      r.target=goals[r.stage];
      resolve(r);
    }
    expect(r.phase).toBe('done');
    expect(r.score).toBeGreaterThan(90);
  });
});
