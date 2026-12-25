// 눈 위에 쓰는 글씨. 발자국처럼 눌린 자국을 획을 따라 촘촘히 놓고, 시간이 지나면 눈에 덮여 사라진다
import * as THREE from 'three';
const { hypot, max, min, floor } = Math;
// 한 획으로 이어 쓰는 글자들: [너비, 획, 획, …]. 높이는 1, 바닥은 0이고 획은 [x, y, x, y, …]의 점을 부드럽게 지난다
const O = (x, y, a, b) => Array.from({ length: 13 }, (_, i) => [x + a * Math.sin(-i / 12 * 6.283), y + b * Math.cos(i / 12 * 6.283)]).flat();
const LETTERS = {
  ' ': [.34],
  '0': [.62, O(.31, .5, .27, .48)], '1': [.36, [.04, .76, .2, .97, .2, .5, .2, 0]], '2': [.62, [.05, .76, .16, .95, .38, .96, .5, .76, .4, .5, .2, .22, .04, .02], [.04, .02, .32, .03, .58, .02]],
  '3': [.58, [.06, .85, .26, .98, .46, .84, .4, .62, .2, .54], [.2, .54, .46, .46, .5, .2, .3, 0, .04, .12]], '4': [.62, [.36, .98, .2, .62, .04, .32], [.04, .32, .3, .32, .58, .32], [.42, .6, .42, .3, .42, 0]],
  '5': [.58, [.5, .96, .3, .96, .12, .95], [.12, .95, .1, .75, .08, .56], [.08, .56, .3, .64, .5, .42, .44, .1, .22, 0, .04, .1]], '6': [.58, [.44, .96, .2, .7, .06, .34, .16, .04, .4, .04, .5, .28, .32, .48, .1, .34]],
  '7': [.56, [.04, .95, .28, .95, .52, .95], [.52, .95, .34, .5, .2, 0]], '8': [.58, [.46, .82, .28, .98, .1, .8, .28, .55, .48, .26, .28, 0, .08, .24, .28, .53, .46, .82]], '9': [.58, [.48, .7, .28, .52, .08, .7, .26, .97, .48, .76, .44, .36, .3, 0]],
  B: [.64, [.1, .97, .1, .5, .1, 0], [.1, .97, .4, .95, .46, .74, .32, .55, .1, .52], [.1, .52, .44, .5, .56, .26, .4, .03, .1, 0]],
  M: [.86, [.06, 0, .1, .5, .16, .97], [.16, .97, .28, .6, .42, .3], [.42, .3, .56, .6, .7, .97], [.7, .97, .74, .5, .8, 0]],
  X: [.68, [.06, .97, .34, .5, .62, 0], [.6, .97, .34, .5, .04, 0]],
  a: [.56, [.42, .46, .24, .58, .06, .32, .18, .02, .4, .2, .43, .54], [.43, .54, .43, .2, .54, .02]],
  e: [.52, [.06, .3, .26, .32, .42, .42, .28, .58, .08, .4, .12, .08, .32, .02, .48, .14]],
  h: [.56, [.08, .97, .08, .5, .08, 0], [.08, .32, .24, .57, .4, .46, .4, .2, .46, .01]],
  m: [.84, [.08, .56, .08, .28, .08, 0], [.08, .34, .22, .57, .36, .42, .36, 0], [.36, .34, .5, .57, .66, .42, .66, .16, .74, .01]],
  p: [.56, [.08, .56, .08, .1, .08, -.36], [.08, .38, .26, .58, .46, .32, .3, .02, .08, .16]],
  r: [.42, [.08, .56, .08, .28, .08, 0], [.08, .3, .2, .52, .38, .54]],
  s: [.46, [.38, .48, .22, .58, .08, .44, .24, .3, .38, .16, .22, .01, .05, .1]],
  y: [.54, [.06, .56, .12, .2, .28, .08, .42, .3], [.46, .56, .42, .1, .28, -.32, .06, -.28]],
  '♥': [1.1, [.55, .02, .16, .4, .06, .74, .28, .96, .55, .72], [.55, .72, .82, .96, 1.04, .74, .94, .4, .55, .02]],
};
const wide = text => [...text].reduce((w, c) => w + LETTERS[c][0] + .06, -.06);
export const TALL = .74; // 글자의 높이
export const PAGES = [[-3.7, 2, 5], [-4.8, 5.2, 5], [.9, 1.5, 2.6]]; // 글씨를 쓰는 눈밭: 가운데 x, 글씨 바닥 z, 너비
export const onPage = (x, z) => PAGES.some(([a, b, w]) => Math.abs(x - a) < w / 2 + .3 && z > b - 1.4 && z < b + .45); // 이곳에는 눈 무더기를 두지 않는다
export const span = text => wide(text) * TALL;

