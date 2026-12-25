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

export const KEEPERS = {
  // 숲지기: 길게 휘어진 고깔모자와 흰 수염, 땅딸막한 몸
  gnome: { look: ['gnome', '#5d7a68', '#5b3a2c', '#f3ece0'], size: .86, tall: 2.02, dress(P, on) {
    on(P.head, horn([[0, .05, -.01, .2], [0, .16, -.015, .2], [.01, .34, -.03, .145], [.05, .54, -.07, .095], [.14, .68, -.14, .055], [.25, .68, -.2, .03], [.3, .63, -.21, .001]]), '#b8323f');
    on(P.head, ring(.19, .043), '#f3e6d0', [0, .065, -.008]); on(P.head, 'ball', '#f3e6d0', [.31, .6, -.21], .062);
    on(P.head, 'ball', '#eda98c', [0, -.022, .158], .043);
    on(P.head, horn([[0, -.05, .1, .001], [0, -.075, .1, .115], [0, -.2, .135, .135], [0, -.34, .16, .09], [.02, -.47, .16, .035], [.03, -.52, .155, .001]]), '#f3ece0');
    for (const s of [-1, 1]) on(P.head, 'ball', '#fbf6ec', [s * .055, -.062, .16], [.062, .027, .03], [0, 0, -s * .35]);
    on(P.body, 'ball', '#5d7a68', [0, .8, .02], [.25, .27, .235]); on(P.body, ring(.236, .026), '#4a2c22', [0, .84, .02], [1, 1, .95]); on(P.body, new THREE.BoxGeometry(.085, .075, .02), '#e0b04c', [0, .84, .262]);
  } },
  // 여우 망토: 여우 귀가 달린 두건, 어깨를 덮는 망토, 풍성한 꼬리
  fox: { look: ['fox', '#7a4a36', '#3d2a2c', '#3a2530'], size: 1, tall: 1.98, dress(P, on) {
    const fur = '#dd7430', cream = '#fbeeda';
    on(P.head, new THREE.SphereGeometry(1, 26, 18, 0, PI * 2, .82, PI - .82).rotateX(PI / 2), fur, [0, .022, -.03], [.2, .215, .21]);
    on(P.head, new THREE.TorusGeometry(.148, .027, 10, 30), cream, [0, .02, .112], [1, 1.1, 1]);
    for (const s of [-1, 1]) { on(P.head, horn([[0, 0, 0, .001], [0, .01, 0, .085], [s * .02, .12, 0, .05], [s * .035, .235, -.005, .001]]), fur, [s * .115, .15, -.03], [1, 1, .6]); on(P.head, horn([[0, 0, 0, .001], [0, .01, 0, .05], [s * .015, .09, 0, .028], [s * .025, .165, 0, .001]]), cream, [s * .118, .165, .012], [1, 1, .4]); }
    on(P.top, lathe([[.3, .8], [.35, .785], [.365, .8], [.345, .9], [.3, 1.06], [.245, 1.2], [.17, 1.3], [.12, 1.34]]), fur, [0, 0, -.01], [1, 1, .88]); on(P.top, ring(.357, .026), cream, [0, .8, -.01], [1, 1, .88]);
    on(P.top, 'ball', '#e8b94e', [0, 1.21, .222], .03);
    on(P.body, horn([[0, .74, -.16, .001], [0, .7, -.22, .05], [.02, .55, -.42, .105], [.05, .58, -.62, .135], [.07, .78, -.75, .125], [.07, .93, -.76, .085]]), fur); on(P.body, horn([[.071, .86, -.765, .09], [.071, .93, -.762, .092], [.066, 1.03, -.74, .055], [.055, 1.12, -.7, .001]]), cream);
  } },
  // 떠돌이 화가: 베레모, 등에 멘 커다란 캔버스, 끝에서 빛이 나는 큰 붓
  painter: { look: ['painter', '#f0e6d2', '#7a4630', '#a4562c'], size: 1.03, tall: 1.86, tip: [0, .74, 0], dress(P, on) {
    on(P.head, 'ball', '#8f2f45', [.045, .165, -.035], [.225, .075, .215], [-.12, 0, -.24]); on(P.head, 'ball', '#8f2f45', [.065, .25, -.04], [.018, .035, .018]);
    for (const [x, y, z, r] of [[-.13, -.09, -.04, .085], [.13, -.09, -.04, .085], [0, -.12, -.12, .1], [-.09, -.14, -.09, .08], [.09, -.14, -.09, .08], [-.12, .03, .05, .06], [.13, .02, .05, .055]]) on(P.head, 'ball', '#a4562c', [x, y, z], r);
    on(P.top, new THREE.TorusGeometry(.115, .06, 12, 28).rotateX(PI / 2), '#2f6f8f', [0, 1.285, 0]); on(P.top, horn([[.07, 1.27, .12, .001], [.08, 1.25, .15, .05], [.1, 1.08, .185, .055], [.11, .93, .185, .05], [.11, .9, .185, .001]]), '#2f6f8f');
    // 캔버스에는 눈밭과 나무 한 그루
    const slab = (w, h, d) => new THREE.BoxGeometry(w, h, d), z = -.235; on(P.top, slab(.74, .92, .035), '#8a5a38', [0, 1.12, z]); on(P.top, slab(.66, .84, .02), '#8fb0d8', [0, 1.12, z - .014]); on(P.top, slab(.66, .3, .02), '#f6eef0', [0, .85, z - .018]);
    for (const [y, s] of [[1.02, .17], [1.14, .135], [1.25, .095]]) on(P.top, new THREE.ConeGeometry(s, .19, 18), '#2f6b52', [-.05, y, z - .024], [1, 1, .12]); on(P.top, 'ball', '#ffd98a', [.18, 1.4, z - .024], [.055, .055, .012]);
    for (const s of [-1, 1]) on(P.top, slab(.035, .42, .02), '#8a5a38', [s * .1, 1.09, .185], 1, [.06, 0, 0]);
    for (const [x, y, z, c, r] of [[-.08, .78, .2, '#e0662f', .03], [.05, .7, .225, '#3a7fa8', .036], [.12, .62, .2, '#e8b33c', .028], [-.13, .6, .2, '#4f8f5c', .032]]) on(P.body, 'ball', c, [x, y, z], [r, r * 1.2, .012]);
    bare(P); on(P.lantern, new THREE.CylinderGeometry(.017, .024, 1.05, 10), '#a8693c', [0, .06, 0]); on(P.lantern, new THREE.CylinderGeometry(.046, .03, .13, 14), '#c9c3cf', [0, .6, 0]); on(P.lantern, horn([[0, .63, 0, .042], [0, .7, 0, .064], [0, .8, 0, .048], [.01, .91, 0, .001]]), '#ffd9a0', undefined, 1, undefined, { glow: '#ff9d45' });
  } },
};
