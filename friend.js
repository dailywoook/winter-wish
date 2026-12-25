// 시험용 친구: 주소에 ?friend=1을 붙이면 내 화면에만 한 명이 나타나 돌아다닌다. 서버에 잇지 않는다.
// 실제 친구와 똑같은 형식으로 자리를 알리므로 그리기와 부딪힘은 같은 코드(guests.js, winter.js)를 지난다
import { WIDTH } from './guests.js';
import { LOOKS } from './look.js';
const { PI, cos, exp, hypot, max, min, random, sin, atan2 } = Math, wrap = a => atan2(sin(a), cos(a));
const WALK = 1.7, DOWN = 2.85, EVERY = 220; // 걷는 빠르기(1초에), 쓰러져 있는 시간(초), 자리를 알리는 간격(ms)
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));

export function makeFriend({ look, me, hear, free, guests }) {
  const mine = LOOKS.find(l => l[0] === look), apart = l => hypot(...rgb(l[1]).map((v, i) => v - rgb(mine[1])[i])), other = LOOKS.reduce((a, b) => apart(b) > apart(a) ? b : a); // 내 옷과 가장 다른 색
  const id = 'f0000001', p = { x: 0, z: 0, a: 0, vx: 0, vz: 0, f: 0, d: undefined }; let goal = null, rest = 1, down = 0, turn = 0, was = 0, sent = 0;
  const near = (m, lo, hi) => { for (let i = 0; i < 60; i++) { const a = random() * PI * 2, r = lo + random() * (hi - lo), b = [m.x + sin(a) * r, m.z + cos(a) * r]; if (free([p.x, p.z], b)) return b; } return null; };
  function place(m) { for (let i = 0; i < 80; i++) { const a = random() * PI * 2, b = [m.x + sin(a) * 2.2, m.z + cos(a) * 2.2]; if (free([m.x, m.z], b)) { [p.x, p.z] = b; break; } } if (!p.x && !p.z) { p.x = m.x + 1; p.z = m.z; } }
  // 세 번에 한 번은 나를 향해 곧장 걸어와 지나쳐 가려 하고, 나머지는 가까운 곳을 거닐거나 서 있는다
  function choose(m) {
    const dx = m.x - p.x, dz = m.z - p.z, l = hypot(dx, dz) || 1;
    if (++turn % 3 === 0 && l > 1.4) for (const k of [1.6, .8, 0]) { const b = [m.x + dx / l * k, m.z + dz / l * k]; if (free([p.x, p.z], b)) { goal = b; return; } }
    goal = near(m, 1.2, 3.2);
  }
  return {
    id,
    bump() { down = DOWN; goal = null; rest = 1.5 + random() * 1.5; const d = guests.all.find(g => g.id === id)?.dir ?? 0; p.d = d; p.f = 3; p.vx = sin(d) * 1.24; p.vz = cos(d) * 1.24; sent = 0; }, // 내 화면에서 부딪혔다: 밀린 쪽으로 쓰러진다
    tick() {
      const now = performance.now(), dt = min(.1, (now - was) / 1000), m = me(); if (!was) { was = now; place(m); return; } was = now;
      let vx = 0, vz = 0;
      if (down > 0) { down -= dt; const k = exp(-dt * 3.4); vx = p.vx * k; vz = p.vz * k; if (down <= 0) { p.f = 0; p.d = undefined; } }
      else {
        if (!goal && (rest -= dt) < 0) { choose(m); rest = 1 + random() * 2.5; }
        if (goal) { const dx = goal[0] - p.x, dz = goal[1] - p.z, l = hypot(dx, dz); if (l < .12) goal = null; else { const v = min(WALK, .25 + l * 1.6); vx = dx / l * v; vz = dz / l * v; } }
        const e = 1 - exp(-dt * 6); vx = p.vx + (vx - p.vx) * e; vz = p.vz + (vz - p.vz) * e;
      }
      let x = p.x + vx * dt, z = p.z + vz * dt; const bx = x - m.x, bz = z - m.z, l = hypot(bx, bz);
      if (l < WIDTH) { const g = guests.all.find(g => g.id === id); if (m.f || !g || !guests.ready(g)) { const k = WIDTH / max(l, .01); x = m.x + bx * k; z = m.z + bz * k; if (goal && hypot(x - p.x, z - p.z) < .3 * dt) goal = null; } } // 넘어뜨리지 않을 때는 나를 지나가지 않는다
      if (!free([p.x, p.z], [x, z]) && free([p.x, p.z], [p.x, p.z])) { x = p.x; z = p.z; vx = vz = 0; goal = null; }
      p.x = x; p.z = z; p.vx = vx; p.vz = vz; const speed = hypot(vx, vz); if (down <= 0 && speed > .1) p.a = wrap(p.a + wrap(atan2(vx, vz) - p.a) * min(1, dt * 7));
      if (now - sent > EVERY) { sent = now; hear({ id, look: other[0], t: now / 1000, x: p.x, z: p.z, a: p.a, vx: speed > .05 ? vx : 0, vz: speed > .05 ? vz : 0, f: p.f, d: p.d }); }
    },
  };
}
