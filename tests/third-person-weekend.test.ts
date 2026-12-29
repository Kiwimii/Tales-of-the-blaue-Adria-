import { describe,it,expect } from 'vitest';
import { GameStore } from '../src/game/state/GameStore';
import { migrate,penalty,stock,toilet } from '../src/third-person/weekend';
import { advance,castVotes,cartTotal,checkout,consume,deal,goal,opens,programme,quiet,register,score,sleepUntilMorning,standings,teams,titles,verdict,vote,warn,weekend } from '../src/third-person/weekend';
import {createDefaultProgress,currentObjective,normalizeProgress} from '../src/third-person/progression';

describe('Freitag bis Sonntag',()=>{
  it('continues a pre-weekend camp with completed quests and old records',()=>{
    const p=normalizeProgress({...createDefaultProgress(),questIndex:9,campfireComplete:true,
      metFriends:['andre','rene','danny','gregor','lars'],activityResults:{beerPong:{attempts:5,best:94,completed:true}}});
    const old=new GameStore({getItem:()=>null,setItem:()=>{},removeItem:()=>{}}).snapshot();
    old.inventory={wasser:3,bier:1};old.money=12;
    p.weekend=migrate(p,old);
    expect(currentObjective(p).targetId).toBe('campfire');
    expect(p.weekend.paid).toBe(true);
    expect(p.weekend.cash).toBe(1200);
    expect(p.weekend.bag[3]).toBe(3);
    expect(normalizeProgress(p).activityResults.beerPong.best).toBe(94);
  });
  it('applies needs, expires food and uses the cooler',()=>{
    expect(stock).toHaveLength(20);
    const w=weekend();w.bag[1]=1;w.bag[6]=1;w.bag[12]=1;w.expiry=w.now+30;
    w.high=40;w.bladder=80;w.hunger=68;
    consume(w,1);expect(w.alcohol).toBe(22);expect(w.hype).toBeGreaterThan(18);
    expect(penalty(w)).toBeGreaterThan(8);
    toilet(w);expect(w.bladder).toBe(0);
    advance(w,60);expect(w.hunger).toBeGreaterThan(68);expect(w.high).toBeLessThan(40);
    expect(w.bag[6]).toBe(1);advance(w,1440);expect(w.bag[6]).toBe(0);
  });
  it('reserves the pitch fee, charges the cart once and persists the gift',()=>{
    const w=weekend();w.phase='shop';
    for(const i of [0,3,7,6,10,12,16,2])w.cart[i]=1;
    expect(cartTotal(w)).toBe(6400);
    w.cart[1]++;expect(checkout(w)).toBe(false);expect(w.cash).toBe(10000);
    w.cart[1]--;expect(checkout(w)).toBe(true);expect(checkout(w)).toBe(false);
    w.phase='camp';w.now=777;
    expect(register(w,'gift')).toBe(true);
    expect(w.flags.outside).toBe(false);
    const saved=normalizeProgress(JSON.parse(JSON.stringify({...createDefaultProgress(),weekend:w}))).weekend!;
    expect(saved.cash).toBe(1100);expect(saved.bag[0]).toBe(0);
    expect(register(saved,'gift')).toBe(false);expect(saved.respect).toBe(w.respect);
    expect(register(saved,'list')).toBe(false);
  });
  it('lets walkers enter but waits with the car',()=>{
    const w=weekend();w.phase='camp';w.now=777;
    register(w,'list');expect(w.flags.outside).toBe(true);
    advance(w,900-w.now);expect(w.flags.outside).toBe(false);expect(w.cash).toBe(7500);
  });
  it.each([[779,''],[780,'Mittagsruhe'],[899,'Mittagsruhe'],[900,''],[1379,''],[1380,'Nachtruhe'],[1859,'Nachtruhe'],[1860,'']] as const)('checks minute %d',(m,label)=>{
    expect(quiet(m)).toBe(label);expect(quiet(m+1440)).toBe(label);expect(quiet(opens(m))).toBe('');
  });
  it('expires coffee without changing alcohol and processes sleep through midnight',()=>{
    const w=weekend();w.alcohol=33;w.bag[4]++;w.phase='night1';w.now=1375;
    consume(w,4);expect(w.alcohol).toBe(33);expect(w.buffs.Kaffee).toBe(1465);
    w.energy=5;sleepUntilMorning(w);
    expect(w.now).toBe(1860);expect(w.buffs).toEqual({});expect(w.energy).toBeGreaterThan(60);
    expect(w.log.some(s=>s.includes('Nachtruhe'))).toBe(true);
  });
  it.each([true,false])('prevents duplicate incidents and resolves last appeal %s',repair=>{
    const w=weekend();w.phase='camp';w.flags.help=true;
    for(const id of ['a','a','a','b','c'])warn(w,id,'Lärm');
    expect(w.warnings).toHaveLength(3);verdict(w,repair);
    expect(w.phase).toBe(repair?'camp':'ban');
  });
  it.each([0,2])('plays with and without the million, no change to cash (role %d)',holder=>{
    const w=weekend();const b=deal(holder);w.ballot=b;b.asked=[1,2,3];b.allies=[3,4];b.planted=true;
    vote(w,2);if(b.runoff.length)vote(w,b.runoff[0]);
    expect(b.accused).toBeGreaterThanOrEqual(0);expect(w.cash).toBe(10000);
    expect(castVotes([[0,0,9],[7,0,0]],[40,40],[0,1,2],2)).toEqual([2,2,0]);
  });
  it('allows an alcohol-free win and never scores twice',()=>{
    const w=weekend();w.phase='sport';w.partner=1;
    for(let i=0;i<7;i++){
      w.now=1440+programme[i][2];score(w,100,i,()=>.5);score(w,1,i);
    }
    expect(w.results.length).toBe(7);expect(standings(w)[0].total).toBe(70);
    expect(w.alcohol).toBe(0);expect(teams(w)).toHaveLength(4);
    w.phase='won';expect(titles(w)).toContain('Olympiasieger');
  });
  it('uses wins then final place to break ties',()=>{
    const w=weekend();w.phase='sport';
    for(let i=0;i<7;i++)score(w,0);
    const rows=[[10,8,6],[8,6,10],[6,10,8]];
    w.results.forEach((r,i)=>{r.points=rows[i-4]??[0,0,0]});
    expect(standings(w)[0].i).toBe(1);
    w.results[3].points=[10,5,0];w.results[2].points=[0,5,0];
    expect(standings(w)[0].i).toBe(0);
  });
  it('marks missed windows and routes to the ceremony even after seven losses',()=>{
    const w=weekend();w.phase='sport';w.now=2100;advance(w,660);
    expect(w.results.every(r=>r.missed&&!r.points[0])).toBe(true);
    expect(goal(w,currentObjective(createDefaultProgress())).title).toBe('Siegerehrung');
  });
});
