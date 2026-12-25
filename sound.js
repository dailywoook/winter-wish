// 소리: 녹음한 파일 없이 그때그때 만든다. 첫 손길 뒤에 켜지고, 화면을 떠나면 멈춘다
const { min, max, random, sin, exp, PI } = Math, between = (a, b) => a + (b - a) * random();
const LOUD = .95; // 휴대폰 스피커에서도 들리게

export function makeSound(makeMusic) { // makeMusic: 바탕에 깔 음악(없어도 된다)
  const Audio = window.AudioContext || window.webkitAudioContext; if (!Audio) return null;
  let ctx = null, music = null, on = true, limit, out, wet, noise, wind, gust, hiss, river, brook, glide, air, count = null, time = 0, drop = 1, blaze, snap = 0, was = '', since = -1e9, seen = 0, clock = -1, asked = 0, fails = 0;
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
  const filter = (type, f, q, to) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.connect(to); return n; };
  const hum = (buffer, to, rate = 1) => { const s = ctx.createBufferSource(); s.buffer = buffer; s.loop = true; s.playbackRate.value = rate; s.connect(to); s.start(0, random() * 3); return s; };
  const ease = (p, v, t = .3) => p.setTargetAtTime(v, ctx.currentTime, t);

  function build() {
    // 아이폰은 이 말이 없거나 'ambient'이면 무음 스위치가 켜져 있을 때 소리를 내지 않는다. 대신 다른 앱에서 듣던 음악은 멈춘다
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* 지원하지 않는 기기 */ }
    ctx = new Audio({ latencyHint: 'interactive' }); ctx.resume().catch(() => {}); // 무거운 준비보다 먼저, 손길이 닿은 바로 그때 켠다
    limit = ctx.createDynamicsCompressor(); limit.threshold.value = -14; limit.ratio.value = 5; limit.connect(ctx.destination);
    out = gain(0, limit);
    // 거친 소리와 부드러운 소리의 바탕. 이음매가 들리지 않게 끝과 처음을 겹친다
    const make = soft => {
      const n = ctx.sampleRate * 5, f = ctx.sampleRate * .5 | 0, raw = new Float32Array(n + f); let a = 0, b = 0, c = 0;
      for (let i = 0; i < n + f; i++) { const w = random() * 2 - 1; if (soft) { a = .997 * a + .03 * w; b = .97 * b + .06 * w; c = .8 * c + .09 * w; raw[i] = (a + b + c) * 1.3; } else raw[i] = w * .5; }
      const u = ctx.createBuffer(1, n, ctx.sampleRate), d = u.getChannelData(0); d.set(raw.subarray(0, n)); for (let i = 0; i < f; i++) { const k = i / f; d[i] = raw[i] * Math.sqrt(k) + raw[n + i] * Math.sqrt(1 - k); } return u;
    };
    noise = [make(false), make(true)];
    // 바람: 낮게 깔리는 소리와 풀 끝을 스치는 소리가 서로 다르게 분다
    wind = gain(0, out); gust = filter('bandpass', 320, .7, wind); hum(noise[1], gust);
    hiss = gain(0, out); air = filter('bandpass', 2400, .5, hiss); hum(noise[0], air, .8);
    // 시냇물: 흐르는 소리 두 겹. 방울 소리는 따로 얹는다
    river = gain(0, out); hum(noise[1], filter('bandpass', 620, .6, gain(1.5, river)), 1.1); brook = gain(.2, river); hum(noise[0], filter('bandpass', 1900, .8, brook), .7);
    // 모닥불: 낮게 웅웅거리는 불길. 타닥거리는 소리는 따로 얹는다
    blaze = gain(0, out); hum(noise[1], filter('lowpass', 260, .5, blaze), .9);
    // 얼음 위를 미끄러지는 소리
    music = makeMusic?.(ctx, out);
    wet = gain(0, out); glide = filter('bandpass', 2600, 1.1, wet); hum(noise[0], glide);
  }
  // 짧은 소리 하나: 바탕 소리를 걸러 잠깐만 들려준다
  function puff({ soft = 0, type = 'bandpass', f, q = .8, to = f, v, up = .006, len, at = 0, pan = 0 }) {
    const t = ctx.currentTime + at, s = ctx.createBufferSource(), g = ctx.createGain(), b = ctx.createBiquadFilter(); s.buffer = noise[soft]; b.type = type; b.Q.value = q;
    b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + up); g.gain.exponentialRampToValueAtTime(.0004, t + up + len);
    s.connect(b); b.connect(g); place(g, pan); s.start(t, random() * 4); s.stop(t + up + len + .03);
  }
  function place(g, pan) { if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = max(-.7, min(.7, pan)); g.connect(p); p.connect(out); } else g.connect(out); }
  function tone({ f, to, v, len, at = 0, pan = 0 }) {
    const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0004, t + len); o.connect(g); place(g, pan); o.start(t); o.stop(t + len + .02);
  }
  const grains = (n, long, v, lo, hi, pan) => { for (let i = 0; i < n; i++) puff({ f: between(lo, hi), q: 2.2, v: v * between(.35, 1), up: .002, len: between(.012, .035), at: random() ** 1.4 * long, pan }); };
  const foot = {
    grass(k, pan) { tone({ f: 105, to: 52, v: .16 * k, len: .09, pan }); puff({ soft: 1, type: 'lowpass', f: 700, to: 240, v: .34 * k, len: .11, pan }); puff({ f: between(2100, 3000), to: 1500, q: .6, v: .1 * k, up: .03, len: .13, at: .02, pan }); },
    dry(k, pan) { foot.grass(k * .85, pan); grains(7, .11, .17 * k, 2600, 5600, pan); },
    water(k, pan) { puff({ f: 900, to: 420, q: .7, v: .34 * k, up: .015, len: .24, pan }); puff({ f: 3200, to: 1800, q: .6, v: .1 * k, up: .03, len: .2, pan }); for (let i = 0; i < 3; i++) { const f = between(420, 900); tone({ f, to: f * 1.7, v: .05 * k, len: .07, at: .06 + random() * .18, pan }); } },
    // 얼음 위에 쌓인 눈을 뽀드득 밟으며 미는 소리
    ice(k, pan) { puff({ soft: 1, f: 480, to: 300, q: 1, v: .7 * k, up: .03, len: .17, pan }); grains(16, .24, .36 * k, 1300, 3400, pan); puff({ f: 3400, to: 5200, q: 1.4, v: .07 * k, up: .06, len: .26, at: .04, pan }); },
  };
  const api = {
    get on() { return on; }, get ready() { return !!ctx && ctx.state === 'running'; }, get state() { return ctx ? ctx.state : 'none'; }, get context() { return ctx; }, get tap() { return limit; },
    // 손길이 닿을 때마다 부른다. 전화나 다른 앱 때문에 멈췄던 소리도 여기서 다시 켠다
    wake() {
      if (!on || document.hidden) return;
      if (ctx && ctx.state !== 'running' && performance.now() - asked > 1500 && ++fails > 2) { ctx.close().catch(() => {}); ctx = null; } // 여러 번 눌러도 켜지지 않으면 새로 만든다
      if (!ctx) { build(); since = performance.now(); fails = 0; } if (ctx.state === 'running') fails = 0; asked = performance.now();
      const now = performance.now(), dead = ctx.state === 'running' && now - seen > 800 && ctx.currentTime === clock; // 켜져 있다면서 시계가 멈춘 때
      if (now - seen > 800) { seen = now; clock = ctx.currentTime; }
      if (dead) ctx.suspend().catch(() => {}); if (dead || ctx.state !== 'running') ctx.resume().catch(() => {});
      ease(out.gain, LOUD, .8);
    },
    get fresh() { return performance.now() - since < 1500; }, // 방금 처음 켜졌다
    set(v) { on = v; if (v) return api.wake(); if (ctx) { ease(out.gain, 0, .08); setTimeout(() => { if (!on) ctx.suspend().catch(() => {}); }, 500); } },
    hide(h) { if (!ctx) return; if (h) ctx.suspend().catch(() => {}); else api.wake(); },
    frame(dt, ear, season) {
      if (!ctx || !on || ctx.state !== 'running') return;
      music?.step(); time += dt; const pan = ear.x * .6, v = ear.speed;
      const blow = .5 + .3 * sin(time * .37) + .2 * sin(time * .83 + 1.3), fine = .5 + .5 * sin(time * .61 + 2) * sin(time * .23);
      ease(wind.gain, ear.wind * (.12 + .3 * blow * blow)); ease(gust.frequency, 210 + 260 * blow); ease(hiss.gain, (season === 'winter' ? .012 : .03) * ear.wind * (.25 + fine)); ease(air.frequency, 1700 + 1500 * fine);
      ease(river.gain, ear.river * .25, .5); if (ear.river) { ease(brook.gain, .13 + .07 * sin(time * 1.9) * sin(time * .7)); if ((drop -= dt) < 0) { drop = random() ** 2 * .5; const f = between(380, 1150); tone({ f, to: f * between(1.3, 1.9), v: between(.006, .026), len: between(.04, .11), pan: between(-.6, .6) }); } }
      const near = ear.fire || 0; ease(blaze.gain, near * (.2 + .06 * sin(time * 5.3) * sin(time * 1.7)), .25);
      if (near > .02 && (snap -= dt) < 0) { snap = random() ** 2 * .55 + .04; const hard = random() ** 3, side = ear.fireX * .6; puff({ f: between(1100, 3600), q: 1.6, v: near * (.1 + .4 * hard), up: .001, len: between(.012, .04), pan: side }); if (hard > .35) grains(4, .12, near * .22, 1800, 5200, side); }
      const ice = ear.kind === 'ice'; ease(wet.gain, ice ? min(.075, v * .035) + (ear.spin ? .05 : 0) : 0, .08); if (ice) ease(glide.frequency, 1900 + 620 * v, .1);
      const n = ear.step(); if (was !== season) { was = season; count = n; }
      if (n !== count) { count = n; if (ice ? ear.push > .12 : v > .2) foot[ear.kind](1.5 * (ice ? .5 + .6 * min(1, ear.push) : .5 + .5 * min(1, v / 2.4) + random() * .12), pan); }
    },
  };
  return api;
}
