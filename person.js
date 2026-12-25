// 등불 든 사람
import * as THREE from 'three';
import * as paints from './paint.js';
import * as COAT from './coat.js';
const { PI, min, max, sin, cos, hypot, acos, atan2 } = Math;
const smooth = (a, b, x) => { x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => a + (b - a) * k;

/* ---------- 코트 ---------- */
const CUT = .62, TILT = .14; // 옷을 재단한 자세에서 팔이 벌어진 각도, 팔꿈치 아래가 기운 각도
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
function coatShape() {
  const at = new Int16Array(bytes(COAT.pos)), sk = new Uint8Array(bytes(COAT.skin)), n = at.length / 3, joint = new Uint8Array(n * 4), weight = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { joint[i * 4] = sk[i * 3]; joint[i * 4 + 1] = sk[i * 3 + 1]; weight[i * 4] = sk[i * 3 + 2] / 255; weight[i * 4 + 1] = 1 - weight[i * 4];
    // 자락은 아래로 갈수록 가까운 쪽 허벅지에 밀려 나간다. 앞자락은 앞으로만, 뒷자락은 뒤로만 밀린다
    const [x, y, z] = [0, 1, 2].map(k => at[i * 3 + k] / COAT.SCALE), w = smooth(.74, .51, y) * smooth(0, .16, Math.abs(z)), l = smooth(-.12, .12, x), f = z > 0 ? 5 : 7;
    // 허리 위는 윗몸 뼈(9)를 따른다. 허리 둘레에서 조금씩 넘어가 옷이 꺾이지 않고 휜다
    const u = smooth(WAIST - .17, WAIST + .15, y); for (const j of [0, 1]) if (!joint[i * 4 + j] && u) { weight[i * 4 + 2] += weight[i * 4 + j] * u; weight[i * 4 + j] *= 1 - u; joint[i * 4 + 2] = 9; }
    if (w && Math.abs(x) < .3) { joint.set([0, f, f + 1, 0], i * 4); weight.set([1 - w, w * (1 - l), w * l, 0], i * 4); }
  }
  const g = new THREE.BufferGeometry().setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(COAT.idx)), 1));
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(at, v => v / COAT.SCALE), 3));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(joint, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(weight, 4));
  g.computeVertexNormals(); return g;
}

const taper = (len, top, low) => { const L = []; for (let i = 0; i <= 6; i++) { const a = PI / 2 * i / 6; L.push(new THREE.Vector2(low * sin(a), -len - low * cos(a))); } for (let i = 0; i <= 6; i++) { const a = PI / 2 * i / 6; L.push(new THREE.Vector2(top * cos(a), top * sin(a))); } return new THREE.LatheGeometry(L, 20); };

