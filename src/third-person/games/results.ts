import type { GameStore } from '../../game/state/GameStore';
import { recordMetaActivity } from '../../game/storeAdapter';
import type { Round } from './round';

// Only games played at a station affect the camper. Training has no store callback.
export function applyStationResult(store:GameStore, round:Round){
  const {id,score}=round;
  const won=score>=58;
  if(id==='hedge'){
    const bladder=store.snapshot().needs.bladder;
    recordMetaActivity(store,id,won,score,{
      needs:{bladder:-bladder*round.relieved},
      flags:won?{hedgeRelieved:true,hedgeCleanGetaway:true}:{hedgeCaught:true},
      minutes:won?4:5,
    },round.message);
  }else if(id==='maslHole'){
    recordMetaActivity(store,id,won,score,won
      ? {needs:{highness:42,energy:-8,courage:6},relationships:{masl:9},flags:{maslHoleMastered:true},minutes:12}
      : {needs:{highness:20,energy:-5},relationships:{masl:3},minutes:9},
      'Komm ans Loch bei Masl · '+score+' von 100 Punkten.');
  }else{
    store.recordActivity(id==='ronnyBattle'?'battle':id,won,score>=86?'perfect':won?'solid':'failed',score);
  }
}
