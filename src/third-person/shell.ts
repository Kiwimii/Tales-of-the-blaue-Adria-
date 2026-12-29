const paths = {
  phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2 M10 5h4 M11 19h2',
  map: 'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17 M15 5v17',
  bag: 'M9 5V4a3 2 0 0 1 6 0v1 M4 12a8 7 0 0 1 16 0v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z M8 21v-6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6 M11 9h2',
  pause:'M8 5v14 M16 5v14',
  route:'M4 20l5-5 M3 15v6h6 M10 7a5 5 0 1 1 10 0c0 3-5 8-5 8S10 10 10 7Z M15 7v.1',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z M15 10a3 3 0 1 1-6 0a3 3 0 0 1 6 0Z',
  play:'M7 4l12 8-12 8Z',
  game:'M7 5h10q4 0 5 10c.6 5-2 6-5 3l-2-2H9l-2 2c-3 3-5.6 2-5-3Q3 5 7 5Z M6 11h4m-2-2v4 M17 9v.3 M15 12v.3',
  arrow:'M4 12h16 M14 6l6 6-6 6',
  close:'M6 6l12 12 M18 6L6 18',
  next:'M4 8h14l-3-3 M20 16H6l3 3',
  sprint:'M5 18l7-6 7 6 M5 11l7-6 7 6',
  clock:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0Z M12 6v6l4 2',
  bolt:'M13 2L4 14h7l-1 8 10-13h-8Z',
  water:'M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0C19 10 14 6 12 2Z M9 15q0 2 2 3',
  wc:'M12 2v20 M3 6h5v12H3Z M16 6h5v12h-5Z',
  drink:'M4 5h12v16H4z M16 8h3q2 0 2 2v5q0 2-2 2h-3 M8 9v8m4-8v8',
  cloud:'M6 18a4 4 0 1 1 0-8A6 6 0 0 1 18 9a4.5 4.5 0 1 1 0 9Z',
  check:'M5 12l5 5L20 6',
  stop:'M6 6h12v12H6z',
};
export function icon(name: keyof typeof paths): string {
  return `<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}

// An embroidered tent, two pines and a sunset over the lake.
const patch = `<svg class="patch" viewBox="0 0 132 76" aria-hidden="true">
  <g stroke="#ffda82" stroke-width="2.5" stroke-linecap="round" fill="none">
    <path d="M66 2v6m-15-2 2 5M40 14l4 4M82 6l-3 6m14 2-5 5M27 27l8 3m71-3-7 3"/>
    <path fill="#ffc365" stroke="none" d="M40 42a26 26 0 0 1 52 0h-8L66 21 47 42z"/>
    <path stroke="#fff4cc" stroke-width="3" stroke-linejoin="round" d="M43 52 70 21M89 52 62 21M30 52h72M57 52l9-13 9 13M21 52V36m-9 10 9-17 9 17M105 52V31m-11 13 11-22 11 22M6 52h29m61 0h30"/>
    <path stroke="#94e0ce" stroke-width="3.5" d="M22 60h18m8 0h36m8 0h14m-68 7h15m8 0h32m-41 6h19"/>
  </g></svg>`;

function meter(id: string, label: string, shape: keyof typeof paths): string {
  return `<div class="need-row" data-meter="${id}">${icon(shape)}<span>${label}</span><i><b></b></i><strong>0 %</strong></div>`;
}

export function shell(): string {
  return `
    <main class="third-person-shell">
      <canvas id="third-person-canvas" tabindex="0" aria-label="3D-Spielwelt"></canvas>
      <div class="world-vignette" aria-hidden="true"></div>
      <div id="hud">
        <header class="top-hud">
          <section class="objective-card" aria-labelledby="objective-title">
            <div class="task">
              <span class="eyebrow" id="objective-kicker"></span>
              <h1 id="objective-title"></h1>
            </div>
            <button type="button" id="face-objective" aria-label="Kamera zum Ziel drehen und Weg zeigen" title="Weg zeigen (F)">
              <i id="bearing">${icon('arrow')}</i><b id="objective-distance"></b>
            </button>
          </section>
          <div class="tools">
            <button type="button" class="round" id="phone" aria-label="Handy öffnen">${icon('phone')}</button>
            <div id="time">${icon('clock')}<strong id="hud-clock"></strong></div>
            <button class="round" id="open-map" type="button" aria-label="Platzplan öffnen" title="Platzplan (M)">${icon('map')}</button>
            <button class="round" id="open-bag" type="button" aria-label="Rucksack und Körperzustand" title="Rucksack (B)">${icon('bag')}</button>
            <button class="round" id="open-menu" type="button" aria-label="Pause und Einstellungen" title="Pause (Esc)">${icon('pause')}</button>
          </div>
        </header>
        <button id="week-status" type="button"></button>
        <div id="road-help"></div>
        <div class="mobile-controls" aria-label="Mobile Spielsteuerung">
          <div id="mobile-joystick" class="mobile-joystick"><i id="mobile-joystick-knob"></i></div>
          <button id="mobile-sprint" type="button" title="Zum Sprinten gedrückt halten">${icon('sprint')}Sprint</button>
        </div>
        <div class="action-dock">
          <div class="other-actions">
            <button id="cycle-action" type="button" hidden>${icon('next')}Wechseln <kbd>R</kbd></button>
            <button id="go-instead" type="button" hidden>${icon('route')}Zum Ziel</button>
          </div>
          <button id="mobile-action" class="primary" type="button" hidden>
            <i id="action-icon"></i><span id="interaction-label"></span><kbd>E</kbd>
          </button>
        </div>
        <div class="desktop-help"><kbd>WASD</kbd> Laufen <kbd>Shift</kbd> Sprint <kbd>↔ ↕</kbd> Kamera <kbd>F</kbd> Weg</div>
        <div class="touch-help" hidden>Wischen zum Drehen · Zwei Finger zum Zoomen</div>
      </div>

      <section id="start-overlay" class="modal-backdrop start-overlay" role="dialog" aria-modal="true" aria-labelledby="game-title">
        <article class="start-panel">
          <div class="wordmark">
            ${patch}
            <h2 id="game-title"><span>Tales of the</span>Blaue Adria</h2>
            <div class="subtitle">WOCHENENDE AM SEE</div>
          </div>
          <p id="start-copy"></p>
          <div class="start-actions">
            <button id="start-3d" class="primary" type="button">${icon('play')}<span>Wochenende starten</span>${icon('arrow')}</button>
            <button id="start-games" type="button">${icon('game')}Minispiele</button>
            <button id="start-map" type="button">${icon('map')}Platzplan</button>
          </div>
          <button id="start-reset" class="danger-link" type="button" hidden>Von vorn beginnen</button>
        </article>
        <div class="orbit-tip">${icon('next')} Ziehen zum Drehen</div>
      </section>

      <aside class="minimap-card" aria-label="Platzplan">
        <article class="map-panel">
          <div class="map-head"><h2>Platzplan</h2><button id="map-close" class="round" aria-label="Platzplan schließen">${icon('close')}</button></div>
          <canvas id="minimap" width="1040" height="720" tabindex="0" role="button" aria-label="Karte des Campingplatzes vergrößern"></canvas>
          <div class="map-caption">${icon('map')} Platzplan <kbd>M</kbd></div>
          <div class="map-legend"><span>Du</span><span class="goal">Ziel</span><span class="games">Minispiel</span><span class="won">Geschafft</span></div>
          <div class="map-task">
            <div><strong id="map-title"></strong><p id="objective-text"></p></div>
            <button id="map-go" class="primary" type="button">${icon('route')}Zum Ziel laufen</button>
          </div>
        </article>
      </aside>

      <section id="bag-overlay" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="bag-title" hidden>
        <article class="bag-panel panel">
          <button id="bag-close" class="modal-close round" type="button" aria-label="Rucksack schließen">${icon('close')}</button>
          <p id="hud-condition" class="eyebrow"></p>
          <h2 id="bag-title">Rucksack</h2>
          <section class="needs-card" aria-label="Körperzustand">
            ${meter('energy', 'Energie', 'bolt')}
            ${meter('hunger', 'Hunger', 'water')}
            ${meter('hype', 'Hype', 'bolt')}
            ${meter('bladder', 'Blase', 'wc')}
            ${meter('alcohol', 'Pegel', 'drink')}
            ${meter('highness', 'Breit', 'cloud')}
          </section>
          <p class="bag-help">Zum Benutzen auswählen</p>
          <div id="quick-inventory" class="quick-inventory" aria-label="Vorräte"></div>
          <p class="empty">Keine Vorräte mehr im Rucksack.</p>
        </article>
      </section>

      <section id="dialog-overlay" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="dialog-title" hidden>
        <article class="dialog-panel panel">
          <button id="dialog-close" class="modal-close round" type="button" aria-label="Dialog schließen">${icon('close')}</button>
          <p id="dialog-kicker" class="eyebrow"></p>
          <h2 id="dialog-title"></h2>
          <p id="dialog-text" class="dialog-copy"></p>
          <div id="dialog-choices" class="dialog-choices"></div>
        </article>
      </section>

      <section id="activity-overlay" role="dialog" aria-modal="true" aria-label="Minispiele" hidden></section>
      <section id="menu-overlay" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="pause-title" hidden>
        <article class="menu-panel panel">
          <p class="eyebrow">Blaue Adria</p>
          <h2 id="pause-title">Spielpause</h2>
          <p>Dein Spielstand wird auf diesem Gerät gespeichert.</p>
          <button id="menu-resume" class="primary" type="button">${icon('play')}Weiterspielen</button>
          <button id="menu-games" type="button">${icon('game')}Minispiele trainieren</button>
          <details>
            <summary>Wie spiele ich?</summary>
            <p class="on-phone">Zieh links am Stick zum Laufen. Wisch auf der Spielfläche zum Drehen und Neigen. Zieh zwei Finger auseinander zum Heranzoomen. Halte Sprint gedrückt, um zu rennen.</p>
            <p class="on-computer">Laufe mit WASD. Halte Shift zum Sprinten. Drehe die Kamera mit der Maus oder den Pfeiltasten und zoome mit dem Mausrad.</p>
            <p>„Zum Ziel laufen“ folgt dem goldenen Weg. Sobald du selbst läufst, übernimmst du wieder. Am Ziel erscheint die passende Aktion.</p>
            <p class="on-computer">E für die Aktion, R zum Wechseln, F für die Blickrichtung, M für die Karte und B für den Rucksack.</p>
          </details>
          <label>Grafik beim Neuladen
            <select id="quality"><option value="auto">Automatisch</option><option value="high">Hohe Qualität</option><option value="low">Sparsam</option></select>
          </label>
          <button id="menu-reset" class="danger-link" type="button">Von vorn beginnen</button>
        </article>
      </section>
      <div id="toast" class="toast"></div>
      <div id="aria-live" class="sr-only" aria-live="polite"></div>
    </main>`;
}
