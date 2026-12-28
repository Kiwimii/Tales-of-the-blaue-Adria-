import { throwResult } from '../pong';
import { Duel } from './duel';

export const games = {
  flipCup: ['Flip Cup','Zeltkreis','Wisch vom Becher nach oben. Richtung und Länge bestimmen Flug und Drehung. Lande kopfüber im goldenen Ring.'],
  beerPong: ['Beer Pong','Große Zeltwiese','Tippe auf den markierten Becher und dann auf „Werfen“. Bei Wind gegensteuern oder den Ball aufsetzen lassen.'],
  flunkyball: ['Flunkyball','Sandstrand','Tippe auf die Flasche und dann auf „Werfen“. Lenke danach Jule zwischen den Kühlboxen durch drei Tore ins Ziel.'],
  hedge: ['In die Hecke brunsen','Zelthecke','Halte auf der Hecke und lenke den Strahl zu den leuchtenden Blättern. Lass los, bevor Olli oder Gundula herschaut.'],
  maslHole: ['Komm ans Loch','Bei Masl','Masl formt mit den Händen ein Loch. Der Joint steckt zwischen seinen kleinen Fingern. Zieh am Loch und folge mit dem Finger seinen Händen.'],
  ronnyBattle: ['Ronnys Frustduell','Kleine Wiese','Kontere Ronnys Sprüche. Deine Antworten bestimmen, worüber er sich als Nächstes aufregt. Wer nach drei Runden mehr Frust hat, verliert.'],
} as const;
export type GameId = keyof typeof games;
export type Phase = 'ready'|'flip'|'aim'|'flight'|'race'|'sprint'|'relieve'|'draw'|'answer'|'feedback'|'done';
export const cupPositions = [
  {x:0,z:-.28},{x:-.2,z:-.67},{x:.2,z:-.67},
  {x:-.4,z:-1.06},{x:0,z:-1.06},{x:.4,z:-1.06}
];
export const flipRings=[{x:-.46,z:-.12},{x:-.15,z:-.35},{x:.715,z:.025}];
export const patrol=['Olli','Gundula'] as const;
export const clamp=(n:number,min=0,max=1)=>Math.min(max,Math.max(min,n));
const points=(n:number)=>Math.round(clamp(n,0,100));
export const gateDistance=[.23,.54,.84];
export const bushes=[.27,1.58,.91];

export class Round {
  phase:Phase='ready';
  elapsed=0;
  clock=0;
  stage=0;
  scores:number[]=[];
  message='';
  held=false;
  hit=false;
  lastPoints=0;
  x=0;
  y=0;
  touched=false;
  wind=0;
  bank=false;
  cups=[0,1,5];
  landings:{x:number;z:number;angle:number}[]=[];
  tries=0;
  bottle=.45;
  runner=0;
  lane=0;
  gates=[-.95,.95,0];
  passed:boolean[]=[];
  crossings:number[]=[];
  relieved=0;
  inspection=0;
  private clearFor=2.1;
  caught=false;
  drawn=0;
  cough=0;
  follow=0;
  duel=new Duel();

  constructor(readonly id:GameId,private readonly random:()=>number=Math.random){
    // Show the same bottle on the instructions screen and on the first attempt.
    if(id==='flunkyball'){
      const sign=random()<.5?1:-1;
      this.gates=[-sign*.95,sign*.95,random()<.5?0:-sign*.95];
      this.bottle=sign*(.39+random()*.38);
    }
  }
  get score(){
    if(this.id==='hedge')return this.caught?Math.floor(50*this.relieved):
      this.relieved===1?Math.max(58,points(100-2*Math.max(0,this.clock-12))):0;
    if(this.id==='flunkyball')return (this.scores[0]??0)+22*this.passed.filter(Boolean).length;
    if(this.id==='ronnyBattle'){
      const d=this.duel.enemy-this.duel.player;
      return d>0?Math.max(58,points(50+d*.5)):points(50+d*.5);
    }
    return points(this.scores.reduce((a,b)=>a+b,0)/3);
  }

