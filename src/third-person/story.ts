import type { ThirdPersonUi,DialogueChoice } from './ui';
import { currentObjective, type ThirdPersonProgress } from './progression';
import { Outing } from './outing';
import { THIRD_PERSON_CHARACTERS } from './content';
import { advance,aisles,bond,cartTotal,checkout,clip,clues,consume,deal,euro,fee,field,finished,legs,note,opens,penalty,prelude,programme,quiet,score,shelves,sleepUntilMorning,stamp,standings,stock,supply,table,teams,testimony,time,titles,toilet,untilRest,verdict,vote,warn,type Weekend } from './weekend';
import type { ThirdPersonInput } from './input';
import type { WebGLRenderer } from 'three';
import './story.css';

const $=(id:string)=>document.getElementById(id)!;
const later=(w:Weekend,n:number)=>stamp(w.now+n);
const by=(w:Weekend,m:number)=>stamp(Math.max(m,w.now));
const albumKey='adria-album-v1';
const readAlbum=():string[]=>{try{return JSON.parse(localStorage.getItem(albumKey)||'[]')}catch{return []}};
type Action=()=>void;
function opt(label:string,action:Action,detail='',primary=false):DialogueChoice{
  return {label,action,detail,tone:primary?'primary':'neutral'};
}
export class Story{
  outing?:Outing;
  private active=true;
  private lastHint='';
  private readonly w:Weekend;
  constructor(private ui:ThirdPersonUi,private p:ThirdPersonProgress,
    private save:Action,private startGame:(id:string,cb:(score:number)=>void)=>void,
    private restart:Action,private picture:(group?:boolean)=>string){
    this.w=p.weekend!;
    $('phone').onclick=()=>this.phone();
    $('week-status').onclick=()=>this.w.bladder>=50?this.relief():this.phone();
    $('dialog-close').addEventListener('click',()=>{this.active=false});
  }
  begin(){
    const w=this.w;
    document.body.dataset.trip=String(prelude(w));
    if(prelude(w)){
      this.outing=new Outing();
      this.tripHud();
      if(w.phase==='home'||w.phase==='pack'||w.phase==='cart')this.action();
    }else if(finished(w))this.end();
    else this.check();
  }
  private show(kicker:string,title:string,text:string,actions:DialogueChoice[],style=''){
    this.active=true;
    this.ui.showDialogue(kicker,title,text,actions);
    if(style)$('dialog-overlay').classList.add(style);
  }
  private insert(){
    const div=document.createElement('div');div.className='insert';
    $('dialog-choices').before(div);return div;
  }
  private close(){
    this.active=false;
    this.ui.hideDialog();
    this.save();
    if(prelude(this.w))this.tripHud();
    this.check();
  }
  private done(message=''){
    if(message)note(this.w,message);
    this.close();this.ui.showToast(this.w.last);
  }
  private tripHud(){
    const w=this.w,shop=w.phase==='shop',road=w.phase==='drive';
    document.body.dataset.store=String(shop);
    $('road-help').replaceChildren();
    $('mobile-action').hidden=false;
    $('objective-title').textContent=shop?'Adria Markt':road?'Zum Supermarkt':'Freitagmorgen';
    $('interaction-label').textContent=shop?'Regal wählen':road?'Fahrhilfe':w.phase==='pack'?'Einladen':w.phase==='cart'?'Wagen holen':'Einsteigen';
    if(shop){
      const amount=cartTotal(w);
      $('objective-kicker').textContent='Wagen '+euro(amount)+' · Gebühr 25 €';
      $('objective-title').textContent=euro(w.cash-fee-amount)+' frei';
      const nav=$('road-help');
      aisles.forEach((name,i)=>{
        const btn=document.createElement('button');btn.textContent=name;
        btn.onclick=()=>{this.outing!.goal=i};nav.append(btn);
      });
    }
    this.lastHint='';
  }
  draw(renderer:WebGLRenderer,aspect:number,input:ThirdPersonInput,dt:number){
    const o=this.outing;
    if(!o)return;
    const w=this.w;
    o.draw(renderer,aspect,w,input,dt);
    if(this.ui.isModalOpen)return;
    if(w.phase==='shop'&&o.goal!==-1&&o.near===o.goal){
      o.goal=-1;this.shelf(o.near);return;
    }
    const label=w.phase==='drive'?o.parked?'Einparken':o.assist?'Selbst fahren':'Fahrhilfe':
      w.phase==='shop'?aisles[o.near]??'Regal wählen':'';
    const hint=w.phase==='drive'?o.hint:label;
    if(label&&this.lastHint!==hint+label){
      this.lastHint=hint+label;
      $('interaction-label').textContent=label;
      if(w.phase==='drive'){
        $('objective-title').textContent=hint;
        $('road-help').textContent='Stick oder WASD · vorwärts und lenken';
      }
    }
  }
  action(){
    const w=this.w,o=this.outing!;
    if(w.phase==='home')this.show('Gruppenchat · Freitag 09:00','Alle haben alles dabei?',w.log.slice(0,4).join('\n'),[
      opt('Ins Auto steigen',()=>{w.phase='drive';this.close()},'Zum Supermarkt · Ankunft 09:20',true)]);
    if(w.phase==='drive'){
      if(!o.parked)o.assist=!o.assist;
      else{advance(w,20);w.phase='cart';this.save();this.tripHud();this.action()}
    }else if(w.phase==='cart')this.show('Parkplatz · '+stamp(w.now),'Adria Markt','100 € fürs Wochenende. 25 € gehen an der Schranke drauf. Wähle im Markt einen Gang oder laufe selbst zum Regal.',[
      opt('Einkaufswagen holen',()=>{advance(w,5);w.phase='shop';this.close()},'Vier Regale und eine Kasse',true)]);
    else if(w.phase==='shop'){
      if(o.near!==-1)this.shelf(o.near);
      else this.show('Adria Markt','Wohin zuerst?','Du kannst die Waren bis zur Kasse zurückstellen.',aisles.map((name,i)=>opt(name,()=>{o.goal=i;this.close()})));
    }else if(w.phase==='pack'){
      const depart=(minutes:number)=>{
        advance(w,minutes);w.phase='camp';
        document.body.dataset.trip='false';document.body.dataset.store='false';
        o.dispose();this.outing=undefined;
        this.done('Parkplatz · '+stamp(w.now)+'. Um 13 Uhr schließt die Schranke.');
      };
      this.show('Kofferraum · '+stamp(w.now),'Alles rein. Aber wie?','André will direkt los. Manni besteht auf der „landschaftlich korrekten“ Strecke. Die führt an drei Bäckern vorbei.',[
        opt('Einladen und direkt los',()=>depart(90),'Ankunft '+later(w,90),true),
        opt('Mit Manni über Land',()=>{bond(w,'manni',15);depart(195)},'Ankunft '+later(w,195)+' · kurz vor der Mittagsruhe')]);
    }
  }
  private shelf(index:number){
    const w=this.w,atTill=index===4;
    const pay=opt('Bezahlen',()=>{if(checkout(w)){this.save();this.tripHud();this.action()}},'Einmalig · bis '+later(w,10),true);
    this.show('Adria Markt  /  0'+(index+1),aisles[index], '',[
      ...atTill?[pay]:[],opt(atTill?'Weiter einkaufen':'Zurück in den Gang',()=>this.close()),
      ...atTill?[]:[opt('Zur Kasse gehen',()=>{this.outing!.goal=4;this.close()},'',true)]],'market');
    const div=this.insert();
    const update=()=>{
      const total=cartTotal(w),left=w.cash-total-fee;
      $('dialog-text').textContent='Wagen '+euro(total)+'   ·   Platz 25 €   ·   '+euro(left)+' frei';
      $('dialog-text').dataset.over=String(left<0);
      if(atTill){
        const btn=$('dialog-choices').querySelector('button')!;
        btn.disabled=left<0;btn.querySelector('strong')!.textContent=left<0?'Budget überschritten':total?euro(total)+' bezahlen':'Ohne Einkauf gehen';
        if(!total)div.textContent='Der Wagen ist leer. Leitungswasser gibt es am Platz.';
      }
      this.save();
      this.tripHud();
    };
    (atTill?w.cart.flatMap((n,i)=>n?[i]:[]):shelves[index]).forEach(i=>{
      const [name,price,info]=stock[i];
      const row=document.createElement('div');
      row.className='product';
      row.innerHTML='<div><b>'+name+' · '+price+' €</b><small>'+info+'</small></div><button aria-label="'+name+' zurückstellen">−</button><strong></strong><button aria-label="'+name+' hinzufügen">+</button>';
      const [minus,plus]=row.querySelectorAll('button');
      const count=()=>{minus.disabled=!w.cart[i];row.querySelector('strong')!.textContent=String(w.cart[i])};
      minus.onclick=()=>{if(w.cart[i])w.cart[i]--;count();if(atTill&&!w.cart[i])row.remove();update()};
      plus.onclick=()=>{w.cart[i]++;count();update()};
      count();div.append(row);
    });
    update();
  }
  check(){
    const w=this.w;
    if(this.ui.isModalOpen||prelude(w))return;
    if(finished(w)){this.end();return}
    if(w.flags.hearing){
      this.show('Gundula & Olli','Letzte Aussprache',w.warnings.join('\n')+'\nDein Ansehen liegt bei '+w.respect+'. Frühere Hilfe zählt.',[
        opt('Entschuldigen und aufräumen',()=>{verdict(w,true);this.done()},'Bis '+later(w,35),true),
        opt('„War doch gar nicht so laut!“',()=>{verdict(w,false);this.close()})]);return;
    }
    if(w.bladder>=95&&!w.flags.urgent){w.flags.urgent=true;this.relief();return}
    if(w.bladder<95)w.flags.urgent=false;
    if(w.now>=775&&!w.paid&&!w.flags.gateHint){
      w.flags.gateHint=true;
      this.show('Olli · Schranke','Gleich ist Mittag','Ab 13 Uhr bleibt das Auto draußen. Zu Fuß kommt ihr nach der Anmeldung weiter.',[
        opt('Anmeldung versuchen',()=>this.close()),opt('Draußen parken und warten',()=>{advance(w,Math.max(0,900-w.now));this.done('15 Uhr. Olli winkt den Wagen durch.')})]);return;
    }
    if(w.hunger>=80&&!w.flags.snack&&!w.bag[7]&&!w.bag[8]){
      w.flags.snack=true;
      this.show('Gregor · Notfallküche','Dein Bauch übertönt die Box.','Gregor hat ein letztes Brötchen. Für Freunde geht’s aufs Haus.',[
        opt('Annehmen',()=>{w.hunger=clip(w.hunger-35);if((w.friends.gregor??40)<50)w.debt+=200;this.done(w.debt?'Gregor bekommt am Sonntag 2 €.':'Gregor teilt mit dir.')}),
        opt('Zum Kiosk',()=>this.kiosk()),opt('Später',()=>this.close())]);return;
    }
    if(w.phase==='sport'&&w.results.length===7){w.phase='ceremony';this.save()}
  }
  private relief(){
    const w=this.w;
    this.show(stamp(w.now)+' · Blase '+Math.round(w.bladder)+' %','Wohin jetzt?',w.flags.running?'Die Uhr im Finale läuft weiter.':'Die Hecke ist nah. Olli manchmal auch.',[
      opt('Toilettengang',()=>{toilet(w);w.detour='';this.done()},'Mit Weg und Wartezeit bis '+later(w,w.visits===1&&!w.bag[11]?15:5),true),
      ...w.paid?['sanitary','hedge'].map((id,i)=>opt(i?'Zur Hecke navigieren':'Toilette auf der Karte markieren',()=>{w.detour=id;this.close()})):[],
      opt('Noch warten',()=>{w.flags.urgent=true;this.close()},'Ab 85 % weniger Konzentration')]);
  }
  use(i:number){
    const w=this.w;
    if(!w.bag[i]||finished(w))return;
    if([1,2,8,6].includes(i)){
      this.ui.toggleBag();
      this.show('Vorräte',stock[i][0],stock[i][2],[
        ...i===6&&!w.bag[10]?[opt('Kohle von Gregor leihen',()=>{w.bag[10]++;w.debt+=300;this.done('Kohle geliehen. 3 € offen.')})]:
        [opt(i===6?'Grillen bis '+later(w,25):'Selbst nehmen',()=>{consume(w,i);this.done()},'',true)],
        ...i!==6?[opt('Mit René teilen',()=>{w.bag[i]--;bond(w,'rene',12);w.hype=clip(w.hype+14);this.done('René · Das vergesse ich dir bis mindestens morgen nicht.')})]:[]]);
      return;
    }
    if(consume(w,i)){this.save();this.ui.showToast(w.last)}
    else this.ui.showToast(stock[i][2]);
  }
  phone(){
    const w=this.w;
    const status=euro(w.cash)+' · Ansehen '+w.respect+' · '+w.warnings.length+' Verwarnungen';
    const page=(name:string,text:string)=>this.show('Handy · '+stamp(w.now),name,text,[opt('Zurück zum Handy',()=>this.phone())]);
    const options=[
      opt('Gruppenchat',()=>page('Adria oder nie',w.log.slice().reverse().join('\n\n'))),
      opt('Kalender',()=>page('Wochenende','Fr 19:00 · Secret Millionär\nSa 10:30 · Teams\nSa 11:00 · Eröffnung\n'+this.schedule()+'\n22:00 · Siegerehrung\nSo 07:00 · Abbau\n\nRuhe von 13–15 und 23–07 Uhr.')),
      opt('Platzplan',()=>{this.close();if(!this.ui.isModalOpen)this.ui.toggleMap()}),
      opt('Kontakte',()=>page('Freundschaften',THIRD_PERSON_CHARACTERS.map(c=>c.name+' · '+(w.friends[c.id]??40)+' / 100').join('\n'))),
      opt('Konto',()=>page('Konto',euro(w.cash)+' · '+(w.paid?'Platz bezahlt':'25 € reserviert')+'\nSchulden '+euro(w.debt)+'\n'+w.log.filter(s=>s.includes('€')).join('\n'))),
      opt('Olympia',()=>this.ranking()),opt('Album',()=>this.album()),
      opt('Gesundheit',()=>{this.close();if(!this.ui.isModalOpen)this.ui.toggleBag()}),
      opt('Notizen',()=>page('Merkliste',currentObjective(this.p).text+'\n'+(w.ballot?.asked.map(i=>table[i]+' · '+testimony(w.ballot!,i)).join('\n')??'')+'\n'+w.warnings.join('\n'))),
      opt('WC / Hecke',()=>this.relief()),opt('Kiosk',()=>this.kiosk()),opt('Freizeit',()=>this.free())
    ];
    this.show('Handy · '+stamp(w.now),'Blaue Adria',status+'\n'+w.last,options,'phone-view');
  }
  private free(){
    const w=this.w;
    this.show('Freizeit · '+stamp(w.now),'Noch kurz was machen?',quiet(w.now)||'Nächste Ruhe in '+untilRest(w.now)+' Minuten',[
      opt('Pause bis '+later(w,20),()=>{advance(w,20);w.energy=clip(w.energy+(w.bag[18]?16:8));this.done('Kurz die Füße hochgelegt.')}),
      ...(quiet(w.now)?[opt('Warten bis '+stamp(opens(w.now)),()=>{advance(w,opens(w.now)-w.now);this.done('Ruhezeit vorbei.')})]:[]),
      opt('Musikbox aufdrehen',()=>{
        const caught=!!quiet(w.now);
        w.hype=clip(w.hype+25);w.attention=clip(w.attention+35);
        if(caught)warn(w,'box-'+w.now,'Musik in der '+quiet(w.now));
        else note(w,'Manni dreht auf. Die Nachbarn kennen den Refrain inzwischen.');
        advance(w,5);this.done();
      },quiet(w.now)?'Olli hört mit · Verwarnung':'Hype +25 · Blicke +35'),
      ...!w.flags.help?[opt('Olli beim Müll helfen',()=>{advance(w,20);w.flags.help=true;w.respect=clip(w.respect+18);bond(w,'olli',18);this.done('Olli · Ich sag dir Bescheid, bevor die Runde losgeht.')},'Bis '+later(w,20))]:[],
      ...w.hype>=99.5?[opt('Alle anfeuern',()=>{w.flags.cheer=true;w.hype=40;this.done('Teambonus +8 für den nächsten Start.')})]:[],
      opt('Foto aufnehmen',()=>{this.photo();this.album()}),
      ...this.p.campfireComplete&&this.p.circuit!=='finished'&&!w.flags.running?[opt(this.p.circuit==='active'?'Zurück zur Story':'Platzrunde starten',()=>{this.p.circuit=this.p.circuit==='active'?'off':'active';this.close()},'Sechs Stationen · Erfolge bleiben erhalten')]:[],
      opt('Zurück zum Handy',()=>this.phone())]);
  }
  private kiosk(){
    const w=this.w;
    this.show('Kiosk · '+euro(w.cash),'Nachschub','Manni bringt dir den Einkauf. Je Packung 2 € Aufpreis. Lieferung bis '+later(w,10)+'.',[
      opt('Zurück zum Handy',()=>this.phone()),
      ...stock.flatMap(([label,price,info],i)=>{
        const cost=(price+2)*100;
        if(w.cash-cost<(w.paid?0:fee))return [];
        return [opt(label+' · '+euro(cost),()=>{w.cash-=cost;advance(w,10);supply(w,i);this.done('Kiosk · '+label+' für '+euro(cost))},info)];
      })]);
  }
  at(id:string){
    const w=this.w;
    if(w.detour&&w.detour===id){
      w.detour='';this.save();
      if(id==='sanitary'){toilet(w);this.done();return true}
      return false;
    }
    const goal=currentObjective(this.p);
    if(goal.targetId!==id||!goal.id.startsWith('week-'))return false;
    switch(w.phase){
      case 'secret':{
        const b=w.ballot;
        if(b&&w.flags.walkRound){
          const who=['','ronny','andre','rene','lars','masl'].indexOf(id);
          w.flags.walkRound=false;
          if(who>0&&!b.asked.includes(who)){
            b.asked.push(who);advance(w,8);
            note(w,table[who]+' · '+testimony(b,who));
            bond(w,id,6);
          }
          this.save();
        }
        this.secret();break;
      }
      case 'night1':case 'night2':this.night();break;
      case 'morning':this.morning();break;
      case 'sport':w.results.length<7?this.contest():this.ceremony();break;
      case 'ceremony':this.ceremony();break;
      case 'sunday':this.cleanup();break;
      case 'depart':this.depart();break;
      default:return false;
    }
    return true;
  }
  private secret(){
    const w=this.w,b=w.ballot;
    if(!b){
      if(w.now>=1380){
        this.show('Masl','Koffer schon wieder zu','Du hast die Runde verpasst.',[opt('Zum Zelt',()=>{w.phase='night1';this.done('Secret Millionär verpasst.')})]);return;
      }
      this.show('Freitag · '+stamp(w.now),'Secret Millionär','Masl stellt sechs Koffer auf den Tisch. „Nur einer davon enthält Geld. Und das auch nur sehr theoretisch.“',[
        opt('Koffer ziehen · '+by(w,1140),()=>{advance(w,Math.max(0,1140-w.now));w.ballot=deal();this.save();this.secret()},'Dein Koffer bleibt geheim.',true),
        opt('Vorher noch etwas essen',()=>{this.close();if(!this.ui.isModalOpen)this.ui.toggleBag()})]);return;
    }
    const votes=b.votes.map((v,i)=>table[i]+' → '+table[v]).join('  ·  ');
    if(b.accused>=0){
      this.show('Secret Millionär · '+(b.won?'Sieg':'Niederlage'),b.holder?'Der Koffer geht an '+table[b.holder]:'Du hast die Million',
        'Die meisten Stimmen für '+(b.accused?table[b.accused]:'dich')+'.\n'+votes+'\n\n'+clues(b).join('\n')+'\n'+(w.flags.betrayed?'René hat dich verraten. Das klärt ihr morgen.':'René bleibt dir treu.')+(b.won?' +3 bei Olympia.':''),
        [opt('Abend ausklingen lassen',()=>{advance(w,Math.max(0,1350-w.now));w.phase='night1';this.done('22 Uhr vorbei. Am Zelt wartet die Nacht.')},'Bis '+by(w,1350),true)]);return;
    }
    if(w.flags.voting||b.runoff.length||w.now>=1370){
      const ids=b.runoff.length?b.runoff:[0,1,2,3,4,5];
      this.show('Secret Millionär',b.runoff.length?'Stichwahl':'Wem gehört die Million?',
        (b.runoff.length?votes+'\nBei erneutem Gleichstand entscheidest du.\n':'')+b.asked.map(i=>testimony(b,i)).join('\n'),
        ids.map(i=>opt(table[i],()=>{vote(w,i);this.save();this.secret()})));return;
    }
    const role=b.holder?'Dein Koffer ist leer. Finde den Millionär.':'Du hast die Million. Bleib unentdeckt!';
    const options:DialogueChoice[]=[];
    for(const i of [1,2,3,4,5]){
      const asked=b.asked.includes(i);
      if(!asked)options.push(opt(table[i]+' befragen',()=>{
        b.asked.push(i);advance(w,12);this.save();this.secret();
      },'Bis '+later(w,12)));
      else if(!b.allies.includes(i)&&b.allies.length<2)options.push(opt(table[i]+' ins Boot holen',()=>{
        b.allies.push(i);advance(w,10);this.save();this.secret();
      },'Stimmt möglichst mit dir · bis '+later(w,10)));
    }
    if(!b.planted&&b.asked.includes(1))options.push(opt('Ronny auf André ansetzen',()=>{b.planted=true;bond(w,'ronny',8);this.save();this.secret()},'Geheimauftrag · André könnte dich durchschauen'));
    if(b.asked.length<5)options.unshift(opt('Persönlich nachfragen',()=>{
      w.flags.walkRound=true;this.close();
    },'Zum nächsten Zeugen laufen · Freundschaft +6'));
    options.unshift(opt('Zur Abstimmung',()=>{w.flags.voting=true;this.save();this.secret()},'Alle befragten Zeugen sagen öffentlich aus.',true));
    this.show('Secret Millionär · '+stamp(w.now),role,
      (b.planted?'✓ Ronny verdächtigt André.':'Auftrag · Bring Ronny dazu, André zu verdächtigen.')+
      '\nBündnis · '+(b.allies.map(i=>table[i]).join(', ')||'Keines')+'\n'+b.asked.map(i=>table[i]+' · '+testimony(b,i)).join('\n'),options);
  }
  private night(){
    const w=this.w,first=w.phase==='night1',start=first?1380:2820;
    const event=first?'firstBox':'lastBox';
    const options=[opt('Schlafen bis '+by(w,start+480),()=>{
      sleepUntilMorning(w);this.save();
      this.show('Morgenbericht · '+stamp(w.now),first?'Der Morgen danach':'Sonntag am See',
        w.log.slice(-4).join('\n')+'\n'+w.warnings.length+' Verwarnungen · '+euro(w.cash),
        [opt('Aufstehen',()=>this.close(),'',true)]);
    },'Ohrstöpsel verbessern den Schlaf.',true)];
    if(w.hype>=75&&!w.flags[event])options.push(opt('Mit Lars noch einmal jubeln',()=>{
      w.flags[event]=true;
      advance(w,Math.max(0,start-w.now)+5);
      if(w.attention>=35||w.bag[15])warn(w,event,'Nächtlicher Jubel im Lichtkegel');
      else {w.attention=65;note(w,'Olli · Beim nächsten Mal schreibe ich mit.')}
      this.done();
    },'Ollis Runde beginnt um 23 Uhr. Lärm und Licht fallen auf.'));
    if(!w.flags[event]){
      for(const loud of [false,true])options.push(opt(loud?'Noch ein Lied':'Box ausschalten',()=>{
        w.flags[event]=true;
        advance(w,Math.max(0,start-w.now)+10);
        if(loud)warn(w,event,'Musik nach 23 Uhr');
        else {w.respect=clip(w.respect+6);note(w,'Olli nickt. Manni sucht die Fernbedienung.')}
        this.done();
      },loud?'Verwarnung · bis '+by(w,start+10):'Olli merkt sich das.'));
    }
    if(first&&!w.flags.wind)options.push(opt('Nach dem Zelt sehen',()=>{
      w.flags.wind=true;w.flags.loose=true;advance(w,Math.max(0,start-w.now)+25);this.save();this.night();
    },'Wind am See · bis '+by(w,start+25)));
    if(w.flags.loose){
      const fix=w.bag[17]?17:19;
      if(w.bag[fix]&&w.bag[15])options.push(opt('Mit Taschenlampe reparieren',()=>{
        w.bag[fix]--;w.flags.loose=false;w.attention=clip(w.attention+18);advance(w,10);this.done('Zelt steht wieder. Olli hat das Licht gesehen.');
      },stock[fix][0]+' · bis '+later(w,10)));
      options.push(opt('René um Material bitten',()=>{
        w.flags.loose=false;if((w.friends.rene??40)<45)w.debt+=300;advance(w,25);this.done('René rettet das Zelt. Offener Betrag '+euro(w.debt));
      },'Bis '+later(w,25)));
    }
    if(!w.flags.fog)options.push(opt('Mit Masl länger wach bleiben',()=>{
      advance(w,100);w.high=clip(w.high+68);w.flags.fog=true;this.done('Bekifft. Du erinnerst dich an eine sehr gute Idee. Mehr leider nicht.');
    },'Heißhunger und weniger Schlaf · bis '+later(w,100)));
    this.show(stamp(w.now)+' · '+(first?'Erste':'Zweite')+' Nacht','Im Zeltkreis',
      w.flags.loose?'Ein Hering fehlt. Ohne Reparatur schläfst du schlechter.':w.flags[event]?'Es ist ruhig. Erstaunlich ruhig.':
      (w.flags.help?'Olli warnt dich vor seiner Runde. ':'')+'Mannis Box verbindet sich um 23 Uhr neu. Beim Schlafengehen ziehst du den Stecker.',options);
  }
  private schedule(){return programme.map(([block,name,t])=>time(t)+' · '+block+' / '+name).join('\n')}
  private morning(){
    const w=this.w;
    const options=[opt('Teams anmelden · '+by(w,2070),()=>{advance(w,Math.max(0,2070-w.now));this.save();this.teamsPage()},'Alle Getränke zählen gleich.',true)];
    if(!w.flags.breakfast)options.push(opt('Gemeinsam frühstücken',()=>{
      w.flags.breakfast=true;
      if(w.bag[4]&&w.bag[7]){consume(w,4);consume(w,7);bond(w,'gregor',15);w.energy=clip(w.energy+18)}
      else w.hunger=clip(w.hunger-8);
      advance(w,20);this.done('Gregor hat das Frühstück gerettet.');
    },(w.bag[4]&&w.bag[7]?'Kaffee & Brötchen':'Ein Stück von Gregors Brot')+' · bis '+later(w,20)));
    if(w.flags.betrayed&&!w.flags.reconciled)options.push(opt('René auf gestern ansprechen',()=>{
      w.flags.reconciled=true;bond(w,'rene',30);advance(w,15);this.done('René · War taktisch. Als Wiedergutmachung +4 im gemeinsamen Team.');
    },'Bis '+later(w,15)));
    options.push(opt('Sanitärstopp',()=>this.relief()));
    this.show('Samstag · '+stamp(w.now),'Sauf-Olympiade',this.schedule()+'\n22:00 · Siegerehrung',options);
  }
  private teamsPage(){
    const w=this.w;
    this.show('Anmeldung · '+stamp(w.now),'Wen nimmst du mit?','Die Teamwertung nutzt euren Punkteschnitt. '+(w.ballot?.won?'Dein Koffersieg bringt +3 je Start.':'')+'\nGetränk · '+(w.beer?'Bier, danach alkoholfrei':'Alkoholfrei, zur Not Leitungswasser'),[
      ...w.bag[1]?[opt('Getränk wechseln',()=>{w.beer=!w.beer;this.save();this.teamsPage()})]:[],
      ...field.slice(1).map((name,i)=>opt(name,()=>{
        w.partner=i+1;w.phase='sport';advance(w,Math.max(1,2100-w.now));
        this.done('Lars eröffnet die Spiele. Du trittst mit '+name+' an.');
      },'Eröffnung · '+by(w,2100)+(i===3&&w.flags.reconciled?' · Teamvorteil +4':'')))]);
  }
  private contest(){
    const w=this.w,i=w.results.length,[block,name,start,end]=programme[i];
    if(w.flags.running&&i===6){this.leg();return}
    const begin=Math.max(w.now,1440+start);
    const actions=[opt('Start um '+stamp(begin),()=>{
      advance(w,begin-w.now);
      if(w.results.length!==i||quiet(w.now)){this.close();return}
      if(i===6){w.flags.running=true;w.runStart=w.now;this.done('Zehnkampf · Start am Zelt. Die Zeit läuft!');return}
      this.save();
      const finish=(n:number)=>{
        if(w.results.length!==i)return;
        score(w,n,i);const message=w.last;
        advance(w,Math.min(25,1440+end-w.now));
        this.save();this.ui.showToast(message);
        if(i!==2&&i!==3)this.close();
      };
      if(i===2||i===3){this.ui.hideDialog();this.startGame(i===2?'beerPong':'flunkyball',finish)}
      else if(i===5)this.whisper(finish);
      else this.timing(name,i,finish);
    },i===6?'Zehn Stationen bis 22 Uhr':'Ende '+stamp(Math.min(begin+25,1440+end)),true),
      opt('Diesen Start auslassen',()=>{score(w,null,i);this.done()},'0 Punkte'),
      opt('Vorher erholen oder essen',()=>this.phone())];
    const pause=w.now<2340&&i===2?'Mittagspause bis 15 Uhr. ':w.now<2580&&i===4?'Grillpause bis 19 Uhr. ':'';
    this.show(block+' · '+stamp(w.now),name,pause+'Startfenster '+time(start)+'–'+time(end)+' Uhr\n'+
      (w.beer&&w.bag[1]?'Bier':'Alkoholfrei')+' · Zustand −'+penalty(w)+' Punkte · '+field[w.partner]+' ist bereit.\n'+w.last,actions);
  }
  private timing(name:string,i:number,finish:(score:number)=>void){
    const w=this.w;
    const verb=i===0?'Kiste schieben':i===1?'Abspringen':i===4?'Hering setzen':'Aufrollen';
    const help=i===0?'Dosiere die Kraft. Triff die goldene Zone, damit die Kiste am Ziel hält.':i===1?'Spring an der goldenen Kante ab.':i===4?'Folge den drei Handzeichen von '+field[w.partner]+'.':'Stoppe die Trommel im goldenen Bereich.';
    const hits:number[]=[];
    const strike=opt(verb,()=>hit(),'',true);
    this.show('Geschick · 1 / 3',name,help,[strike],'challenge');
    const div=this.insert();
    div.innerHTML='<div class="lane"><b></b><i></i></div><strong>3 Versuche · Ziel zwischen den Strichen</strong>';
    const lane=div.querySelector('b')!,marker=div.querySelector('i')!,button=$('dialog-choices').querySelector('button')!;
    const start=performance.now();
    const target=()=>[.72,.35,.58][(hits.length+i)%3];
    let x=0;
    const tick=(t:number)=>{
      if(!div.isConnected||!this.active||$('dialog-overlay').hidden||hits.length>=3)return;
      x=.5-.48*Math.cos((t-start)*(.0027+i*.00017));
      marker.style.left=100*x+'%';lane.style.left=100*target()+'%';
      requestAnimationFrame(tick);
    };
    const hit=()=>{
      if(hits.length>=3)return;
      hits.push(clip(Math.round(100-Math.abs(x-target())*165)));
      if(hits.length===3){finish(Math.round(hits.reduce((a,b)=>a+b)/3));return}
      $('dialog-kicker').textContent='Geschick · '+(hits.length+1)+' / 3';
      div.querySelector('strong')!.textContent=hits.join('  ·  ')+' Punkte';
      button.addEventListener('click',hit,{once:true});
    };
    requestAnimationFrame(tick);
  }
  private whisper(finish:(score:number)=>void){
    const calls=['Kohle','Hering','Kabel','Kiste'];
    const sequence=Array.from({length:5},()=>Math.floor(Math.random()*4));
    let n=0,hits=0;
    const next=()=>this.show('Stille Post · '+(n+1)+' / 5','Was hat '+field[this.w.partner]+' gesagt?',
      'Ronny ruft „Kiste“. Das tut er immer.',calls.map((word,i)=>opt(word,()=>{
        if(sequence[n]===i)hits++;
        if(++n===5)finish(hits*20);else next();
      })));
    this.show('Stille Post XXL','Präg dir die Reihenfolge ein',sequence.map(i=>calls[i]).join(' → '),[opt('Weiterflüstern',next,'',true)]);
  }
  private leg(){
    const w=this.w,i=w.run.length,[id,title]=legs[i];
    const finish=(value:number)=>{
      if(w.run.length!==i)return;
      w.run.push(value);
      if(i===9){
        const result=w.run.reduce((a,b)=>a+b)/10-Math.max(0,w.now-w.runStart-20);
        score(w,result,6);w.phase='ceremony';
      }else note(w,'✓ '+title+' · Weiter zu „'+legs[i+1][1]+'“');
      this.save();
      if(i!==4&&i!==5)this.close();
      this.ui.showToast(w.last);
    };
    if(i===3){
      const path=Array.from({length:3},()=>Math.floor(Math.random()*3));
      let gate=0,hits=0;
      const slalom=()=>{
        this.show('Slalom · Tor '+(gate+1)+' / 3','Zwischen den Kühlboxen','Nimm die freie Bahn. Die anderen beiden sind blockiert.',
          ['Links','Mitte','Rechts'].map((where,lane)=>opt(where,()=>{
            if(path[gate]===lane)hits++;
            if(++gate===3)finish(Math.round(hits*100/3));else slalom();
          })));
        const div=this.insert();
        div.className+=' slalom';
        for(const lane of [0,1,2]){
          const marker=document.createElement('span');
          marker.textContent=lane===path[gate]?'↑':'×';
          marker.className=lane===path[gate]?'open':'box';
          div.append(marker);
        }
      };
      slalom();return;
    }
    if(i===4||i===5){this.startGame(id,finish);return}
    if(i===8){this.timing(title,8,finish);return}
    const choices=i===7?['13–15 Uhr','14–16 Uhr','Nie'].map((s,k)=>opt(s,()=>finish(k?0:100))):[opt(title,()=>finish(100),'',true)];
    this.show('Adria-Zehnkampf · '+(i+1)+' / 10',title,i===7?'Gundula · Wann ist Mittagsruhe?':'Seit dem Start '+(w.now-w.runStart)+' Minuten. Ab Minute 21 kostet jede Minute einen Punkt.',choices);
  }
  private ranking(){
    const w=this.w;
    this.show('Sauf-Olympiade · '+w.results.length+' / 7','Zwischenstand',this.board()+'\n\n'+w.results.map((r,i)=>programme[i][1]+' · '+(r.missed?'verpasst':'Platz '+r.rank+' · '+r.raw[0]+'/100')+' · +'+r.points[0]).join('\n'),[opt('Zurück',()=>this.phone())]);
  }
  private board(){
    const w=this.w;
    if(!w.results.length)return 'Noch keine Ergebnisse.';
    return standings(w).map((s,i)=>(i+1)+'. '+s.name+'   ·   '+s.total+' Punkte   ·   '+s.wins+' Siege').join('\n')+
      '\n\nTeams · Durchschnitt\n'+teams(w).map(s=>s.name+' · '+s.average).join('\n');
  }
  private ceremony(){
    const w=this.w,board=standings(w);
    if(w.now<2760){
      this.show('Samstag · '+stamp(w.now),'Alle ans Feuer','Masl schleppt drei Bierkästen an. „Das Podest ist leer. In jeder Hinsicht.“',[
        opt('Siegerehrung um 22 Uhr',()=>{advance(w,2760-w.now);this.save();this.ceremony()},'',true)]);return;
    }
    const winner=board[0],player=board.find(s=>!s.i)!;
    if(!w.flags.podium){
      w.flags.podium=true;w.photos.push(this.picture(true));w.photos=w.photos.slice(-5);this.save();
    }
    const gold=winner.i?'Gold für '+winner.name:'Gold für dich';
    this.show('Siegerehrung · '+stamp(w.now),gold+'!',
      'Mit '+winner.total+' Punkten und '+winner.wins+' Siegen. Du holst '+player.total+' Punkte, '+w.warnings.length+' Verwarnungen und '+w.visits+' Sanitärbesuche.\nSonderpreis · '+(w.visits>=4?'Sanitärdienst':w.flags.help?'Gundulas Liebling':w.warnings.length?'Beste Ausrede':'Fairplay')+'\n\n'+this.board(),
      [opt('Gruppenfoto & Ausklang',()=>{w.phase='night2';this.done(gold+'. '+player.total+' Punkte für dich.')},'Im Album gespeichert',true)]);
    const div=this.insert(),img=new Image();
    img.alt='Gruppenfoto auf dem Bierkastenpodest';
    const src=w.photos.at(-1);
    if(src?.startsWith('data:image/jpeg;base64,'))img.src=src;
    div.append(img);$('dialog-text').before(div);
  }
  private cleanup(){
    const w=this.w,i=w.chores;
    const duration=[w.bag[16]?10:40,w.bag[19]?15:25,20][i];
    this.show('Sonntag · '+stamp(w.now),currentObjective(this.p).title,
      ['Zwischen zwei Stühlen liegen noch vier Pfandflaschen.','Unter der Plane liegt Dannys Schlüssel. Danny steht schon am Auto.','René zählt durch. Diesmal auch die Menschen.'][i],[
        opt(['Pfand einsammeln','Abbauen & Schlüssel zurückgeben','Alle wecken und einladen'][i],()=>{
          if(!i){w.cash+=100;w.respect=clip(w.respect+10);if(w.bag[16])w.bag[16]--}
          if(i===1){bond(w,'danny',12);if(w.bag[19])w.bag[19]--}
          advance(w,duration);
          if(++w.chores===3)w.phase='depart';
          this.done(['Pfand +1 € · Platz sauber.','Danny hat seinen Schlüssel.','Alles verstaut. Ab zur Schranke.'][i]);
        },'Bis '+later(w,duration),true)]);
  }
  private depart(){
    const w=this.w;
    const driver=w.alcohol>10||w.high>0?'Danny übernimmt. Du sitzt hinten.':'Du kannst fahren.';
    const cash=w.cash>=w.debt;
    this.show('Olli & Gundula · '+stamp(w.now),'Habt ihr alles?',driver+'\n'+(w.debt?'Noch offen · '+euro(w.debt):'Keine Schulden.')+'\nAnsehen '+w.respect+' · '+w.warnings.length+' Verwarnungen.',[
      opt(w.debt?(cash?'Bezahlen und abreisen':'Abwasch übernehmen & abreisen'):'Abreisen',()=>{
        if(cash)w.cash-=w.debt;else advance(w,30);
        w.debt=0;advance(w,opens(w.now)-w.now);
        w.phase='won';note(w,'Regulär abgereist. '+driver);this.close();
      },quiet(w.now)?'Schranke öffnet um '+time(opens(w.now)):'',true)]);
  }
  private photo(){
    const w=this.w;
    w.photos.push(this.picture());w.photos=w.photos.slice(-5);this.save();
  }
  private album(){
    const w=this.w;
    this.show('Erinnerungen', 'Album',readAlbum().join(' · ')+'\n'+w.log.slice(-8).join('\n'),[
      opt(finished(w)?'Zur Auswertung':'Zum Handy',()=>finished(w)?this.end():this.phone())]);
    const div=this.insert();
    for(const src of w.photos){
      if(!src.startsWith('data:image/jpeg;base64,'))continue;
      const img=new Image();img.src=src;img.alt='Foto vom Wochenende';div.append(img);
    }
  }
  private end(){
    const w=this.w;
    const earned=titles(w);
    localStorage.setItem(albumKey,JSON.stringify([...new Set([...readAlbum(),...earned])]));
    this.show('Wochenende · '+stamp(w.now),earned[0],w.last+'\n'+earned.slice(1).join(' · ')+'\n\n'+euro(w.cash)+' übrig · '+w.visits+' Toilettengänge · '+w.warnings.length+' Verwarnungen\n'+w.warnings.join('\n')+'\n\n'+this.board(),
      [opt('Neues Wochenende',this.restart,'Titel und Trainingsrekorde bleiben.',true),opt('Album ansehen',()=>this.album())]);
  }
}
