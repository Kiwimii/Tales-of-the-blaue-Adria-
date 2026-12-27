import { describe,it,expect } from 'vitest';
import { Round, games, gateDistance, type GameId, type Phase } from '../src/third-person/games/round';
import { CIRCUIT } from '../src/third-person/progression';
import { applyStationResult } from '../src/third-person/games/results';
import { GameStore } from '../src/game/state/GameStore';

function play(id:GameId,n=.33){
  const r=new Round(id,()=>n);r.press();return r;
}
function until(r:Round,phase:Phase){
  for(let n=0;n<1000&&r.phase!==phase;n++)r.tick(1/60);
  expect(r.phase).toBe(phase);
}
function memoryStore(){
  const data=new Map<string,string>();
  return new GameStore({getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)});
}
function race(){
  const r=play('flunkyball');
  r.aim(r.bottle,.46);r.press();until(r,'race');r.press();return r;
}

describe('3D stations',()=>{
  it('covers exactly the six circuit games',()=>{
    expect(Object.keys(games).sort()).toEqual(CIRCUIT.map(([id])=>id).sort());
  });
  for(const id of ['beerPong','flipCup','flunkyball'] as const){
    it(id+' requires a spatial input and never aims by waiting',()=>{
      const r=play(id), start=[r.x,r.y], phase=r.phase;
      r.tick(6);r.press();r.release();
      expect([r.x,r.y]).toEqual(start);expect(r.phase).toBe(phase);
      r.nudge(1,1);
      expect(r.x).toBeGreaterThan(start[0]);
      r.press();expect(r.phase).toBe('flight');
      const pos=[r.x,r.y];
      r.aim(0,.3);r.nudge(-1,1);r.press();
      expect([r.x,r.y]).toEqual(pos);
    });
  }
  it('keeps three independent flipped cup landings and scores off-axis error',()=>{
    const r=play('flipCup');
    for(let i=0;i<3;i++){
      const target=r.flipGoal;
      r.aim(target.x+(i===1?.26:0),target.z);r.press();until(r,'feedback');
      expect(r.hit).toBe(i!==1);
      r.tick(1.3);
    }
    expect(r.phase).toBe('done');
    expect(r.landings).toHaveLength(3);
    expect(r.score).toBeGreaterThan(58);
    expect(r.score).toBeLessThan(90);
  });
  it('distinguishes short and long gestures and cannot win by flipping straight up',()=>{
    const r=play('flipCup');
    for(let i=0;i<3;i++){
      r.aim(r.flipStart,i===0?-.51:.49);
      r.press();until(r,'feedback');
      expect(r.message).toMatch(i===0?/Schwung/:/kurz/);
      r.tick(1.3);
    }
    expect(r.score).toBeLessThan(58);
  });
  it('plays both lanes in wind with direct and bank shots',()=>{
    for(const n of [.12,.8]){
      const r=play('beerPong',n);
      for(let i=0;i<3;i++){
        r.aim(r.cup.x,r.cup.z);
        expect(r.aligned).toBe(i===0);
        const before=Math.abs(r.drift);
        if(i===1){r.toggleBank();expect(Math.abs(r.drift)).toBeLessThan(before);}
        r.aim(r.cup.x-r.drift,r.cup.z);r.press();
        expect(r.hit).toBe(true);
        until(r,'feedback');r.tick(1.32);
      }
      expect(new Set(r.cups).size).toBe(3);
      expect(r.score).toBeGreaterThan(94);
    }
  });
  it('must fit entirely in the rim, including diagonal shots',()=>{
    const r=play('beerPong');r.aim(r.cup.x+.08,r.cup.z+.08);r.press();
    expect(r.hit).toBe(false);
  });
  it('requires both throw axes and ends after three misses',()=>{
    const r=play('flunkyball');
    for(let n=0;n<3;n++){
      r.aim(n===0?0:r.bottle,n===0?.3:1.55);r.press();r.tick(1.2);
    }
    expect(r.phase).toBe('done');expect(r.score).toBe(0);
  });
  it('cannot beat the slalom by standing still or teleport between lanes',()=>{
    const r=race();r.aim(1,0);r.tick(.01);
    expect(r.runner).toBeLessThan(.04);
    r.tick(7);expect(r.phase).toBe('done');expect(r.score).toBeLessThan(58);
  });
  for(const fps of [20,60,120]){
    it('can steer through all three beach gates at '+fps+' fps',()=>{
      const r=race();
      for(let i=0;i<fps*7&&r.phase==='sprint';i++){
        r.aim(r.gates[r.passed.length]??0,0);r.tick(1/fps);
      }
      expect(r.passed).toHaveLength(gateDistance.length);
      expect(r.score).toBe(100);expect(r.phase).toBe('done');
    });
    it('empties the bladder by aiming at each patch and avoiding both guards at '+fps+' fps',()=>{
      const store=memoryStore(),r=play('hedge'),guards=new Set<string>(),spots=new Set<number>();
      for(let i=0;i<fps*26&&r.phase==='relieve';i++){
        if(r.beam==='safe'){spots.add(r.spot);r.aim(r.spot,0);r.press();}
        else {r.release();guards.add(r.guard);}
        r.tick(1/fps);
      }
      expect(guards).toEqual(new Set(['Olli','Gundula']));
      expect(spots.size).toBe(3);
      expect(r.relieved).toBe(1);expect(r.score).toBeGreaterThanOrEqual(86);
      applyStationResult(store,r);
      expect(store.snapshot().needs.bladder).toBe(0);
      expect(store.snapshot().flags.hedgeCleanGetaway).toBe(true);
    });
    it('follows all three draws and persists their effect at '+fps+' fps',()=>{
      const r=play('maslHole'),store=memoryStore();
      for(let i=0;i<3;i++){
        r.press();
        for(let j=0;j<fps*4&&r.phase==='draw';j++){
          r.aim(r.holeX,r.holeY);r.tick(1/fps);
        }
        expect(r.phase).toBe('feedback');r.tick(1.24);
      }
      expect(r.score).toBe(100);
      expect(store.snapshot().needs.highness).toBe(0);
      applyStationResult(store,r);
      expect(store.snapshot().needs.highness).toBe(42);
      expect(store.snapshot().flags.maslHoleMastered).toBe(true);
    });
  }
  it('will not fill the hedge objective by waiting or holding in the wrong place',()=>{
    const r=play('hedge');r.press();r.tick(1.2);expect(r.relieved).toBe(0);
    r.aim(r.spot,0);r.tick(.35);r.cancelHold();const v=r.relieved;r.tick(1.6);
    expect(r.relieved).toBe(v);expect(r.beam).toBe('danger');
    r.press();expect(r.caught).toBe(true);
  });
  it('either guard catches the player even on a long frame',()=>{
    for(const name of ['Olli','Gundula']){
      const store=memoryStore(),before=store.snapshot().needs.bladder;
      const r=play('hedge');if(name==='Gundula')r.tick(4.05);
      r.aim(r.spot,0);r.press();r.tick(10);
      expect(r.caught).toBe(true);expect(r.message).toContain(name);
      expect(r.score).toBeLessThan(58);applyStationResult(store,r);
      expect(store.snapshot().needs.bladder).toBeGreaterThan(0);
      expect(store.snapshot().needs.bladder).toBeLessThan(before);
    }
  });
  it('requires tracking at Masl and cancels without spending a draw',()=>{
    const r=play('maslHole');r.press();r.tick(.3);r.cancelHold();
    const p=r.drawn;r.tick(8);expect(r.drawn).toBe(p);expect(r.scores).toEqual([]);
    r.aim(.31,.18);r.press();until(r,'feedback');
    expect(r.message).toContain('Husten');expect(r.scores).toEqual([0]);
  });
  it('different replies change the next topic and the outcome at the lake stage',()=>{
    const playDuel=(rank:number)=>{
      const r=play('ronnyBattle');const topics=[];
      for(let i=0;i<3;i++){
        expect(r.phase).toBe('answer');topics.push(r.duel.topic);
        r.press(-1);r.tick(18);expect(r.phase).toBe('answer');
        r.press(r.duel.order.indexOf(rank));expect(r.phase).toBe('feedback');
        r.tick(20);expect(r.phase).toBe('feedback');r.press();
      }
      expect(r.phase).toBe('done');return {r,topics};
    };
    const win=playDuel(0),loss=playDuel(2);
    expect(win.r.score).toBe(100);expect(loss.r.score).toBeLessThan(58);
    expect(win.topics[1]).not.toBe(loss.topics[1]);
  });
});
