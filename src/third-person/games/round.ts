import { throwResult } from '../pong';

export const games = {
  flipCup: ['Flip Cup','Zeltkreis','Halte gedrückt und lass im goldenen Bereich los. Lande dreimal auf dem Becherrand.'],
  beerPong: ['Beer Pong','Badesteg','Peile den goldenen Becher an. Stoppe erst die Richtung und dann die Wurfstärke.'],
  flunkyball: ['Flunkyball','Sandstrand','Triff die Flasche, sprinte mit links und rechts zurück und reagiere auf STOPP.'],
  hedge: ['In die Hecke brunsen','Zelthecke','Halte gedrückt, um in die Hecke zu pinkeln. Lass bei Gelb los, bevor Olli oder Gundula dich erwischt.'],
  maslHole: ['Komm ans Loch','Bei Masl','Masl formt mit den Händen ein Loch. Der Joint steckt zwischen seinen kleinen Fingern. Zieh dreimal am Loch und lass jeweils im goldenen Bereich los.'],
  ronnyBattle: ['Ronnys Frustduell','Seebühne','Merk dir Ronnys Sprüche und gib sie in derselben Reihenfolge zurück. Die Folgen werden länger.'],
} as const;
export type GameId = keyof typeof games;
export const moves = ['Hausrecht!', 'Einspruch!', 'Feierabend!'];
export const cupPositions = [{x:0,z:-.46},{x:-.235,z:-.90},{x:.235,z:-.90}];
export const patrol = ['Olli','Gundula'] as const;
export type Phase = 'ready'|'charge'|'aim'|'power'|'flight'|'relieve'|'draw'|'watch'|'answer'|'sprint'|'wait'|'stop'|'feedback'|'done';
const clamp = (n:number, min=0, max=1) => Math.min(max, Math.max(min,n));
const sweep = (n:number) => 1-Math.abs(1-n%2);
const points = (v:number) => Math.round(clamp(v,0,100));
export const FLIP_ZONE = .127;
export const THROW_SPAN = 1.15;
export const POWER_SPAN = .96;

export class Round {
  phase:Phase='ready';
  elapsed=0;
  clock=0;
  stage=0;
  scores:number[]=[];
  message='';
  held=false;
  value=0;
  aim=.5;
  power=.5;
  hit=false;
  lastPoints=0;
  direction=0;
  relieved=0;
  inspection=0;
  private clearFor=1.95;
  caught=false;
  tries=0;
  steps=0;
  sprintTime=0;
  reaction=0;
  falseStart=false;
  signal=0;
  pattern:number[]=[];
  answers:number[]=[];
  private feedbackTime=0;

  constructor(readonly id:GameId,private readonly random:()=>number=Math.random){}
  get score() {
    if(this.id==='flunkyball'){
      const total=this.scores.reduce((a,b)=>a+b,0);
      return (this.steps<8||this.falseStart)?Math.min(total,57):total;
    }
    if(this.id==='hedge') return this.caught ? Math.floor(50*this.relieved) :
      this.relieved===1 ? Math.max(58,points(100-3*Math.max(0,this.clock-12))) : 0;
    return points(this.scores.reduce((a,b)=>a+b,0) / 3);
  }
  get flipGoal(){return [.49,.67,.40][this.stage];}
  get cup(){return cupPositions[this.stage];}
  get currentAim(){return (this.aim-.5)*THROW_SPAN;}
  get currentDepth(){return -.71+(.5-this.power)*POWER_SPAN;}
  get guard(){return patrol[this.inspection%2];}
  get turn(){return clamp((this.elapsed-this.clearFor)/.82);}
  get beam(){
    if(this.caught) return 'danger';
    if(this.phase!=='relieve'||this.elapsed<this.clearFor) return 'safe';
    return this.elapsed<this.clearFor+.82?'warn':'danger';
  }
  get drawGoal(){return [.53,.71,.61][this.stage];}
  get drawZone(){return .155-.018*this.stage;}
  get onTarget(){return Math.abs(this.value-this.drawGoal)<=this.drawZone;}
  get beat(){ return .88-this.stage*.09; }
  get speaking(){
    return this.phase==='watch' && this.elapsed % this.beat < this.beat*.77
      ? this.pattern[Math.floor(this.elapsed/this.beat)] ?? -1 : -1;
  }

