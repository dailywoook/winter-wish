// 토끼와 여우: 토끼는 짧게 깡충거리다 멈춰 귀를 세우고 사람이 다가오면 달아난다. 여우는 종종걸음으로 다니며 눈 냄새를 맡는다
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { blob, limb } from './deer.js';
const { PI, min, max, sin, cos, abs, hypot, atan2, exp, random, floor } = Math;
const wrap = a => atan2(sin(a), cos(a)), among = (a, b) => a + (b - a) * random(), smooth = (a, b, x) => (x = min(1, max(0, (x - a) / (b - a))), x * x * (3 - 2 * x));
const node = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };

function rabbit(part, body, fur) {
  part(body, fur, [blob(.135, .14, .2, 0, .165, -.02, -.18), blob(.105, .115, .12, 0, .19, .13), ...[-1, 1].flatMap(s => [blob(.06, .1, .115, s * .1, .115, -.1), blob(.042, .03, .1, s * .1, .03, -.03), blob(.032, .075, .036, s * .055, .07, .19)])]);
  part(body, '#fff3ea', [blob(.066, .066, .06, 0, .2, -.235), blob(.07, .075, .05, 0, .17, .215)]);
  const head = node(body, 0, .3, .2);
  part(head, fur, [blob(.092, .088, .112, 0, .02, .02), ...[-1, 1].map(s => new THREE.SphereGeometry(1, 12, 12).scale(.036, .135, .022).translate(0, .12, 0).rotateX(-.22).rotateZ(-s * .2).translate(s * .042, .085, -.03))]);
  part(head, '#f2b6ac', [...[-1, 1].map(s => new THREE.SphereGeometry(1, 10, 10).scale(.02, .1, .012).translate(0, .118, .015).rotateX(-.22).rotateZ(-s * .2).translate(s * .042, .085, -.03)), blob(.016, .012, .012, 0, .022, .13)]);
  part(head, '#2a1c2a', [-1, 1].map(s => blob(.013, .02, .017, s * .08, .04, .055)));
  return { head, legs: [], tail: null };
}
function fox(part, body, fur) {
  const pale = '#f6e6d8', ink = '#4a2c3a';
  part(body, fur, [blob(.13, .145, .29, 0, .43, -.02), blob(.125, .15, .15, 0, .45, .18, .3), limb([[0, .47, .2], [0, .56, .3], [0, .62, .36]], [.12, .1, .085])]);
  part(body, pale, [blob(.085, .13, .07, 0, .44, .29, -.35)]);
  const legs = [[-1, .2], [1, .2], [-1, -.2], [1, -.2]].map(([s, z], i) => { const g = node(body, s * .075, .4, z); part(g, i < 2 ? ink : ink, [limb([[0, .02, 0], [0, -.18, i < 2 ? 0 : -.025], [0, -.385, 0]], [.052, .034, .032])]); part(g, fur, [limb([[0, .04, 0], [0, -.05, 0], [0, -.17, i < 2 ? 0 : -.02]], [.066, .06, .036])]); return { g, off: [0, .5, .5, 0][i] }; });
  const head = node(body, 0, .66, .38);
  part(head, fur, [blob(.115, .1, .115, 0, .01, 0), new THREE.ConeGeometry(.066, .19, 14).rotateX(PI / 2).translate(0, -.022, .15), ...[-1, 1].map(s => new THREE.ConeGeometry(.052, .14, 10).scale(1, 1, .55).rotateZ(-s * .18).translate(s * .07, .12, -.02))]);
  part(head, pale, [...[-1, 1].map(s => blob(.05, .05, .07, s * .06, -.035, .06)), blob(.04, .024, .08, 0, -.055, .14)]);
  part(head, ink, [blob(.022, .02, .02, 0, -.018, .245), ...[-1, 1].map(s => blob(.012, .019, .014, s * .062, .03, .1)), ...[-1, 1].map(s => new THREE.ConeGeometry(.026, .065, 8).scale(1, 1, .6).rotateZ(-s * .18).translate(s * .077, .162, -.02))]);
  const tail = node(body, 0, .46, -.27);
  part(tail, fur, [limb([[0, 0, .03], [0, -.05, -.16], [0, -.03, -.34], [0, .06, -.48]], [.04, .09, .12, .085])]); part(tail, pale, [limb([[0, .035, -.44], [0, .1, -.54], [0, .19, -.61]], [.087, .068, .012])]);
  return { head, legs, tail };
}

