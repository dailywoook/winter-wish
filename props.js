// 여러 계절이 함께 쓰는 나무, 집, 울타리, 풀 모양
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { add, between, paint, reseed, rnd } from './paint.js';
const { sin, cos, PI } = Math;
const V3 = THREE.Vector3;
export const lump = (x, z) => sin(x * 1.1 + z * .7) * .5 + sin(x * .43 - z * 1.3 + 2) * .6 + sin(x * 2.3 + z * 2.1) * .18;

/* ---------- 잎 ---------- */
// 잎 모양: 자루에서 끝까지 길이 1, 폭 1로 그린 테두리. 가운데 맥을 따라 살짝 접힌다
const LEAF = {
  oval: [[0, 0], [.22, .36], [.5, .5], [.78, .3], [1, 0], [.78, -.3], [.5, -.5], [.22, -.36]],
  maple: [[0, 0], [.12, .5], [.34, .24], [.62, .62], [.66, .2], [1, 0], [.66, -.2], [.62, -.62], [.34, -.24], [.12, -.5]],
  petal: Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 2 * PI, q = i % 2 ? .3 : .56; return [.5 - cos(a) * q, sin(a) * q]; }),
  plain: [[0, 0], [.45, .5], [1, 0], [.45, -.5]],
};
export function leafage() { // 잎을 하나씩 모아 한 덩어리로 만든다
  const pos = [], nor = [], col = [], idx = [], side = new V3(), face = new V3(), N = new V3();
  return {
    // p 자루 자리, dir 뻗는 방향, look 잎 앞면이 향하는 쪽, out 명암을 정하는 큰 면의 방향, tint 색 곱
    leaf(kind, p, dir, look, out, len, wide, tint, own = .3) {
      const line = LEAF[kind], mid = kind !== 'plain', k = pos.length / 3, fold = kind === 'petal' ? -.25 : .28;
      side.crossVectors(look, dir).normalize(); face.crossVectors(dir, side).normalize();
      const put = (u, v, q) => {
        const lift = (Math.abs(v) * fold - u * u * .16) * len; N.copy(out).addScaledVector(face, own).addScaledVector(side, -v * own).normalize();
        pos.push(p.x + dir.x * u * len + side.x * v * wide + face.x * lift, p.y + dir.y * u * len + side.y * v * wide + face.y * lift, p.z + dir.z * u * len + side.z * v * wide + face.z * lift);
        nor.push(N.x, N.y, N.z); col.push(tint[0] * q, tint[1] * q, tint[2] * q);
      };
      if (mid) { put(.5, 0, .8); line.forEach(([u, v]) => put(u, v, 1.05)); const n = line.length; for (let i = 0; i < n; i++) idx.push(k, k + 1 + i, k + 1 + (i + 1) % n); }
      else { line.forEach(([u, v]) => put(u, v, 1)); idx.push(k, k + 1, k + 2, k, k + 2, k + 3); }
    },
    done() {
      const g = new THREE.BufferGeometry(); g.setIndex(idx);
      for (const [n, l] of [['position', pos], ['normal', nor], ['color', col]]) g.setAttribute(n, new THREE.Float32BufferAttribute(l, 3)); return g;
    },
  };
}
export const unseen = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }); // 화면에는 보이지 않고 그림자만 드리운다
export const leafPaint = (c, o) => { const m = paint(c, o); m.side = THREE.DoubleSide; m.vertexColors = true; return m; };

