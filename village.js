// 오두막 마을: 통나무집과 들판에 놓인 크리스마스 물건들. 재질마다 한 덩어리로 묶어 한 번에 그린다
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const { PI, sin, cos, atan2, hypot, floor } = Math;
const V = (...p) => new THREE.Vector3(...p), tube = (points, r, n = 20, seg = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => V(...p))), n, r, seg);
const WOOD = '#8f5550', DARK = '#5a3440', RED = '#c4433c', GOLD = '#f0c070', CREAM = '#f6ead8', GREEN = '#4f8572';

// 놓을 자리. 집은 [x, z, 방향, 크기, 문 색], 앞쪽 숲을 등지고 선다
// 자리는 넓히기 전의 들판에서 잰 값이고, WIDE배로 벌려 놓는다
export const WIDE = 1.304, spread = ([x, z, ...rest]) => [x * WIDE, z * WIDE, ...rest];
export const CABINS = [[-10.2, -2.5, .6, 1, RED], [2.5, -9.3, -.12, 1.08, GREEN], [-2.5, -10.1, .1, 1.05, '#b8683f'], [11.3, 2.2, -.55, 1, RED]].map(spread);
const spots = { sleigh: [2.3, -5.9, -.75], nut: [[-10.2, .45], [-8.35, -.2]], sled: [8.7, 4.1, .5], wood: [-11.4, 3.4, .5],
  cane: [[1.3, -7.25, .4], [3.55, -7.35, -.4], [8.8, 3.15, .7], [10, 4.6, .2], [-6.4, .5, -.3], [7.2, 6.4, .3]],
  gifts: [[-.6, -7.7], [9.5, 4.7]], ball: [[1.1, -4.8, .34, RED], [.75, -5.25, .22, GOLD], [.3, -5.5, .3, GREEN], [8.3, 2.3, .3, '#c97fae'], [7.95, 2.8, .2, GOLD], [-9.9, 2.9, .3, GOLD], [6.8, 7.3, .28, RED]],
  posts: [[[-11.4, 1.7], [-9.3, 1.8], [-7.6, 1.1], [-5.4, 1.1]], [[6.3, 7.5], [7.6, 5.6], [8.2, 3.5]], [[.5, -4.5], [1.9, -3.8], [3.1, -6.1]]] };
export const PROPS = Object.fromEntries(Object.entries(spots).map(([k, v]) => [k, k === 'posts' ? v.map(line => line.map(spread)) : typeof v[0] === 'number' ? spread(v) : v.map(spread)]));

