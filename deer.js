// 루돌프와 사슴들: 눈밭을 어슬렁거리다 고개를 숙이고, 사람이 다가오면 바라보고, 새 소원이 놓이면 보러 간다
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const { PI, min, max, sin, cos, abs, hypot, atan2, exp, random } = Math;
const smooth = (a, b, x) => (x = min(1, max(0, (x - a) / (b - a))), x * x * (3 - 2 * x)), wrap = a => atan2(sin(a), cos(a)), among = (a, b) => a + (b - a) * random();
const V = (...p) => new THREE.Vector3(...p);
export const blob = (sx, sy, sz, x, y, z, rx = 0) => new THREE.SphereGeometry(1, 22, 16).scale(sx, sy, sz).rotateX(rx).translate(x, y, z);
// 굵기가 변하는 대롱: 목, 다리, 뿔
export function limb(points, radii, seg = 10) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => V(...p))), n = 14, g = new THREE.TubeGeometry(curve, n, 1, seg), P = g.attributes.position, c = V();
  for (let i = 0; i <= n; i++) {
    const u = i / n, k = u * (radii.length - 1), j = min(radii.length - 2, Math.floor(k)), r = radii[j] + (radii[j + 1] - radii[j]) * (k - j); curve.getPointAt(u, c);
    for (let s = 0; s <= seg; s++) { const q = i * (seg + 1) + s; P.setXYZ(q, c.x + (P.getX(q) - c.x) * r, c.y + (P.getY(q) - c.y) * r, c.z + (P.getZ(q) - c.z) * r); }
  }
  g.computeVertexNormals(); return g;
}

