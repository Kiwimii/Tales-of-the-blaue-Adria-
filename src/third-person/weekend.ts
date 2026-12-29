import type { GameSnapshot } from '../game/types';
import type { ThirdPersonProgress, QuestObjective } from './progression';

export const stock = [
  ['Batida de Coco',12,'Ein Gastgeschenk für Gundula und Olli'],
  ['Bierkasten',16,'Sechs Flaschen zum Teilen oder Anstoßen'],
  ['Alkoholfreies Bier',12,'Sechs Flaschen, volle Olympiapunkte'],
  ['Wasser',4,'Drei Portionen, etwas Energie, Blase +10'],
  ['Kaffee',5,'90 Minuten wacher, Pegel unverändert'],
  ['Energydrink',2,'Hype +38, Blase +12'],
  ['Grillfleisch',9,'Mit Kohle grillen, Hunger −45'],
  ['Brötchen',3,'Hunger −18, mit Kaffee gemeinsam frühstücken'],
  ['Chips',2,'Hunger −10, auch zum Teilen'],
  ['Wassermelone',5,'Hunger −20 für dich, gute Laune für alle'],
  ['Grillkohle',6,'Für eine Runde am Grill'],
  ['Klopapier',3,'Rettet einen Sanitärbesuch'],
  ['Kühlbox',15,'Hält Fleisch bis Samstagabend frisch'],
  ['Sonnencreme',5,'Vier Stunden Sonnenschutz'],
  ['Ohrstöpsel',3,'Mehr Erholung in beiden Nächten'],
  ['Taschenlampe',7,'Zelt im Dunkeln reparieren, leichter zu sehen'],
  ['Müllsäcke',3,'Sonntags 30 Minuten schneller fertig'],
  ['Ersatzheringe',4,'Reparatur bei Wind'],
  ['Campingstuhl',10,'Doppelte Erholung bei Pausen'],
  ['Panzerband',5,'Drei Reparaturen pro Rolle'],
] as const;
export const aisles=['Getränke','Grill & Snacks','Camping','Ausrüstung','Kasse'];
export const shelves=[[0,1,2,3,4,5],[6,7,8,9,10],[11,12,13,14,15],[16,17,18,19]];
export const fee=2500;
export const euro=(n:number)=>(n/100).toFixed(2).replace('.',',')+' €';
export const clip=(n:number)=>Math.max(0,Math.min(100,n));
export const time=(m:number)=>[Math.floor(m/60)%24,m%60].map(n=>String(n).padStart(2,'0')).join(':');
export const stamp=(m:number)=>(['Fr','Sa','So'][Math.floor(m/1440)]??'So')+' '+time(m);
export function quiet(m:number) {
  const t=m%1440;
  return t>=1380||t<420?'Nachtruhe':t>=780&&t<900?'Mittagsruhe':'';
}
export function opens(m:number) {
  const t=m%1440;
  return quiet(m)?m-t+(t<420?420:t<900?900:1860):m;
}
export function untilRest(m:number) {
  const t=m%1440;
  return quiet(m)?0:(t<780?780:1380)-t;
}
export const field=['Du','Ronny','Susi','Jule','René','Lars','André','Masl'];
export const programme=[
  ['Winterspiele','Bierkasten-Curling',675,725,'beerPong'],
  ['Winterspiele','Tisch-Skispringen',725,780,'flipCup'],
  ['Sommerspiele','Beer Pong',900,990,'beerPong'],
  ['Sommerspiele','Flunkyball',990,1080,'flunkyball'],
  ['Paralympische Spiele','Synchron-Zeltaufbau',1140,1200,'homeTent'],
  ['Paralympische Spiele','Stille Post XXL',1200,1260,'campfire'],
  ['Finale','Adria-Zehnkampf',1260,1320,'beerPong']
] as const;
export type Phase='home'|'drive'|'cart'|'shop'|'pack'|'camp'|'secret'|'night1'|'morning'|'sport'|'ceremony'|'night2'|'sunday'|'depart'|'won'|'ban';
export const prelude=(w:Weekend)=>['home','drive','cart','shop','pack'].includes(w.phase);
export const finished=(w:Weekend)=>w.phase==='won'||w.phase==='ban';
export const table=['Du','Ronny','André','René','Lars','Masl'];
export type Ballot={holder:number;witnesses:number[][];asked:number[];allies:number[];votes:number[];runoff:number[];accused:number;planted:boolean;won:boolean};
export type Result={raw:number[];points:number[];rank:number;missed:boolean};
export function weekend(){
  return {
    version:1 as const,phase:'home' as Phase,now:540,cash:10000,paid:false,
    cart:stock.map(()=>0),bag:stock.map(()=>0),expiry:0,
    alcohol:0,high:0,bladder:12,hunger:14,hype:18,energy:92,
    buffs:{} as Record<string,number>,flags:{} as Record<string,boolean>,
    friends:{} as Record<string,number>,respect:45,attention:0,
    warnings:[] as string[],incidents:[] as string[],visits:0,sleep:0,
    log:['André · Bringt bitte selbst Verpflegung mit.','Manni · Ich hab alles organisiert.','René · Was genau?','Manni · Musikbox.'],
    photos:[] as string[],ballot:null as Ballot|null,results:[] as Result[],partner:0,beer:false,
    last:'',chores:0,debt:0,detour:'',run:[] as number[],runStart:0
  };
}
export type Weekend=ReturnType<typeof weekend>;
export function migrate(p:ThirdPersonProgress,old:GameSnapshot){
  const w=weekend();
  w.phase=p.campfireComplete?'secret':'camp';
  w.paid=p.questIndex>=3;
  w.now=Math.max(p.campfireComplete?1140:w.paid?900:660,Math.min(1310,old.minutes));
  w.cash=Math.max(w.paid?0:fee,Math.round(old.money*100));
  w.friends={...old.relationships};
  w.energy=clip(old.needs.energy);
  w.alcohol=clip(old.needs.alcohol);
  w.high=clip(old.needs.highness);
  w.bladder=clip(old.needs.bladder);
  const items:Record<string,number>={bier:1,wasser:3,kaffee:4,wuerste:6,chips:8,klopapier:11};
  for(const [key,i] of Object.entries(items)) w.bag[i]=old.inventory[key]??0;
  w.expiry=1350;
  note(w,'Fortgesetzt am See. Deine Platzrunde und Bestwerte bleiben erhalten.');
  return w;
}
export function note(w:Weekend,msg:string){
  w.last=msg;
  w.log.push(stamp(w.now)+' · '+msg);
}
export function bond(w:Weekend,id:string,n:number){w.friends[id]=clip((w.friends[id]??40)+n)}
export function cartTotal(w:Weekend){return w.cart.reduce((sum,n,i)=>sum+n*stock[i][1]*100,0)}
export function supply(w:Weekend,i:number,n=1){
  w.bag[i]+=n*({1:6,2:6,3:3,19:3}[i]??1);
  if(i===6) w.expiry=w.now+720;
}
export function checkout(w:Weekend){
  const cost=cartTotal(w);
  if(w.phase!=='shop'||cost+fee>w.cash)return false;
  w.cash-=cost;
  w.cart.forEach((n,i)=>{if(n)supply(w,i,n)});
  w.phase='pack';
  advance(w,10);
  note(w,'Einkauf für '+euro(cost)+'. Die Platzgebühr ist reserviert.');
  return true;
}
export function register(w:Weekend,method:'gift'|'list'|'ronny'|'andre'){
  if(w.paid||w.cash<fee||method==='gift'&&!w.bag[0])return false;
  if(method==='gift'){w.bag[0]--;w.flags.gift=true}
  const good=method==='gift'?24:method==='ronny'?-12:6;
  w.respect=clip(w.respect+good);
  bond(w,'gundula',good);bond(w,'olli',good);
  if(method==='andre')bond(w,'andre',12);
  if(method==='ronny'){w.attention=45;bond(w,'ronny',8)}
  w.paid=true;w.cash-=fee;
  advance(w,registrationTime[method]);
  note(w,(method==='gift'?'Gundula stellt die Batida unter den Tresen. Olli findet sofort den Schlüssel.':method==='ronny'?'Ronny hat „geschäftlich“ angekreuzt. Olli merkt sich dein Gesicht.':'Gundula hakt die Reservierung ab.')+
    (quiet(w.now)?' Auto bleibt bis '+time(opens(w.now))+' draußen. Zu Fuß geht’s weiter.':' Schranke frei.'));
  w.flags.outside=!!quiet(w.now);
  return true;
}
export const registrationTime={gift:2,list:12,ronny:18,andre:7};
export const penalty=(w:Weekend)=>Math.round(w.alcohol*.15+w.high*.12+(w.bladder>=85?8:0)+(w.hunger>=75?5:0)+(w.energy<25&&!w.buffs.Kaffee?6:0));
export const condition=(w:Weekend)=>['nüchtern','angeheitert','betrunken','stark betrunken','absturzgefährdet','betreut'][[10,30,55,75,90,100].findIndex(x=>w.alcohol<=x)];
export function warn(w:Weekend,id:string,cause:string){
  if(w.incidents.includes(id)||finished(w))return;
  w.incidents.push(id);w.warnings.push(cause);
  w.attention=100;w.respect=clip(w.respect-14);
  note(w,'Verwarnung '+w.warnings.length+' · '+cause+(w.warnings.length>=3?' · Letzte Aussprache!':' · Ansehen −14'));
  if(w.warnings.length>=3)w.flags.hearing=true;
}
export function verdict(w:Weekend,repair:boolean){
  if(!w.flags.hearing)return;
  w.flags.hearing=false;
  if(repair&&!w.flags.pardon&&(w.respect>=20||w.flags.help||w.flags.gift||(w.friends.rene??0)>=55)){
    w.flags.pardon=true;w.attention=10;advance(w,35);
    note(w,'Olli nimmt die Entschuldigung an. Noch ein Verstoß und ihr packt.');
  }else{w.phase='ban';note(w,'Hausverbot an der Blauen Adria. Zuletzt: '+w.warnings.at(-1))}
}
export function advance(w:Weekend,minutes:number,sleep=false){
  if(finished(w))return;
  // Absolute minutes. Process boundaries even when sleeping or travelling.
  for(let n=0;n<minutes;n++){
    w.now++;
    w.hunger=clip(w.hunger+(sleep?2:w.high>10?8:5)/60);
    w.bladder=clip(w.bladder+(sleep?1.5:3)/60);
    w.energy=clip(w.energy+(sleep?(w.bag[14]?11:9)-(w.flags.loose?4:0):w.buffs.Kaffee?0:w.hunger>75?-6:-3)/60);
    w.hype=clip(w.hype-8/60);
    w.alcohol=clip(w.alcohol-9/60);w.high=clip(w.high-14/60);
    w.attention=clip(w.attention-.45);
    for(const [key,end] of Object.entries(w.buffs))if(w.now>=end)delete w.buffs[key];
    if(w.bag[6]&&w.now>=w.expiry+(w.bag[12]?1440:0)){w.bag[6]=0;note(w,'Gregor · Das Fleisch winkt schon. Ich hab’s entsorgt.')}
    if(w.now%1440===765||w.now%1440===1365)note(w,'Olli · Noch 15 Minuten bis zur Ruhe.');
    if(w.now===775&&!w.paid)note(w,'André · Fünf Minuten bis die Schranke runtergeht!');
    if(w.now===1140)note(w,'Masl · Alle mit Koffer zum Feuer. Auch die ohne.');
    if(w.now===2070)note(w,'Lars · Mannschaften eintragen. Anpfiff um elf!');
    if(w.now===2460&&!w.buffs.Sonnencreme){w.energy=clip(w.energy-7);note(w,'Sonnenbrand. Jule bietet dir einen Schattenplatz an.')}
    if(w.now%1440===900||w.now%1440===420)note(w,'Die Ruhezeit endet. Wege und Wettkämpfe sind wieder frei.');
    if(w.now%1440===780||w.now%1440===1380)note(w,quiet(w.now)+' · Musik aus, Autos bleiben stehen.');
    if(w.flags.outside&&!quiet(w.now)){w.flags.outside=false;note(w,'Olli · Der Wagen darf jetzt rein.')}
    if(w.phase==='sport')while(w.results.length<7&&w.now>=1440+programme[w.results.length][3])score(w,null);
  }
}
export function consume(w:Weekend,i:number){
  if(!w.bag[i]||![1,2,3,4,5,6,7,8,9,13].includes(i)||i===6&&!w.bag[10])return false;
  w.bag[i]--;
  switch(i){
    case 1:w.alcohol=clip(w.alcohol+22);w.bladder=clip(w.bladder+18);break;
    case 2:w.bladder=clip(w.bladder+16);break;
    case 3:w.energy=clip(w.energy+4);w.bladder=clip(w.bladder+10);break;
    case 4:w.buffs.Kaffee=w.now+90;w.bladder=clip(w.bladder+8);break;
    case 5:w.hype=clip(w.hype+38);w.bladder=clip(w.bladder+12);break;
    case 6:w.bag[10]--;w.hunger=clip(w.hunger-45);bond(w,'gregor',12);advance(w,25);break;
    case 7:w.hunger=clip(w.hunger-18);break;
    case 8:w.hunger=clip(w.hunger-10);break;
    case 9:w.hunger=clip(w.hunger-20);bond(w,'lars',8);break;
    case 13:w.buffs.Sonnencreme=w.now+240;break;
  }
  if([1,2,6,9].includes(i))w.hype=clip(w.hype+8);
  note(w,stock[i][0]+(i===6?' mit Gregor gegrillt.':' benutzt.'));
  if(w.alcohol>90){advance(w,120,true);note(w,'Ausfall. René bleibt zwei Stunden bei dir.')}
  return true;
}
export function toilet(w:Weekend){
  const wait=w.bag[11]?5:w.visits===1?15:5;
  if(w.visits===1&&w.bag[11])w.bag[11]--;
  advance(w,wait);w.bladder=0;w.visits++;note(w,'Sanitärstopp Nr. '+w.visits+' · '+wait+' Minuten.');
}
export function sleepUntilMorning(w:Weekend){
  const end=w.phase==='night1'?1860:3300;
  w.sleep=Math.max(0,end-w.now);
  advance(w,w.sleep,true);
  w.phase=end===1860?'morning':'sunday';
  w.flags.loose=false;
  note(w,'Geschlafen '+Math.floor(w.sleep/60)+' h '+w.sleep%60+' min · Energie '+Math.round(w.energy)+' % · Hunger '+Math.round(w.hunger)+' % · Blase '+Math.round(w.bladder)+' %');
}

