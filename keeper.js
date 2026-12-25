// 들판에 늘 있는 dailywook의 차림. 방문자와 같은 뼈대에 모자, 망토, 소품을 덧붙여 멀리서도 윤곽이 다르다
import * as THREE from 'three';
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI = Math.PI;
// 휘어진 뿔 모양: [x, y, z, 반지름]을 차례로 지난다. 모자, 수염, 꼬리에 쓴다
function horn(list, seg = 22, round = 16) {
  const curve = new THREE.CatmullRomCurve3(list.map(p => V(p[0], p[1], p[2]))), radius = new THREE.CatmullRomCurve3(list.map((p, i) => V(i, p[3], 0))), g = new THREE.TubeGeometry(curve, seg, 1, round, false), at = g.attributes.position, c = V(), r = V(), v = V();
  for (let i = 0; i <= seg; i++) { curve.getPointAt(i / seg, c); radius.getPoint(curve.getUtoTmapping(i / seg), r); for (let j = 0; j <= round; j++) { const k = i * (round + 1) + j; v.fromBufferAttribute(at, k).sub(c).multiplyScalar(Math.max(.001, r.y)).add(c); at.setXYZ(k, v.x, v.y, v.z); } }
  g.computeVertexNormals(); return g;
}
const lathe = list => new THREE.LatheGeometry(list.map(([r, y]) => new THREE.Vector2(r, y)), 30), ring = (r, t) => new THREE.TorusGeometry(r, t, 10, 30).rotateX(PI / 2);
const bare = P => { for (const m of [...P.lantern.children]) { m.removeFromParent(); m.geometry.dispose(); } };

