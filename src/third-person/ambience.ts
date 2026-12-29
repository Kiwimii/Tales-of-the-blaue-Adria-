// Short synthesized environmental sounds only. Never change device volume.
export class Ambience{
  private ctx?:AudioContext;
  private noise?:AudioBuffer;
  private next=0;
  private step=0;
  private enabled=localStorage.getItem('adria-nature')!=='off';
  constructor(){
    const button=document.createElement('button');
    const sync=()=>{button.textContent='Umgebungsgeräusche · '+(this.enabled?'An':'Aus')};
    sync();button.className='dialog-choice';
    button.onclick=()=>{
      this.enabled=!this.enabled;sync();
      localStorage.setItem('adria-nature',this.enabled?'on':'off');
      if(this.enabled)this.start();else this.ctx?.suspend().catch(()=>{});
    };
    document.getElementById('menu-reset')!.before(button);
  }
  start(){
    if(!this.enabled||!window.AudioContext)return;
    try{
      this.ctx??=new AudioContext();
      this.ctx.resume().catch(()=>{});
      this.noise??=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate);
      const samples=this.noise.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
    }catch{this.enabled=false}
  }
  update(minutes:number,walking:boolean,patrol:boolean){
    const c=this.ctx;
    if(!c||!this.enabled||!this.noise||c.state!=='running')return;
    const t=c.currentTime;
    const burst=(start:number,duration:number,hz:number,volume:number,sharpness:number)=>{
      const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();
      source.buffer=this.noise!;
      filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=sharpness;
      filter.frequency.exponentialRampToValueAtTime(hz*.73,start+duration);
      gain.gain.setValueAtTime(.0001,start);
      gain.gain.exponentialRampToValueAtTime(volume,start+duration*.24);
      gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
      source.connect(filter).connect(gain).connect(c.destination);
      source.start(start,0,duration);
    };
    if((walking||patrol)&&t>this.step){
      this.step=t+(walking?.37:.64);
      burst(t,.18,patrol?850:470,.048,.8);
    }
    if(t<this.next)return;
    this.next=t+2.6+Math.random()*3;
    burst(t,1.9,360,.026,.64);
    if(minutes<420||minutes>=1260){
      for(let i=0;i<4;i++)burst(t+i*.14,.12,5500,.022,36);
    }else if(minutes<720||Math.random()<.42){
      burst(t,.24,3100+Math.random()*1000,.065,54);
      burst(t+.25,.13,3550,.045,40);
    }
  }
}