export function deal(holder=Math.floor(Math.random()*6)):Ballot{
  const witnesses=[holder%2?[1,3,5]:[0,2,4],[holder-holder%2,holder-holder%2+1]];
  return {holder,witnesses,asked:[],allies:[],votes:[],runoff:[],accused:-1,planted:false,won:false};
}
// Two independent witnesses saw the luggage tag and the latch.
export function clues(b:Ballot){
  return [b.holder%2?'Blaues Schild · Ronny, René oder Masl':'Rotes Schild · du, André oder Lars',
    ['Ein Schloss · du oder Ronny','Zwei Schlösser · André oder René','Drei Schlösser · Lars oder Masl'][Math.floor(b.holder/2)]];
}
export function testimony(b:Ballot,i:number){
  return [clues(b)[0],clues(b)[1],'Ich hab Ronny am Stapel gesehen. Er sagt, er war nie da.',
    'André hatte zwei Koffer. Einen hat er für mich getragen.', 'René und ich haben die Koffer zusammen sortiert.'][i-1];
}
export function castVotes(observations:number[][],loyalty:number[],options:number[],vote:number){
  // No secret role in the voting API. Ties prefer different neighbours.
  return [vote,...observations.map((row,j)=>{
    const value=(i:number)=>row[i]+(i===0?(40-loyalty[j])/12:0)+((i*7+j*3)%11)/14;
    return options.filter(i=>i!==j+1).sort((a,b)=>value(b)-value(a))[0];
  })];
}
export function vote(w:Weekend,pick:number){
  const b=w.ballot!;
  const options=b.runoff.length?b.runoff:table.map((_,i)=>i);
  if(b.accused>=0||!options.includes(pick))return;
  const seen=b.witnesses??deal(b.holder).witnesses;
  const rows=table.slice(1).map((_,j)=>table.map((_,i)=>{
    const match=(people:number[])=>people.includes(i);
    const knowsColor=j===0||b.asked.includes(1);
    const knowsLock=j===1||b.asked.includes(2);
    return (knowsColor&&match(seen[0])?2:0)+(knowsLock&&match(seen[1])?2:0)
      +(b.asked.includes(3)&&i===1?1:0)+(b.allies.includes(j+1)&&i===pick?5:0)
      +(b.planted&&j===0&&i===2?7:0)+(i===0&&b.planted&&j===2?3:0);
  }));
  const ids=['ronny','andre','rene','lars','masl'];
  b.votes=castVotes(rows,ids.map(id=>w.friends[id]??40),options,pick);
  const votes=table.map((_,i)=>b.votes.filter(v=>v===i).length);
  const top=options.filter(i=>votes[i]===Math.max(...votes));
  if(top.length>1&&!b.runoff.length){b.runoff=top;note(w,'Stichwahl · '+top.map(i=>table[i]).join(' oder '));return}
  b.accused=top.includes(pick)?pick:top[0];
  b.won=(b.holder===0)!==(b.holder===b.accused);
  w.flags.betrayed=b.votes[3]===0;
  bond(w,'rene',w.flags.betrayed?-15:8);
  bond(w,'ronny',pick===1?-20:5);
  w.hype=clip(w.hype+(b.won?30:8));
  note(w,'Millionenkoffer bei '+(b.holder?table[b.holder]:'dir')+'. '+(b.won?'Du gewinnst!':'Diesmal verloren.')+(w.flags.betrayed?' René hat gegen dich gestimmt.':''));
}
export function standings(w:Weekend){
  return field.map((name,i)=>({name,i,total:w.results.reduce((n,r)=>n+r.points[i],0),
    wins:w.results.filter(r=>r.points[i]===10).length,final:w.results[6]?.points[i]??0}))
    .sort((a,b)=>b.total-a.total||b.wins-a.wins||b.final-a.final||a.i-b.i);
}
export function teams(w:Weekend){
  const board=standings(w);
  const order=[0,w.partner,...field.map((_,i)=>i).filter(i=>i&&i!==w.partner)];
  return [0,2,4,6].map(k=>{
    const ids=order.slice(k,k+2);
    return {name:ids.map(i=>field[i]).join(' & '),average:board.filter(p=>ids.includes(p.i)).reduce((n,p)=>n+p.total,0)/ids.length};
  }).sort((a,b)=>b.average-a.average);
}
export function score(w:Weekend,raw:number|null,index=w.results.length,random=Math.random){
  if(w.phase!=='sport'||index!==w.results.length||index>=programme.length)return;
  const missed=raw===null;
  const bonus=(w.flags.cheer?8:0)+(w.ballot?.won?3:0)+(w.flags.reconciled&&w.partner===4?4:0);
  const scores=field.map((_,i)=>i?Math.round(43+random()*32+((i+index)%3===0?13:0)+(i===1?3:0)):
    missed?-1:clip(Math.round(raw!-penalty(w)+bonus)));
  const order=field.map((_,i)=>i).sort((a,b)=>scores[b]-scores[a]||a-b);
  const points=scores.map((n,i)=>n<0?0:[10,8,6,5,4,3,2,1][order.indexOf(i)]);
  w.results.push({raw:scores,points,rank:order.indexOf(0)+1,missed});
  if(!missed){
    w.flags.cheer=false;
    w.energy=clip(w.energy-8);
    w.hunger=clip(w.hunger+4);
    w.hype=clip(w.hype+(points[0]===10?15:6));
    if(w.beer&&w.bag[1])consume(w,1);
    else if(w.bag[2])consume(w,2);
    else w.bladder=clip(w.bladder+8);
  }
  note(w,programme[index][1]+' · '+(missed?'verpasst':scores[0]+'/100 · Platz '+(order.indexOf(0)+1))+' · '+points[0]+(points[0]===1?' Punkt':' Punkte'));
}
export const legs=[
  ['homeTent','Aus dem Zelt'],['tents','Schuhe finden'],['drinks','Kühlbox tragen'],['flunkyball','Slalom am Strand'],
  ['flipCup','Flip Cup'],['beerPong','Zielwurf'],['campfire','Partner abholen'],['gundula','Gundulas Frage'],
  ['powerBox','Kabel aufrollen'],['beerPong','Ziel auf der Wiese']
] as const;
export function titles(w:Weekend){
  if(w.phase==='ban')return ['Hausverbot an der Blauen Adria'];
  const gold=w.results.length===7&&standings(w)[0].i===0;
  const friends=Object.values(w.friends).filter(x=>x>=55).length>=3;
  return [gold&&friends&&'Legende der Blauen Adria',gold&&'Olympiasieger',friends&&'Held der Gruppe',
    w.flags.reconciled&&'Der Diplomat',w.ballot?.won&&w.ballot.holder===0&&'Der geheime Millionär',
    !w.warnings.length&&w.chores>=3&&'Vorzeigecamper',w.visits>=6&&'König der Sanitäranlagen',
    w.flags.fog&&'Gedächtnislücke','Der Überlebende'].filter(Boolean) as string[];
}
export function goal(w:Weekend,base:QuestObjective):QuestObjective{
  const make=(title:string,targetId:string|null,kicker:string,text=title)=>({title,targetId,kicker,text,id:'week-'+w.phase+title});
  if(prelude(w))return make(w.phase==='shop'?'Einkaufen':'Zum Supermarkt',null,'FREITAG');
  if(finished(w))return make(titles(w)[0],null,'AUSWERTUNG');
  if(w.detour)return make(w.detour==='sanitary'?'Zur Toilette':'Zur Hecke',w.detour,'ZWISCHENSTOPP');
  if(w.phase==='camp'||base.kicker.startsWith('PLATZRUNDE')&&base.id!=='free-roam')return base;
  if(w.phase==='secret'&&w.flags.walkRound&&w.ballot){
    const who=table.findIndex((_,i)=>i>0&&!w.ballot!.asked.includes(i));
    if(who>0)return make('Frag '+table[who],['','ronny','andre','rene','lars','masl'][who],'SECRET MILLIONÄR');
  }
  if(w.phase==='secret')return make('Secret Millionär','campfire','FREITAG · 19 UHR','Triff Masl am Feuer. Dort kannst du bis zur Kofferausgabe vorspulen.');
  if(w.phase==='night1'||w.phase==='night2')return make('Eine Nacht im Zelt','homeTent','NACHTRUHE','Am Zelt entscheidest du, wie lange du wach bleibst.');
  if(w.phase==='morning')return make('Frühstück & Teams','campfire','SAMSTAG · 10:30');
  if(w.phase==='sport'&&w.results.length<7){
    const i=w.results.length,[block,name,start,,target]=programme[i];
    if(i===6&&w.flags.running){const [id,label]=legs[w.run.length];return make(label,id,'FINALE · '+(w.run.length+1)+'/10')}
    return make(name,target,block+' · '+time(start),'Geh zur Station. Vor Ort kannst du bis zum Start vorspulen.');
  }
  if(w.phase==='sport'||w.phase==='ceremony')return make('Siegerehrung','campfire','SAMSTAG · 22 UHR');
  if(w.phase==='depart')return make('Abreise bei Olli','gundula','SONNTAG');
  return make(['Müll und Pfand','Zelt abbauen','Wagen beladen'][w.chores],['campfire','homeTent','taucherplatz'][w.chores],'SONNTAG · '+(w.chores+1)+'/3');
}