// 치마처럼 퍼지는 코트를 허리 아래에서 짧게 끊어 재킷으로 만들고, 어깨를 넓히고, 바지를 입힌다
function jacket(P, on, pants, hem = .7, wide = 1.12) {
  const g = P.coat.geometry, at = g.attributes.position, J = g.attributes.skinIndex, W = g.attributes.skinWeight; let low = 9; for (let i = 0; i < at.count; i++) low = Math.min(low, at.getY(i));
  for (let i = 0; i < at.count; i++) {
    let sleeve = 0; for (let k = 0; k < 4; k++) if (J.array[i * 4 + k] > 0 && J.array[i * 4 + k] < 5) sleeve += W.array[i * 4 + k];
    let x = at.getX(i), y = at.getY(i), z = at.getZ(i); const r = Math.hypot(x, z), body = 1 - sleeve;
    if (y < .92) { const k = (.92 - y) / (.92 - low), cap = .188 + .02 * k, s = r > cap ? cap / r : 1; x *= 1 + (s - 1) * body; z *= 1 + (s - 1) * body; y += ((.92 - k * (.92 - hem)) - y) * body; }
    else { const s = 1 + (wide - 1) * Math.min(1, (y - .92) / .16) * body; x *= s; z *= 1 + (s - 1) * .5; }
    at.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  on(P.body, 'ball', pants, [0, .7, 0], [.165, .115, .135]);
  P.leg.forEach((l, i) => { on(l, lathe([[.001, -.39], [.082, -.385], [.09, -.2], [.1, -.04], [.085, .03], [.001, .05]]), pants); on(P.knee[i], lathe([[.07, -.215], [.094, -.205], [.092, -.12], [.086, 0], [.001, .02]]), pants); });
}
const slab = (w, h, d) => new THREE.BoxGeometry(w, h, d);

export const KEEPERS = {
  // 나무꾼: 비니와 갈색 수염, 붉은 재킷, 등에 멘 작은 전나무
  woodsman: { look: ['woodsman', '#b23a34', '#5a3826', '#5a3424', true], size: 1.09, tall: 1.94, dress(P, on) {
    jacket(P, on, '#39435e');
    on(P.head, horn([[0, .045, -.012, .001], [0, .05, -.012, .172], [0, .13, -.02, .168], [0, .21, -.03, .12], [0, .255, -.035, .05], [0, .265, -.035, .001]]), '#2f5a54'); on(P.head, new THREE.TorusGeometry(.158, .036, 10, 30).rotateX(PI / 2), '#e9c46a', [0, .068, -.01]);
    on(P.head, 'ball', '#5a3424', [0, -.105, .062], [.128, .088, .098]); on(P.head, 'ball', '#5a3424', [0, -.15, .085], [.088, .075, .07]); for (const s of [-1, 1]) { on(P.head, 'ball', '#5a3424', [s * .038, -.045, .142], [.046, .019, .02]); on(P.head, 'ball', '#5a3424', [s * .115, -.05, .035], [.03, .08, .06]); }
    // 등에 비스듬히 멘 전나무
    const T = (y, r, h) => { const g = new THREE.ConeGeometry(r, h, 9); g.translate(0, y, 0); return g; }, rot = [0, 0, -.62], at = [.02, .98, -.27];
    on(P.top, new THREE.CylinderGeometry(.035, .04, .34, 8).translate(0, -.52, 0), '#6d4630', at, 1, rot); for (const [y, r, h] of [[-.2, .25, .46], [.1, .205, .42], [.38, .15, .38], [.6, .09, .28]]) on(P.top, T(y, r, h), '#2f7355', at, 1, rot);
    on(P.top, slab(.05, .62, .018), '#5b3a2a', [.0, 1.06, .178], 1, [-.04, 0, .72]);
  } },
  // 화가: 베레모와 둥근 안경, 콧수염, 등에 멘 캔버스, 끝에서 빛이 나는 큰 붓
  painter: { look: ['painter', '#35506f', '#6b4130', '#2e2226', true, '#e0a03c'], size: 1.09, tall: 1.95, tip: [0, .74, 0], dress(P, on) {
    jacket(P, on, '#a98a62');
    on(P.head, 'ball', '#8f2f45', [.045, .165, -.03], [.222, .074, .205], [-.2, 0, -.24]); on(P.head, 'ball', '#8f2f45', [.065, .248, -.045], [.016, .03, .016]);
    for (const s of [-1, 1]) { on(P.head, new THREE.TorusGeometry(.036, .0065, 8, 22), '#d9a94a', [s * .052, -.004, .158]); on(P.head, 'ball', '#2e2226', [s * .026, -.05, .148], [.034, .0135, .016], [0, 0, -s * .28]); } on(P.head, slab(.03, .007, .007), '#d9a94a', [0, .002, .164]); on(P.head, 'ball', '#2e2226', [0, -.115, .118], [.03, .03, .024]);
    on(P.top, new THREE.TorusGeometry(.118, .062, 12, 28).rotateX(PI / 2), '#e0a03c', [0, 1.285, 0]); on(P.top, horn([[.07, 1.27, .12, .001], [.08, 1.25, .16, .05], [.1, 1.1, .2, .055], [.11, .95, .2, .05], [.11, .92, .2, .001]]), '#e0a03c');
    const z = -.24; on(P.top, slab(.72, .9, .035), '#8a5a38', [0, 1.1, z]); on(P.top, slab(.64, .82, .02), '#8fb0d8', [0, 1.1, z - .014]); on(P.top, slab(.64, .3, .02), '#f6eef0', [0, .84, z - .018]);
    for (const [y, s] of [[1, .17], [1.12, .135], [1.23, .095]]) on(P.top, new THREE.ConeGeometry(s, .19, 18), '#2f6b52', [-.05, y, z - .024], [1, 1, .12]); on(P.top, 'ball', '#ffd98a', [.18, 1.38, z - .024], [.055, .055, .012]);
    for (const [x, y, c, r] of [[-.09, .83, '#e8b33c', .026], [.03, .79, '#d9573a', .022], [-.03, 1.0, '#f3ece0', .024]]) on(P.body, 'ball', c, [x, y, .19], [r, r * 1.2, .014]);
    bare(P); on(P.lantern, new THREE.CylinderGeometry(.017, .024, 1.05, 10), '#a8693c', [0, .06, 0]); on(P.lantern, new THREE.CylinderGeometry(.046, .03, .13, 14), '#c9c3cf', [0, .6, 0]); on(P.lantern, horn([[0, .63, 0, .042], [0, .7, 0, .064], [0, .8, 0, .048], [.01, .91, 0, .001]]), '#ffd9a0', undefined, 1, undefined, { glow: '#ff9d45' });
  } },
  // 탐험가: 귀덮개가 달린 털모자, 짧은 파카, 침낭을 얹은 커다란 배낭
  explorer: { look: ['explorer', '#3f8f8a', '#4a3a3a', '#2a2024', true, '#2f5f66'], size: 1.09, tall: 1.94, dress(P, on) {
    const fur = '#e8d3b4', cap = '#8a5636'; jacket(P, on, '#4b4150', .68, 1.16);
    on(P.head, horn([[0, .04, -.014, .001], [0, .045, -.014, .17], [0, .14, -.02, .168], [0, .215, -.024, .12], [0, .235, -.024, .001]]), cap); on(P.head, 'ball', fur, [0, .125, .105], [.135, .062, .05], [-.15, 0, 0]);
    for (const s of [-1, 1]) { on(P.head, 'ball', cap, [s * .165, -.03, -.015], [.036, .13, .085], [0, 0, s * .2]); on(P.head, 'ball', fur, [s * .152, -.045, .01], [.033, .11, .085], [0, 0, s * .2]); } on(P.head, 'ball', cap, [0, -.02, -.12], [.14, .13, .07]);
    on(P.top, new THREE.TorusGeometry(.125, .05, 12, 28).rotateX(PI / 2), '#d9573a', [0, 1.262, 0]);
    on(P.body, slab(.012, .5, .012), '#f0d9a8', [0, .97, .185]); 
    on(P.top, 'ball', '#c96a34', [0, 1.04, -.27], [.215, .27, .15]); on(P.top, 'ball', '#a9532a', [0, .95, -.385], [.13, .11, .06]); on(P.top, new THREE.CapsuleGeometry(.095, .36, 6, 16).rotateZ(PI / 2), '#5f7fb4', [0, 1.36, -.27]); for (const s of [-1, 1]) { on(P.top, new THREE.TorusGeometry(.098, .013, 8, 22).rotateY(PI / 2), '#4a3228', [s * .13, 1.36, -.27]); on(P.top, horn([[s * .13, 1.24, -.12, .001], [s * .135, 1.255, -.08, .026], [s * .135, 1.235, .1, .026], [s * .13, 1.1, .185, .024], [s * .14, .95, .16, .022], [s * .15, .93, .1, .001]]), '#4a3228'); }
  } },
};
