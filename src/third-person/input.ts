export interface MovementInput {
  x: number;
  forward: number;
  sprint: boolean;
}

export class ThirdPersonInput {
  private readonly keys = new Set<string>();
  private movePointer: number | null = null;
  private readonly clearGesture: () => void;
  private joystickX = 0;
  private joystickY = 0;
  private lookX = 0;
  private lookY = 0;
  private zoomDelta = 0;
  private sprintTouch = false;
  private enabled = true;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly joystick: HTMLElement,
    private readonly joystickKnob: HTMLElement,
    private readonly sprintButton: HTMLButtonElement,
    onAction: () => void,
    onMenu: () => void,
    onCycle: () => void,
    onFace: () => void,
    onMap: () => void,
  ) {
    window.addEventListener('keydown', (event) => {
      if (event.code === 'Escape' && !event.repeat) { onMenu(); return; }
      if (!this.enabled || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target instanceof HTMLButtonElement && ['Enter','Space'].includes(event.code)) return;
      if (isMovementKey(event.code)) event.preventDefault();
      if (event.repeat) return;
      this.keys.add(event.code);
      if (event.code === 'KeyE' || event.code === 'Enter') onAction();
      if (event.code === 'KeyR') onCycle();
      if (event.code === 'KeyF') onFace();
      if (event.code === 'KeyM') onMap();
    });
    window.addEventListener('keyup', (event) => this.keys.delete(event.code));
    window.addEventListener('blur', () => this.reset());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.reset(); });

    this.clearGesture = bindOrbit(this.canvas, () => this.enabled, (x, y, zoom) => {
      this.lookX += x;
      this.lookY += y;
      this.zoomDelta += zoom;
    });

    this.joystick.addEventListener('pointerdown', (event) => {
      if (!this.enabled || this.movePointer !== null) return;
      event.preventDefault();
      this.movePointer = event.pointerId;
      this.joystick.setPointerCapture(event.pointerId);
      this.updateJoystick(event);
    });
    this.joystick.addEventListener('pointermove', (event) => {
      if (this.movePointer === event.pointerId) this.updateJoystick(event);
    });
    const endJoystick = (event: PointerEvent): void => {
      if (this.movePointer !== event.pointerId) return;
      this.movePointer = null;
      this.joystickX = 0;
      this.joystickY = 0;
      this.joystickKnob.style.transform = 'translate(0px, 0px)';
    };
    this.joystick.addEventListener('pointerup', endJoystick);
    this.joystick.addEventListener('pointercancel', endJoystick);
    this.joystick.addEventListener('lostpointercapture', endJoystick);

    const sprintOn = (event: PointerEvent): void => {
      event.preventDefault();
      if (!this.enabled) return;
      this.sprintTouch = true;
      this.sprintButton.classList.add('pressed');
      this.sprintButton.setPointerCapture(event.pointerId);
    };
    const sprintOff = (): void => {
      this.sprintTouch = false;
      this.sprintButton.classList.remove('pressed');
    };
    this.sprintButton.addEventListener('pointerdown', sprintOn);
    this.sprintButton.addEventListener('pointerup', sprintOff);
    this.sprintButton.addEventListener('pointercancel', sprintOff);
    this.sprintButton.addEventListener('lostpointercapture', sprintOff);
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) this.reset();
  }

  movement(): MovementInput {
    if (!this.enabled) return { x: 0, forward: 0, sprint: false };
    const x = Number(this.keys.has('KeyD')) - Number(this.keys.has('KeyA')) + this.joystickX;
    const forward = Number(this.keys.has('KeyW')) - Number(this.keys.has('KeyS')) - this.joystickY;
    const length = Math.hypot(x, forward);
    return {
      x: length > 1 ? x / length : x,
      forward: length > 1 ? forward / length : forward,
      sprint: this.sprintTouch || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'),
    };
  }

  consumeLook(delta: number): { x: number; y: number; zoom: number } {
    const result = {
      x: this.lookX + (Number(this.keys.has('ArrowRight')) - Number(this.keys.has('ArrowLeft'))) * delta * 2.45,
      y: this.lookY + (Number(this.keys.has('ArrowUp')) - Number(this.keys.has('ArrowDown'))) * delta * 1.3,
      zoom: this.zoomDelta,
    };
    this.zoomDelta = 0;
    this.lookX = 0;
    this.lookY = 0;
    return result;
  }

  private updateJoystick(event: PointerEvent): void {
    const bounds = this.joystick.getBoundingClientRect();
    const radius = bounds.width * 0.34;
    let x = event.clientX - (bounds.left + bounds.width / 2);
    let y = event.clientY - (bounds.top + bounds.height / 2);
    const length = Math.hypot(x, y);
    if (length > radius) {
      x = x / length * radius;
      y = y / length * radius;
    }
    const reach = Math.min(1, length / radius);
    const gain = reach <= .1 ? 0 : (reach - .1) / (.9 * reach);
    this.joystickX = x / radius * gain;
    this.joystickY = y / radius * gain;
    this.joystickKnob.style.transform = `translate(${x}px, ${y}px)`;
  }

  private reset(): void {
    this.keys.clear();
    this.joystickX = 0;
    this.joystickY = 0;
    this.lookX = 0;
    this.lookY = 0;
    this.movePointer = null;
    this.clearGesture();
    this.zoomDelta = 0;
    this.sprintTouch = false;
    this.joystickKnob.style.transform = 'translate(0px, 0px)';
    this.sprintButton.classList.remove('pressed');
    this.canvas.classList.remove('camera-dragging');
  }
}

function isMovementKey(code: string): boolean {
  return ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code);
}

// Capture only pointers that began on the scene. The stick and action buttons
// have independent captures, so looking while moving never becomes a pinch.
export function bindOrbit(
  surface: HTMLElement, enabled: () => boolean,
  change: (yaw: number, pitch: number, zoom: number) => void,
): () => void {
  const active = new Map<number, {x: number; y: number}>();
  const span = () => {
    const [a,b] = [...active.values()];
    return Math.hypot(a.x-b.x, a.y-b.y);
  };
  surface.addEventListener('pointerdown', e => {
    if (!enabled() || e.button !== 0 || active.size >= 2 || (e.target as Element).closest('button')) return;
    surface.setPointerCapture(e.pointerId);
    active.set(e.pointerId, {x:e.clientX, y:e.clientY});
    surface.classList.add('camera-dragging');
  });
  surface.addEventListener('pointermove', e => {
    const prev = active.get(e.pointerId);
    if (!prev || !enabled()) return;
    const distance = active.size === 2 ? span() : 0;
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    prev.x = e.clientX;
    prev.y = e.clientY;
    if (active.size === 2) change(0,0,(distance - span()) * .022);
    else {
      const touch = e.pointerType === 'touch';
      const scale = touch ? 3.8 / Math.min(780, surface.clientWidth) : .0055;
      change(dx * scale, dy * (touch ? .005 : .0037), 0);
    }
  });
  const end = (e: PointerEvent) => {
    active.delete(e.pointerId);
    if (!active.size) surface.classList.remove('camera-dragging');
  };
  for (const type of ['pointerup','pointercancel','lostpointercapture'] as const) surface.addEventListener(type, end);
  return () => { active.clear(); surface.classList.remove('camera-dragging'); };
}
