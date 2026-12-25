// 네 계절을 한 화면에서 오간다. 보이는 장면 하나만 움직이고, 바뀔 때는 붓이 지나간 자리부터 다음 장면이 드러난다
import * as THREE from 'three';
import { FBT, FULL_QUAD, NOISE, bakeNoise } from './paint.js';
import { START, makePace } from './pace.js';
import { evening, passEvening, setHour } from './evening.js';
import { orbit, resetCamera, stepCamera, turnCamera } from './orbit.js';

// 필요한 계절만 그때 읽어 온다
const LOAD = {
  spring: async () => { const [f, t] = await Promise.all([import('./field.js'), import('./spring.js')]); return (...a) => f.make(...a, t.theme); },
  summer: async () => { const [f, t] = await Promise.all([import('./field.js'), import('./summer.js')]); return (...a) => f.make(...a, t.theme); },
  autumn: async () => { const [f, t] = await Promise.all([import('./field.js'), import('./autumn.js')]); return (...a) => f.make(...a, t.theme); },
  winter: async () => (await import('./winter.js')).make,
};
const { min, max } = Math, LIVELY = 1.2, TURN = 1.5; // LIVELY: 사람, 동물, 카메라, 눈이 모두 함께 이만큼 빠르게 흐른다(낮과 밤은 실제 시각대로). 장면이 바뀌는 데 걸리는 시간(초)