export function makeVillage({ scene, add, paint, height, present, wreath, snowSlab: slabOf, hang, block, screen, SNOW }) {
  const snowSlab = (w, d, h, off) => slabOf(w, d, h, off, w * d > 4 ? 5 : 3);
  const town = new THREE.Group(), homes = [], put = (g, x, z, ry = 0, s = 1, sink = .02) => { g.position.set(x, height(x, z) - sink, z); g.rotation.y = ry; g.scale.setScalar(s); town.add(g); g.updateMatrixWorld(true); return g; };
  const box = (w, h, d, r = .03) => new RoundedBoxGeometry(w, h, d, 2, r), snow = paint(SNOW, { vary: .25 });

  // 통나무집: 뾰족한 지붕이 앞을 보고, 두꺼운 눈을 이고 있다
  function cabin(door) {
    const g = new THREE.Group(), W = 3.3, D = 2.9, H = 1.95, RISE = 1.6, r = .125, logs = [], ends = [];
    for (let i = 0; i < 8; i++) { const y = r + i * .245;
      for (const s of [-1, 1]) { logs.push(new THREE.CylinderGeometry(r, r, W + .34, 9).rotateZ(PI / 2).translate(0, y, s * (D / 2 - r)), new THREE.CylinderGeometry(r, r, D + .3, 9).rotateX(PI / 2).translate(s * (W / 2 - r), y + .12, 0));
        ends.push(new THREE.CylinderGeometry(.085, .085, .02, 9).rotateX(PI / 2).translate(s * (W / 2 - r), y + .12, D / 2 + .16)); } }
    for (let i = 0; i < 6; i++) { const y = H + .1 + i * .245, w = W * (1 - (y - H) / RISE) + .1; if (w > .3) for (const s of [-1, 1]) logs.push(new THREE.CylinderGeometry(r, r, w, 9).rotateZ(PI / 2).translate(0, y, s * (D / 2 - r))); }
    add(g, mergeGeometries(logs), paint(WOOD)); add(g, mergeGeometries(ends), paint('#d8a583'));
    const a = atan2(RISE, W / 2), L = hypot(RISE, W / 2) + .5; // 지붕
    for (const s of [-1, 1]) {
      const roof = new THREE.Group(); roof.position.set(0, H + RISE + .06, 0); roof.rotation.z = -s * a; g.add(roof);
      add(roof, box(L, .1, D + .7), paint(DARK), [s * L / 2, 0, 0]); add(roof, snowSlab(L + .1, D + .86, .3, 3 + s), snow, [s * L / 2, .17, 0]);
    }
    add(g, new THREE.CapsuleGeometry(.17, D + .5, 6, 12).rotateX(PI / 2), snow, [0, H + RISE + .26, 0]);
    // 굴뚝
    const stones = []; for (let i = 0; i < 7; i++) stones.push(box(.5 + .05 * sin(i * 5), .21, .5 + .05 * cos(i * 3), .05).rotateY(.12 * sin(i * 7)).translate(.95, 2.45 + i * .2, -.55));
    add(g, mergeGeometries(stones), paint('#8c7aa8')); add(g, box(.62, .16, .62, .07), snow, [.95, 3.9, -.55]);
    // 문과 창. 창에서는 불빛이 샌다
    const z = D / 2 + .02, lit = paint('#ffc56a', { glow: '#e08a26' }), trim = paint(CREAM);
    add(g, box(.98, 1.68, .1), trim, [-.55, .86, z]); add(g, box(.8, 1.54, .1), paint(door), [-.55, .82, z + .05]); add(g, new THREE.SphereGeometry(.04, 8, 6), paint(GOLD), [-.27, .8, z + .13]);
    const w = wreath(); w.position.set(-.55, 1.2, z + .11); w.scale.setScalar(1.05); g.add(w);
    const pane = (x, y, zz, ry, ww = .74, hh = .66) => { const p = new THREE.Group(); p.position.set(x, y, zz); p.rotation.y = ry; g.add(p);
      add(p, box(ww + .16, hh + .16, .08), trim); add(p, new THREE.BoxGeometry(ww, hh, .06), lit, [0, 0, .03]); add(p, new THREE.BoxGeometry(.045, hh, .05), trim, [0, 0, .05]); add(p, new THREE.BoxGeometry(ww, .045, .05), trim, [0, 0, .05]);
      add(p, snowSlab(ww + .3, .24, .13, x), snow, [0, -hh / 2 - .08, .1]); };
    pane(.78, 1.1, z, 0); for (const s of [-1, 1]) pane(s * (W / 2 + .02), 1.1, .1, s * PI / 2);
    add(g, new THREE.CylinderGeometry(.3, .3, .1, 18).rotateX(PI / 2), trim, [0, 2.62, z]); add(g, new THREE.CylinderGeometry(.21, .21, .1, 18).rotateX(PI / 2), lit, [0, 2.62, z + .03]);
    add(g, box(1.3, .14, .6), paint(DARK), [-.55, .04, z + .3]); add(g, snowSlab(1.36, .3, .12, 5), snow, [-.55, .13, z + .5]);
    add(g, box(.13, .2, .13, .02), lit, [.14, 1.45, z + .14]); // 문 옆의 등
    return { g, eaves: [-1, 1].map(s => [V(s * (W / 2 + .3), H + RISE - tanUp(W / 2 + .3, RISE, W), D / 2 + .42), V(0, H + RISE - .02, D / 2 + .42)]), W, D };
  }
  const tanUp = (x, rise, w) => x * rise / (w / 2) + .02;

  // 지팡이 사탕: 붉은 줄이 비스듬히 감긴다
  function cane(h) {
    const g = new THREE.Group(), n = 60, m = 10, q = tube([[0, 0, 0], [0, h * .4, 0], [0, h * .76, 0], [.05 * h, h * .93, 0], [.17 * h, h, 0], [.3 * h, h * .92, 0], [.33 * h, h * .78, 0]], .075, n, m).toNonIndexed(), P = q.attributes.position, N = q.attributes.normal, part = [[[], []], [[], []]];
    for (let t = 0; t < P.count; t += 6) { const c = t / 6, u = floor(c / m), v = c % m, k = floor((u / 5 + v / m) * 1) % 2; for (let i = t; i < t + 6; i++) { part[k][0].push(P.getX(i), P.getY(i), P.getZ(i)); part[k][1].push(N.getX(i), N.getY(i), N.getZ(i)); } }
    part.forEach(([p, nn], i) => { const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); e.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); add(g, e, paint(i ? RED : CREAM, { vary: .3 })); });
    for (const s of [-1, 1]) add(g, new THREE.SphereGeometry(1, 10, 8).scale(.13, .075, .05), paint(GREEN), [s * .1, h * .6, .07], [0, 0, s * .45]);
    add(g, new THREE.SphereGeometry(.055, 10, 8), paint(GOLD), [0, h * .6, .1]); add(g, new THREE.SphereGeometry(1, 14, 8).scale(.26, .1, .24), snow); return g;
  }
  // 산타의 썰매: 옆모습을 두께 있게 밀어 만들고, 금빛 날 위에 얹는다. 앞이 +x
  function sleigh() {
    const g = new THREE.Group(), side = new THREE.Shape();
    side.moveTo(-.95, .4); side.bezierCurveTo(-1.2, .8, -1.3, 1.15, -1.18, 1.45); side.bezierCurveTo(-.95, 1.5, -.8, 1.3, -.68, 1.02); side.bezierCurveTo(-.45, .78, .3, .72, .55, .86); side.bezierCurveTo(.8, 1.02, .82, 1.25, 1.02, 1.28); side.bezierCurveTo(1.3, 1.2, 1.18, .62, .8, .4); side.closePath();
    const slab = (d, zz) => new THREE.ExtrudeGeometry(side, { depth: d, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2, curveSegments: 16 }).translate(0, 0, zz);
    add(g, mergeGeometries([slab(.05, .42), slab(.05, -.47)]), paint(RED)); add(g, box(1.75, .12, .9), paint('#8e2f38'), [-.05, .45, 0]); add(g, box(.1, .85, .88), paint('#8e2f38'), [-1.0, .92, 0], [0, 0, .12]); add(g, box(.1, .6, .88), paint(RED), [.9, .85, 0], [0, 0, -.25]);
    const gold = []; for (const s of [-1, 1]) {
      gold.push(tube([[-1.35, .1, s * .4], [-.6, .05, s * .4], [.7, .05, s * .4], [1.3, .16, s * .4], [1.58, .5, s * .4], [1.45, .78, s * .4], [1.28, .66, s * .4]], .038, 40), tube([[-1.17, 1.5, s * .46], [-.95, 1.5, s * .46], [-.7, 1.08, s * .46], [-.1, .8, s * .46], [.5, .88, s * .46], [.78, 1.2, s * .46], [1.02, 1.33, s * .46]], .034, 40));
      for (const x of [-.65, .55]) gold.push(new THREE.CylinderGeometry(.03, .03, .38, 8).translate(x, .24, s * .4)); }
    add(g, mergeGeometries(gold), paint('#e8b45a', { glow: '#4a2c08' }));
    // 선물 자루와 상자
    add(g, new THREE.SphereGeometry(1, 20, 16).scale(.44, .5, .38), paint('#b5835f'), [-.5, 1.0, 0]); add(g, new THREE.CylinderGeometry(.2, .1, .22, 14), paint('#b5835f'), [-.5, 1.56, 0]); add(g, new THREE.TorusGeometry(.12, .03, 8, 16).rotateX(PI / 2), paint(RED), [-.5, 1.47, 0]);
    for (const [w, h, c, b, x, y, zz, a] of [[.4, .32, GREEN, GOLD, .15, .5, -.14, .3], [.34, .42, '#f1e4dc', RED, .5, .5, .15, -.3], [.3, .24, '#8a6cb0', CREAM, .16, .82, -.12, -.2]]) { const p = present(w, h, c, b); p.position.set(x, y, zz); p.rotation.y = a; g.add(p); }
    add(g, snowSlab(.3, .96, .12, 2), snow, [-1.08, 1.5, 0]); return g;
  }
  // 호두까기 병정
  function nutcracker(coat) {
    const g = new THREE.Group(), cyl = (a, b, h, x, y, zz = 0) => new THREE.CylinderGeometry(a, b, h, 14).translate(x, y, zz), ink = '#2f2748';
    add(g, new THREE.CylinderGeometry(.36, .4, .14, 20), paint(DARK), [0, .1, 0]);
    add(g, mergeGeometries([cyl(.09, .1, .36, -.12, .34), cyl(.09, .1, .36, .12, .34), cyl(.29, .21, .36, 0, 1.92), cyl(.3, .3, .05, 0, 1.74)]), paint(ink));
    add(g, mergeGeometries([cyl(.09, .09, .24, -.12, .62), cyl(.09, .09, .24, .12, .62)]), paint(CREAM));
    add(g, mergeGeometries([cyl(.25, .29, .66, 0, 1.03), cyl(.075, .085, .56, -.34, 1.08), cyl(.075, .085, .56, .34, 1.08)]), paint(coat));
    add(g, mergeGeometries([cyl(.295, .295, .07, 0, .86), ...[-1, 1].map(s => new THREE.SphereGeometry(1, 12, 8).scale(.14, .07, .13).translate(s * .33, 1.38, 0)), cyl(.23, .23, .04, 0, 2.02), ...[.98, 1.12, 1.26].map(y => new THREE.SphereGeometry(.034, 8, 6).translate(0, y, .27)), new THREE.SphereGeometry(.07, 10, 8).translate(0, 1.92, .27)]), paint('#e8b45a', { glow: '#4a2c08' }));
    add(g, cyl(.2, .2, .36, 0, 1.55), paint('#f0b08c')); add(g, mergeGeometries([new THREE.SphereGeometry(1, 14, 10).scale(.15, .17, .08).translate(0, 1.42, .17), ...[-1, 1].map(s => new THREE.SphereGeometry(1, 10, 8).scale(.07, .16, .1).translate(s * .2, 1.56, -.02))]), paint(SNOW));
    add(g, mergeGeometries([...[-1, 1].map(s => new THREE.SphereGeometry(.028, 8, 6).translate(s * .075, 1.63, .19)), ...[-1, 1].map(s => new THREE.SphereGeometry(1, 8, 6).scale(.08, .025, .03).rotateZ(-s * .3).translate(s * .065, 1.52, .2))]), paint(ink));
    add(g, new THREE.SphereGeometry(1, 16, 8).scale(.28, .09, .28), snow, [0, 2.11, 0]); return g;
  }
  const bauble = (r, c) => { const g = new THREE.Group(); add(g, new THREE.SphereGeometry(r, 24, 18), paint(c, { vary: .3 }), [0, r * .82, 0]); add(g, new THREE.TorusGeometry(r * .985, r * .06, 8, 28).rotateX(PI / 2 + .25), paint(CREAM), [0, r * .82, 0]); add(g, new THREE.CylinderGeometry(r * .22, r * .22, r * .24, 12), paint('#e8b45a', { glow: '#4a2c08' }), [0, r * 1.86, 0]); add(g, new THREE.TorusGeometry(r * .13, r * .035, 6, 14), paint(GOLD), [0, r * 2.08, 0]); return g; };

  const at = V();
  for (const [x, z, ry, s, door] of CABINS) {
    const { g, eaves } = cabin(door); put(g, x, z, ry, s, .06); block.push([x, z, 2.15 * s]); screen.push([x, z, 2.1 * s, -.5, 5.2 * s]);
    for (const [a, b] of eaves) for (let i = 0; i <= 9; i++) { g.localToWorld(at.copy(a).lerp(b, i / 9)); if (i < 9 || a.x < 0) hang(at.x, at.y - .05 * sin(i / 9 * PI * 3) ** 2, at.z, 1.5); }
    homes.push({ x, z, lamp: g.localToWorld(V(.3, 1.35, 2.3)), smoke: g.localToWorld(V(.95, 4.05, -.55)) });
  }
  { const [x, z, a] = PROPS.sleigh; put(sleigh(), x, z, a, 1.12); block.push([x, z, 1.15]); screen.push([x, z, 1.4, 0, 1.6]); }
  PROPS.nut.forEach(([x, z], i) => { put(nutcracker(i ? '#3f6f8f' : RED), x, z, .5, .92, .05); block.push([x, z, .34]); });
  PROPS.cane.forEach(([x, z, a], i) => { put(cane(1.35 + .15 * (i % 3)), x, z, a, 1, .05); block.push([x, z, .16]); });
  for (const [x, z, r, c] of PROPS.ball) { put(bauble(r, c), x, z, x * 3).rotateZ(.16); block.push([x, z, r]); }
  PROPS.gifts.forEach(([x, z], i) => { for (const [w, h, c, b, dx, dz, dy, a] of [[.52, .4, RED, CREAM, 0, 0, 0, .3], [.4, .5, GREEN, GOLD, .5, .14, 0, -.4], [.34, .28, '#8a6cb0', GOLD, .04, 0, .4, .8], [.3, .24, '#f1e4dc', RED, .3, .5, 0, .2]]) { const p = put(present(w, h, c, b), x + dx, z + dz, a + i); p.position.y = height(x, z) + dy - .01; } block.push([x + .22, z + .15, .6]); });
  { const [x, z, a] = PROPS.sled, g = new THREE.Group(); for (const s of [-1, 0, 1]) add(g, box(.15, .035, 1.15), paint('#c98a5e'), [s * .17, .24, 0]); for (const s of [-1, 1]) add(g, tube([[s * .2, .04, -.6], [s * .2, .03, .4], [s * .2, .12, .72], [s * .2, .3, .72]], .026, 20), paint(RED)); for (const q of [-.35, .3]) add(g, box(.5, .05, .07), paint(DARK), [0, .2, q]); add(g, tube([[-.2, .28, .72], [0, .16, 1.05], [.2, .28, .72]], .014, 16, 6), paint(CREAM)); const p = present(.36, .28, GOLD, RED); p.position.set(0, .25, -.2); g.add(p); put(g, x, z, a, 1.1); block.push([x, z, .5]); }
  { const [x, z, a] = PROPS.wood, g = new THREE.Group(), bark = [], cut = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) { const X = (i - (5 - r) / 2) * .24, Y = .13 + r * .2; bark.push(new THREE.CylinderGeometry(.115, .115, .8, 10).rotateX(PI / 2).translate(X, Y, 0)); cut.push(new THREE.CylinderGeometry(.09, .09, .02, 10).rotateX(PI / 2).translate(X, Y, .4)); } add(g, mergeGeometries(bark), paint('#7a4a4a')); add(g, mergeGeometries(cut), paint('#d8a583')); add(g, snowSlab(1.1, .86, .18, 4), snow, [0, .86, 0], [0, 0, 0]); put(g, x, z, a, 1.1); block.push([x, z, .75]); }
  // 전구 줄을 건 말뚝
  for (const line of PROPS.posts) {
    const tops = line.map(([x, z]) => { const g = new THREE.Group(); add(g, new THREE.CylinderGeometry(.045, .06, 1.75, 9), paint(DARK), [0, .85, 0]); add(g, new THREE.SphereGeometry(1, 12, 8).scale(.11, .075, .11), snow, [0, 1.75, 0]); add(g, new THREE.TorusGeometry(.065, .024, 6, 14).rotateX(PI / 2), paint(RED), [0, 1.4, 0]); put(g, x, z, 0, 1, .04); block.push([x, z, .12]); return V(x, height(x, z) + 1.62, z); });
    for (let i = 1; i < tops.length; i++) { const a = tops[i - 1], b = tops[i], n = Math.round(a.distanceTo(b) / .27), p = k => a.clone().lerp(b, k).setY(a.y + (b.y - a.y) * k - .42 * 4 * k * (1 - k)); add(town, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, k) => p(k / 8))), 24, .011, 5), paint(DARK)); for (let k = 1; k < n; k++) { const q = p(k / n); hang(q.x, q.y - .05, q.z, 1.35); } }
  }
  // 재질마다 하나로 묶는다
  town.updateMatrixWorld(true); const heap = new Map;
  town.traverse(o => { if (!o.isMesh) return; let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); g.applyMatrix4(o.matrixWorld); heap.has(o.material) ? heap.get(o.material).push(g) : heap.set(o.material, [g]); });
  for (const [m, list] of heap) add(scene, mergeGeometries(list), m);
  return homes;
}
