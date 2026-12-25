// 함께 걷는 사람들: 다른 화면에서 온 자리를 부드럽게 이어 걷게 한다. 한 사람을 그물 하나로 합쳐 한 번에 그린다
import * as THREE from 'three';
import { GIVE, makePerson } from './person.js';
import { KEEPERS } from './keeper.js';
import { LOOKS } from './look.js';
const { PI, abs, min, max, hypot, floor, atan2, sin } = Math;
export const GUESTS = 7; // 한 화면에 함께 보이는 다른 사람의 수
const smooth = (a, b, x) => { x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, wrap = a => atan2(Math.sin(a), Math.cos(a));
export const SLOTS = GUESTS + 1; // 들판에 늘 있는 dailywook의 자리를 하나 더 둔다
export const WIDTH = .6; // 두 사람의 가운데가 이보다 가까워지지 않는다
const CALM = 4.4, SAME = 6.5, SETTLE = 1.2; // 넘어진 사람을 다시 넘어뜨리지 않는 시간, 방금 함께 넘어진 두 사람이 서로 비켜 가는 시간, 들어온 뒤 넘어뜨리지 않는 시간(초). 이때도 몸은 막힌다
const JUMP = 7; // 이보다 멀리 떨어진 자리가 오면 걸어가지 않고 그 자리에서 다시 나타난다

// 코트, 부츠, 얼굴, 등불을 뼈대만 남기고 한 그물로 합친다. 뼈와 재단 자세의 짝을 그대로 옮기므로 몸짓은 주인공과 같다
function onePiece(look, material, dress) {
  const plain = (color, o) => { const m = new THREE.MeshBasicMaterial({ color }); if (o?.glow) m.color.set(o.glow).multiplyScalar(2.2); return m; };
  const add = (parent, geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot); typeof scale === 'number' ? m.scale.setScalar(scale) : m.scale.set(...scale); parent.add(m); return m; };
  const ball = new THREE.SphereGeometry(1, 16, 12), P = makePerson({ add, ball, capsule: (r, l) => new THREE.CapsuleGeometry(r, l, 4, 10), paint: plain }, false, look);
  dress?.(P, (to, geo, color, pos, scale, rot, o) => add(to, geo === 'ball' ? ball : geo, plain(color, o), pos, rot, scale));
  const meshes = [], bones = [], inverses = [], pos = [], nor = [], col = [], si = [], sw = [], idx = [], one = new THREE.Matrix4(), rigid = new Map(), v = new THREE.Vector3(), N = new THREE.Matrix3();
  P.root.traverse(o => { if (o.isMesh) meshes.push(o); });
  for (const m of meshes) {
    const g = m.geometry, at = g.attributes, base = pos.length / 3, c = m.material.color; let bake, from;
    if (m.isSkinnedMesh) { bake = m.bindMatrix; from = bones.length; bones.push(...m.skeleton.bones); inverses.push(...m.skeleton.boneInverses); }
    else { m.updateMatrix(); bake = m.matrix; from = rigid.get(m.parent); if (from == null) { rigid.set(m.parent, from = bones.length); bones.push(m.parent); inverses.push(one); } }
    N.getNormalMatrix(bake);
    for (let i = 0; i < at.position.count; i++) {
      v.fromBufferAttribute(at.position, i).applyMatrix4(bake); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(at.normal, i).applyMatrix3(N).normalize(); nor.push(v.x, v.y, v.z); col.push(c.r, c.g, c.b);
      for (let k = 0; k < 4; k++) { const w = m.isSkinnedMesh ? at.skinWeight.array[i * 4 + k] : k ? 0 : 1; sw.push(w); si.push(w ? from + (m.isSkinnedMesh ? at.skinIndex.array[i * 4 + k] : 0) : 0); }
    }
    if (g.index) for (const i of g.index.array) idx.push(base + i); else for (let i = 0; i < at.position.count; i++) idx.push(base + i);
  }
  for (const m of meshes) { m.removeFromParent(); m.geometry.dispose(); }
  const g = new THREE.BufferGeometry().setIndex(idx);
  for (const [name, list, n] of [['position', pos, 3], ['normal', nor, 3], ['color', col, 3], ['skinWeight', sw, 4]]) g.setAttribute(name, new THREE.Float32BufferAttribute(list, n));
  g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(si, 4));
  const mesh = new THREE.SkinnedMesh(g, material); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.bind(new THREE.Skeleton(bones, inverses), one);
  return { P, mesh };
}

