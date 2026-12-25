// 하루의 빛: 보는 사람의 시계를 따라 아침, 낮, 오후, 저녁, 밤이 천천히 이어진다
import * as THREE from 'three';
const { min, max } = Math;
const ease = x => (x = min(1, max(0, x)), x * x * (3 - 2 * x)), mix = (a, b, k) => a + (b - a) * k;

// glim: 그늘 아래와 위, 볕 둘, 테두리 빛. ice: 얼음의 밝기, edge: 지도 끝의 색, dim: 눈송이와 가루의 밝기, sun: 해의 자리, n: 불빛이 도드라지는 정도, red: 노을, glass: 유리 단추의 어둡기
const LOOKS = {
  night:     { glim: [[.022, .026, .118], [.042, .064, .262], [.037, .07, .177], [.054, .103, .26], [.026, .05, .127]], sky: '#0c0f30', fog: '#10153e', ice: [.062, .118, .295], edge: [.17, .17, .36], dim: [.2, .26, .44], sun: [-9, 10, -9], n: 1, red: 0, glass: .69 },
  dawn:      { glim: [[.07, .075, .21], [.15, .2, .47], [.46, .33, .42], [.74, .5, .5], [.28, .28, .5]], sky: '#5a5c98', fog: '#5b5a96', ice: [.62, .72, .8], edge: [.18, .19, .38], dim: [.62, .66, .8], sun: [12, 7, -8], n: .5, red: .35, glass: .6 },
  morning:   { glim: [[.13, .17, .36], [.27, .38, .7], [.84, .68, .6], [1.06, .89, .74], [.4, .42, .6]], sky: '#93aedb', fog: '#8fa6d4', ice: [1.5, 2, 1.62], edge: [.26, .33, .56], dim: [1, 1, 1], sun: [11, 9.5, -8], n: .08, red: .1, glass: .5 },
  noon:      { glim: [[.17, .25, .42], [.36, .5, .78], [.9, .9, .9], [1.05, 1.02, .97], [.36, .42, .52]], sky: '#9cc4ea', fog: '#9dbfe4', ice: [2, 2.9, 1.95], edge: [.3, .42, .64], dim: [1, 1, 1], sun: [-4, 14, -8], n: 0, red: 0, glass: .45 },
  afternoon: { glim: [[.295, .065, .075], [.73, .205, .165], [1.18, .39, .21], [1.52, .59, .35], [.98, .35, .23]], sky: '#f7805f', fog: '#ed6f55', ice: [3.55, .82, .38], edge: [.54, .2, .2], dim: [1, .8, .66], sun: [-11, 8.5, -8], n: .12, red: .65, glass: .6 }, // 온통 주홍빛에 분홍을 조금
  evening:   { glim: [[.10, .085, .27], [.20, .225, .60], [.86, .47, .50], [1.12, .77, .68], [.42, .36, .75]], sky: '#4c4288', fog: '#453d86', ice: [1, 1, 1], edge: [.17, .17, .36], dim: [1, 1, 1], sun: [-11, 9.5, -9], n: .2, red: .15, glass: .69 },
  dusk:      { glim: [[.07, .05, .2], [.125, .13, .43], [.47, .19, .25], [.66, .32, .34], [.22, .19, .44]], sky: '#33284f', fog: '#30295a', ice: [.52, .42, .56], edge: [.17, .16, .35], dim: [.6, .6, .72], sun: [-12, 8.5, -8], n: .62, red: .5, glass: .69 },
};
// [시각, 모습]. 사이의 시각에는 두 모습이 섞인다
export const HOURS = [[0, 'night'], [5.8, 'night'], [7, 'dawn'], [8, 'morning'], [10, 'morning'], [11.5, 'noon'], [14, 'noon'], [15.2, 'afternoon'], [16.3, 'afternoon'], [17.3, 'evening'], [18.2, 'evening'], [19.2, 'dusk'], [20.4, 'night'], [24, 'night']];
const linear = c => new THREE.Color(c).toArray();
for (const l of Object.values(LOOKS)) { l.sky = linear(l.sky); l.fog = linear(l.fog); }

const V = () => new THREE.Vector3();
export const evening = { hour: 0, n: 0, red: 0, glass: .69, sky: new THREE.Color(), fog: new THREE.Color(), dim: V(), sun: V() };
export const reach = { value: 3.4 };                  // 불빛이 닿는 거리의 제곱. 밤에는 더 멀리 닿는다
export const GLIM = { value: Array.from({ length: 5 }, V) }, MOON = { value: V() }, EDGE = { value: V() };
export function setHour(h) {
  h = ((h % 24) + 24) % 24; let i = 0; while (HOURS[i + 1][0] <= h) i++;
  const a = LOOKS[HOURS[i][1]], b = LOOKS[HOURS[i + 1][1]], k = ease((h - HOURS[i][0]) / (HOURS[i + 1][0] - HOURS[i][0])), three = (v, p, q) => v.set(mix(p[0], q[0], k), mix(p[1], q[1], k), mix(p[2], q[2], k));
  GLIM.value.forEach((v, j) => three(v, a.glim[j], b.glim[j])); three(MOON.value, a.ice, b.ice); three(EDGE.value, a.edge, b.edge); three(evening.dim, a.dim, b.dim); three(evening.sun, a.sun, b.sun);
  evening.sky.setRGB(...a.sky.map((v, j) => mix(v, b.sky[j], k))); evening.fog.setRGB(...a.fog.map((v, j) => mix(v, b.fog[j], k)));
  for (const p of ['n', 'red', 'glass']) evening[p] = mix(a[p], b[p], k); evening.hour = h; reach.value = 3.4 + 4.6 * evening.n;
}
const clock = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; };
let since = 0, held = null, gliding = false;
// 보는 사람이 고른 시각에 머문다. null이면 실제 시각으로 돌아간다. 그 사이의 하루가 잠깐 흐르듯 이어진다
export function holdHour(h, now) { held = h; gliding = !now; if (now) setHour(h ?? clock()); }
export function passEvening(dt) {
  const to = held ?? clock();
  if (gliding) { const d = ((to - evening.hour) % 24 + 36) % 24 - 12; gliding = Math.abs(d) > .01; setHour(gliding ? evening.hour + d * (1 - Math.exp(-dt * 5)) : to); return; }
  if ((since += dt) > 2) { since = 0; setHour(to); }
}
setHour(clock());
// 빛 계산을 하지 않는 눈송이와 가루도 함께 어두워지게 한다
export function dimmer(scene, skip = []) {
  const all = new Map(); scene.traverse(o => { const m = o.material; if (m?.isMeshBasicMaterial && !skip.includes(m)) all.set(m, m.color.clone()); });
  return () => { const k = evening.dim; for (const [m, base] of all) m.color.setRGB(base.r * k.x, base.g * k.y, base.b * k.z); };
}