export function start(canvas, { seasons, first = seasons[0], manual = false, dpr, onSeason, onReady, onFrame, probe } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: manual });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  bakeNoise(renderer);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)'), still = () => reduce.matches && !manual;
  const worlds = {}, busy = {};
  let now = first, turn = null, level = !manual && matchMedia('(pointer: coarse)').matches ? START.coarse : START.fine, // 휴대폰은 한 단계 낮춰 시작한다
     W = canvas.clientWidth, H = canvas.clientHeight, raf = 0, before = 0, loading = 0, wanted = first; const pace = makePace(level);

  // 떠나는 장면은 마지막 한 장(a)으로 멈추고, 다음 장면(b)은 움직이면서 드러난다
  const wipe = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, uniforms: { a: { value: null }, b: { value: null }, turn: { value: 0 }, way: { value: 1 }, size: { value: new THREE.Vector2() }, fbt: FBT }, vertexShader: FULL_QUAD,
    fragmentShader: 'uniform sampler2D a,b;uniform float turn,way;uniform vec2 size;varying vec2 v;' + NOISE + `
 void main(){vec2 P=v*size;vec2 q=vec2(P.x*.88-P.y*.47,P.x*.47+P.y*.88);float x=way>0.?1.-v.x:v.x;
 float s=turn*1.14-(fb(q*vec2(.012,.05))*.55+.45*x-.02),m=smoothstep(0.,.12,s);
 vec3 o=mix(texture2D(a,v).rgb,texture2D(b,v).rgb,m);
 o*=1.+(fb(q*vec2(.03,.4))-.47)*.5*m*(1.-m)*4.*.5;gl_FragColor=vec4(o,1.);}`,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), wipe), flat = new THREE.Scene().add(quad), eye = new THREE.Camera(); quad.frustumCulled = false;
  const sheet = () => { const s = renderer.getDrawingBufferSize(new THREE.Vector2()); return new THREE.WebGLRenderTarget(s.x, s.y, { depthBuffer: false }); };

  const rest = () => new Promise(r => setTimeout(r, 60));
  // 다음 계절은 몇 밀리초씩 나누어 준비해, 보고 있는 계절이 멈추지 않게 한다. 이미 넘기려고 기다리는 중이면 서두른다
  const slicer = () => { let from = performance.now(); return async () => { const hurry = wanted !== now; if (performance.now() - from < (hurry ? 30 : 5)) return; await new Promise(r => setTimeout(r, hurry ? 0 : 24)); from = performance.now(); }; };
  // 셰이더와 모양을 그래픽 카드에 올리는 일도 몇 개씩 나누어 미리 한다
  async function warm(w) {
    const all = [], tiny = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: 4 });
    w.scene.traverse(o => { if ((o.isMesh || o.isSprite) && o.visible) all.push([o, o.frustumCulled]); }); for (const [o] of all) o.visible = false;
    for (let i = 0; i < all.length;) {
      const t = performance.now(), some = []; while (i < all.length && some.length < (wanted !== now ? 20 : 5)) some.push(all[i++]);
      for (const [o] of some) { o.visible = true; o.frustumCulled = false; } renderer.shadowMap.needsUpdate = false;
      renderer.setRenderTarget(tiny); renderer.render(w.scene, w.camera); renderer.setRenderTarget(null);
      for (const [o, f] of some) { o.visible = false; o.frustumCulled = f; } await new Promise(r => setTimeout(r, wanted !== now ? 0 : 24));
    }
    for (const [o] of all) o.visible = true; tiny.dispose();
  }
  let line = Promise.resolve(); // 계절은 하나씩 차례로 준비한다
  function load(name) { // 계절 하나를 준비한다. 화면이 멈추지 않게 사이사이 쉰다
    return busy[name] ||= line = line.catch(() => {}).then(async () => {
      loading++;
      const make = await LOAD[name](), later = name !== first; if (later) await rest();
      const w = await make(renderer, canvas, still, { dpr, rest: later && !manual ? slicer() : null });
      if (later) await rest(); w.resize(level); await w.prepare();
      if (later) { if (!manual) await warm(w); if (!turn) { const s = sheet(); w.out = s; w.draw(0); w.out = null; s.dispose(); } w.sleep(); }
      return worlds[name] = w;
    }).catch(e => { delete busy[name]; throw e; }).finally(() => { loading--; });
  }
  // 보고 있는 계절의 다음 계절만 미리 준비한다
  let ahead = 0;
  const prefetch = () => { clearTimeout(ahead); if (!manual) ahead = setTimeout(() => { if (turn) return prefetch(); load(seasons[(seasons.indexOf(now) + 1) % seasons.length]).catch(e => console.error(e)); }, 1500); };
  function finish() { if (!turn) return; worlds[turn.from].sleep(); worlds[now].out = null; turn.a.dispose(); turn.b.dispose(); turn = null; pace.hold(); prefetch(); }
  async function go(name, way = 1) {
    wanted = name; onSeason?.(name);
    if (!worlds[name]) { try { await load(name); } catch (e) { console.error(e); if (wanted === name) { wanted = now; onSeason?.(now); } return; } }
    if (wanted !== name) return;
    finish(); if (name === now) return;
    const from = now, to = worlds[name];
    if (still()) { worlds[from].sleep(); now = name; to.resize(level); to.settle(); prefetch(); return; }
    const a = sheet(), b = sheet();
    worlds[from].out = a; worlds[from].draw(0); worlds[from].out = null;
    now = name; to.resize(level); to.out = b; turn = { from, a, b, t: 0 };
    wipe.uniforms.a.value = a.texture; wipe.uniforms.b.value = b.texture; wipe.uniforms.way.value = way; wipe.uniforms.size.value.set(W, H);
    before = performance.now(); if (!manual) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
  }
  function frame(dt) {
    if (!manual) passEvening(dt); stepCamera(dt * LIVELY); worlds[now].advance(dt * LIVELY); onFrame?.(dt, worlds[now], now, evening);
    if (turn) {
      turn.t += dt / TURN; if (turn.t >= 1) { finish(); worlds[now].draw(0); return; }
      const t = turn.t; wipe.uniforms.turn.value = t * t * (3 - 2 * t); renderer.setRenderTarget(null); renderer.render(flat, eye);
    }
  }
  function resize() { if (!worlds[now]) return; W = canvas.clientWidth; H = canvas.clientHeight; finish(); worlds[now].resize(level); if (still()) worlds[now].draw(.03); }
  let asked = 0;
  function loop(t) {
    raf = requestAnimationFrame(loop); const gap = t - before; if (gap < 30) return; before = t;
    if (t - asked > 1000) { asked = t; if (worlds[now].stale()) resize(); } // 휴대폰의 표시줄이 나타나거나 사라질 때
    // 다음 계절을 준비하거나 장면을 바꾸는 동안의 끊김은 셈에 넣지 않는다
    if (turn || loading || gap > 1500) pace.hold(); else { const to = pace.note(gap, !worlds[now].me.path.length && !orbit.busy); if (to != null) { level = to; resize(); } }
    const t0 = probe && performance.now(); frame(min(.09, gap / 1000)); probe?.({ gap, work: performance.now() - t0, season: now, level, busy: !!(turn || loading) });
  }
  const moved = () => { if (still() && worlds[now] && !turn) { stepCamera(0, true); worlds[now].draw(.03); } }; // 움직임을 줄인 기기에서는 바로 그 각도로 그린다
  const api = { orbit, look(yaw, pitch, scale) { turnCamera(yaw, pitch, scale); moved(); }, front() { resetCamera(); moved(); }, go, step: d => go(seasons[(seasons.indexOf(wanted) + d + seasons.length) % seasons.length], d), get season() { return now; }, world: () => worlds[now], // 소원 시안: 카메라와 불빛을 읽는다
    tap: e => { if (!turn) worlds[now].tap(e); }, key: e => { if (!turn) worlds[now].key(e); } };
  if (manual) return Object.assign(api, { evening, setHour, passEvening, worlds, renderer, frame, load, ready: load(first).then(() => { worlds[first].draw(0); }), run(s, dt = .033) { for (let t = 0; t < s; t += dt) frame(dt); }, quality(n) { level = n; resize(); } });

  if (probe) Object.assign(api, { renderer, frame, me: () => worlds[now].me, hold: () => cancelAnimationFrame(raf), resume: () => { before = performance.now(); pace.hold(); raf = requestAnimationFrame(loop); } });

  const begin = () => { cancelAnimationFrame(raf); before = performance.now(); pace.hold(45); if (still()) { finish(); worlds[now].settle(); } else raf = requestAnimationFrame(loop); };
  new ResizeObserver(() => { if (canvas.clientWidth !== W || canvas.clientHeight !== H) resize(); }).observe(canvas);
  reduce.addEventListener('change', begin);
  // 셰이더가 준비될 때까지는 정지 그림이 보이고, 첫 장을 그린 뒤에 화면을 연다
  load(first).then(() => { worlds[first].draw(0); onReady?.(); begin(); prefetch(); }).catch(e => { console.error(e); onReady?.(e); });
  return api;
}