/* ---------- 나무, 집, 울타리 ---------- */
// kind는 잎 모양, far는 멀어서 흐리게 보이는 나무(잎을 크고 성기게)
export function tree(size, s, leaf, wood_ = '#6a4048', kind = 'oval', far = false) {
  reseed(s);
  const g = new THREE.Group(), wood = [], up = new V3(0, 1, 0), tips = [];
  const stick = (from, to, r0, r1, n) => { const d = to.clone().sub(from), len = d.length(), c = from.clone().lerp(to, .5); wood.push(new THREE.CylinderGeometry(r1, r0, len, n).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d.divideScalar(len))).translate(c.x, c.y, c.z)); };
  const grow = (from, dir, len, r, depth) => {
    const to = from.clone().addScaledVector(dir, len);
    stick(from, to, r, r * .66, 7);
    if (depth < 2) tips.push([to, dir]);
    if (depth > 0) for (let i = 0; i < 3; i++) grow(to, dir.clone().add(new V3(between(-.8, .8), between(-.05, .45), between(-.8, .8))).normalize(), len * between(.6, .78), r * .6, depth - 1);
  };
  grow(new V3(), new V3(.06, 1, .02).normalize(), .95 * size, .12 * size, 3);
  if (!far) for (let i = 0; i < 5; i++) { const a = i * 1.257 + between(-.3, .3), q = size * between(.2, .28); stick(new V3(cos(a) * q, -.03, sin(a) * q), new V3(0, .2 * size, 0), .035 * size, .07 * size, 5); } // 뿌리목
  // 잎: 가지 끝에서 잔가지가 갈라지고, 잔가지를 따라 잎이 어긋나게 달린다. 명암은 나무 전체의 둥근 면을 따르고, 안쪽 잎은 어둡다
  const mid = new V3(); tips.forEach(([t]) => mid.add(t)); mid.divideScalar(tips.length); mid.y -= .25 * size;
  const crown = leafage(), shade = leafage(), one = [1, 1, 1]; let count = 0; const d = new V3(), e = new V3(), p = new V3(), l = new V3(), look = new V3(), out = new V3(), R = Math.max(...tips.map(([t]) => t.distanceTo(mid))) + .3 * size;
  for (const [t, dir] of tips) for (let i = 0; i < (far ? 5 : 8); i++) {
    d.set(between(-1, 1), between(-.75, 1), between(-1, 1)).normalize().addScaledVector(dir, .45).normalize(); const long = size * between(.24, .42), n = far ? 4 : 7;
    if (!far) stick(t, e.copy(t).addScaledVector(d, long * .9), .011 * size, .005 * size, 3);
    for (let j = 0; j < n; j++) {
      p.copy(t).addScaledVector(d, long * (.2 + .8 * (j + rnd() * .6) / n));
      l.set(between(-1, 1), between(-1, .7), between(-1, 1)).cross(d).normalize().addScaledVector(d, between(.3, .9)); l.y -= .25; l.normalize();
      out.copy(p).sub(mid); const deep = Math.min(1, out.length() / R); out.normalize(); look.copy(out).add(up).addScaledVector(d, .3);
      const w = (.52 + .5 * deep * deep + .1 * out.y) * between(.86, 1.16), warm = between(-.09, .09), green = kind === 'petal' && rnd() < .14, len = size * between(.1, .15) * (far ? 1.55 : 1) * (kind === 'petal' ? .8 : kind === 'maple' ? 1.12 : 1);
      if (count++ % 3 === 0) shade.leaf('plain', p, l, look, out, len * 1.5, len * 1.25, one);
      crown.leaf(far || deep < .72 ? 'plain' : green ? 'oval' : kind, p, l, look, out, len, len * (kind === 'oval' || green ? .56 : 1), green ? [w * .55, w * .92, w * .42] : [w * (1 + warm), w * (1 + warm * .3), w * (1 - warm)]);
    }
  }
  add(g, mergeGeometries(wood), paint(wood_));
  add(g, crown.done(), leaf).castShadow = false; add(g, shade.done(), unseen).receiveShadow = false;
  return g;
}
export function cottage() {
  const g = new THREE.Group(), box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  add(g, box(2.5, 1.35, 1.7, 0, .67, 0), paint('#cdb0b8', { vary: .4 }));
  const gable = new THREE.Shape([[-.85, 0], [.85, 0], [0, .95]].map(p => new THREE.Vector2(...p)));
  add(g, new THREE.ExtrudeGeometry(gable, { depth: 2.5, bevelEnabled: false }).rotateY(PI / 2).translate(-1.25, 1.34, 0), paint('#cdb0b8', { vary: .4 }));
  for (const s of [-1, 1]) add(g, box(2.9, .1, 1.5, 0, 0, 0), paint('#7a4a68', { vary: .7 }), [0, 1.78, s * .47], [s * .84, 0, 0]);
  add(g, box(.32, .8, .32, -.7, 2.35, -.1), paint('#a0688a'));
  add(g, box(.42, .82, .06, -.1, .42, .86), paint('#5c3650'));
  add(g, mergeGeometries([box(.4, .42, .06, -.78, .78, .86), box(.4, .42, .06, .68, .78, .86), box(.06, .42, .4, 1.26, .78, 0)]), paint('#ffb24d', { glow: '#d9791c' }));
  return g;
}
export function fence(points, ground) {
  const post = [], q = new THREE.Quaternion(), X = new V3(1, 0, 0);
  points.forEach(([x, z], i) => {
    const y = ground(x, z); post.push(new THREE.CylinderGeometry(.045, .055, .95, 7).rotateZ(between(-.09, .09)).translate(x, y + .4, z));
    const n = points[i + 1]; if (!n) return;
    const a = new V3(x, y, z), b = new V3(n[0], ground(...n), n[1]), d = b.clone().sub(a), l = d.length(); q.setFromUnitVectors(X, d.normalize());
    for (const h of [.36, .68]) post.push(new THREE.BoxGeometry(l + .12, .06, .035).rotateZ(between(-.05, .05)).applyQuaternion(q).translate((a.x + b.x) / 2, (a.y + b.y) / 2 + h, (a.z + b.z) / 2));
  });
  return mergeGeometries(post.map(p => p.toNonIndexed()));
}