const DABS = 620, STEP = .042, STAY = 42, MELT = 16; // 자국의 수, 자국 사이, 그대로 남는 시간, 눈에 덮이는 시간(초)
export function makeScribe({ scene, paint, ground, layer }) {
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 4).scale(.05, .011, .05), paint('#a294d4'), DABS); mesh.frustumCulled = false; mesh.layers.set(layer); mesh.count = 0; scene.add(mesh);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), slope = new THREE.Vector3(), at = new THREE.Vector3(), size = new THREE.Vector3();
  let dots = [], shown = 0, age = 0, busy = false, pen = null;
  const set = (i, k) => { const [x, z] = dots[i], y = ground(x, z); slope.set(y - ground(x + .1, z), .1, y - ground(x, z + .1)).normalize(); mesh.setMatrixAt(i, M.compose(at.set(x, y + .001, z), Q.setFromUnitVectors(UP, slope), size.setScalar(max(1e-4, k)))); };
  return {
    get empty() { return !dots.length; }, get pen() { return busy ? pen : null; },
    // text를 가운데가 x, 바닥이 z인 자리에 쓸 준비를 한다. 보는 이가 바로 읽게 놓는다
    begin(text, x, z) {
      dots = []; shown = age = 0; mesh.count = 0; busy = true; let left = x - span(text) / 2, seed = 7;
      const shake = () => ((seed = seed * 16807 % 2147483647) / 2147483647 - .5) * .012;
      for (const c of text) {
        const [w, ...strokes] = LETTERS[c];
        for (const s of strokes) {
          const pts = []; for (let i = 0; i < s.length; i += 2) pts.push(new THREE.Vector3(left + s[i] * TALL, 0, z - s[i + 1] * TALL));
          const curve = new THREE.CatmullRomCurve3(pts), n = max(2, Math.ceil(curve.getLength() / STEP)); curve.getSpacedPoints(n).forEach((p, i) => { if (dots.length < DABS) dots.push([p.x + shake(), p.z + shake(), i === 0]); });
        }
        left += (w + .06) * TALL;
      }
      pen = dots[0]; return dots.length * STEP;
    },
    write(far) { const n = min(dots.length, floor(far / STEP)); while (shown < n) set(shown++, 1); mesh.count = shown; if (shown) pen = dots[min(shown, dots.length - 1)]; mesh.instanceMatrix.needsUpdate = true; return shown >= dots.length; },
    end() { busy = false; if (!shown) dots = []; else dots.length = shown; },
    step(dt) { // 다 쓴 글씨는 한동안 남았다가, 자국마다 조금씩 다른 때에 메워진다
      if (busy || !dots.length) return false; age += dt; if (age < STAY) return false;
      const k = (age - STAY) / MELT; if (k >= 1) { dots = []; shown = 0; mesh.count = 0; return true; }
      for (let i = 0; i < shown; i++) set(i, min(1, max(0, (1 - k) * 1.8 - (i * .618 % 1) * .8))); mesh.instanceMatrix.needsUpdate = true; return true;
    },
  };
}