  private enter(phase:Phase) {
    this.phase=phase;
    this.elapsed=0;
    this.held=false;
  }
  private nextStage(){
    this.value=0;
    this.aim=0;
    this.power=.5;
    this.message='';
    this.hit=false;
    this.answers=[];
    switch(this.id){
      case 'flipCup':this.enter('charge');break;
      case 'beerPong':case 'flunkyball':this.enter('aim');break;
      case 'hedge':this.clock=0;this.enter('relieve');break;
      case 'maslHole':this.enter('draw');break;
      case 'ronnyBattle':
        this.pattern=Array.from({length:2+this.stage},()=>Math.floor(this.random()*3));
        this.enter('watch');break;
    }
  }

  retryAim(){
    if(this.phase==='power')this.nextStage();
  }

  press(choice=0){
    switch(this.phase){
      case 'ready':this.nextStage();break;
      case 'relieve':
        if(this.beam==='danger')this.caughtInAct();
        else this.held=true;
        break;
      case 'charge':case 'draw':this.held=true;break;
      case 'aim':
        if(this.id==='flunkyball'){
          this.tries++;
          this.direction=(this.aim-.5)*2.65;
          this.hit=Math.abs(this.direction)<=.245;
          this.enter('flight');
        } else {
          this.power=0;
          this.enter('power');
        }
        break;
      case 'power':{
        const result=throwResult(.5+(this.currentAim-this.cup.x)/.66,.5-(this.currentDepth-this.cup.z)/.66);
        this.hit=result.hit;
        this.lastPoints=result.hit ? 88+Math.round((result.score-58)*12/42) : Math.round(result.score*.78);
        this.enter('flight');break;
      }
      case 'answer':{
        if(choice<0 || choice>2) break;
        this.answers.push(choice);
        if(this.answers.length===this.pattern.length){
          const correct=this.answers.filter((a,i)=>a===this.pattern[i]).length;
          this.finishStage(points(100*correct/this.pattern.length),correct===this.pattern.length?'Ronny fehlen die Worte!':correct+' von '+this.pattern.length+' Sprüchen richtig.');
        }
        break;
      }
      case 'sprint':
        if(choice===this.steps%2){
          this.steps++;
          if(this.steps===8) this.endSprint();
        }
        break;
      case 'wait':this.finishStop(0,'Zu früh! Warte auf STOPP.');break;
      case 'stop':
        this.reaction=this.elapsed;
        this.finishStop(points(30*clamp(1.25-this.elapsed)),Math.round(this.elapsed*1000)+' ms Reaktionszeit');
        break;
    }
  }
  release(){
    if(!this.held) return;
    this.held=false;
    if(this.phase==='draw'){
      const error=Math.abs(this.value-this.drawGoal)/this.drawZone;
      const n=this.onTarget?points(100-27*error):points(48-30*(error-1));
      this.finishStage(n,this.onTarget?'Masl nickt. „Genau so!“':this.value<this.drawGoal?'Zu früh losgelassen.':'Zu lange gezogen. Du hustest!');
      return;
    }
    if(this.phase!=='charge') return;
    const deviation=Math.abs(this.value-this.flipGoal);
    this.hit=deviation<=FLIP_ZONE;
    this.lastPoints=this.hit?points(100-11*deviation/FLIP_ZONE):points(45-110*(deviation-FLIP_ZONE));
    this.enter('flight');
  }
  cancelHold(){
    this.held=false;
    if(this.phase==='charge'||this.phase==='draw') this.value=0;
  }
  private endSprint(){
    this.sprintTime=this.elapsed;
    this.scores.push(points(30*clamp((6-this.elapsed)/3.3)*this.steps/8));
    this.stage=2;
    this.signal=.85+this.random()*1.25;
    this.enter('wait');
  }
  private finishStop(n:number,summary:string){
    this.falseStart=n===0;
    this.message=this.steps<8?'Der Sprint war zu langsam. Alle acht Schritte zählen.':summary;
    this.scores.push(n);
    this.enter('done');
  }
  private finishStage(n:number,summary:string){
    this.scores.push(n);
    this.message=summary;
    this.lastPoints=n;
    this.hit=n>=58;
    this.enter('feedback');
    this.feedbackTime=1.04;
  }
  private land(){
    if(this.id==='flunkyball'){
      if(this.hit){
        this.scores.push(points(40-30*Math.abs(this.direction)-(this.tries-1)*5));
        this.stage=1;
        this.enter('sprint');
      }else if(this.tries===3){
        this.message='Dreimal vorbei. Ziele auf die Mitte der Flasche.';
        this.enter('done');
      }else this.nextStage();
    }else if(this.id==='flipCup'){
      this.finishStage(this.lastPoints,this.hit?'Sauber gelandet!':this.value<this.flipGoal?'Zu wenig Schwung.':'Zu viel Schwung.');
    }else{
      const dx=this.currentAim-this.cup.x, dz=this.currentDepth-this.cup.z;
      this.finishStage(this.lastPoints,this.hit?'Versenkt!':Math.abs(dx)>Math.abs(dz)?dx>0?'Zu weit rechts.':'Zu weit links.':dz>0?'Zu kurz.':'Zu weit geworfen.');
    }
  }
  private caughtInAct(){
    this.caught=true;
    this.message=this.guard+' hat dich beim Brunsen erwischt!';
    this.enter('done');
  }
  private relieve(dt:number){
    // Split at inspections. A slow frame must never skip a guard looking over.
    while(dt>0 && this.phase==='relieve'){
      const looks=this.clearFor+.82, end=looks+1.12;
      const step=Math.min(dt,(this.held?looks:end)-this.elapsed);
      if(this.held){
        this.relieved=Math.min(1,this.relieved+step/6.5);
        if(this.relieved===1){
          this.message='Blase leer. Olli und Gundula haben nichts gemerkt.';
          this.enter('done');
          return;
        }
      }
      this.elapsed+=step;
      dt-=step;
      if(this.held&&this.elapsed>=looks){this.caughtInAct();return;}
      if(this.elapsed>=end){
        this.inspection++;
        this.elapsed=0;
        this.clearFor=1.5+this.random()*.92;
      }
    }
  }

