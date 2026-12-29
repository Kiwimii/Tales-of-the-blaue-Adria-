const {chromium}=require('playwright'),assert=require('node:assert/strict')
async function win(p){
 return p.evaluate(()=>new Promise((resolve,reject)=>{
  const stat=()=>window.__talesThirdPerson.snapshot().activity
  const down=code=>window.dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true}))
  const up=code=>window.dispatchEvent(new KeyboardEvent('keyup',{code,bubbles:true}))
  const press=code=>{down(code);up(code)}
  const move=(x,y)=>{for(let i=0;i<Math.round(Math.abs(x));i++)press(x<0?'KeyA':'KeyD')
    for(let i=0;i<Math.round(Math.abs(y));i++)press(y<0?'KeyS':'KeyW')}
  let started=performance.now()
  const run=()=>{
   const r=stat()
   if(!r||performance.now()-started>60000){reject('timeout '+JSON.stringify(r));return}
   const phase=r.phase
   if(phase==='done'){up('Space');resolve(r);return}
   if(phase==='flip'){
     move((r.flipGoal.x-r.x)/.04,(r.y-r.flipGoal.z)/.04)
     press('Space')
   }
   if(phase==='aim'){
     if(r.id==='beerPong'){
       if(r.stage===1)press('KeyB')
       move((r.cup.x-stat().impactX)/.045,(r.y-r.cup.z)/.045)
     }else move((r.bottle-r.x)/.1,0)
     press('Space')
   }
   if(phase==='race')press('Space')
   if(phase==='sprint'&&r.passed.length<3)move((r.gates[r.passed.length]-r.lane)/.22,0)
   requestAnimationFrame(run)
  }
  requestAnimationFrame(run)
 }))
}