export function makeGuests({ scene, paint, glow, owns, tag, pose, surface, field, icy, MOVE }) {
  const all = [], free = Array.from({ length: SLOTS }, (_, i) => i), quiet = { breath: 0, calm: 0, yaw: 0, pitch: 0, sway: 0 }, now = () => performance.now() / 1000;
  let moving = false;
  const drop = g => { scene.remove(g.P.root, g.mesh); g.light.removeFromParent(); g.light.material.dispose(); g.mesh.geometry.dispose(); g.mesh.skeleton.dispose(); free.push(g.slot); all.splice(all.indexOf(g), 1); moving = true; };
  function enter(id, no) {
    const slot = free.pop(), K = KEEPERS[no]; if (slot == null) return null;
    const material = paint('#ffffff', { own: tag + slot }); material.vertexColors = true;
    const { P, mesh } = onePiece(K ? K.look : LOOKS.find(l => l[0] === no), material, K?.dress), light = glow(1.25); P.root.scale.setScalar(1.06); scene.add(P.root, mesh);
    const g = { id, slot, npc: !!K, size: 1.06 * (K?.size ?? 1), tall: K?.tall ?? 1.76, tip: K?.tip ?? [0, -.212, 0], P, mesh, light, came: now(), calm: 0, same: 0, fell: -99, dir: null, lag: .5, buf: [], at: 0, off: null, wait: .5, show: 0, leaving: false, flag: 0, x: 0, y: 0, z: 0, vx: 0, vz: 0, a: 0, spin: 0, spinV: 0, spinT: 0, give: 0, ice: 0, runK: 0, fall: 0, ph: 0, careK: 0, skid: 0, skidK: 0, foot: 0, hurryK: 0, write: 0, warm: 0, gaze: 0, beat: 0 };
    all.push(g); return g;
  }
  // 새 자리 {id, look, t(초), x, z, a, vx, vz, f}. 값의 형식과 범위는 together.js가 먼저 확인한다
  function hear(m) {
    let g = all.find(g => g.id === m.id); if (g?.leaving) { drop(g); g = null; } g ||= enter(m.id, m.look); if (!g) return;
    const arrived = now(), gap = arrived - m.t; if (g.off == null || Math.abs(gap - g.off) > 4) { g.off = gap; g.buf.length = 0; } g.off = min(g.off + .004, gap); // 가장 빨리 온 때를 기준으로 두 화면의 시계를 맞춘다
    const last = g.buf.at(-1), s = { t: m.t, x: m.x, z: m.z, a: m.a, vx: m.vx, vz: m.vz, f: m.f, d: m.d };
    if (last && s.t <= last.t) return;
    if (last) { const d = s.t - last.t; if (d < 3 && hypot(last.vx, last.vz) > .12) g.wait += (min(2, max(.36, d * 1.05 + .1)) - g.wait) * .35; if (d > 3) g.buf.push({ ...last, t: s.t - .4, vx: 0, vz: 0, f: 0 }); }
    if (!last || hypot(s.x - last.x, s.z - last.z) > JUMP) { g.buf.length = 0; g.show = 0; Object.assign(g, { x: s.x, z: s.z, y: surface(s.x, s.z), a: s.a, vx: 0, vz: 0, ice: icy(s.x, s.z) ? 1 : 0 }); }
    g.buf.push(s); if (g.buf.length > 24) g.buf.shift();
  }
  const leave = id => { const g = all.find(g => g.id === id); if (g) g.leaving = true; };
  function begin(g, f, d) { // 미끄러짐, 넘어짐, 돌기, 불빛 두기는 시작만 받고 여기서 이어 간다
    g.flag = f; if (f === 1 || f === 2) { g.skid = 1e-4; g.foot = f - 1; } else if (f === 3) { if (now() - g.fell > 2.7) { g.fall = 1e-4; g.dir = d ?? null; g.skid = 0; g.fell = now(); g.calm = g.fell + CALM; } } else if (f === 4) { g.spinV = 1; g.spinT = 0; } else if (f === 5) g.give = GIVE;
  }
  function step(dt, me, real = dt / 1.2) { // dt는 장면의 시간. 자리는 실제 시간으로 잇는다
    moving = all.length > 0 && moving; const was = moving; moving = false;
    for (const g of [...all]) {
      g.show = min(1, max(0, g.show + (g.leaving ? -dt : dt) / .7)); if (g.leaving && !g.show) { drop(g); continue; }
      const b = g.buf, tip = b.at(-1), near = smooth(5.5, 3, tip ? min(hypot(tip.x - me.x, tip.z - me.z), hypot(g.x - me.x, g.z - me.z)) : 99);
      g.lag += min(.9 * real, max(-.9 * real, g.wait * (1 - near) - .06 * near - g.lag)); // 가까이 있는 사람은 늦추지 않고 지금 있을 자리에 그린다. 그래야 두 화면에서 같은 때, 같은 곳에서 부딪힌다
      const T = now() - g.off - g.lag; while (b.length > 1 && b[1].t <= T) { b.shift(); if (b[0].f !== g.flag) begin(g, b[0].f, b[0].d); }
      const p = b[0], q = b[1]; if (!p) continue; let x = p.x, z = p.z, a = p.a;
      if (q && T > p.t) { // 두 자리와 그때의 빠르기를 지나는 곡선
        const D = q.t - p.t, u = min(1, (T - p.t) / D), u2 = u * u, u3 = u2 * u, h = [2 * u3 - 3 * u2 + 1, (u3 - 2 * u2 + u) * D, 3 * u2 - 2 * u3, (u3 - u2) * D];
        x = h[0] * p.x + h[1] * p.vx + h[2] * q.x + h[3] * q.vx; z = h[0] * p.z + h[1] * p.vz + h[2] * q.z + h[3] * q.vz; a = p.a + wrap(q.a - p.a) * u;
      } else if (!q && T > p.t) { const m = .45 + .35 * near, e = min(m, T - p.t), k = e - e * e / (2 * m) * (1 - .6 * near); x += p.vx * k; z += p.vz * k; } // 다음 자리가 늦으면 조금 더 가다가 선다
      x = min(field.x, max(-field.x, x)); z = min(field.z, max(-field.z, z));
      const far = hypot(x - g.x, z - g.z), f = min(1, dt * 12), nx = g.x + (x - g.x) * f, nz = g.z + (z - g.z) * f, went = hypot(nx - g.x, nz - g.z);
      const cap = min(1, 8 * dt / max(went, 1e-6)), vx = (nx - g.x) * cap / max(dt, 1e-4), vz = (nz - g.z) * cap / max(dt, 1e-4), e = min(1, dt * 10); g.x += (nx - g.x) * cap; g.z += (nz - g.z) * cap; g.vx += (vx - g.vx) * e; g.vz += (vz - g.vz) * e;
      { const dx = g.x - me.x, dz = g.z - me.z, l = hypot(dx, dz); if (l < WIDTH) { const k = l > .01 ? WIDTH / l : 0; g.x = me.x + (k ? dx * k : WIDTH); g.z = me.z + dz * k; } } // 소식이 늦어도 내 몸을 지나가지 않고 둘레로 비켜 선다
      g.y += (surface(g.x, g.z) - g.y) * min(1, dt * 14);
      if (!g.spinV) g.a += wrap(a - g.a) * min(1, dt * 9);
      const speed = hypot(g.vx, g.vz); g.ice += ((icy(g.x, g.z) ? 1 : 0) - g.ice) * min(1, dt * 5);
      g.runK += ((g.ice < .5 && !g.fall ? smooth(2.7, 4.2, speed) : 0) - g.runK) * min(1, dt * 4);
      g.careK += ((g.ice > .5 && speed > .06 && speed < 1.7 && !g.fall ? 1 : 0) - g.careK) * min(1, dt * 5);
      if (g.skid && (g.skid += dt) > MOVE.skid) g.skid = 0; g.skidK += ((g.skid ? 1 : 0) - g.skidK) * min(1, dt * 9);
      if (g.fall && (g.fall += dt) > MOVE.fall) g.fall = 0;
      if (g.spinV) { g.spinT += dt / 1.4; const k = min(1, g.spinT); g.spin = (1 - (1 - k) ** 2.4) * PI * 2; if (k >= 1) g.spin = g.spinV = 0; }
      g.give = max(0, g.give - dt);
      if (g.npc) for (const [k, f] of [['write', 6], ['warm', 7], ['gaze', 8]]) { const to = g.flag === f && !g.fall ? 1 : 0; if (abs(to - g[k]) > .002) { g[k] += (to - g[k]) * min(1, dt * 3.5); moving = true; } } // 글씨 쓰기, 불 쬐기, 올려다보기
      g.ph += dt * PI * 2 * speed * (g.fall ? 0 : g.ice < .5 ? 1 / (1.4 + 1.2 * g.runK) : g.careK / .62) * (1 - g.skidK); // 간 거리만큼 발을 옮긴다
      if (g.show < 1 || g.mesh.visible) if (far > .003 || speed > .015 || g.fall || g.skid || g.spinV || g.give || g.show < 1) moving = true;
    }
    for (let i = 0; i < all.length; i++) for (let j = 0; j < i; j++) { const a = all[i], b = all[j], dx = a.x - b.x, dz = a.z - b.z, l = hypot(dx, dz); if (l < WIDTH && l > .01) { const k = (WIDTH / l - 1) / 2; a.x += dx * k; a.z += dz * k; b.x -= dx * k; b.z -= dz * k; } }
    moving ||= was && all.some(g => g.mesh.visible && hypot(g.vx, g.vz) > .01);
  }
  // 지금 부딪히면 넘어질 사람인가. 막 넘어졌다 일어난 사람, 불빛을 놓는 사람은 넘어뜨리지 않고 막기만 한다
  const ready = g => { const t = now(); return g.show >= 1 && !g.leaving && t - g.came > SETTLE && t > g.calm && t > g.same && !g.fall && !g.spinV && !g.give; };
  // 몸이 놓인 자리들. 쓰러져 있으면 누운 쪽으로 길다
  const body = g => g.show < .5 || g.leaving ? [] : g.dir != null && g.fall > .3 && g.fall < 2 ? [0, .35, .7].map(k => [g.x + sin(g.dir) * k, g.z + Math.cos(g.dir) * k]) : [[g.x, g.z]];
  const nearest = me => all.reduce((d, g) => g.npc ? d : min(d, hypot(g.x - me.x, g.z - me.z)), 99);
  // dir: 밀려 쓰러지는 쪽. catchUp: 상대가 이미 부딪힌 자리까지 와 있으므로 얼른 따라잡는다. 소식을 기다리지 않고 그 자리에서 함께 넘어진다
  const knock = (g, dir, catchUp) => { if (catchUp) g.buf.splice(0, g.buf.length - 1); g.fell = -99; begin(g, 3, dir); g.flag = 3; g.same = now() + SAME; moving = true; };
  const at = new THREE.Vector3();
  function draw(time, dark, near) {
    for (const g of all) {
      const on = g.buf.length > 0 && near(g); g.mesh.visible = g.light.visible = on; if (!on) continue;
      const s = smooth(0, 1, g.show); pose(g.P, g, { ...quiet, breath: sin(time * 1.9 + g.slot) }); g.P.root.scale.setScalar(g.size * max(.001, s)); g.P.root.updateMatrixWorld(true); owns[g.slot].value.copy(g.P.root.matrixWorld).invert();
      g.P.lantern.localToWorld(at.set(...g.tip)); g.light.position.copy(at); g.light.scale.setScalar(1.3 * s * (1 + .07 * sin(time * 7.3 + g.slot * 2)) * (1 + .55 * dark));
    }
  }
  // 머리 위의 자리. 넘어지면 함께 내려온다
  const above = (g, out) => g.P.head.getWorldPosition(out).add(at.set(0, (g.tall - 1.49) * g.size + .1, 0));
  return { above, hear, leave, clear: () => { for (const g of all) if (!g.npc) g.leaving = true; }, step, draw, all, ready, body, nearest, knock, CALM, get busy() { return moving; } };
}