  tick(dt:number){
    if(dt<=0 || this.phase==='done')return;
    this.clock+=dt;
    if(this.phase==='relieve'){this.relieve(dt);return;}
    this.elapsed+=dt;
    switch(this.phase){
      case 'charge':
        if(this.held) this.value=Math.min(1,this.value+dt*(.68+.086*this.stage));
        break;
      case 'aim':
        this.aim=sweep(this.elapsed*(this.id==='beerPong'?.51+.045*this.stage:.65));
        break;
      case 'power': this.power=sweep(this.elapsed*(.55+.05*this.stage));break;
      case 'flight': if(this.elapsed>=1.15) this.land();break;
      case 'watch': if(this.elapsed>this.pattern.length*this.beat+.25) this.enter('answer');break;
      case 'draw':
        if(this.held){
          this.value=Math.min(1,this.value+dt*(.43+.06*this.stage));
          if(this.value===1)this.finishStage(0,'Hustenanfall! Zu lange gezogen.');
        }
        break;
      case 'sprint':if(this.elapsed>=6) this.endSprint();break;
      case 'wait':if(this.elapsed>=this.signal)this.enter('stop');break;
      case 'stop':if(this.elapsed>=1.25)this.finishStop(0,'Das Stoppsignal ist vorbei.');break;
      case 'feedback':
        if(this.elapsed<this.feedbackTime)break;
        if(this.stage===2) this.enter('done');
        else {this.stage++;this.nextStage();}
        break;
    }
  }
}
