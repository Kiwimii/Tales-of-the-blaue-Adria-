import type { ActivityResult } from '../progression';
import type { WebGLRenderer } from 'three';
import { Arena } from './arena';
import { Controls } from './controls';
import { games, Round, type GameId } from './round';
import './arcade.css';

const icons:Record<GameId,string>={
  flipCup:'<path d="M17 25h23l-3 23H21z M15 25h27 M22 39h14 M11 20a18 18 0 0 1 32-6l3 5 M47 10l-1 9-9-2"/>',
  beerPong:'<path d="M8 28h19l-2 20H11z M32 28h18l-3 20H35z M6 28h23m1 0h22 M19 22l1-7h17l2 7"/><circle cx="45" cy="8" r="5"/>',
  flunkyball:'<circle cx="17" cy="36" r="12"/><path d="M7 30q12 2 14 17M16 24q-2 9 13 13 M35 47h13V24l-4-7V8h-6v9l-4 7v7 M36 9h10m-9 19h11m-11 9h11"/>',
  hedge:'<path d="M23 45H11a8 8 0 0 1-3-15 10 10 0 0 1 11-14c3-12 21-10 21 3a10 10 0 0 1 9 15 M19 45V28m0 8-6-5m6 8 6-7 M39 26c-4 6-9 12-9 16a9 9 0 0 0 18 0c0-4-5-10-9-16Z"/>',
  maslHole:'<path d="m7 39 33-14 4 9-35 9z M35 28l3 8 M44 24l4 9 M43 19c-10-6 10-8-1-15 M35 21c-9-5 5-7-2-12"/>',
  ronnyBattle:'<path d="M6 9h43v27H28L15 47V36H6z M16 20h22M16 27h13"/>',
};
const icon=(id:GameId)=>'<svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[id]+'</svg>';
const practiceKey='tales-adria-3d-training-v1';
const ids=Object.keys(games) as GameId[];
const pct=(v:number)=>v*100+'%';

export class Arcade {
  private root:HTMLElement;
  private gallery:HTMLElement;
  private play:HTMLElement;
  private action:HTMLButtonElement;
  private choices:HTMLButtonElement[];
  private replay:HTMLButtonElement;
  private labels:Record<string,HTMLElement>;
  private round:Round|null=null;
  private arena:Arena|null=null;
  private onScore:((round:Round)=>string|void)|null=null;
  private tournament=false;
  private resultText='';
  private best=0;
  private recordImproved=false;
  private saved=false;
  private previous=0;
  private lastDraw=0;
  private lastSize=0;
  private input:Controls;
  records:Readonly<Record<string,ActivityResult>>={};
  private practice:Partial<Record<GameId,number>>={};
  private lastLayout='';
  private focusBack:HTMLElement|null=null;
  private paused=false;

