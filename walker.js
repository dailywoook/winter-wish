// 들판에 늘 있는 dailywook의 움직임. 내 화면 안에서만 스스로 돌아다니고 서버에 잇지 않는다.
// 실제 친구와 똑같은 형식으로 자리를 알리므로 그리기와 부딪힘은 같은 코드(guests.js, winter.js)를 지난다
import { WIDTH } from './guests.js';
import { TALL, span } from './scribe.js';
const { PI, abs, cos, exp, floor, hypot, max, min, random, sin, sqrt, atan2 } = Math, wrap = a => atan2(sin(a), cos(a));
const DOWN = 2.85, EVERY = 220; // 쓰러져 있는 시간(초), 자리를 알리는 간격(ms)
// home: [x, z]는 처음 서 있는 자리. spots: 두루 들르는 곳 [x, z, 둘레]. walk: 걷는 빠르기(1초에)
// pages: 글씨를 쓰는 눈밭 [가운데 x, 글씨 바닥 z, 너비]. words: 쓸 말. fire, tree: [서는 x, z, 바라보는 x, z]
export function makeWalker({ id, look, home, spots, pages = [], words = [], fire, tree, walk, world }) {
  const { guests, free, way, scribe, here: me } = world, { hear } = guests;
  const p = { x: home[0], z: home[1], a: 0, vx: 0, vz: 0, f: 0, d: undefined }; let goal = null, path = [], last = -1, rest = 1, face = null, down = 0, was = 0, sent = 0;
  let deed = null, hold = 0, count = 0, bag = [], word = 0; // deed: 지금 하러 가거나 하고 있는 일 {at, stay, look, f, text, …}. hold: 인사하느라 멈춘 시간
  const pick = list => list[floor(random() * list.length)], stop = () => { goal = null; path = []; };
  const head = b => { const w = hypot(b[0] - p.x, b[1] - p.z) < .15 ? [] : way([p.x, p.z], b); if (!w) return false; path = w; goal = path.shift() || null; return true; };
  const quit = () => { if (deed?.on && deed.text) scribe.end(); deed = null; face = null; if (p.f > 5) p.f = 0; stop(); };
  const plans = {
    stroll(m) { // 방금 있던 곳이 아닌 곳으로 길게 걷는다. 나에게서 떨어진 곳을 골라, 내 길을 막지 않는다
      for (let i = 0; i < 12; i++) {
        const n = floor(random() * spots.length); if (n === last) continue;
        const a = random() * PI * 2, r = sqrt(random()) * spots[n][2], b = [spots[n][0] + sin(a) * r, spots[n][1] + cos(a) * r];
        if (hypot(b[0] - p.x, b[1] - p.z) < 2.8 || hypot(b[0] - m.x, b[1] - m.z) < 1.3) continue;
        if (head(b)) { last = n; return { at: b, stay: 1 + random() * 2 }; }
      }
    },
    write(m) { // 글씨의 뒤쪽에 서서, 보는 이가 바로 읽게 왼쪽에서 오른쪽으로 쓴다
      if (!scribe?.empty || !words.length) return; const text = words[word % words.length], fit = pages.filter(q => q[2] >= span(text) && hypot(q[0] - m.x, q[1] - m.z) > 2.4), q = pick(fit); if (!q) return;
      const z = q[1] - TALL - .42, b = [q[0] - span(text) / 2, z]; if (!free(b, [q[0] + span(text) / 2, z]) || !head(b)) return; word++; return { at: b, text, x: q[0], z: q[1], f: 6, a: 0 };
    },
    warm() { if (fire && head(fire.slice(0, 2))) return { at: fire, stay: 5 + random() * 3, f: 7, to: [fire[2], fire[3]] }; },
    gaze() { if (tree && head(tree.slice(0, 2))) return { at: tree, stay: 4 + random() * 2, f: 8, to: [tree[2], tree[3]] }; },
    deer() { // 가까운 짐승에게 다가가 등불을 내밀어 본다
      const d = pick((world.herd || []).filter(d => hypot(d.x - home[0], d.z - home[1]) < 10)); if (!d) return;
      const l = hypot(p.x - d.x, p.z - d.z) || 1, b = [d.x + (p.x - d.x) / l * 1.25, d.z + (p.z - d.z) / l * 1.25]; if (head(b)) return { at: b, stay: 3.5 + random() * 1.5, beast: d, once: 5 };
    },
  };
  function choose(m) { // 처음에는 글씨부터 쓰고, 그 뒤로는 거닐기 사이사이에 다른 일을 하나씩 한다
    if (!bag.length) bag = ['warm', 'gaze', 'deer', 'write'].sort(() => random() - .5);
    let kind = count++ === 0 ? 'write' : count % 2 ? 'stroll' : bag.shift(); face = null; deed = plans[kind](m) || plans.stroll(m) || null; if (deed) deed.t = 0;
  }
  function act(dt) { // 자리에 닿은 뒤에 하는 일. 끝나면 true
    const d = deed; d.t += dt; if (!d.on) { d.on = true; if (d.text) { d.long = scribe.begin(d.text, d.x, d.z); d.far = 0; } if (d.once) { p.f = d.once; sent = 0; setTimeout(() => { if (p.f === d.once) p.f = 0; }, 700); } else if (d.f) { p.f = d.f; sent = 0; } }
    if (d.to) face = atan2(d.to[0] - p.x, d.to[1] - p.z); else if (d.beast) face = atan2(d.beast.x - p.x, d.beast.z - p.z); else if (d.a != null) face = d.a;
    if (!d.text) return d.t > d.stay;
    if (d.t > .9 && d.far <= d.long + .1) { d.far += dt * 1.25; if (scribe.write(d.far)) { d.far = d.long + 9; d.done = d.t; } }
    if (d.done) { if (p.f === 6) { scribe.end(); p.f = 0; sent = 0; } return d.t > d.done + 1.8; } // 다 쓰고 잠깐 바라본다
  }
  return {
    id, get deed() { return deed; },
    bump() { quit(); down = DOWN; hold = 0; rest = 1 + random(); const d = guests.all.find(g => g.id === id)?.dir ?? 0; p.d = d; p.f = 3; p.vx = sin(d) * 1.24; p.vz = cos(d) * 1.24; sent = 0; }, // 내 화면에서 부딪혔다: 밀린 쪽으로 쓰러진다
    greet(eye) { if (down > 0) return; if (deed?.text && deed.on) quit(); hold = 6; face = atan2(eye.x - p.x, eye.z - p.z); p.f = 5; setTimeout(() => { if (p.f === 5) p.f = 0; }, 700); sent = 0; }, // 멈춰 서서 보는 이를 바라보며 등불을 내민다
    tick() {
      const now = performance.now(), dt = min(.1, (now - was) / 1000), m = me(); if (!was) was = now; was = now;
      let vx = 0, vz = 0;
      if (down > 0) { down -= dt; const k = exp(-dt * 3.4); vx = p.vx * k; vz = p.vz * k; if (down <= 0) { p.f = 0; p.d = undefined; } }
      else {
        if (hold > 0) { if ((hold -= dt) <= 0) { face = null; if (deed?.on && deed.f && p.f !== deed.f) p.f = deed.f; } }
        else if (goal) {
          const dx = goal[0] - p.x, dz = goal[1] - p.z, l = hypot(dx, dz);
          if (l < .12 || path.length && l < .5 && free([p.x, p.z], path[0])) goal = path.shift() || null;
          else {
            const v = path.length ? walk : min(walk, .25 + l * 1.6); let ux = dx / l, uz = dz / l;
            const mx = m.x - p.x, mz = m.z - p.z, ahead = mx * ux + mz * uz, side = mx * uz - mz * ux; // 내가 앞에 있으면 옆으로 비켜 간다
            if (ahead > 0 && ahead < 1.8 && abs(side) < .85) { const k = (side > 0 ? -1 : 1) * .9, n = hypot(1, k), x = ux; ux = (ux + uz * k) / n; uz = (uz - x * k) / n; }
            vx = ux * v; vz = uz * v;
          }
        } else if (deed) {
          if (!deed.on && hypot(deed.at[0] - p.x, deed.at[1] - p.z) > .4) quit(); // 길이 막혀 닿지 못했다
          else if (act(dt)) { quit(); rest = .4 + random() * 1.2; }
          else if (deed.text && scribe.pen) { const l = scribe.pen[0] - .12 - p.x; vx = max(-.5, min(.5, l * 1.6)); vz = (deed.at[1] - p.z) * 1.5; } // 획을 따라 옆으로 옮겨 간다
        } else if ((rest -= dt) < 0) { choose(m); rest = 1 + random() * 1.5; }
        const e = 1 - exp(-dt * 6); vx = p.vx + (vx - p.vx) * e; vz = p.vz + (vz - p.vz) * e;
      }
      let x = p.x + vx * dt, z = p.z + vz * dt; const bx = x - m.x, bz = z - m.z, l = hypot(bx, bz);
      if (l < WIDTH) { const g = guests.all.find(g => g.id === id); if (m.f || !g || !guests.ready(g)) { const k = WIDTH / max(l, .01); x = m.x + bx * k; z = m.z + bz * k; if (goal && hypot(x - p.x, z - p.z) < .3 * dt) stop(); } } // 넘어뜨리지 않을 때는 나를 지나가지 않는다
      if (!free([p.x, p.z], [x, z]) && free([p.x, p.z], [p.x, p.z])) { x = p.x; z = p.z; vx = vz = 0; stop(); }
      p.x = x; p.z = z; p.vx = vx; p.vz = vz; const speed = hypot(vx, vz); if (down <= 0) { if (face != null) p.a = wrap(p.a + wrap(face - p.a) * min(1, dt * 5)); else if (speed > .1) p.a = wrap(p.a + wrap(atan2(vx, vz) - p.a) * min(1, dt * 7)); }
      if (now - sent > (speed > .05 || p.f || face != null || !sent ? EVERY : 1500)) { sent = now; hear({ id, look, t: now / 1000, x: p.x, z: p.z, a: p.a, vx: speed > .05 ? vx : 0, vz: speed > .05 ? vz : 0, f: p.f, d: p.d }); }
    },
  };
}
