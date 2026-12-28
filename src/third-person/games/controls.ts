import type { Arena } from './arena';
import type { Round } from './round';

const steerKeys=['KeyA','ArrowLeft','KeyD','ArrowRight','KeyW','ArrowUp','KeyS','ArrowDown'];
const triggers=['Space','Enter','KeyE'];

// One captured pointer can steer the whole gesture, even over a button or outside the canvas.
export class Controls {
  private gesture:{id:number;x:number;y:number;flip:boolean;offsetX:number;offsetY:number}|null=null;
  private keys=new Set<string>();
  private repeat=0;
  private suppressClick=false;

  constructor(private surface:HTMLElement, private action:HTMLButtonElement,
    private current:()=>Round|null,private arena:()=>Arena|null,private refresh:()=>void){
    surface.addEventListener('pointerdown',event=>{
      this.suppressClick=false;
      const r=current();
      if(!r||event.button!==0||this.gesture||!event.isPrimary)return;
      const hold=r.phase==='draw'||r.phase==='relieve';
      const onButton=event.target===action;
      if(onButton&&!hold||!onButton&&event.target!==surface)return;
      if(!hold&&!['aim','flip','race','sprint'].includes(r.phase))return;
      this.suppressClick=true;
      // On a phone the player can start below Masl's hands to keep the ring visible.
      const surfaceRect=surface.getBoundingClientRect();
      const center=surfaceRect.top+surfaceRect.height*(surfaceRect.width<surfaceRect.height*.8?.43:.459);
      let offsetX=0;
      let offsetY=r.phase==='draw'&&event.clientY>center+.12*this.unit?event.clientY-center:0;
      // Only center the initial tap. A drag keeps its offset for fine wind corrections.
      if(r.phase==='aim'){
        const target=surface.querySelector<HTMLElement>('#arc-target')!;
        const box=target.getBoundingClientRect();
        const dx=event.clientX-box.left-box.width/2,dy=event.clientY-box.top-box.height/2;
        const tag=target.firstElementChild!.getBoundingClientRect();
        const onTag=event.clientX>=tag.left&&event.clientX<=tag.right&&event.clientY>=tag.top&&event.clientY<box.top;
        if(!target.hidden&&(onTag||Math.hypot(dx/Math.max(22,box.width/2),dy/Math.max(22,box.height/2))<=1)){
          offsetX=dx;offsetY=dy;
        }
      }
      this.gesture={id:event.pointerId,x:event.clientX,y:event.clientY,flip:r.phase==='flip',offsetX,offsetY};
      if(this.gesture.flip){
        const origin=surface.querySelector<HTMLElement>('#arc-origin')!;
        // A finger can start anywhere on the highlighted cup or its caption.
        const b=origin.getBoundingClientRect();
        if(!origin.hidden&&event.clientX>=b.left-6&&event.clientX<=b.right+6&&
            event.clientY>=b.top-6&&event.clientY<=b.bottom+28){
          this.gesture.x=b.left+b.width/2;this.gesture.y=b.top+b.height/2;
        }
      }
      surface.setPointerCapture(event.pointerId);
      if(!onButton&&!this.gesture.flip)this.point(r,event);
      if(hold)r.press();
      this.refresh();
    },true);
    // Some mobile browsers discard the first click immediately after a drag.
    // Commit a deliberate tap on release; suppress only its compatibility click.
    let tap:number|null=null;
    action.addEventListener('pointerdown',e=>{
      const phase=current()?.phase;
      if(e.isPrimary&&e.pointerType==='touch'&&(phase==='aim'||phase==='flip')&&!action.disabled)tap=e.pointerId;
    });
    action.addEventListener('pointercancel',()=>{tap=null;});
    action.addEventListener('pointerup',e=>{
      if(e.pointerId!==tap)return;
      tap=null;
      if(document.elementFromPoint(e.clientX,e.clientY)!==action||action.disabled)return;
      this.suppressClick=true;
      action.click();
    });
    surface.addEventListener('pointermove',event=>{
      const r=current(),p=this.gesture;
      if(!r||!p||p.id!==event.pointerId)return;
      this.point(r,event);this.refresh();
    });
    surface.addEventListener('pointerup',event=>{
      const r=current(),p=this.gesture;
      if(!p||event.pointerId!==p.id)return;
      this.gesture=null;
      if(!r)return;
      if(p.flip&&r.phase==='flip'&&p.y-event.clientY>this.unit*.06){
        this.gesture=p;this.point(r,event);this.gesture=null;
        r.press();
      }
      r.release();this.refresh();
    });
    const cancel=(e:PointerEvent)=>{
      if(e.pointerId===this.gesture?.id){this.reset();this.refresh();}
    };
    surface.addEventListener('pointercancel',cancel);
    surface.addEventListener('lostpointercapture',cancel);
    surface.addEventListener('click',e=>{
      if(!this.suppressClick||!e.detail)return;
      this.suppressClick=false;e.stopPropagation();e.preventDefault();
    },true);
  }
  private get unit(){return Math.min(this.surface.clientWidth,this.surface.clientHeight);}
  private point(r:Round,e:PointerEvent){
    const p=this.gesture!;
    if(p.flip){
      this.arena()?.flipPoint(r,(e.clientX-p.x)/this.surface.clientWidth,(e.clientY-p.y)/this.surface.clientHeight);
      return;
    }
    const rect=this.surface.getBoundingClientRect();
    this.arena()?.point(r,(e.clientX-p.offsetX-rect.left)/rect.width,(e.clientY-p.offsetY-rect.top)/rect.height);
  }
  reset(){
    this.keys.clear();this.repeat=0;
    this.current()?.cancelHold();
    const id=this.gesture?.id;
    this.gesture=null;
    if(id!==undefined&&this.surface.hasPointerCapture(id))this.surface.releasePointerCapture(id);
  }
  private move(r:Round,scale:number){
    const down=(i:number)=>Number(this.keys.has(steerKeys[i])||this.keys.has(steerKeys[i+1]));
    r.nudge((down(2)-down(0))*scale,(down(4)-down(6))*scale);
  }
  tick(dt:number){
    const r=this.current();
    if(!r||!this.keys.size)return;
    this.repeat+=dt;
    if(this.repeat>.14)this.move(r,dt*22);
  }
  key(e:KeyboardEvent,down:boolean,paused:boolean,pause:(on:boolean)=>void,press:(value?:number)=>void,retry:()=>void){
    const r=this.current();
    if(e.metaKey||e.altKey||e.ctrlKey)return;
    const k=e.code;
    if(![...triggers,...steerKeys,'KeyP','KeyR','KeyB','Digit1','Digit2','Digit3'].includes(k))return;
    if(k==='Enter'&&e.target instanceof HTMLButtonElement&&e.target!==this.action&&this.surface.contains(e.target))return;
    e.stopImmediatePropagation();e.preventDefault();
    if(e.repeat)return;
    if(down&&k==='KeyP'){pause(!paused);return;}
    if(paused){if(down&&triggers.includes(k))pause(false);return;}
    if(!r)return;
    if(steerKeys.includes(k)){
      if(down){
        this.keys.add(k);this.repeat=0;this.move(r,1);
      }else this.keys.delete(k);
    }else if(down&&k==='KeyB')r.toggleBank();
    else if(down&&k==='KeyR'&&r.phase==='done')retry();
    else if(triggers.includes(k)){
      if(down)press();else r.release();
    }else if(down&&r.phase==='answer'&&k.startsWith('Digit'))press(Number(k.slice(-1))-1);
    this.refresh();
  }
}