  constructor(root:HTMLElement,private readonly modal:(open:boolean)=>void){
    this.root=root;
    root.innerHTML=`
      <article class="arc-gallery" hidden>
        <div class="arc-caption">BLAUE ADRIA &nbsp; / &nbsp; TRAINING</div>
        <h2>Minispiele</h2>
        <p>Wähle eine Station. Trainingsrekorde zählen getrennt von deiner Platzrunde.</p>
        <div class="arc-grid">
        ${ids.map((id,i)=>`<button data-station="${id}" type="button">${icon(id)}<span><small>0${i+1} · ${games[id][1]}</small><b>${games[id][0]}</b><em></em></span></button>`).join('')}
        </div>
      </article>
      <section class="arc-play" hidden>
        <header class="arc-top">
          <div class="arc-name"><span id="arc-icon"></span><div><small id="arc-mode"></small><h2 id="activity-title"></h2></div></div>
          <div id="arc-progress"></div>
          <div class="arc-record"><small>BESTWERT</small><b id="arc-best"></b></div>
        </header>
        <div class="arc-guards" hidden><span id="arc-olli">Olli</span><span id="arc-gundula">Gundula</span></div>
        <div id="arc-target" hidden aria-hidden="true"><span id="arc-target-tag"></span></div>
        <div id="arc-origin" hidden aria-hidden="true"><span>Start</span></div>
        <div id="arc-landing" hidden aria-hidden="true"></div>
        <div class="arc-console">
          <div class="arc-message" aria-live="polite">
            <div id="arc-step" class="arc-caption"></div>
            <strong id="activity-result"></strong>
            <p id="activity-text"></p>
          </div>
          <div class="arc-controls">
            <div id="arc-track" class="timing-track" hidden><i id="arc-risk"></i></div>
            <div class="arc-row">
              <button id="arc-retry" type="button" hidden>Noch mal</button>
              <button id="activity-action" type="button"></button>
              ${[1,2,3].map(n=>`<button class="arc-choice" id="arc-key-${n}" type="button" hidden></button>`).join('')}
            </div>
          </div>
        </div>
      </section>
      <button id="arc-pause" type="button" aria-label="Minispiel pausieren" hidden>Ⅱ</button>
      <button id="activity-close" type="button" aria-label="Zurück">×</button>`;
    this.gallery=root.querySelector('.arc-gallery')!;
    this.play=root.querySelector('.arc-play')!;
    this.action=root.querySelector('#activity-action')!;
    this.replay=root.querySelector('#arc-retry')!;
    this.choices=Array.from(root.querySelectorAll<HTMLButtonElement>('.arc-choice'));
    this.labels=Object.fromEntries(Array.from(root.querySelectorAll<HTMLElement>('[id]')).map(e=>[e.id,e]));
    try{
      const data=JSON.parse(localStorage.getItem(practiceKey)??'{}');
      for(const id of ids) if(Number.isFinite(data?.[id])) this.practice[id]=Math.max(0,Math.min(100,Math.round(data[id])));
    }catch{ /* Training remains available with a corrupt or unavailable store. */ }
    this.gallery.querySelectorAll<HTMLButtonElement>('[data-station]').forEach(button=>{
      const id=button.dataset.station as GameId;
      button.addEventListener('click',()=>this.open(id,this.practice[id]??0,null));
    });
    this.labels['activity-close'].addEventListener('click',()=>this.close());
    this.labels['arc-pause'].addEventListener('click',()=>this.pause(!this.paused));
    this.input=new Controls(this.play,this.action,()=>this.paused?null:this.round,()=>this.arena,()=>this.sync());
    this.replay.addEventListener('click',()=>{
      if(this.round?.phase==='aim'){this.round.toggleBank();this.sync();}
      else this.restart();
    });
    this.action.addEventListener('click',()=>this.press());
    this.choices.forEach((b,i)=>b.addEventListener('click',()=>this.press(i)));
    window.addEventListener('keydown',e=>this.keyboard(e,true));
    window.addEventListener('keyup',e=>this.keyboard(e,false));
    document.addEventListener('visibilitychange',()=>{if(document.hidden)this.pause(true);});
    window.addEventListener('blur',()=>this.pause(true));
  }
  get openNow(){return !this.root.hidden;}
  get state(){
    const r=this.round;
    if(!r)return null;
    return {id:r.id,phase:r.phase,stage:r.stage,held:r.held,x:r.x,y:r.y,aligned:r.aligned,bank:r.bank,
      beam:r.beam,relieved:r.relieved,guard:r.guard,caught:r.caught,drawn:r.drawn,cough:r.cough,
      impactX:r.impactX,drift:r.drift,cup:r.cup,flipGoal:r.flipGoal,bottle:r.bottle,runner:r.runner,lane:r.lane,
      gates:r.gates,passed:r.passed,spot:r.spot,holeX:r.holeX,holeY:r.holeY,
      topic:r.duel.topic,options:r.duel.options,score:r.score,scores:r.scores,paused:this.paused};
  }
  training(from:HTMLElement){
    this.focusBack=from;
    this.root.hidden=false;
    this.modal(true);
    this.gallery.hidden=false;
    this.play.hidden=true;
    this.gallery.querySelectorAll<HTMLButtonElement>('[data-station]').forEach(b=>{
      const game=b.dataset.station as GameId;
      const n=this.practice[game];
      const best=this.records[game]?.best;
      b.querySelector('em')!.textContent=(n===undefined?'Training  –':'Training  '+n+' / 100')+'    ·    Platz  '+(best??'–');
      b.dataset.won=String((n??0)>=58);
    });
    this.gallery.querySelector<HTMLButtonElement>('button')?.focus({preventScroll:true});
  }
  open(id:GameId,best:number,report:((round:Round)=>void|string)|null,tournament=false){
    this.tournament=tournament;
    this.resultText='';
    this.labels['arc-best'].parentElement!.hidden=tournament;
    this.onScore=report;
    this.best=best;
    this.root.hidden=false;
    this.gallery.hidden=true;
    this.play.hidden=false;
    this.root.dataset.game=id;
    this.modal(true);
    this.labels['arc-olli'].parentElement!.hidden=id!=='hedge';
    this.labels['arc-icon'].innerHTML=icon(id);
    this.labels['arc-mode'].textContent=(tournament?'Olympiade':report?'Platzrunde':'Training')+'  /  '+games[id][1];
    this.labels['activity-title'].textContent=games[id][0];
    this.restart(id);
  }
  close(){
    if(!this.openNow)return;
    const training=this.round&&!this.onScore;
    this.arena?.dispose();
    this.arena=null;
    this.round=null;
    this.input.reset();
    this.onScore=null;
    this.paused=false;
    this.labels['arc-pause'].hidden=true;
    if(training&&this.focusBack){this.training(this.focusBack);return;}
    this.root.hidden=true;
    this.modal(false);
    this.focusBack?.focus({preventScroll:true});
    this.focusBack=null;
  }
  private restart(id=this.round?.id){
    if(!arguments.length&&this.onScore&&this.saved)return;
    if(!id)return;
    this.recordImproved=false;
    this.round=new Round(id);
    this.paused=this.saved=false;
    this.input.reset();
    this.previous=this.lastDraw=0;
    this.lastLayout='';
    this.sync();
    this.action.focus({preventScroll:true});
  }
  private pause(on:boolean){
    const r=this.round;
    if(!r||r.phase==='done'||r.phase==='ready')return;
    this.input.reset();
    this.paused=on;
    r.cancelHold();
    this.previous=0;
    this.sync();
    if(on)this.action.focus();
  }
  private press(i=-1){
    if(!this.round)return;
    if(this.paused){this.pause(false);return;}
    if(this.round.phase==='done'){this.close();return;}
    this.round.press(i);
    this.lastDraw=0;
    this.sync();
  }
  private keyboard(e:KeyboardEvent,down:boolean){
    if(!this.round)return;
    this.input.key(e,down,this.paused,on=>this.pause(on),value=>this.press(value),()=>this.restart());
  }

