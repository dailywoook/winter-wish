// 들판에 늘 있는 dailywook의 움직임. 내 화면 안에서만 스스로 돌아다니고 서버에 잇지 않는다.
// 실제 친구와 똑같은 형식으로 자리를 알리므로 그리기와 부딪힘은 같은 코드(guests.js, winter.js)를 지난다
import { WIDTH } from './guests.js';
const { PI, cos, exp, hypot, max, min, random, sin, atan2 } = Math, wrap = a => atan2(sin(a), cos(a));
const DOWN = 2.85, EVERY = 220; // 쓰러져 있는 시간(초), 자리를 알리는 간격(ms)
// home: [x, z, 거리]. 그 둘레에 머문다. walk: 걷는 빠르기(1초에)
export function makeWalker({ id, look, home, walk, world }) {
  const { guests, free, here: me } = world, { hear } = guests;
  const p = { x: home[0], z: home[1], a: 0, vx: 0, vz: 0, f: 0, d: undefined }; let goal = null, rest = 1, face = null, down = 0, was = 0, sent = 0;
  const near = (m, lo, hi) => { for (let i = 0; i < 60; i++) { const a = random() * PI * 2, r = lo + random() * (hi - lo), b = [m.x + sin(a) * r, m.z + cos(a) * r]; if (free([p.x, p.z], b)) return b; } return null; };
  function choose(m) { const b = near({ x: home[0], z: home[1] }, 0, home[2]); if (b && hypot(b[0] - m.x, b[1] - m.z) > 1.3) goal = b; } // 나에게서 떨어진 곳을 골라, 내 길을 막지 않는다
  return {
    id,
    bump() { down = DOWN; goal = null; rest = 1.5 + random() * 1.5; const d = guests.all.find(g => g.id === id)?.dir ?? 0; p.d = d; p.f = 3; p.vx = sin(d) * 1.24; p.vz = cos(d) * 1.24; sent = 0; }, // 내 화면에서 부딪혔다: 밀린 쪽으로 쓰러진다
    greet(eye) { if (down > 0) return; goal = null; rest = 6; face = atan2(eye.x - p.x, eye.z - p.z); p.f = 5; setTimeout(() => { if (p.f === 5) p.f = 0; }, 700); sent = 0; }, // 멈춰 서서 보는 이를 바라보며 등불을 내민다
    tick() {
      const now = performance.now(), dt = min(.1, (now - was) / 1000), m = me(); if (!was) was = now; was = now;
      let vx = 0, vz = 0;
      if (down > 0) { down -= dt; const k = exp(-dt * 3.4); vx = p.vx * k; vz = p.vz * k; if (down <= 0) { p.f = 0; p.d = undefined; } }
      else {
        if (!goal && (rest -= dt) < 0) { face = null; choose(m); rest = 3 + random() * 6; }
        if (goal) { const dx = goal[0] - p.x, dz = goal[1] - p.z, l = hypot(dx, dz); if (l < .12) goal = null; else { const v = min(walk, .25 + l * 1.6); vx = dx / l * v; vz = dz / l * v; } }
        const e = 1 - exp(-dt * 6); vx = p.vx + (vx - p.vx) * e; vz = p.vz + (vz - p.vz) * e;
      }
      let x = p.x + vx * dt, z = p.z + vz * dt; const bx = x - m.x, bz = z - m.z, l = hypot(bx, bz);
      if (l < WIDTH) { const g = guests.all.find(g => g.id === id); if (m.f || !g || !guests.ready(g)) { const k = WIDTH / max(l, .01); x = m.x + bx * k; z = m.z + bz * k; if (goal && hypot(x - p.x, z - p.z) < .3 * dt) goal = null; } } // 넘어뜨리지 않을 때는 나를 지나가지 않는다
      if (!free([p.x, p.z], [x, z]) && free([p.x, p.z], [p.x, p.z])) { x = p.x; z = p.z; vx = vz = 0; goal = null; }
      p.x = x; p.z = z; p.vx = vx; p.vz = vz; const speed = hypot(vx, vz); if (down <= 0 && speed > .1) p.a = wrap(p.a + wrap(atan2(vx, vz) - p.a) * min(1, dt * 7)); else if (down <= 0 && face != null) p.a = wrap(p.a + wrap(face - p.a) * min(1, dt * 5));
      if (now - sent > (speed > .05 || p.f || face != null || !sent ? EVERY : 1500)) { sent = now; hear({ id, look, t: now / 1000, x: p.x, z: p.z, a: p.a, vx: speed > .05 ? vx : 0, vz: speed > .05 ? vz : 0, f: p.f, d: p.d }); }
    },
  };
}