  get cup(){return cupPositions[this.cups[this.stage]];}
  get drift(){return this.wind*(this.bank?.38:1);}
  get impactX(){return this.x+this.drift;}
  get flipStart(){return (this.stage-1)*.62;}
  get flipGoal(){return flipRings[this.stage];}
  get flipError(){return Math.hypot(this.x-this.flipGoal.x,this.y-this.flipGoal.z);}
  get angle(){return Math.PI*(3+clamp((this.flipGoal.z-this.y)*2.1,-.94,.94));}
  get guard(){return patrol[this.inspection%2];}
  get turn(){return this.caught?1:clamp((this.elapsed-this.clearFor)/.82);}
  get beam(){
    if(this.caught)return 'danger';
    if(this.phase!=='relieve'||this.elapsed<this.clearFor)return 'safe';
    return this.elapsed<this.clearFor+.82?'warn':'danger';
  }
  get patch(){return Math.min(2,Math.floor(this.relieved*3));}
  get spot(){return bushes[this.patch];}
  get holeX(){return (.112+.035*this.stage)*Math.sin(this.follow*(1.97+this.stage*.25));}
  get holeY(){return .032*Math.sin(3.2*this.follow)+.014*this.stage*Math.sin(this.follow*2.7);}
  get aligned(){
    if(this.id==='hedge')return Math.abs(this.x-this.spot)<.255;
    if(this.id==='maslHole')return Math.hypot(this.x-this.holeX,this.y-this.holeY)<.086;
    if(this.id==='flipCup')return this.flipError<.132;
    if(this.id==='flunkyball')return Math.abs(this.x-this.bottle)<.25&&this.y>=.135&&this.y<=.92;
    return Math.hypot(this.impactX-this.cup.x,this.y-this.cup.z)<=.098;
  }

  get correction(){
    if(!this.touched||this.aligned||this.phase!=='aim')return '';
    const bottle=this.id==='flunkyball';
    const dx=bottle?this.bottle-this.x:this.cup.x-this.impactX;
    const up=bottle ? clamp(this.y,.135,.92)-this.y : this.y-this.cup.z;
    if(Math.abs(up)>Math.abs(dx)||(bottle&&Math.abs(dx)<.25))return up>0?'↑ Höher zielen':'↓ Tiefer zielen';
    return dx>0?'Nach rechts ziehen →':'← Nach links ziehen';
  }

  private enter(phase:Phase){
    this.phase=phase;
    this.elapsed=0;
    this.held=false;
  }
  private newStage(){
    this.message='';
    this.hit=this.touched=false;
    this.x=this.y=0;
    switch(this.id){
      case 'flipCup':
        this.x=this.flipStart;this.y=.37;this.enter('flip');break;
      case 'beerPong':
        this.bank=false;
        if(this.stage===0)this.cups=[0,this.random()<.5?1:2,this.random()<.5?3:5];
        this.wind=this.stage===0?0:(this.random()<.5?-1:1)*(.07+.064*this.stage);
        this.y=-.12;this.enter('aim');break;
      case 'flunkyball':
        this.y=.44;this.enter('aim');break;
      case 'hedge':this.clock=0;this.x=.84;this.enter('relieve');break;
      case 'maslHole':
        this.drawn=this.cough=this.follow=0;this.enter('draw');break;
      case 'ronnyBattle':
        this.duel.deal(this.stage,this.random);this.enter('answer');break;
    }
  }

  // Coordinates use the actual table, bottle, hedge or opening, never the frame rate.
  aim(x:number,y:number){
    if(!Number.isFinite(x)||!Number.isFinite(y))return;
    if(this.phase==='flip'){
      this.x=clamp(x,this.flipStart-.39,this.flipStart+.39);this.y=clamp(y,-.51,.49);
    }else if(this.phase==='aim'&&this.id==='beerPong'){
      this.x=clamp(x,-.77,.77);this.y=clamp(y,-1.34,.53);
    }else if(this.phase==='aim'){
      this.x=clamp(x,-1.53,1.53);this.y=clamp(y,.04,1.65);
    }else if(this.phase==='sprint'||this.phase==='race'){
      this.lane=clamp(x,-1.15,1.15);
    }else if(this.phase==='relieve')this.x=clamp(x,-.02,1.94);
    else if(this.phase==='draw'){this.x=clamp(x,-.31,.31);this.y=clamp(y,-.18,.18);}
    else return;
    this.touched=true;
  }
  nudge(dx:number,dy:number){
    const scale=this.phase==='draw'?.025:this.phase==='flip'?.04:this.phase==='relieve'?.12:this.id==='flunkyball'?.1:.045;
    if(this.phase==='race'||this.phase==='sprint')this.aim(this.lane+dx*.22,0);
    else this.aim(this.x+dx*scale,this.y+dy*scale*(this.phase==='flip'||this.id==='beerPong'?-1:1));
  }
  toggleBank(){
    if(this.id==='beerPong'&&this.phase==='aim')this.bank=!this.bank;
  }
  press(choice=-1){
    switch(this.phase){
      case 'ready':this.newStage();break;
      case 'relieve':
        if(this.beam==='danger')this.caughtInAct();
        else this.held=true;
        break;
      case 'draw':this.held=true;break;
      case 'flip':
        if(!this.touched)return;
        this.hit=this.aligned;
        this.lastPoints=this.hit?points(100-145*this.flipError):points(58-70*this.flipError);
        this.landings.push({x:this.x,z:this.y,angle:this.angle});
        this.enter('flight');break;
      case 'aim':
        if(!this.touched)return;
        if(this.id==='flunkyball'){
          this.tries++;this.hit=this.aligned;
        }else{
          const shot=throwResult(.5+(this.impactX-this.cup.x)/.66,.5-(this.y-this.cup.z)/.66);
          this.hit=shot.hit;
          this.lastPoints=this.hit?points(75+shot.score*.21+(this.bank?4:0)):Math.round(shot.score*.62);
        }
        this.enter('flight');break;
      case 'race':this.enter('sprint');break;
      case 'answer':
        if(!Number.isInteger(choice)||choice<0||choice>2)return;
        const answer=this.duel.respond(choice);
        this.finishStage(answer.points,answer.message);
        break;
      case 'feedback':if(this.id==='ronnyBattle')this.advance();break;
    }
  }
  release(){this.held=false;}
  cancelHold(){this.release();}

