import { createReadStream, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { tmpdir } from 'node:os';
import { spawn } from 'node:child_process';

const root = join(process.cwd(), 'docs/third-person');
if (!existsSync(join(root, 'index.html'))) throw new Error('Build docs/third-person is missing.');
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };
const prefix = '/Tales-of-the-blaue-Adria-/third-person/';
const server = createServer((request, response) => {
  const pathname = new URL(request.url ?? '/', 'http://127.0.0.1').pathname;
  const relative = pathname.startsWith(prefix) ? pathname.slice(prefix.length) : pathname.replace(/^\/+/, '');
  const safe = normalize(relative || 'index.html').replace(/^(\.\.[/\\])+/, '');
  const file = join(root, safe);
  if (!file.startsWith(root) || !existsSync(file)) { response.writeHead(404).end('Not found'); return; }
  response.setHeader('content-type', mime[extname(file)] ?? 'application/octet-stream');
  createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(4183, '127.0.0.1', resolve));

const pageUrl = 'http://127.0.0.1:4183/Tales-of-the-blaue-Adria-/third-person/?smoke=1&quality=low';
const debuggingPort = 9333;
const profile = mkdtempSync(join(tmpdir(), 'adria-3d-smoke-'));
const candidates = [process.env.CHROME_BIN,
  ...(process.platform === 'win32' ? ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'] : []),
  'google-chrome', 'chromium', 'chromium-browser'].filter(Boolean);
let browser;
for (const candidate of candidates) {
  browser = spawn(candidate, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage',
    '--disable-background-networking', '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows', '--disable-component-update', '--disable-extensions', '--disable-sync',
    '--disable-features=MediaRouter,Translate,OptimizationGuideModelDownloading,OptimizationHints,PushMessaging,Notifications,BackgroundSync,PeriodicBackgroundSync',
    '--no-first-run', '--no-default-browser-check', '--mute-audio', '--window-size=1440,900',
    `--remote-debugging-port=${debuggingPort}`, `--user-data-dir=${profile}`, pageUrl,
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  const started = await new Promise((resolve) => {
    let settled = false;
    browser.once('spawn', () => { settled = true; resolve(true); });
    browser.once('error', () => { if (!settled) resolve(false); });
  });
  if (started) break;
  browser = undefined;
}
if (!browser) { server.close(); throw new Error('No Chromium-compatible browser found for third-person smoke test.'); }

let stderr = '';
browser.stderr.on('data', (chunk) => { stderr += chunk; });

try {
  const target = await waitForTarget(debuggingPort, pageUrl, 18000);
  const session = await connectDevTools(target.webSocketDebuggerUrl);
  try {
    await session.command('Runtime.enable');
    await session.command('Page.enable');
    await session.command('Page.bringToFront');
    await waitFor(session, `Boolean(window.__talesThirdPerson?.step)`, 24000, Boolean);
    await evaluate(session, `window.__talesThirdPerson.step(2)`);
    const initial = await waitFor(session, `(() => window.__talesThirdPerson?.snapshot?.())()`, 24000, (state) => (
      state?.weekend?.phase === 'home' && state.npcCount >= 16 && state.interactionCount >= 19 && state.renderCalls > 0 && state.triangles > 0 && !state.contextLost
    ));
    assert(initial.site === 'blaue-adria-weiherstrasse-1' && initial.player.x > 0 && initial.player.z < 0,
      'Expected the new map with the northeast arrival.');
    assert(initial.startVisible, 'Start overlay must be visible before beginning.');
    assert(!initial.legacySaveTouched, 'Third-person bootstrap must not write the 2D save key.');

    const coverTurn = await evaluate(session, `(() => {
      const button = document.querySelector('#start-3d');
      button.dispatchEvent(new KeyboardEvent('keydown', {code:'ArrowRight', bubbles:true}));
      return window.__talesThirdPerson.snapshot().coverYaw;
    })()`);
    assert(Math.abs(coverTurn - initial.coverYaw)>.05, 'The camp should rotate before starting the game.');
    const preview = await evaluate(session, `(() => {
      document.querySelector('#start-map').click();
      const open = Boolean(document.querySelector('.minimap-card.expanded'));
      document.querySelector('#map-close').click();
      return open && !window.__talesThirdPerson.snapshot().progressSaved;
    })()`);
    assert(preview,'Map preview should open without starting the story.');
    await evaluate(session, `document.querySelector('#start-games').click()`);
    for (const id of ['flipCup','beerPong','flunkyball','ronnyBattle','maslHole','hedge']) {
      await evaluate(session, `document.querySelector('[data-station="${id}"]').click()`);
      await waitFor(session, `window.__talesThirdPerson.snapshot().activity`, 6000, state => state?.id === id && state.phase === 'ready');
      await evaluate(session, `document.querySelector('#activity-action').click()`);
      await waitFor(session, `window.__talesThirdPerson.snapshot().activity`, 6000, state => state?.id === id && state.phase !== 'ready');
      if (id === 'hedge' || id === 'maslHole') {
        const station = await evaluate(session, `window.__talesThirdPerson.snapshot().activity`);
        assert(station.phase === (id === 'hedge' ? 'relieve' : 'draw'), 'Unexpected game at ' + id);
        if (id === 'hedge') {
          await evaluate(session, `for(let i=0;i<5;i++){
            window.dispatchEvent(new KeyboardEvent('keydown', {code:'KeyA'}));
            window.dispatchEvent(new KeyboardEvent('keyup', {code:'KeyA'}));
          }`);
        }
        await evaluate(session, `window.dispatchEvent(new KeyboardEvent('keydown', {code:'Space'}))`);
        await waitFor(session, `window.__talesThirdPerson.snapshot().activity`, 5000,
          s => s.held && (id === 'hedge' ? s.relieved > 0 : s.drawn > 0));
        await evaluate(session, `window.dispatchEvent(new KeyboardEvent('keyup', {code:'Space'}))`);
      }
      await evaluate(session, `document.querySelector('#activity-close').click()`);
    }
    await evaluate(session, `document.querySelector('#activity-close').click()`);
    const afterPractice = await evaluate(session, `window.__talesThirdPerson.snapshot()`);
    assert(afterPractice.startVisible && !afterPractice.started && !afterPractice.progressSaved && !afterPractice.contextLost, 'Training must preserve the campaign and return to the title.');
    // Exercise the new prologue before walking the original arrival route.
    await evaluate(session, `document.querySelector('#start-3d').click()`);
    const choice = async label=>{
      await waitFor(session,`(()=>{const b=[...document.querySelectorAll('#dialog-overlay:not([hidden]) .dialog-choice')].find(e=>e.innerText.includes('${label}'));if(!b)return false;b.click();return true})()`,12000,Boolean);
    };
    await choice('Ins Auto');
    await evaluate(session,`document.querySelector('#mobile-action').click()`);
    await waitFor(session,`document.querySelector('#interaction-label').textContent==='Einparken'`,35000,Boolean);
    await evaluate(session,`document.querySelector('#mobile-action').click()`);
    await choice('Einkaufswagen');
    await evaluate(session,`document.querySelector('#road-help button:last-child').click()`);
    await choice('Ohne Einkauf');
    await choice('direkt los');
    await waitFor(session, `window.__talesThirdPerson.snapshot()`, 5000, (state) => state.started && !state.modalOpen);
    const screenshot = await session.command('Page.captureScreenshot', { format: 'png' });
    assert((screenshot?.result?.data?.length ?? 0) > 20000, 'Rendered 3D screenshot is unexpectedly empty.');

    const orbit = await evaluate(session, `(() => {
      const game = window.__talesThirdPerson;
      const before = game.snapshot();
      window.dispatchEvent(new KeyboardEvent('keydown', {code:'ArrowRight'}));
      game.step(32);
      window.dispatchEvent(new KeyboardEvent('keyup', {code:'ArrowRight'}));
      const after = game.snapshot();
      return Math.abs(before.camera.yaw-after.camera.yaw)>.8 &&
        before.player.x===after.player.x && before.player.z===after.player.z;
    })()`);
    assert(orbit, 'Orbiting should change the view without moving the player.');
    const interrupted = await evaluate(session, `(() => {
      const game=window.__talesThirdPerson;
      document.querySelector('#mobile-action').click();
      const moving=game.snapshot().walking;
      window.dispatchEvent(new KeyboardEvent('keydown', {code:'KeyS'}));
      game.step(2);
      window.dispatchEvent(new KeyboardEvent('keyup', {code:'KeyS'}));
      return moving && !game.snapshot().walking;
    })()`);
    assert(interrupted, 'Manual movement must cancel navigation.');
    for (const expected of ['reservationBoard', 'gundula', 'taucherplatz']) {
      const arrived = await evaluate(session, `(() => {
        const game=window.__talesThirdPerson;
        document.querySelector('#open-map').click();
        document.querySelector('#map-go').click();
        for(let i=0;i<5 && game.snapshot().walking;i++) game.step(120);
        const now = game.snapshot();
        if (now.modalOpen || now.walking || now.nearby !== now.objectiveTarget) return false;
        document.querySelector('#mobile-action').click();
        return true;
      })()`);
      assert(arrived, 'Guided walk failed before ' + expected);
      await waitFor(session, `Boolean(document.querySelector('#dialog-overlay:not([hidden]) .dialog-choice'))`, 3000, Boolean);
      await evaluate(session, `document.querySelector('#dialog-overlay .dialog-choice.primary')?.click()`);
      await waitFor(session, `window.__talesThirdPerson.snapshot()`, 4000, (state) => state.objective === expected);
    }

    const gate = await evaluate(session, `window.__talesThirdPerson.snapshot()`);
    assert(gate.gateOpen && gate.questIndex === 3, `Arrival gate did not open after authority step: ${JSON.stringify(gate)}`);

    await evaluate(session, `window.__talesThirdPerson.teleportPlan(990,1050)`);
    const before = await evaluate(session, `window.__talesThirdPerson.snapshot().player`);
    await evaluate(session, `window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW'}))`);
    await evaluate(session, `window.__talesThirdPerson.step(30)`);
    await evaluate(session, `window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW'}))`);
    const after = await evaluate(session, `window.__talesThirdPerson.snapshot().player`);
    assert(Math.hypot(after.x - before.x, after.z - before.z) > 0.3, 'Keyboard movement did not move the 3D player.');

    await evaluate(session, `window.__talesThirdPerson.persist()`);
    const saved = await evaluate(session, `window.__talesThirdPerson.snapshot()`);
    assert(saved.progressSaved && saved.gameSaved && !saved.legacySaveTouched, `Separated saves are incomplete: ${JSON.stringify(saved)}`);
    const runtimeErrors = stderr.split('\n').filter((line) => /uncaught|referenceerror|typeerror|syntaxerror/i.test(line));
    if (runtimeErrors.length) throw new Error(`Third-person browser runtime exception detected:\n${runtimeErrors.join('\n')}`);
    console.log('Third-person browser smoke passed: WebGL rendered, six practice games opened, start flow worked, camera rotated, three arrival objectives reached on foot, the gate opened, keyboard movement worked and saves stayed isolated.');
  } finally {
    session.close();
  }
} finally {
  if (browser.exitCode === null && browser.signalCode === null) {
    await new Promise(resolve => { browser.once('exit', resolve); browser.kill('SIGKILL'); });
  }
  server.close();
  rmSync(profile, { recursive: true, force: true, maxRetries: 6, retryDelay: 200 });
}

async function waitForTarget(port, url, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await response.json();
      const target = targets.find((entry) => entry.type === 'page' && entry.url.startsWith(url));
      if (target) return target;
    } catch { /* browser is still starting */ }
    await delay(180);
  }
  throw new Error(`Third-person DevTools target did not appear.\n${stderr.slice(-4000)}`);
}

async function connectDevTools(url) {
  const socket = new WebSocket(url);
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('DevTools connection timed out.')), 8000);
    socket.addEventListener('open', () => { clearTimeout(timeout); resolve(); }, { once: true });
    socket.addEventListener('error', () => { clearTimeout(timeout); reject(new Error('DevTools connection failed.')); }, { once: true });
  });
  let nextId = 1;
  const pending = new Map();
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(String(event.data));
    if (!message.id || !pending.has(message.id)) return;
    const entry = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) entry.reject(new Error(message.error.message));
    else entry.resolve(message);
  });
  return {
    command(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = nextId++;
        const timeout = setTimeout(() => { pending.delete(id); reject(new Error(`DevTools command timed out: ${method}`)); }, 60000);
        pending.set(id, {
          resolve(value) { clearTimeout(timeout); resolve(value); },
          reject(error) { clearTimeout(timeout); reject(error); },
        });
        socket.send(JSON.stringify({ id, method, params }));
      });
    },
    close() { socket.close(); },
  };
}

async function evaluate(session, expression) {
  const response = await session.command('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (response?.result?.exceptionDetails) {
    const details = response.result.exceptionDetails;
    const description = details.exception?.description ?? details.text ?? 'Unknown browser exception';
    const frames = details.stackTrace?.callFrames?.map((frame) => `${frame.functionName || '<anonymous>'} (${frame.url}:${frame.lineNumber + 1}:${frame.columnNumber + 1})`).join('\n') ?? '';
    throw new Error(`Runtime.evaluate failed: ${description}${frames ? `\n${frames}` : ''}\n${stderr.slice(-4000)}`);
  }
  return response?.result?.result?.value;
}

async function waitFor(session, expression, timeoutMs, predicate) {
  const deadline = Date.now() + timeoutMs;
  let latest;
  while (Date.now() < deadline) {
    latest = await evaluate(session, expression);
    if (predicate(latest)) return latest;
    await delay(160);
  }
  throw new Error(`Browser condition timed out. State: ${JSON.stringify(latest)}\n${stderr.slice(-4000)}`);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function delay(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }
