// 저녁의 흐름: 처음의 볕에서 노을을 지나 밤으로 천천히 넘어갔다가, 새벽을 지나 돌아온다. 네 계절이 같은 시각을 쓴다
import * as THREE from 'three';
const { min, max, exp } = Math;
// 머무는 볕, 저무는 시간, 밤, 밝아 오는 시간, 다시 머무는 볕(초)
const DAY = 12, FALL = 95, NIGHT = 75, RISE = 50, REST = 24, ALL = DAY + FALL + NIGHT + RISE + REST;
const ease = x => (x = min(1, max(0, x)), x * x * (3 - 2 * x)), mix = (a, b, k) => a + (b - a) * k;

// n: 밤의 깊이(0 낮, 1 밤), red: 노을의 진하기
export const evening = { t: 0, n: 0, red: 0 };
export const reach = { value: 3.4 };                       // 불빛이 닿는 거리의 제곱. 밤에는 더 멀리 닿는다
export const MOON = { value: new THREE.Vector3(1, 1, 1) }; // 공통 재질을 쓰지 않는 물과 얼음의 밝기
export function setEvening(n) { evening.n = n; evening.red = exp(-(((n - .5) / .27) ** 2)) * ease(n / .15); reach.value = 3.4 + 4.6 * n; lit(MOON.value.set(1, 1, 1)); }
export function passEvening(dt) {
  const t = evening.t = (evening.t + dt) % ALL;
  setEvening(t < DAY + FALL + NIGHT ? ease((t - DAY) / FALL) : 1 - ease((t - DAY - FALL - NIGHT) / RISE));
}
// 볕을 받는 색: 노을에서는 붉게, 밤에는 푸른 달빛으로
export function lit(v, warm = 1) {
  const { n, red } = evening, r = red * warm, l = .35 * v.x + .5 * v.y + .15 * v.z;
  return v.set(mix(v.x * mix(1, 1.1, r), l * .06, n), mix(v.y * mix(1, .6, r), l * .115, n), mix(v.z * mix(1, .55, r), l * .29, n));
}
// 그늘의 색
export function shaded(v) { const { n, red } = evening; return v.set(v.x * mix(1, .2, n) + .03 * red, v.y * mix(1, .27, n), v.z * mix(1, .42, n) + .02 * red); }
// 하늘과 안개: 낮의 색에서 노을을 지나 밤의 색으로
const c = new THREE.Color();
export function air(out, day, dusk = '#d98a72', dark = '#0e1433') { const { n, red } = evening; return out.set(day).lerp(c.set(dusk), red * .8).lerp(c.set(dark), n); }
// 빛 계산을 하지 않는 꽃잎, 눈송이, 풀씨도 함께 어두워지게 한다
export function dimmer(scene, skip = []) {
  const all = new Map(); scene.traverse(o => { const m = o.material; if (m?.isMeshBasicMaterial && !skip.includes(m)) all.set(m, m.color.clone()); });
  return () => { const k = evening.n; for (const [m, base] of all) m.color.setRGB(base.r * mix(1, .2, k), base.g * mix(1, .26, k), base.b * mix(1, .44, k)); };
}
