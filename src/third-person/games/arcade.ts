import type { ActivityResult } from '../progression';
import type { WebGLRenderer } from 'three';
import { Arena } from './arena';
import { games, moves, Round, FLIP_ZONE, THROW_SPAN, POWER_SPAN, type GameId } from './round';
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
  private onScore:((round:Round)=>void)|null=null;
  private best=0;
  private recordImproved=false;
  private saved=false;
  private previous=0;
  private lastDraw=0;
  private lastSize=0;
  private heldPointer:number|null=null;
  private holdClick=false;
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
        <div class="arc-console">
          <div class="arc-message" aria-live="polite">
            <div id="arc-step" class="arc-caption"></div>
            <strong id="activity-result"></strong>
            <p id="activity-text"></p>
          </div>
          <div class="arc-controls">
            <div id="arc-track" class="timing-track" hidden><span id="arc-zone"></span><i id="activity-needle"></i></div>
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
    this.replay.addEventListener('click',()=>{
      if(this.round?.phase==='power'){this.round.retryAim();this.sync();}
      else this.restart();
    });
    // Touch can retarget the synthetic click to "Noch mal" when a hold ends a game.
    this.play.addEventListener('pointerdown',()=>{this.holdClick=false;},true);
    this.play.addEventListener('click',e=>{
      if(!this.holdClick||!e.detail)return;
      this.holdClick=false;
      e.stopPropagation();
      e.preventDefault();
    },true);
    this.action.addEventListener('pointerdown',e=>{
      const p=this.round?.phase;
      if(e.button!==0||this.heldPointer!==null)return;
      this.holdClick=!this.paused&&(p==='relieve'||p==='draw'||p==='charge');
      if(!this.holdClick)return;
      this.heldPointer=e.pointerId;this.action.setPointerCapture(e.pointerId);
      this.round?.press();this.sync();
    });
    this.action.addEventListener('pointerup',e=>{
      if(this.heldPointer!==e.pointerId)return;
      this.heldPointer=null;this.round?.release();this.sync();
    });
    const cancel=(e:PointerEvent)=>{
      if(e.pointerId===this.heldPointer){this.heldPointer=null;this.round?.cancelHold();this.sync();}
    };
    this.action.addEventListener('lostpointercapture',cancel);
    this.action.addEventListener('pointercancel',cancel);
    this.action.addEventListener('click',()=>{
      if(this.paused || !['relieve','draw','charge','flight','feedback'].includes(this.round?.phase??''))this.press();
    });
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
    return {id:r.id,phase:r.phase,stage:r.stage,held:r.held,value:r.value,aim:r.aim,power:r.power,beam:r.beam,
      relieved:r.relieved,guard:r.guard,caught:r.caught,drawGoal:r.drawGoal,speaking:r.speaking,steps:r.steps,score:r.score,scores:r.scores,paused:this.paused};
  }
  training(from:HTMLElement){
    this.focusBack=from;
    this.modal(true);
    this.root.hidden=false;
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
  open(id:GameId,best:number,report:((round:Round)=>void)|null){
    this.modal(true);
    this.onScore=report;
    this.best=best;
    this.root.hidden=false;
    this.gallery.hidden=true;
    this.play.hidden=false;
    this.root.dataset.game=id;
    this.labels['arc-olli'].parentElement!.hidden=id!=='hedge';
    this.labels['arc-icon'].innerHTML=icon(id);
    this.labels['arc-mode'].textContent=(report?'Platzrunde':'Training')+'  /  '+games[id][1];
    this.labels['activity-title'].textContent=games[id][0];
    this.round=new Round(id);
    this.restart();
  }
  close(){
    if(!this.openNow)return;
    const training=this.round&&!this.onScore;
    this.arena?.dispose();
    this.arena=null;
    this.round=null;
    this.holdClick=false;
    this.heldPointer=null;
    this.onScore=null;
    this.paused=false;
    this.labels['arc-pause'].hidden=true;
    if(training&&this.focusBack){this.training(this.focusBack);return;}
    this.root.hidden=true;
    this.modal(false);
    this.focusBack?.focus({preventScroll:true});
    this.focusBack=null;
  }
  private restart(){
    if(!this.round)return;
    this.recordImproved=false;
    this.round=new Round(this.round.id);
    this.paused=this.saved=false;
    this.heldPointer=null;
    this.holdClick=false;
    this.previous=this.lastDraw=0;
    this.lastLayout='';
    this.sync();
    this.action.focus({preventScroll:true});
  }
  private pause(on:boolean){
    const r=this.round;
    if(!r||r.phase==='done'||r.phase==='ready')return;
    this.paused=on;
    this.heldPointer=null;
    r.cancelHold();
    this.previous=0;
    this.sync();
    if(on)this.action.focus();
  }
  private press(i=0){
    if(!this.round)return;
    if(this.paused){this.pause(false);return;}
    if(this.round.phase==='done'){this.close();return;}
    this.round.press(i);
    this.sync();
  }
  private keyboard(e:KeyboardEvent,down:boolean){
    const r=this.round;
    if(!r||e.metaKey||e.altKey||e.ctrlKey)return;
    if(!['Space','Enter','KeyE','KeyR','KeyP','KeyA','KeyD','ArrowLeft','ArrowRight','Digit1','Digit2','Digit3'].includes(e.code))return;
    if(e.code==='Enter'&&e.target instanceof HTMLButtonElement&&e.target!==this.action&&this.root.contains(e.target))return;
    e.stopImmediatePropagation();
    e.preventDefault();
    if(e.repeat)return;
    if(e.code==='KeyP'&&down){this.pause(!this.paused);return;}
    if(this.paused){if(down&&['Space','Enter','KeyE'].includes(e.code))this.pause(false);return;}
    if(down&&e.code==='KeyR'){
      if(r.phase==='done')this.restart();
      else if(r.phase==='power'){r.retryAim();this.sync();}
      return;
    }
    if(['Space','Enter','KeyE'].includes(e.code)){
      if(r.phase==='sprint'||r.phase==='answer')return;
      if(down)this.press();else {r.release();this.sync();}
    }else if(down&&r.phase==='answer'&&e.code.startsWith('Digit')) this.press(Number(e.code.slice(-1))-1);
    else if(down&&r.phase==='sprint'){
      if(['ArrowLeft','KeyA','Digit1'].includes(e.code))this.press(0);
      if(['ArrowRight','KeyD','Digit2'].includes(e.code))this.press(1);
    }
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
      r.tick(delta);
      this.sync();
    }
    this.arena.draw(r,renderer,aspect);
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
      if(this.onScore)this.onScore(r);
      else{
        this.practice[r.id]=Math.max(n,this.practice[r.id]??0);
        try{localStorage.setItem(practiceKey,JSON.stringify(this.practice));}catch{ /* Session only */ }
      }
      this.recordImproved=n>this.best;
      this.best=Math.max(this.best,n);
    }
    const sprint=r.phase==='sprint', duel=r.phase==='answer';
    const meter=this.labels['arc-track'],needle=this.labels['activity-needle'],zone=this.labels['arc-zone'];
    let v=-1, center=0, width=0;
    if(r.phase==='charge'){v=r.value;center=r.flipGoal;width=2*FLIP_ZONE;}
    if(r.phase==='aim'){
      v=r.aim;
      if(r.id==='flunkyball'){center=.5;width=.49/2.65;}
      else {center=.5+r.cup.x/THROW_SPAN;width=.196/THROW_SPAN;}
    }
    if(r.phase==='power'){
      v=r.power;center=.5-(r.cup.z+.71)/POWER_SPAN;
      width=2*Math.sqrt(Math.max(0,.098**2-(r.currentAim-r.cup.x)**2))/POWER_SPAN;
    }
    if(sprint)v=r.steps/8;
    if(r.phase==='relieve'){
      v=r.relieved;
      meter.style.setProperty('--bladder',pct(v));
    }
    if(r.phase==='draw'){v=r.value;center=r.drawGoal;width=2*r.drawZone;}
    const drawSignal=r.phase==='draw'?(r.onTarget?'release':v>center?'late':'early'):'';
    if(r.id==='hedge'){
      const bladder=this.labels['arc-progress'];
      const text='Entleert · '+Math.floor(100*r.relieved)+' %';
      if(bladder.textContent!==text)bladder.textContent=text;
    }
    if(v>=0)needle.style.left=pct(v);
    const key=[r.phase,r.stage,r.speaking,r.answers.length,r.steps,r.beam,r.guard,drawSignal,r.held,r.tries,this.paused,r.hit].join('/');
    if(this.lastLayout===key)return;
    this.lastLayout=key;
    this.root.dataset.phase=r.phase;
    this.root.dataset.beam=r.beam;
    this.root.dataset.guard=r.guard;
    this.root.dataset.medal=r.phase!=='done'||r.score<58?'':r.score>=86?'gold':r.score>=73?'silver':'bronze';
    this.root.dataset.paused=String(this.paused);
    const done=r.phase==='done';
    const pause=this.labels['arc-pause'];
    pause.hidden=r.phase==='ready'||done||this.paused;
    meter.hidden=v<0||this.paused;
    zone.hidden=width===0;
    zone.style.left=pct(center-width/2);zone.style.width=pct(width);
    this.labels['arc-best'].textContent=this.best+' / 100';
    if(r.id!=='hedge')this.labels['arc-progress'].innerHTML=[0,1,2].map(i=>{
      const passed=r.scores[i]!==undefined;
      const good=(r.scores[i]??0)>=(r.id==='flunkyball'?(i===0?23:17):58);
      return '<b class="'+(passed?good?'won':'miss':r.stage===i?'current':'')+'">'+(passed?good?'✓':'×':i+1)+'</b>';
    }).join('');
    let label='', hint='', action='', headline='', tone='';
    switch(r.phase){
      case 'ready':
        label=r.id==='hedge'?'Blase leeren · Ungesehen bleiben':'Spielregeln · Ab 58 Punkten gewonnen';
        hint=games[r.id][2];
        action='Runde starten';break;
      case 'charge':
        label='Flip '+(r.stage+1)+' / 3 · Schwung';
        hint='Knopf oder Leertaste halten. Im goldenen Bereich loslassen.';
        action=r.held?'Loslassen':'Halten';break;
      case 'aim':
        label=r.id==='flunkyball'?'Flasche treffen · Versuch '+(r.tries+1)+' / 3':'Wurf '+(r.stage+1)+' / 3 · Richtung';
        hint=r.id==='flunkyball'?(r.tries?'Daneben! Du hast noch eine Chance.':'Wirf, sobald das Visier auf der Flasche liegt.'):'Stoppe das Visier auf Höhe des goldenen Bechers.';
        action=r.id==='flunkyball'?'Werfen':'Ausrichten';break;
      case 'power':
        label='Wurf '+(r.stage+1)+' / 3 · Wurfstärke';
        hint=width?'Triff die goldene Zone für die richtige Tiefe.':'Seitlich vorbei. Du kannst neu zielen.';
        action='Werfen';break;
      case 'flight':
        label='In der Luft';hint=r.id==='flipCup'?'Schafft er die Drehung?':'Jetzt zählt die Flugbahn.';break;
      case 'sprint':
        label='Sprint · '+r.steps+' / 8';
        hint='Drücke links und rechts abwechselnd. Acht Schritte in sechs Sekunden!';break;
      case 'wait':label='Reaktion';hint='Erst bei STOPP drücken!';action='Warten …';break;
      case 'stop':label='Jetzt!';headline='STOPP';action='Stopp';tone='warn';break;
      case 'relieve':
        label=r.beam==='safe'?'Beide schauen weg':r.guard+(r.beam==='warn'?' dreht sich um':' schaut her');
        headline=r.beam==='safe'?(r.held?'Läuft …':'Jetzt brunsen!'):r.beam==='warn'?'Loslassen!':'Warten!';
        tone=r.beam==='safe'?'good':'warn';
        action=r.held?'Loslassen':r.beam==='safe'?'Brunsen · halten':'Nicht brunsen';break;
      case 'draw':
        label='Zug '+(r.stage+1)+' / 3 · Bei Masl';
        headline=!r.held?'Am Loch ziehen':r.onTarget?'Jetzt loslassen!':drawSignal==='late'?'Hustenreiz!':'Noch halten …';
        tone=r.onTarget?'good':drawSignal==='late'?'warn':'';
        action=r.held?'Loslassen':'Ziehen · halten';break;
      case 'watch':
        label='Runde '+(r.stage+1)+' / 3 · '+r.pattern.length+' Sprüche merken';
        headline=r.speaking<0?'…':(r.speaking+1)+' · '+moves[r.speaking];break;
      case 'answer':
        label='Dein Konter · '+r.answers.length+' / '+r.pattern.length;
        hint=r.answers.length?'Deine Folge  '+r.answers.map(i=>i+1).join('   ·   '):'Wiederhole Ronnys Sprüche mit 1, 2 und 3.';break;
      case 'feedback':
        label=r.lastPoints+' Punkte';
        headline=r.message;tone=r.hit?'good':'warn';break;
      case 'done':
        label=r.score>=86?'Gold':r.score>=73?'Silber':r.score>=58?'Bronze':'Ziel · 58 Punkte';
        if(this.recordImproved) label+=' · Neuer Bestwert';
        headline=r.score+' / 100 Punkte';
        hint=r.message+(r.scores.length===3?'  ·  '+r.scores.join('  /  '):'');
        tone=r.score>=58?'good':'warn';
        action=this.onScore?'Zum Platz':'Spieleauswahl';break;
    }
    if(done&&r.score>=58)hint=r.id==='flunkyball'?'Wurf '+r.scores[0]+' · Sprint '+r.scores[1]+' · Reaktion '+r.scores[2]:
      r.scores.length===3?'Einzelwertungen  '+r.scores.join('  ·  '):r.message;
    if(done&&r.id==='maslHole')hint=(r.score>=58?'Masl nickt. „Komm ans Loch!“':'Masl meint, du hast das Timing noch nicht raus.')+' · '+r.scores.join(' / ');
    if(done&&r.id==='hedge'&&r.caught) label='Erwischt · '+r.guard;
    if(this.paused){label='Pause';headline='Durchatmen';hint='Deine Runde wartet.';action='Weiter';tone='';}
    if(done&&r.id==='flunkyball'&&(r.falseStart||r.steps<8))hint=r.message;
    this.labels['arc-step'].textContent=label;
    this.labels['activity-text'].textContent=hint;
    this.labels['activity-result'].textContent=headline;
    this.labels['activity-result'].dataset.tone=tone;
    this.action.textContent=action;
    this.action.hidden=!action;
    this.action.classList.toggle('held',r.held);
    this.replay.hidden=(!done&&r.phase!=='power')||this.paused;
    this.replay.textContent=done?'Noch mal':'Neu zielen';
    this.choices.forEach((b,i)=>{
      b.hidden=this.paused||(!duel&&(!sprint||i>1));
      b.textContent=sprint?(i?'D · Rechts':'A · Links'):(i+1)+' · '+moves[i];
      b.classList.toggle('next',sprint&&i===r.steps%2);
    });
  }
}