  private finishStage(n:number,summary:string){
    this.scores.push(n);this.message=summary;this.lastPoints=n;this.hit=n>=58;
    this.enter('feedback');
  }
  private advance(){
    if(this.stage===2)this.enter('done');
    else{this.stage++;this.newStage();}
  }
  private land(){
    if(this.id==='flunkyball'){
      if(this.hit){
        this.scores.push(34-(this.tries-1)*5);this.stage=1;
        this.enter('race');
      }else if(this.tries===3){
        this.message='Dreimal vorbei. Ziel auf das Etikett der Flasche.';
        this.enter('done');
      }else this.newStage();
    }else if(this.id==='flipCup'){
      const wide=Math.abs(this.x-this.flipGoal.x)>Math.abs(this.y-this.flipGoal.z);
      this.finishStage(this.lastPoints,this.hit?'Kopfüber gelandet!':wide?'Am Ring vorbei.':this.y>this.flipGoal.z?'Zu kurz gewischt.':'Zu viel Schwung.');
    }else{
      const dx=this.impactX-this.cup.x,dz=this.y-this.cup.z;
      this.finishStage(this.lastPoints,this.hit?this.bank?'Aufsetzer versenkt!':'Volltreffer!':Math.abs(dx)>Math.abs(dz)?dx>0?'Zu weit rechts.':'Zu weit links.':dz>0?'Zu kurz.':'Zu weit geworfen.');
    }
  }

  private caughtInAct(){
    this.caught=true;
    this.message=this.guard+' hat dich beim Brunsen erwischt!';
    this.enter('done');
  }
  private relieve(dt:number){
    const looks=this.clearFor+.82,end=looks+1.12;
    if(this.held&&this.aligned){
      // A patch fills at most one third. The next one must be aimed at separately.
      this.relieved=Math.min((this.patch+1)/3,this.relieved+Math.min(dt,looks-this.elapsed)/5.65);
      if(this.relieved===1){
        this.message='Blase leer. Olli und Gundula haben nichts gemerkt.';
        this.enter('done');
        return;
      }
    }
    this.elapsed+=dt;
    if(this.held&&this.elapsed>=looks){this.caughtInAct();return;}
    if(this.elapsed>=end){
      this.inspection++;this.elapsed-=end;
      this.clearFor=1.72+this.random()*.83;
    }
  }

  private run(dt:number){
    this.runner+=clamp(this.lane-this.runner,-dt*2.7,dt*2.7);
    const i=this.passed.length;
    if(i<3&&this.elapsed>=gateDistance[i]*6){
      this.crossings.push(this.runner);
      this.passed.push(Math.abs(this.runner-this.gates[i])<.47);
      if(i===2){
        this.stage=2;
        this.scores.push(this.passed.filter(Boolean).length*22);
      }
    }
    if(this.elapsed>=6){
      this.message=this.passed.filter(Boolean).length+' von 3 Toren geschafft!';
      this.enter('done');
    }
  }
  private draw(dt:number){
    if(!this.held)return;
    const good=this.aligned;
    this.follow+=dt;
    if(good)this.drawn=Math.min(1,this.drawn+dt/2.65);
    else this.cough+=dt/1.82;
    if(this.cough>=1)this.finishStage(0,'Hustenanfall! Das Loch war zu weit weg.');
    else if(this.drawn===1)this.finishStage(points(100-39*this.cough),'Masl nickt. „Genau so!“');
  }

  tick(dt:number){
    if(!Number.isFinite(dt)||dt<=0||this.phase==='done')return;
    if(this.phase==='relieve'||this.phase==='draw'||this.phase==='sprint'){
      // Integrate steering and inspections at sub-frame granularity even on a slow phone.
      const phase=this.phase;
      for(let left=dt;left>0&&this.phase===phase;){
        const step=Math.min(left,1/90);left-=step;
        this.clock+=step;
        if(phase==='relieve')this.relieve(step);
        else{
          this.elapsed+=step;
          if(phase==='draw')this.draw(step);else this.run(step);
        }
      }
      return;
    }
    this.clock+=dt;
    this.elapsed+=dt;
    if(this.phase==='flight'&&this.elapsed>=1.15)this.land();
    if(this.phase==='feedback'&&this.id!=='ronnyBattle'&&this.elapsed>=1.18)this.advance();
  }
}