/* ---------- 부츠 ---------- */
// 발목을 0으로 둔 높이마다 [높이, 앞뒤 반지름, 앞으로 나온 거리, 옆 반지름]. 발등에서 목까지 한 장의 가죽으로 이어진다
const LAST = [[-.088, .112, .034, .056], [-.074, .122, .036, .063], [-.052, .122, .035, .065], [-.03, .112, .028, .064], [-.008, .095, .016, .061], [.018, .079, .005, .058], [.05, .068, -.002, .056], [.085, .063, -.005, .055], [.12, .065, -.006, .058], [.155, .068, -.005, .061], [.184, .07, -.004, .064], [.188, .061, -.004, .055], [.16, .05, -.004, .046]];
function rings(list, seg = 26) {
  const at = [], idx = [], n = seg + 1;
  for (const [y, rz, z, rx] of list) for (let i = 0; i <= seg; i++) {
    const a = i / seg * 2 * PI, c = cos(a), s = sin(a); // 발끝은 둥글고 넓게, 뒤꿈치는 좁게
    at.push(Math.sign(s) * Math.abs(s) ** .9 * rx * (1 + .1 * c * smooth(.08, .12, rz)), y, z + c * rz);
  }
  for (let k = 0; k + 1 < list.length; k++) for (let i = 0; i < seg; i++) { const a = k * n + i, b = a + n; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry().setIndex(idx); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.computeVertexNormals();
  const N = g.attributes.normal; for (let k = 0; k < list.length; k++) { const a = k * n, b = a + seg, v = new THREE.Vector3().fromBufferAttribute(N, a).add(new THREE.Vector3().fromBufferAttribute(N, b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); }
  return g;
}
function bootShape() { // 뼈 0은 정강이, 1은 발. 발목 둘레가 부드럽게 휜다
  const list = []; for (let k = 0; k + 1 < LAST.length; k++) for (const t of k < 9 ? [0, .5] : [0]) list.push(LAST[k].map((v, i) => mix(v, LAST[k + 1][i], t))); list.push(LAST.at(-1));
  const g = rings(list), P = g.attributes.position, joint = new Uint8Array(P.count * 4), weight = new Float32Array(P.count * 4);
  for (let i = 0; i < P.count; i++) { const w = smooth(-.03, .075, P.getY(i)); joint[i * 4 + 1] = 1; weight[i * 4] = w; weight[i * 4 + 1] = 1 - w; }
  g.setAttribute('skinIndex', new THREE.BufferAttribute(joint, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(weight, 4)); return g;
}
function soleShape() { // 앞창은 얇고 뒷굽은 두껍다
  const g = rings([[-.08, .1, .034, .05], [-.08, .127, .036, .067], [-.092, .129, .036, .068], [-SOLE, .125, .036, .065], [-SOLE, .001, .036, .001]]), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) if (P.getY(i) < -.1) { const z = P.getZ(i); P.setY(i, -SOLE + .013 * smooth(-.035, -.022, z) * (1 - smooth(.02, .06, z))); }
  g.computeVertexNormals(); return g;
}

/* ---------- 사람 ---------- */
// 불빛을 놓을 때 선 채로 등불을 앞으로 내밀었다가 거둔다. t는 남은 시간
export const GIVE = 1.5, giving = t => t && smooth(0, .45, GIVE - t) * smooth(0, .8, t);
const HIP = .7577, THIGH = .372, SOLE = .105, TOE = .145, HEEL = -.08; // 엉덩이 높이, 허벅지, 발목 높이, 발목에서 발끝과 뒤꿈치까지
const WAIST = .92; // 허리띠 높이. 윗몸이 여기서 굽는다
const BODY = .086; // 윗몸을 띄운 높이
// 몸통과 소매가 한 벌로 이어진 코트가 어깨(P.arm)와 팔꿈치(P.elbow)를 따라 휜다. 겨울에는 장화 대신 스케이트를 신는다
export function makePerson({ add, ball, capsule, paint } = paints, skates = false, look = null) { // look: [번호, 옷색, 부츠색, 머리색, 남자, 목도리색]
  const FOOT = SOLE + (skates ? .034 : 0), SHIN = HIP - THIGH - FOOT; // 날만큼 발목이 높다
  const root = new THREE.Group(), body = new THREE.Group(), P = { root, body };
  root.rotation.order = 'YXZ';
  root.add(body);
  const shade = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString(), coat = look ? look[1] : '#c58a55', hair = look?.[3] ?? '#3a2530', wool = look?.[5] ?? '#f6ead8', skin = '#f0c4a4';
  const part = (pos, scale, color, parent = body, geo = ball, rot, opt) => add(parent, geo, paint(color, { ...opt, own: true }), pos, rot, scale);
  P.knee = []; P.ankle = []; const boots = [];
  P.leg = [-1, 1].map((s, i) => {
    const g = new THREE.Group(), k = P.knee[i] = new THREE.Group(), a = P.ankle[i] = new THREE.Group();
    g.rotation.order = 'ZYX'; g.position.set(s * .085, HIP, 0); root.add(g); k.position.y = -THIGH; g.add(k); a.position.y = -SHIN; k.add(a);
    part([0, 0, 0], 1, '#2e2747', g, taper(THIGH, .078, .056)); // 허벅지는 위로 갈수록 굵다
    part([0, 0, 0], 1, '#2e2747', k, taper(SHIN * .75, .056, .05));
    const [leather, trim, base] = skates ? ['#efe4ee', '#cdbfd6', '#8c7fa6'] : look ? [look[2], '#' + new THREE.Color(look[2]).lerp(new THREE.Color('#ffffff'), .14).getHexString(), shade(look[2], .4)] : ['#6b3d45', '#8a5358', '#35212c'], on = y => -SHIN + y;
    const boot = new THREE.SkinnedMesh(bootShape(), paint(leather, { own: true })); boot.castShadow = boot.receiveShadow = true; boot.frustumCulled = false; root.add(boot); boots.push([boot, k, a]);
    part([0, 0, 0], 1, base, a, soleShape());
    part([0, on(.171), -.004], 1, trim, k, rings([[-.03, .069, 0, .063], [-.028, .076, 0, .07], [0, .079, 0, .073], [.02, .078, 0, .072], [.026, .072, 0, .066], [.018, .06, 0, .054]])); // 접어 내린 목
    if (skates) {
      for (let n = 0; n < 5; n++) { const y = .02 + n * .028, z = [.088, .074, .064, .06, .06][n]; part([0, on(y), z], [.026, .006, .008], base, k); } // 끈
      for (const z of [-.05, .1]) part([0, -.112, z], 1, '#8f93c4', a, new THREE.CylinderGeometry(.011, .011, .03, 8));
      part([0, -.124, .03], 1, '#8f93c4', a, new THREE.BoxGeometry(.014, .03, .29)); // 날
    } else {
      part([0, on(.068), -.004], 1, base, k, rings([[-.011, .062, 0, .053], [-.009, .071, 0, .062], [.009, .07, 0, .061], [.011, .061, 0, .053]])); // 발목 끈과 버클
      part([s * .061, on(.068), .012], [.006, .014, .014], '#d8b06a', k);
    }
    return g;
  });
  root.updateMatrixWorld(true);
  for (const [m, k, a] of boots) { // 부츠는 발목을 원점으로 재단했다
    const at = a.matrixWorld.clone(), inv = at.clone().invert(); m.applyMatrix4(at); m.updateMatrixWorld(true);
    m.bind(new THREE.Skeleton([k, a], [k, a].map(b => b.matrixWorld.clone().invert())), m.matrixWorld.clone());
  }
  body.position.y = BODY;
  // 윗몸: 허리를 축으로 굽는다. top의 좌표는 곧게 섰을 때 body와 같다
  const waist = P.waist = new THREE.Group(), top = P.top = new THREE.Group(), belt = new THREE.Group(); waist.rotation.order = 'YXZ'; waist.position.y = belt.position.y = WAIST; top.position.y = -WAIST; waist.add(top); body.add(waist, belt);
  P.bend = (x, y = 0, z = 0) => { waist.rotation.set(x, y, z); belt.quaternion.identity().slerp(waist.quaternion, .5); };
  part([0, 0, 0], [1, 1, .87], look ? shade(coat, .45) : '#8a5438', belt, new THREE.TorusGeometry(.17, .017, 8, 36).rotateX(PI / 2));
  P.elbow = [];
  P.arm = [-1, 1].map((s, i) => {
    const g = new THREE.Group(), e = P.elbow[i] = new THREE.Group(); g.position.set(s * .175, 1.17, 0); top.add(g);
    e.position.set(s * .03, -.2, 0); e.rotation.order = 'ZYX'; e.rotation.z = s * TILT; g.add(e); // x만 돌리면 팔이 뻗은 방향대로 접힌다
    part([s * .0053, -.2128, 0], .045, skin, e);
    return g;
  });
  const hem = [0, 1, 2, 3].map(i => { const g = new THREE.Group(); g.position.set(i % 2 ? .085 : -.085, HIP - BODY, 0); body.add(g); return g; }); // 앞자락 둘, 뒷자락 둘
  // 재단한 자세에서 뼈의 자리를 재어 코트를 입힌다
  const bones = [body, P.arm[0], P.elbow[0], P.arm[1], P.elbow[1], ...hem, top];
  P.arm.forEach((g, i) => { g.rotation.z = (i ? 1 : -1) * (CUT - TILT); });
  root.updateMatrixWorld(true); const back = body.matrixWorld.clone().invert(), inverse = bones.map(b => back.clone().multiply(b.matrixWorld).invert());
  const cloth = P.coat = new THREE.SkinnedMesh(coatShape(), paint(coat, { own: true })); cloth.castShadow = cloth.receiveShadow = true; cloth.frustumCulled = false; body.add(cloth);
  cloth.bind(new THREE.Skeleton(bones, inverse), new THREE.Matrix4());
  part([0, 1.28, 0], 1, wool, top, new THREE.TorusGeometry(.105, .058, 14, 30), [PI / 2, 0, 0]);
  part([0, 1.33, 0], 1, wool, top, new THREE.TorusGeometry(.095, .045, 14, 30), [PI / 2 + .12, 0, 0]);
  const head = P.head = new THREE.Group(); head.position.set(0, 1.49, 0); top.add(head);
  part([0, 0, .012], [.135, .152, .138], skin, head);
  const man = look?.[4]; // 짧은 머리와 짙은 눈썹, 드러난 귀
  part([0, .035, -.028], man ? [.15, .15, .148] : [.162, .16, .158], hair, head);
  if (!man) part([0, -.06, -.05], [.166, .115, .128], hair, head); else part([0, -.03, -.055], [.142, .085, .105], hair, head);
  for (const s of [-1, 1]) {
    if (man) { part([s * .138, -.018, .01], [.02, .036, .027], skin, head); part([s * .052, .036, .142], [.027, .0085, .008], hair, head, ball, [0, 0, -s * .1]); }
    else part([s * .125, -.045, .03], [.045, .115, .08], hair, head);
    part([s * .05, -.005, .143], [.0115, .017, .008], '#33202a', head);
    if (!man) part([s * .078, -.045, .125], [.026, .016, .012], '#e88f7d', head);
  }
  if (!man) part([0, .095, .085], [.128, .062, .078], hair, head, ball, [.35, 0, 0]);
  else { part([0, .005, .148], [.017, .021, .019], skin, head); part([.03, .115, .075], [.1, .042, .07], hair, head, ball, [.35, 0, -.22]); part([-.075, .1, .07], [.052, .036, .062], hair, head, ball, [.3, 0, .5]); }
  const ln = P.lantern = new THREE.Group(); ln.position.set(.0124, -.2341, .02); P.elbow[1].add(ln);
  part([0, -.09, 0], 1, '#3a2a35', ln, new THREE.TorusGeometry(.05, .006, 6, 20));
  for (const y of [-.135, -.29]) part([0, y, 0], 1, '#3a2a35', ln, new THREE.CylinderGeometry(.062, .062, .018, 20));
  part([0, -.212, 0], [.05, .068, .05], '#ffe0bd', ln, ball, [0, 0, 0], { glow: '#ff9440' }).castShadow = false;
  // 등불은 팔을 어떻게 접어도 똑바로 매달린다. x와 z는 흔들리는 각도
  const swing = new THREE.Quaternion(), turned = new THREE.Quaternion(), E = new THREE.Euler();
  P.hang = (x, z = 0) => {
    turned.setFromEuler(E.set(root.rotation.x, 0, root.rotation.z, 'YXZ')).multiply(body.quaternion).multiply(waist.quaternion).multiply(P.arm[1].quaternion).multiply(P.elbow[1].quaternion);
    ln.quaternion.copy(turned.invert()).multiply(swing.setFromEuler(E.set(x, 0, z, 'XYZ')));
  };
  // 골반: 엉덩이를 y만큼 올리고 z만큼 밀며, 윗몸은 엉덩이를 축으로 기울인다
  const up = new THREE.Vector3();
  P.pelvis = (y, z, rx, ry = 0, rz = 0) => {
    for (const g of P.leg) { g.position.y = HIP + y; g.position.z = z; }
    body.rotation.set(rx, ry, rz); body.position.set(0, HIP + y, z).sub(up.set(0, HIP - BODY, 0).applyEuler(body.rotation));
  };
  // 발을 놓을 자리(앞뒤 z, 높이 lift, 발끝을 내린 각도 pitch, 옆으로 벌린 각도 side)를 정하면 엉덩이, 무릎, 발목이 따라 접힌다
  // slide: 미끄러진 발의 자리 [앞뒤, 높이, 발끝, 옆]. k만큼 걸음 대신 이 자리를 따른다
  P.slide = { k: 0, at: [[0, 0, 0, 0], [0, 0, 0, 0]] };
  P.foot = (i, z, lift = 0, pitch = 0, side = 0) => {
    if (P.slide.k) { const k = P.slide.k, a = P.slide.at[i]; z = mix(z, a[0], k); lift = mix(lift, a[1], k); pitch = mix(pitch, a[2], k); side = mix(side, a[3], k); }
    const g = P.leg[i], e = pitch > 0 ? TOE : HEEL; // 발끝이나 뒤꿈치를 땅에 댄 채로 구른다
    const y = (g.position.y - lift - FOOT * cos(pitch) - e * sin(pitch)) / cos(side), f = z + e * (1 - cos(pitch)) + FOOT * sin(pitch) - g.position.z;
    const d = min(THIGH + SHIN - .002, max(.12, hypot(y, f))), hip = -atan2(f, y) - acos((THIGH * THIGH + d * d - SHIN * SHIN) / (2 * THIGH * d)), bend = PI - acos((THIGH * THIGH + SHIN * SHIN - d * d) / (2 * THIGH * SHIN));
    g.rotation.set(hip, 0, side); P.knee[i].rotation.x = bend; P.ankle[i].rotation.x = pitch - hip - bend;
    const lean = hip - body.rotation.x; hem[i].rotation.set(min(0, lean + .4), 0, side * .6); hem[i + 2].rotation.set(max(0, lean) * .8, 0, side * .8);
  };
  // 걸음: 디딘 발은 땅과 같은 빠르기로 뒤로 가서 미끄러지지 않고, 뗀 발은 무릎을 접어 앞으로 온다. ph는 오른발이 땅에 닿을 때 0
  P.gait = (ph, stride, run, amount) => {
    const D = mix(.6, .37, run), T = D * stride, mid = mix(.01, -.07, run);
    for (let i = 0; i < 2; i++) {
      const t = ((ph / (2 * PI) + i / 2) % 1 + 1) % 1, off = mix(.55, .75, run), toe = mix(.3, .12, run); let z, lift = 0, pitch;
      if (t < D) { const u = t / D; z = T * (.5 - u); pitch = off * smooth(.48, 1.05, u) - toe * (1 - smooth(0, .22, u)); }
      else {
        const u = (t - D) / (1 - D), m = -T * (1 - D) / D * .7, a = u * u * (3 - 2 * u);
        z = T * (a - .5) + m * (u * (1 - u) * (1 - u) - u * u * (1 - u));
        lift = mix(.06, .2, run) * sin(PI * u ** .8); pitch = off * .985 * (1 - smooth(.1, .75, u)) + .5 * run * sin(PI * min(1, u / .75)) - toe * smooth(.6, 1, u);
      }
      P.foot(i, (mid + z) * amount + (i ? .012 : -.012) * (1 - amount), lift * amount, pitch * amount);
    }
  };
  P.pelvis(0, 0, 0); P.foot(0, 0); P.foot(1, 0);
  return P;
}