/* ---------- 풀 포기의 모양 ---------- */
export function tuft(blades, segs, width) {
  const pos = [], nor = [], idx = [];
  for (let i = 0; i < blades; i++) {
    const a = i / blades * 6.283 + between(-.4, .4), r = between(.05, .5), face = between(0, 6.283), H = between(.55, 1), lean = between(.15, .7), x0 = cos(a) * r, z0 = sin(a) * r, k = pos.length / 3;
    for (let j = 0; j <= segs; j++) {
      const h = j / segs, w = width * (1 - h ** 1.6), x = x0 + cos(a) * lean * h * h, z = z0 + sin(a) * lean * h * h;
      for (const s of j < segs ? [-1, 1] : [0]) { pos.push(x + cos(face) * w * s, h * H, z + sin(face) * w * s); nor.push(-sin(face) + cos(face) * s * .4, .1, cos(face) + sin(face) * s * .4); }
      if (j) { const b = k + (j - 1) * 2, t = b + 2; j < segs ? idx.push(b, b + 1, t, t, b + 1, t + 1) : idx.push(b, b + 1, t); }
    }
  }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)).setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g;
}
export const plain = g => { g.deleteAttribute('uv'); return g; };
export const stem = (x, z, h, r) => plain(new THREE.CylinderGeometry(r * .7, r, h, 3).translate(x, h / 2, z));
export const plume = () => mergeGeometries([[0, 0, 1], [.35, .2, .82], [-.25, .3, .7]].flatMap(([x, z, h]) => [stem(x, z, h * .8, .05), plain(new THREE.SphereGeometry(1, 5, 4).scale(.11, .17, .11).translate(x, h * .84, z))]));
export const bloom = () => mergeGeometries([[0, 0, 1], [.7, .4, .8], [-.5, .6, .88]].flatMap(([x, z, h]) => [stem(x, z, h, .04), plain(new THREE.SphereGeometry(1, 6, 4).scale(.21, .085, .21).translate(x, h, z))]));
export function plant(base, spots, mat, ground) { // spots: [x, z, 높이, 폭]
  const g = new THREE.InstancedBufferGeometry(); g.index = base.index; g.setAttribute('position', base.attributes.position); g.setAttribute('normal', base.attributes.normal);
  const at = new Float32Array(spots.length * 4), kind = new Float32Array(spots.length * 4);
  spots.forEach(([x, z, h, w], i) => { at.set([x, ground(x, z) - .02, z, rnd() * 6.283], i * 4); kind.set([h, w, rnd(), 0], i * 4); });
  g.setAttribute('at', new THREE.InstancedBufferAttribute(at, 4)); g.setAttribute('kind', new THREE.InstancedBufferAttribute(kind, 4)); g.instanceCount = spots.length;
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.receiveShadow = true; Object.assign(m.userData, { full: spots.length, at: at.slice(), kind: kind.slice() }); g.attributes.at.usage = g.attributes.kind.usage = THREE.DynamicDrawUsage; return m;
}

// 곡식 이삭: 줄기 하나에 고개를 숙인 이삭
export function wheat() {
  const pos = [], nor = [], idx = [];
  const quad = (a, b, c, d, n) => { const k = pos.length / 3; for (const q of [a, b, c, d]) { pos.push(...q); nor.push(...n); } idx.push(k, k + 1, k + 2, k, k + 2, k + 3); };
  for (const [x, z, h, a] of [[0, 0, 1, .4], [.5, .2, .86, 1.5], [-.35, .45, .92, 2.6], [.1, -.5, .8, 5]]) {
    const u = cos(a), v = sin(a), w = .045, dx = .34 * v + .2, dz = -.34 * u + .12, t = h * .78;
    quad([x - u * w, 0, z - v * w], [x + u * w, 0, z + v * w], [x + u * w * .6, t, z + v * w * .6], [x - u * w * .6, t, z - v * w * .6], [-v, .1, u]);
    for (const [p, q] of [[u, v], [-v, u]]) quad([x, t - .02, z], [x + p * .15 + dx * .4, t + .12 * h, z + q * .13 + dz * .4], [x + dx, t + .27 * h, z + dz], [x - p * .13 + dx * .4, t + .12 * h, z - q * .13 + dz * .4], [-q, .4, p]);
  }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)).setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g;
}
