import { describe,expect,it } from 'vitest';
import { Vector3, type PerspectiveCamera, type Scene, type WebGLRenderer } from 'three';
import { Arena } from '../src/third-person/games/arena';
import { Round } from '../src/third-person/games/round';

// Test the real scene and camera matrices, stopping just short of GPU rasterization.
const renderer={render(_scene:Scene,camera:PerspectiveCamera){camera.updateMatrixWorld();}} as WebGLRenderer;
const screens=[[320,568],[390,812],[812,375],[640,320],[1440,900]];
function marker(arena:Arena,r:Round){
  const target={style:{}} as HTMLElement;
  arena.placeTarget(r,target,{hidden:true} as HTMLElement);
  return {x:parseFloat(target.style.left)/100,y:parseFloat(target.style.top)/100};
}

describe('Touch targets in the 3D arena',()=>{
  it('projects both bottle positions into the playable area, even after rotation',()=>{
    const arena=new Arena('flunkyball',false,true);
    for(const n of [.01,.99]){
      const r=new Round('flunkyball',()=>n);
      const preview=r.bottle;
      r.press();
      expect(r.bottle).toBe(preview);
      for(const [w,h] of screens){
        arena.draw(r,renderer,w/h);
        const {x,y}=marker(arena,r);
        expect(x*w).toBeGreaterThan(30);
        expect((1-x)*w).toBeGreaterThan(30);
        expect(y).toBeGreaterThan(.28);
        expect(y).toBeLessThan(.6);
        arena.point(r,x,y);
        expect(r.aligned).toBe(true);
        r.aim(r.bottle,.09);
        expect(r.correction).toContain('Höher');
        r.aim(r.bottle,1.3);
        expect(r.correction).toContain('Tiefer');
      }
    }
    arena.dispose();
  });
  it('keeps the pin on the rim while the landing point moves with wind',()=>{
    const arena=new Arena('beerPong',false,true);
    for(const n of [.1,.9]){
      const r=new Round('beerPong',()=>n);
      r.press();
      for(let stage=0;stage<3;stage++){
        for(const [w,h] of screens){
          arena.draw(r,renderer,w/h);
          const {x,y}=marker(arena,r);
          expect(y*h).toBeGreaterThan(85);
          expect(y).toBeLessThan(.55);
          arena.point(r,x,y);
          expect(r.x).toBeCloseTo(r.cup.x);
          expect(r.y).toBeCloseTo(r.cup.z);
          expect(r.aligned).toBe(stage===0);
          if(stage>0){
            expect(r.correction).toContain(r.wind>0?'links':'rechts');
            const landing={style:{},hidden:false} as HTMLElement;
            arena.placeTarget(r,{style:{}} as HTMLElement,landing);
            arena.point(r,2*x-parseFloat(landing.style.left)/100,y);
            expect(r.aligned).toBe(true);
            expect(r.correction).toBe('');
          }
        }
        r.press();expect(r.hit).toBe(true);r.tick(1.3);r.tick(1.3);
      }
    }
    arena.dispose();
  });
  it('maps a swipe from each cup to the displayed ring, independent of screen shape',()=>{
    const arena=new Arena('flipCup',false,true);
    const r=new Round('flipCup');
    r.press();
    for(let i=0;i<3;i++){
      for(const [w,h] of screens){
        arena.draw(r,renderer,w/h);
        const {x,y}=marker(arena,r);
        const start=new Vector3(r.flipStart,.94,.54).project(arena.camera);
        const dy=y-(1-start.y)/2;
        expect(-dy*h).toBeGreaterThan(.06*Math.min(w,h));
        arena.flipPoint(r,x-(1+start.x)/2,dy);
        expect(r.flipError).toBeCloseTo(0);
      }
      r.press();r.tick(1.3);r.tick(1.3);
    }
    expect(r.scores).toEqual([100,100,100]);
    arena.dispose();
  });
});