export function makeCritter({ add, paint, scene, own, tag, free, height, kind, fur, at, scale = 1 }) {
  const root = new THREE.Group(), body = node(root, 0, 0, 0), hop = kind === 'rabbit', part = (p, color, geos) => add(p, mergeGeometries(geos), paint(color, { own: tag, vary: .5 })); root.scale.setScalar(scale); scene.add(root);
  const { head, legs, tail } = (hop ? rabbit : fox)(part, body, fur);
  const d = { x: at[0], z: at[1], y: height(at[0], at[1]), a: at[2], v: 0, busy: true, root, size: hop ? .3 : .6 };
  let to = null, fast = false, wait = among(.5, 4), ph = 0, yaw = 0, sniff = 0, want = 0, beat = 0, lost = 0, shy = 0, seen = null, see = 0;
  const reach = (x, z) => { for (let i = 1; i <= 6; i++) if (!free(d.x + (x - d.x) * i / 6, d.z + (z - d.z) * i / 6, .22)) return false; return true; };
  const pick = (base, spread, near, far) => { for (let i = 0; i < 12; i++) { const a = base + among(-spread, spread), r = among(near, far), x = d.x + sin(a) * r, z = d.z + cos(a) * r; if (free(x, z, .3) && reach(x, z)) { to = [x, z]; lost = 0; return true; } } return false; };
  d.notice = (x, z) => { if (!to && hypot(x - d.x, z - d.z) < 6) { seen = { x, z }; see = among(3, 6); want = 0; } };
  d.step = (dt, time, me, print) => {
    const near = hypot(me.x - d.x, me.z - d.z); see = max(0, see - dt); if (!see) seen = null; shy = max(0, shy - dt);
    if (!shy && near < (hop ? 1.25 : .8)) { shy = 1.5; if (pick(atan2(d.x - me.x, d.z - me.z), 1.3, 1.6, 3)) fast = true; } // 사람이 가까이 오면 비켜 달아난다
    if (to) {
      const dx = to[0] - d.x, dz = to[1] - d.z, l = hypot(dx, dz), turn = wrap(atan2(dx, dz) - d.a); lost += dt; d.a += max(-4 * dt, min(4 * dt, turn));
      d.v += ((fast ? (hop ? 2.4 : 2) : hop ? 1.1 : .85) * smooth(1.6, .4, abs(turn)) * smooth(0, .4, l + .1) - d.v) * min(1, dt * 5); if (l < .15 || lost > 9) { to = null; fast = false; wait = hop ? among(1, 5) : among(2, 6); want = random() < .6 ? 1 : 0; }
    } else {
      d.v += (0 - d.v) * min(1, dt * 6); wait -= dt; if (seen) d.a += max(-1.5 * dt, min(1.5 * dt, wrap(atan2(seen.x - d.x, seen.z - d.z) - d.a) * .8));
      if (wait < 0 && !seen) { wait = among(1, 3); want = 0; pick(d.a, 2.2, hop ? .7 : 1.4, hop ? 2 : 4); }
    }
    const mx = sin(d.a) * d.v * dt, mz = cos(d.a) * d.v * dt; if (free(d.x + mx, d.z + mz, .16)) { d.x += mx; d.z += mz; } else if (to) { to = null; wait = .6; }
    d.y = height(d.x, d.z); ph += dt * d.v / (hop ? .5 : .62) / scale;
    const n = floor(hop ? ph : ph * 2); if (n !== beat) { beat = n; print(d.x, d.z, d.a, .42 * scale); }
    const go = min(1, d.v / .4), u = ph - floor(ph), air = hop ? sin(PI * min(1, u / .7)) * go : 0;
    sniff += ((to || near < 3 ? 0 : want) - sniff) * min(1, dt * 3);
    const o = near < 3.2 ? me : seen, y0 = o ? max(-1, min(1, wrap(atan2(o.x - d.x, o.z - d.z) - d.a))) : .5 * sin(time * .6 + at[0]) * sin(time * .37); yaw += (y0 * (1 - sniff) - yaw) * min(1, dt * 4);
    d.busy = d.v > .03 || sniff > .02 && sniff < .97 || abs(y0 - yaw) > .1;
    root.position.set(d.x, d.y, d.z); root.rotation.y = d.a; const e = .16, f = height(d.x + sin(d.a) * e, d.z + cos(d.a) * e) - height(d.x - sin(d.a) * e, d.z - cos(d.a) * e);
    body.position.y = hop ? .15 * air : .012 * abs(sin(ph * PI * 2)) * go; body.rotation.x = -atan2(f, e * 2) * .7 + (hop ? .32 * go * (u < .7 ? cos(PI * u / .7) * -1 : 1 - (u - .7) / .15) * (u > .85 ? 0 : 1) : 0);
    head.rotation.set((hop ? .3 : .95) * sniff + (sniff > .8 ? .06 * sin(time * 9) : 0), yaw * .8, .1 * sin(time * .7 + at[1]) * (1 - go)); if (!hop) { head.position.y = .66 - .2 * sniff; head.position.z = .38 + .07 * sniff; }
    for (const g of legs) g.g.rotation.x = .55 * sin((ph + g.off) * PI * 2) * go;
    if (tail) tail.rotation.set(.12 * go - .25 * (1 - go), .28 * sin(time * 1.5 + ph * 5), 0);
  };
  d.draw = () => { root.updateMatrixWorld(true); own.value.copy(root.matrixWorld).invert(); };
  return d;
}