;(async()=>{
 const b=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader']})
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const state=()=>p.evaluate(()=>window.__talesThirdPerson.snapshot())
 const errors=[]
 const shot=async n=>{await p.waitForTimeout(380);await p.screenshot({path:'dist/'+n+'.jpg',quality:85})}
 const tap=sel=>p.locator(sel).first().tap()
 const choice=async s=>p.locator('#dialog-overlay:not([hidden]) .dialog-choice').filter({hasText:s}).first().tap()
 const action=()=>tap('#mobile-action')
 const events=async()=>{
  for(let n=0;n<3&&(await state()).modalOpen;n++){
    const t=await p.locator('#dialog-title').textContent()
    if(t.includes('Bauch'))await choice('Annehmen')
    else if(t.includes('Wohin jetzt'))await choice('Toilettengang')
    else break
  }
 }
 const target=async()=>{
  await events()
  await p.evaluate(()=>{
    const game=window.__talesThirdPerson
    const here=()=>game.snapshot().nearby===game.snapshot().objectiveTarget
    if(!here()){
      document.querySelector('#open-map').click()
      document.querySelector('#map-go').click()
      for(let j=0;j<20&&game.snapshot().walking;j++)game.step(120)
      if(!here()&&!game.snapshot().modalOpen)throw Error('Route blocked at '+game.snapshot().objective)
    }
  })
  await events()
  await action()
 }
 const close=()=>tap('#dialog-close')
 const info=async()=>{let s=await state();console.log(s.weekend.phase,s.weekend.now,s.objective,s.weekend.last)}
 try{
  p.setDefaultTimeout(7500)
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  await p.goto(require('node:url').pathToFileURL(process.cwd()+'/dist/Tales-of-the-Blaue-Adria-3D.html').href+'?quality=low&smoke=1')
  await p.waitForFunction(()=>window.__talesThirdPerson)
  await tap('#start-3d');await choice('Ins Auto')
  await shot('fahrt');await action()
  await p.waitForFunction(()=>document.querySelector('#interaction-label').textContent==='Einparken',null,{timeout:35000})
  await action();await choice('Einkaufswagen')
  await shot('laden')
  await tap('#road-help button');await tap('[aria-label="Batida de Coco hinzufügen"]')
  await tap('[aria-label="Wasser hinzufügen"]')
  await shot('regal')
  await p.setViewportSize({width:844,height:390})
  await tap('[aria-label="Wasser zurückstellen"]')
  await choice('Zur Kasse');await p.locator('#dialog-overlay:not([hidden]) #dialog-title').filter({hasText:'Kasse'}).waitFor();await shot('kasse')
  await choice('bezahlen');await choice('über Land')
  await p.setViewportSize({width:390,height:844})
  await info();await shot('adria')
  await target();await choice('öffnen');await target();await choice('markieren')
  await target();await choice('Batida');await info()
  const after=(await state()).weekend
  assert.equal(after.bag[0],0);assert.equal(after.cash,6300);assert(after.flags.gift)
  await p.reload();await tap('#start-3d');await info()
  assert.equal((await state()).weekend.cash,6300)
  await tap('#phone');await shot('handy');await close()
  for(let n=0;n<16;n++){
    const s=await state()
    if(s.weekend.phase!=='camp')break
    if(!s.modalOpen) await target()
    if((await state()).weekend.phase==='secret')break
    await tap('#dialog-choices .primary')
    await info()
  }
  await choice('Koffer ziehen');await choice('Ronny befragen');await choice('André befragen')
  await choice('Zur Abstimmung');await tap('#dialog-choices button')
  if((await p.locator('#dialog-title').innerText()).includes('Stichwahl'))await tap('#dialog-choices button')
  await choice('Abend ausklingen');await info()
  await target();await choice('Schlafen');await choice('Aufstehen')
  await info()
  if((await state()).modalOpen)await choice('Annehmen')
  await target();await choice('Teams anmelden');await choice('Susi');await info()
  for(let i=0;i<6;i++){
    if((await state()).modalOpen)await choice('Toilettengang')
    await target();await choice('Start um')
    if(i===2||i===3){
      await tap('#activity-action')
      const aim=async()=>{
        await p.waitForTimeout(550)
        const box=await p.locator('#arc-target').boundingBox()
        await p.touchscreen.tap(box.x+box.width/2,box.y+box.height/2)
        assert((await state()).activity.aligned)
      }
      await aim()
      await p.setViewportSize({width:844,height:390})
      await aim()
      await tap('#activity-action')
      await p.setViewportSize({width:390,height:844})
      await win(p);await tap('#activity-close')
    }else if(i===5){
      await choice('Weiterflüstern')
      for(let j=0;j<5;j++)await choice('Kabel')
    }else{
      await shot('sport'+i)
      for(let j=0;j<3;j++)await tap('#dialog-choices button')
    }
    await info()
  }
  if((await state()).modalOpen)await choice('Toilettengang')
  await target();await choice('Start um')
  for(let i=0;i<10;i++){
    if((await state()).modalOpen)await choice('Toilettengang')
    await target()
    if(i===4||i===5){await tap('#activity-action');await win(p);await tap('#activity-close')}
    else for(let j=0;j<(i===8||i===3?3:1);j++)await tap('#dialog-choices button')
    await info()
  }
  await target();await choice('Siegerehrung');await shot('podest')
  await choice('Gruppenfoto');await target();await choice('Schlafen');await choice('Aufstehen')
  if((await state()).modalOpen)await choice('Annehmen')
  for(let i=0;i<4;i++){await target();await tap('#dialog-choices .primary');await info()}
  await shot('sonntag')
  assert.equal((await state()).weekend.phase,'won')
  // Reuse a completed save as a fixture for both outcomes of the last appeal.
  const key='tales-blaue-adria-third-person-progress-v1'
  await p.addInitScript(key=>{
    const fixture=sessionStorage.getItem('test-fixture')
    if(fixture){
      localStorage.setItem(key,fixture)
      sessionStorage.removeItem('test-fixture')
    }
  },key)
  await p.evaluate(key=>{
    const save=JSON.parse(localStorage.getItem(key))
    Object.assign(save.weekend,{phase:'night2',now:2830,bladder:0,hunger:0})
    sessionStorage.setItem('test-fixture',JSON.stringify(save))
  },key)
  await p.reload();await tap('#start-3d')
  for(let i=1;i<=3;i++){
    await tap('#phone');await choice('Freizeit');await choice('Musikbox')
    assert.equal((await state()).weekend.warnings.length,i)
  }
  const hearing=await p.evaluate(k=>localStorage.getItem(k),key)
  await choice('Entschuldigen')
  assert((await state()).weekend.flags.pardon)
  await p.evaluate(s=>sessionStorage.setItem('test-fixture',s),hearing)
  await p.reload();await tap('#start-3d')
  await choice('War doch')
  assert.equal((await state()).weekend.phase,'ban')
  await shot('hausverbot')
  await choice('Neues Wochenende');await choice('3D-Spielstand löschen')
  await tap('#start-3d')
  assert.equal((await state()).weekend.phase,'home')
  console.log('Both appeals, ban and restart passed.')
  assert.deepEqual(errors,[])
 }catch(e){console.error(e);await shot('fehler');console.log(await state(),await p.locator('#dialog-overlay').innerText({timeout:1500}));process.exitCode=1}
 finally{await b.close()}
})()
