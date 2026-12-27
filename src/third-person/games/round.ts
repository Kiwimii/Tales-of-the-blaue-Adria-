import { throwResult } from '../pong';

export const games = {
  flipCup: ['Flip Cup','Zeltkreis','Halte gedrückt und lass im goldenen Bereich los. Lande dreimal auf dem Becherrand.'],
  beerPong: ['Beer Pong','Badesteg','Peile den goldenen Becher an. Stoppe erst die Richtung und dann die Wurfstärke.'],
  flunkyball: ['Flunkyball','Sandstrand','Triff die Flasche, sprinte mit links und rechts zurück und reagiere auf STOPP.'],
  hedge: ['Heimlich vorbei','An der Hecke','Halte zum Schleichen gedrückt. Lass vor dem roten Licht los. Beim dritten Alarm ist Schluss.'],
  maslHole: ['Komm ans Loch','Masls Kugelbahn','Tippe auf die Bahn oder lenke mit WASD. Versenke die Kugel in den drei leuchtenden Löchern.'],
  ronnyBattle: ['Ronnys Frustduell','Seebühne','Merk dir Ronnys Sprüche und gib sie in derselben Reihenfolge zurück. Die Folgen werden länger.'],
} as const;
export type GameId = keyof typeof games;
export const moves = ['Hausrecht!', 'Einspruch!', 'Feierabend!'];
export const cupPositions = [{x:0,z:-.46},{x:-.235,z:-.90},{x:.235,z:-.90}];
export const goals = [{x:-.88,z:-.80},{x:.96,z:.58},{x:.54,z:-.89}];
export const pins = [[-.35,.4],[.65,.03],[-.65,-.27],[.05,-.56],[.29,.765]];
export type Phase = 'ready'|'charge'|'aim'|'power'|'flight'|'walk'|'roll'|'watch'|'answer'|'sprint'|'wait'|'stop'|'feedback'|'done';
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
  distance=0;
  alarms=0;
  tries=0;
  steps=0;
  sprintTime=0;
  reaction=0;
  falseStart=false;
  signal=0;
  pattern:number[]=[];
  answers:number[]=[];
  ball={x:0,z:.88,vx:0,vz:0};
  target:{x:number;z:number}|null=null;
  axis={x:0,z:0};
  private feedbackTime=0;

  constructor(readonly id:GameId,private readonly random:()=>number=Math.random){}
  get score() {
    if(this.id==='flunkyball'){
      const total=this.scores.reduce((a,b)=>a+b,0);
      return (this.steps<8||this.falseStart)?Math.min(total,57):total;
    }
    if(this.id==='hedge') return this.alarms>=3 ? 25 : points(this.distance*100-this.alarms*18);
    return points(this.scores.reduce((a,b)=>a+b,0) / 3);
  }
  get flipGoal(){return [.49,.67,.40][this.stage];}
  get cup(){return cupPositions[this.stage];}
  get currentAim(){return (this.aim-.5)*THROW_SPAN;}
  get currentDepth(){return -.71+(.5-this.power)*POWER_SPAN;}
  get beam(){
    const t=this.elapsed%3.25;
    return t<1.6 ? 'safe' : t<2.32 ? 'warn' : 'danger';
  }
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
      case 'hedge':this.enter('walk');break;
      case 'maslHole':this.target=null;this.enter('roll');break;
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
      case 'charge':case 'walk':this.held=true;break;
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
    if(this.phase!=='charge') return;
    const deviation=Math.abs(this.value-this.flipGoal);
    this.hit=deviation<=FLIP_ZONE;
    this.lastPoints=this.hit?points(100-11*deviation/FLIP_ZONE):points(45-110*(deviation-FLIP_ZONE));
    this.enter('flight');
  }
  cancelHold(){
    this.held=false;
    if(this.phase==='charge') this.value=0;
    this.axis={x:0,z:0};
    this.target=null;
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
  private steer(dt:number){
    const b=this.ball, target=goals[this.stage];
    // Integrate with small steps so a slow frame can't skip a bumper or pocket.
    while(dt>0){
      const step=Math.min(dt,1/120);
      dt-=step;
      const x=this.target?(this.target.x-b.x)*3.9:this.axis.x;
      const z=this.target?(this.target.z-b.z)*3.9:this.axis.z;
      const factor=1.46/Math.max(1,Math.hypot(x,z));
      const drag=1-Math.exp(-7*step);
      b.vx+=(x*factor-b.vx)*drag;
      b.vz+=(z*factor-b.vz)*drag;
      b.x+=b.vx*step; b.z+=b.vz*step;
      for(const [px,pz] of pins){
        const dx=b.x-px,dz=b.z-pz;
        const d=Math.hypot(dx,dz);
        if(d>=.191) continue;
        const nx=d?dx/d:1,nz=d?dz/d:0;
        b.x=px+.191*nx;b.z=pz+.191*nz;
        const speed=Math.min(0,b.vx*nx+b.vz*nz);
        b.vx-=speed*nx*1.65;b.vz-=speed*nz*1.65;
      }
      if(Math.abs(b.x)>1.12){b.x=clamp(b.x,-1.12,1.12);b.vx*=-.48;}
      if(Math.abs(b.z)>1.02){b.z=clamp(b.z,-1.02,1.02);b.vz*=-.48;}
      if(Math.hypot(b.x-target.x,b.z-target.z)<.13){
        Object.assign(b,target,{vx:0,vz:0});
        this.target=null;
        this.finishStage(points(Math.max(30,100-Math.max(0,this.elapsed-5)*4)),this.elapsed.toFixed(1).replace('.',',')+' s bis ins Loch');
        break;
      }
    }
  }

  tick(dt:number){
    if(dt<=0 || this.phase==='done')return;
    this.clock+=dt;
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
      case 'walk':
        if(this.held && this.beam==='danger'){
          this.alarms++;
          this.distance=Math.floor(this.distance*3)/3;
          this.message='Erwischt! Zurück zum letzten Versteck.';
          this.enter(this.alarms>=3?'done':'feedback');
          this.feedbackTime=1.15;
        }else if(this.held){
          this.distance=Math.min(1,this.distance+dt/7.35);
          this.stage=Math.min(2,Math.floor(this.distance*3));
          if(this.distance===1){
            this.message=this.alarms?'Gerade noch entwischt!':'Unbemerkt am Ziel!';
            this.enter('done');
          }
        }
        break;
      case 'roll':this.steer(dt);break;
      case 'sprint':if(this.elapsed>=6) this.endSprint();break;
      case 'wait':if(this.elapsed>=this.signal)this.enter('stop');break;
      case 'stop':if(this.elapsed>=1.25)this.finishStop(0,'Das Stoppsignal ist vorbei.');break;
      case 'feedback':
        if(this.elapsed<this.feedbackTime)break;
        if(this.id==='hedge') this.nextStage();
        else if(this.stage===2) this.enter('done');
        else {this.stage++;this.nextStage();}
        break;
    }
  }
}
