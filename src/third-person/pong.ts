const RADIUS = .047;
const RIM = 1.055;
const FLIGHT = .74;
const GRAVITY = 9.81;
const CLEARANCE = .145 - RADIUS;

// The horizontal and depth controls each allow a small miss. At the rim
// the whole ball must fit inside the cup, including on diagonal throws.
export function throwResult(aim: number, strength: number) {
  const x = (aim - .5) * .66;
  const z = (.5 - strength) * .66;
  const miss = Math.hypot(x, z);
  const hit = miss <= CLEARANCE;
  const score = Math.max(0, Math.round(100 - miss / CLEARANCE * 42));
  return { x, z, hit, score: hit ? score : Math.min(57, score) };
}

export function flightPoint(aim: number, strength: number, time: number) {
  const { x, z } = throwResult(aim, strength);
  const fraction = time / FLIGHT;
  return {
    x: x * fraction,
    y: 1.22 + (RIM - 1.22) * fraction + GRAVITY * time * (FLIGHT - time) / 2,
    z: 1.07 + (z - 1.91) * fraction,
  };
}