  draw(time:number, renderer:WebGLRenderer,aspect:number,reduced:boolean){
    const r=this.round;
    if(!r)return false;
    if(!this.arena)this.arena=new Arena(r.id,renderer.shadowMap.enabled,reduced);
    const size=renderer.domElement.width+renderer.domElement.height*10000;
    if(this.lastSize===size && this.lastDraw>0){
      if(this.paused || r.phase==='done' && this.saved) return true;
      if(r.phase==='ready' && time-this.lastDraw<50) return true;
    }
    this.lastSize=size;
    this.lastDraw=time;
    const delta=this.previous?Math.max(0,Math.min(.1,(time-this.previous)*.001)):0;
    this.previous=time;
    if(!this.paused){
      this.input.tick(delta);
      r.tick(delta);
      this.sync();
    }
    this.arena.draw(r,renderer,aspect);
    const target=this.labels['arc-target'];
    if(!target.hidden)this.arena.placeTarget(r,target,this.labels['arc-landing']);
    const origin=this.labels['arc-origin'];
    if(!origin.hidden)this.arena.placeOrigin(r,origin);
    if(r.id==='hedge'){
      this.arena.placeLabels(this.labels['arc-olli'],this.labels['arc-gundula']);
    }
    return true;
  }

  private sync(){
    const r=this.round;
    if(!r)return;
    if(r.phase==='done'&&!this.saved){
      this.saved=true;
      const n=r.score;
      if(this.onScore)this.resultText=this.onScore(r)||'';
      else{
        this.practice[r.id]=Math.max(n,this.practice[r.id]??0);
        try{localStorage.setItem(practiceKey,JSON.stringify(this.practice));}catch{ /* Session only */ }
      }
      this.recordImproved=n>this.best;
      this.best=Math.max(this.best,n);
    }
    const phase=r.phase,done=phase==='done',duel=r.id==='ronnyBattle';
    const active=phase==='relieve'||phase==='draw'||phase==='sprint';
    const percent=phase==='relieve'?r.relieved:phase==='sprint'?r.elapsed/6:r.drawn;
    if(active){
      this.labels['arc-track'].style.setProperty('--amount',pct(percent));
      this.labels['arc-risk'].style.width=pct(Math.min(1,r.cough));
    }
    const progress=this.labels['arc-progress'];
    if(r.id==='hedge'||r.id==='flunkyball'&&['race','sprint','done'].includes(phase)){
      const text=r.id==='hedge'?'Entleert · '+Math.floor(100*r.relieved)+' %':'Tore · '+r.passed.filter(Boolean).length+' / 3';
      if(progress.textContent!==text)progress.textContent=text;
    }
    const key=[phase,r.stage,r.correction,r.aligned,r.touched,r.beam,r.guard,r.patch,r.held,r.tries,this.paused,r.hit,r.bank,r.passed.length,r.id==='hedge'&&r.x<r.spot].join('/');
    if(this.lastLayout===key)return;
    this.lastLayout=key;
    const marked=!this.paused&&(phase==='aim'||phase==='flip'||
      phase==='ready'&&['beerPong','flunkyball','flipCup'].includes(r.id));
    this.labels['arc-target'].hidden=!marked;
    this.labels['arc-origin'].hidden=!marked||r.id!=='flipCup'||r.touched;
    this.labels['arc-target-tag'].textContent=r.aligned&&r.touched?'✓ Passt':'Ziel';
    this.labels['arc-landing'].hidden=!marked||!r.touched||r.aligned||phase!=='aim';
    this.root.dataset.phase=phase;
    this.root.dataset.beam=r.beam;
    this.root.dataset.guard=r.guard;
    this.root.dataset.locked=String(r.aligned);
    this.root.dataset.medal=!done||r.score<58?'':r.score>=86?'gold':r.score>=73?'silver':'bronze';
    this.root.dataset.paused=String(this.paused);
    this.labels['arc-pause'].hidden=phase==='ready'||done||this.paused;
    this.labels['arc-track'].hidden=!active||this.paused;
    this.labels['arc-risk'].hidden=phase!=='draw';
    this.labels['arc-best'].textContent=this.best+' / 100';
    if(duel){
      progress.innerHTML='<span>Du <b>'+r.duel.player+'</b></span><i>Frust</i><span>Ronny <b>'+r.duel.enemy+'</b></span>';
    }else if(r.id!=='hedge'&&!(r.id==='flunkyball'&&['race','sprint','done'].includes(phase))){
      progress.innerHTML=[0,1,2].map(i=>{
        const tries=r.id==='flunkyball';
        const passed=tries?r.tries>i:r.scores[i]!==undefined;
        const good=tries?r.hit&&r.tries===i+1:(r.scores[i]??0)>=58;
        return '<b class="'+(passed?good?'won':'miss':(tries?r.tries:r.stage)===i?'current':'')+'">'+(passed?good?'✓':'×':i+1)+'</b>';
      }).join('');
    }
    let label='', hint='', action='', headline='', tone='';
    const touch=matchMedia('(pointer:coarse)').matches;
    switch(phase){
      case 'ready':
        label=duel?'Drei Wortwechsel':r.id==='hedge'?'Blase leeren · Ungesehen bleiben':'Spielregeln · Ab 58 Punkten gewonnen';
        hint=games[r.id][2];action='Runde starten';break;
      case 'flip':
        label='Flip '+(r.stage+1)+' / 3 · '+(r.aligned?'Im Ring':'Zielring treffen');
        hint=touch?(r.aligned?'Jetzt loslassen!':'Wisch vom Becher zum Zielring. Wenn er grün wird, lass los.'):'Nach oben ziehen und loslassen. Oder mit Pfeiltasten zielen und mit Leertaste flippen.';
        action=touch?'':'Flippen';break;
      case 'aim':
        if(r.id==='beerPong'){
          label='Wurf '+(r.stage+1)+' / 3 · '+(r.wind===0?'Windstill':r.wind>0?'Seitenwind →':'← Seitenwind');
          if(r.bank)label+=' · Aufsetzer';
        }else{
          label='Flasche treffen · Versuch '+(r.tries+1)+' / 3';
        }
        action='Werfen';
        hint=r.aligned?'Ziel erfasst. Jetzt werfen!':r.correction||
          (touch?'Tippe auf ':'Klicke auf ')+(r.id==='beerPong'?'den markierten Becher.':'die markierte Flasche.');
        break;
      case 'flight':label=r.id==='flipCup'?'In der Luft':r.bank?'Aufsetzer':'Wurf';break;
      case 'race':
        label='Treffer! · Slalom';
        hint='Lenke Jule durch die drei goldenen Tore. '+(touch?'Zieh nach links und rechts.':'Zieh seitlich oder nutze A und D.');
        action='Loslaufen';break;
      case 'sprint':
        label='Slalom · '+(r.passed.length===3?'Zielgerade':'Tor '+(r.passed.length+1)+' / 3');
        headline=r.passed.length===3?'Ins Ziel!':r.gates[r.passed.length]<0?'← Links':r.gates[r.passed.length]>0?'Rechts →':'Mitte';
        hint=r.passed.at(-1)===false?'Kühlbox erwischt! '+(touch?'Seitlich ziehen.':'A / D zum Lenken.'):touch?'Zum Lenken seitlich ziehen.':'A / D oder seitlich ziehen.';break;
      case 'relieve':
        label=r.beam==='safe'?'Blätter '+(r.patch+1)+' / 3 · Beide schauen weg':r.guard+(r.beam==='warn'?' dreht sich um':' schaut her');
        headline=r.beam==='safe'?(r.held&&r.aligned?'Läuft …':r.held?(r.x<r.spot?'Weiter rechts →':'← Weiter links'):'Auf die Blätter zielen'):r.beam==='warn'?'Loslassen!':'Warten!';
        tone=r.beam==='safe'?'good':'warn';
        hint=touch?'Halten und den Strahl seitlich lenken.':'Mit der Maus ziehen oder Leertaste halten und mit A / D lenken.';break;
      case 'draw':
        label='Zug '+(r.stage+1)+' / 3 · '+(r.held&&!r.aligned?'Hustenreiz':'Masls Hände');
        headline=!r.held?'Am Loch ziehen':r.aligned?'Dranbleiben …':'Zurück in den Ring!';
        tone=r.held&&!r.aligned?'warn':r.held?'good':'';
        hint=touch?'Dem Ring folgen. Du kannst auch darunter ziehen.':'Mit der Maus folgen oder Leertaste halten und mit Pfeilen lenken.';break;
      case 'answer':
        label='Ronny · Wortwechsel '+(r.stage+1)+' / 3';
        headline=r.duel.line;
        break;
      case 'feedback':
        label=duel?'Dein Konter · '+r.duel.options[r.duel.choice]:r.lastPoints+' Punkte';
        headline=r.message;tone=r.hit?'good':'warn';
        if(duel)action=r.stage===2?'Ergebnis':'Weiter';
        break;
      case 'done':
        label=r.score>=86?'Gold':r.score>=73?'Silber':r.score>=58?'Bronze':'Ziel · 58 Punkte';
        if(this.recordImproved) label+=' · Neuer Bestwert';
        headline=r.score+' / 100 Punkte';
        hint=duel?(r.score>=58?'Ronny ist sprachlos. Zum ersten Mal.':'Ronny holt zum nächsten Monolog aus.'):
          r.id==='flunkyball'||r.id==='hedge'?r.message:'Einzelwertungen  '+r.scores.join('  ·  ');
        if(r.id==='hedge'&&r.caught)label='Erwischt · '+r.guard;
        if(this.tournament){label='Olympiade · Rohwert';hint=this.resultText}
        tone=r.score>=58?'good':'warn';action=this.onScore?'Zum Platz':'Spieleauswahl';break;
    }
    if(this.paused){label='Pause';headline='Durchatmen';hint='Deine Runde wartet.';action='Weiter';tone='';}
    this.labels['arc-step'].textContent=label;
    this.labels['activity-text'].textContent=hint;
    this.labels['activity-result'].textContent=headline;
    this.labels['activity-result'].dataset.tone=tone;
    this.action.textContent=action;
    this.action.hidden=!action;
    this.action.disabled=!this.paused&&(phase==='aim'||phase==='flip')&&!r.touched;
    this.replay.hidden=!!this.onScore&&done||(!done&&!(phase==='aim'&&r.id==='beerPong'))||this.paused;
    this.replay.textContent=done?'Noch mal':r.bank?'Direktwurf':'Aufsetzer';
    this.choices.forEach((b,i)=>{
      b.hidden=this.paused||phase!=='answer';
      if(!b.hidden)b.textContent=(touch?'':(i+1)+' · ')+r.duel.options[i];
    });
  }
}