export function makeDeer({ add, paint, scene, glow, own, tag, free, height, at, size = 1, red = false, horn = 0, coat = '#cf9163', lead = null }) { // red: 빨간 코와 목걸이, horn: 뿔, lead: 따라다닐 어미
  const COAT = coat, DARK = '#6e4442', PALE = '#ecd6c4', HORN = '#d8ae84', part = (parent, color, geos, opt) => add(parent, mergeGeometries(geos), paint(color, { own: tag, vary: .5, ...opt }));
  const node = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const root = new THREE.Group(); root.scale.setScalar(size); scene.add(root); const body = node(root, 0, 0, 0);
  part(body, COAT, [blob(.225, .24, .42, 0, .87, 0), blob(.21, .25, .23, 0, .89, .25, .2), blob(.215, .235, .22, 0, .89, -.25)]);
  part(body, PALE, [blob(.13, .1, .32, 0, .735, .02), blob(.055, .09, .05, 0, .96, -.45, -.5)]); // 배와 꼬리
  const legs = [[-1, .27], [1, .27], [-1, -.29], [1, -.29]].map(([s, z], i) => {
    const hip = node(body, s * .115, .76, z), back = i > 1, knee = node(hip, 0, -.36, back ? -.03 : 0);
    part(hip, COAT, [limb([[0, .06, 0], [0, -.14, back ? .035 : 0], [0, -.37, back ? -.03 : 0]], back ? [.105, .08, .04] : [.085, .06, .04])]);
    part(knee, DARK, [limb([[0, .02, 0], [0, -.18, 0], [0, -.35, 0]], [.041, .032, .036]), new THREE.CylinderGeometry(.038, .05, .06, 12).translate(0, -.37, .008)]);
    return { hip, knee, back, off: [0, .5, .75, .25][i] };
  });
  const neck = node(body, 0, .98, .33);
  part(neck, COAT, [limb([[0, -.12, -.06], [0, .1, .07], [0, .36, .17]], [.165, .115, .085], 14)]);
  if (red) part(neck, '#c4433c', [new THREE.TorusGeometry(.128, .03, 10, 26).rotateX(PI / 2 + .5).translate(0, .06, .05)]); // 빨간 목걸이와 방울
  if (red) part(neck, '#f0c070', [blob(.034, .036, .034, 0, -.02, .185)], { glow: '#8a5210' });
  const head = node(neck, 0, .39, .19);
  part(head, COAT, [blob(.115, .118, .145, 0, .015, .01), blob(.077, .072, .12, 0, -.035, .14, .12)]);
  part(head, PALE, [blob(.055, .045, .07, 0, -.066, .165)]);
  const ears = [-1, 1].map(s => { const e = node(head, s * .085, .055, -.035); part(e, COAT, [new THREE.SphereGeometry(1, 14, 10).scale(.09, .04, .022).translate(.075, 0, 0).rotateZ(.35).applyMatrix4(new THREE.Matrix4().makeScale(s, 1, 1))]).material.side = THREE.DoubleSide; return e; });
  part(head, '#2a1c2a', [-1, 1].map(s => blob(.016, .024, .018, s * .094, .03, .08)));
  if (horn) part(head, HORN, [-1, 1].flatMap(s => [
    limb([[s * .04, .08, -.03], [s * .13, .22, -.1], [s * .24, .36, -.1], [s * .23, .54, -.02]], [.021, .019, .016, .007], 8),
    limb([[s * .1, .17, -.08], [s * .12, .26, .02], [s * .11, .33, .07]], [.016, .013, .006], 8),
    limb([[s * .22, .33, -.1], [s * .31, .42, -.12], [s * .34, .52, -.1]], [.015, .012, .006], 8)]));
  part(head, red ? '#ff6a55' : '#3a2632', [new THREE.SphereGeometry(red ? .062 : .036, 18, 14).translate(0, red ? -.008 : -.012, red ? .265 : .245)], red ? { glow: '#f02414' } : {}).castShadow = false;
  if (!horn) part(head, COAT, [blob(.05, .035, .05, 0, .12, -.03)]); // 뿔이 없는 사슴의 정수리
  const shine = red && glow(.6); if (shine) shine.material.color.set('#ff4a38');

  const d = { x: at[0], z: at[1], y: 0, a: at[2], v: 0, busy: true, root, size };
  let to = null, wait = among(1, 6), ph = 0, graze = 0, want = 0, yaw = 0, pitch = 0, seen = null, see = 0, flick = 0, beat = 0, lost = 0, shy = 0;
  const reach = (x, z) => { for (let i = 1; i <= 8; i++) if (!free(d.x + (x - d.x) * i / 8, d.z + (z - d.z) * i / 8, .3)) return false; return true; };
  // 새 소원이 놓인 자리: 갈 수 있으면 곁으로 가고, 강 건너라면 바라본다
  d.visit = (x, z, me) => {
    seen = { x, z }; see = 9; want = 0;
    const s = d.x > x ? 1 : -1; // 사람과 불빛을 가리지 않게 옆이나 뒤쪽에 선다
    for (const a of [1.6, 2.1, 1.2, -1.6, -2.1, -1.2, 2.8, .7]) { const tx = x + sin(a * s) * 1.2, tz = z + cos(a * s) * 1.2; if (hypot(tx - me.x, tz - me.z) > .85 && free(tx, tz, .3) && reach(tx, tz)) { to = [tx, tz]; lost = 0; see = 20; return; } }
  };
  d.notice = (x, z) => { if (!to && hypot(x - d.x, z - d.z) < 7) { seen = { x, z }; see = among(4, 8); want = 0; } };
  d.step = (dt, time, me, print) => {
    const near = hypot(me.x - d.x, me.z - d.z); see = max(0, see - dt); if (!see) seen = null;
    // 사람이 지나가려는데 길을 막고 있으면 옆으로 비켜 준다
    shy = max(0, shy - dt); if (!shy && me.path.length && near < .45 + .5 * size) {
      const a0 = atan2(d.x - me.x, d.z - me.z); shy = 2;
      for (const a of [.9, -.9, .4, -.4, 1.5, -1.5]) { const x = d.x + sin(a0 + a) * 1.5, z = d.z + cos(a0 + a) * 1.5; if (free(x, z, .3) && reach(x, z)) { to = [x, z]; lost = 0; break; } }
    }
    if (to) {
      const dx = to[0] - d.x, dz = to[1] - d.z, l = hypot(dx, dz), turn = wrap(atan2(dx, dz) - d.a); lost += dt;
      d.a += max(-1.7 * dt, min(1.7 * dt, turn)); const v = (l > 3 ? 1.15 : .7) * smooth(1.5, .3, abs(turn)) * smooth(0, .5, l + .12);
      d.v += (v - d.v) * min(1, dt * 3); if (l < .15 || lost > 16 || near < .8 && !shy && abs(wrap(atan2(me.x - d.x, me.z - d.z) - d.a)) < .8) { to = null; wait = among(4, 9); lost = 0; }
    } else {
      d.v += (0 - d.v) * min(1, dt * 4); wait -= dt;
      if (seen && d.v < .1) d.a += max(-.9 * dt, min(.9 * dt, wrap(atan2(seen.x - d.x, seen.z - d.z) - d.a) * .6));
      if (wait < 0 && !seen) {
        if (near > 2.4 && !(lead && hypot(lead.x - d.x, lead.z - d.z) > 3) && random() < .55 && !want) { want = 1; wait = among(4, 7); } // 눈 속을 뒤적인다
        else { want = 0; wait = among(3, 6); for (let i = 0; i < 12; i++) { const back = lead && hypot(lead.x - d.x, lead.z - d.z) > 2.2, a = back ? atan2(lead.x - d.x, lead.z - d.z) + among(-.7, .7) : d.a + among(-2, 2), r = among(.8, 3.2), x = d.x + sin(a) * r, z = d.z + cos(a) * r; if (free(x, z, .32) && reach(x, z)) { to = [x, z]; lost = 0; break; } } }
      }
      if (near < 2) want = 0;
    }
    if (free(d.x + sin(d.a) * d.v * dt, d.z + cos(d.a) * d.v * dt, .2)) { d.x += sin(d.a) * d.v * dt; d.z += cos(d.a) * d.v * dt; } else if (to) { to = null; wait = 1; }
    d.y = height(d.x, d.z); ph += dt * d.v / (.82 * size);
    const n = Math.floor(ph * 2); if (n !== beat) { beat = n; const s = n % 2 ? .1 * size : -.1 * size; print(d.x + cos(d.a) * s, d.z - sin(d.a) * s, d.a, .72 * size); }
    // 고개: 곁에 온 사람이나 새 소원을 바라보고, 아무도 없으면 둘레를 살핀다
    graze += ((to ? 0 : want) - graze) * (1 - exp(-dt * 1.7));
    const o = near < 3.4 && !graze.toFixed(1).startsWith('1') ? me : seen, y0 = o ? max(-1.1, min(1.1, wrap(atan2(o.x - d.x, o.z - d.z) - d.a))) : .45 * sin(time * .37) * sin(time * .23 + 1), p0 = o && o !== me ? .35 : 0;
    yaw += (y0 * (1 - graze) - yaw) * (1 - exp(-dt * 2.2)); pitch += (p0 - pitch) * (1 - exp(-dt * 2));
    flick = random() < dt * .35 ? 1 : max(0, flick - dt * 3.5); d.busy = d.v > .03 || graze > .02 && graze < .97 || abs(y0 - yaw) > .1;
    const go = min(1, d.v / .6), bob = sin(ph * PI * 4) * go;
    root.position.set(d.x, d.y, d.z); root.rotation.y = d.a; const front = height(d.x + sin(d.a) * .3 * size, d.z + cos(d.a) * .3 * size), rear = height(d.x - sin(d.a) * .3 * size, d.z - cos(d.a) * .3 * size); body.rotation.x += (-atan2(front - rear, .6 * size) * .45 - body.rotation.x) * min(1, dt * 5);
    body.position.y = .012 * bob + .004 * sin(time * 1.6);
    for (const g of legs) { // 디딜 때는 뒤로 밀고, 뗄 때는 무릎을 접어 앞으로 가져온다
      const t = ((ph + g.off) % 1 + 1) % 1, on = t < .62, u = on ? t / .62 : (t - .62) / .38, z = on ? .42 * (1 - 2 * u) : .42 * (2 * u * u * (3 - 2 * u) - 1), lift = on ? 0 : sin(PI * u);
      g.hip.rotation.x = -z * go - (g.back ? -.1 : .55) * lift * go + (g.back ? 0 : .05 * graze); g.knee.rotation.x = (g.back ? .55 : .95) * lift * go;
      const reachY = g.back ? rear : front, tilt = -sin(body.rotation.x) * (g.back ? -.29 : .27); g.hip.position.y = .76 + max(-.12, min(.12, (reachY - d.y) / size - tilt));
    }
    neck.rotation.set(1.5 * graze + .1 * go + .035 * bob + .25 * pitch, yaw * .55, 0, 'YXZ'); neck.position.z = .33 + .04 * graze;
    head.rotation.set(.28 - .75 * graze + (graze > .8 ? .1 * sin(time * 5) : 0) + .5 * pitch, yaw * .5, .05 * sin(time * .5)); ears.forEach((e, i) => { e.rotation.z = (i ? 1 : -1) * (.12 * sin(time * .7 + i) + .6 * (i === (beat & 1) ? sin(flick * PI) : 0)); });
  };
  d.draw = (time, dark) => { root.updateMatrixWorld(true); own.value.copy(root.matrixWorld).invert(); if (!shine) return; const b = 1 + .12 * sin(time * 2.1); head.localToWorld(shine.position.set(0, -.012, .28)); shine.scale.setScalar((.62 + .5 * dark) * b); };
  return d;
}
