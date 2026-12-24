// 캐럴: The First Noel(영국 전통 캐럴, 1833년 Sandys 악보집에 실림). 녹음 없이 오르골 음색으로 그때그때 연주한다
const { min, random, pow } = Math;
const BEAT = .74, REST = 7, SOFT = .9;     // 한 박의 길이(초), 한 바퀴를 돌고 쉬는 시간(초), 크기
const hz = n => 440 * pow(2, (n - 69) / 12), D = 74; // 라장조, 높은 레가 으뜸음
// [으뜸음에서 떨어진 반음 수, 박]. 앞의 두 음은 못갖춘마디
const VERSE = [[4, .5], [2, .5], [0, 1.5], [2, .5], [4, .5], [5, .5], [7, 2], [9, .5], [11, .5], [12, 1], [11, 1], [9, 1], [7, 2], [9, .5], [11, .5], [12, 1], [11, 1], [9, 1], [7, 1], [9, 1], [11, 1], [12, 1], [7, 1], [5, 1], [4, 2]];
const REFRAIN = [[4, .5], [2, .5], [0, 1.5], [2, .5], [4, .5], [5, .5], [7, 2], [12, .5], [11, .5], [9, 2], [9, 1], [7, 3], [12, 1], [11, 1], [9, 1], [7, 1], [9, 1], [11, 1], [12, 1], [7, 1], [5, 1], [4, 2]];
// 마디마다 받쳐 주는 화음(으뜸음에서 떨어진 반음 수). 한 마디 안에서 바뀌면 [화음, 화음, 화음]
const I = [0, 4, 7], ii = [2, 5, 9], iii = [4, 7, 11], IV = [5, 9, 12], V = [7, 11, 14], vi = [9, 12, 16];
const UNDER_V = [I, I, IV, I, IV, [I, IV, V], [I, I, V], I], UNDER_R = [I, iii, IV, I, vi, [I, IV, V], [I, I, V], I];

function score() { // 절 두 번과 후렴. 두 번째 절과 후렴에는 낮은 화음 소리를 조금 더한다
  const list = []; let at = 0;
  for (const [tune, under, full] of [[VERSE, UNDER_V, 0], [VERSE, UNDER_V, 1], [REFRAIN, UNDER_R, 1]]) {
    let b = at; tune.forEach(([n, len], i) => { const last = i === tune.length - 1; list.push([b, D + n, len + (last ? 1 : 0), i && (b - at - 1) % 3 === 0 ? .92 : .74]); b += len; });
    under.forEach((c, bar) => { const s = at + 1 + bar * 3, of = k => Array.isArray(c[0]) ? c[k] : c, end = bar === under.length - 1;
      list.push([s, D - 24 + of(0)[0], 3, .5]); if (!end) { list.push([s + 1, D - 12 + of(1)[1], 2, .24], [s + 2, D - 12 + of(2)[2], 1.5, .24]); if (full) list.push([s + .5, D - 12 + of(0)[2], 2, .15], [s + 1.5, D - 12 + of(1)[0] + 12, 2, .15]); } else list.push([s + .5, D - 12 + 7, 2, .2], [s + 1, D - 12 + 12, 2, .2]); });
    at += 24; // 끝 마디의 두 박과 다음 못갖춘마디가 이어진다
  }
  return { list: list.sort((a, b) => a[0] - b[0]), beats: at + 1 };
}

export function makeCarol(ctx, to) {
  const { list, beats } = score(), out = ctx.createGain(); out.gain.value = SOFT; out.connect(to);
  // 눈 덮인 들판에 번지는 울림
  const echo = ctx.createConvolver(), n = ctx.sampleRate * 2.2 | 0, tail = ctx.createBuffer(2, n, ctx.sampleRate), send = ctx.createGain(); send.gain.value = .3;
  for (let c = 0; c < 2; c++) { const d = tail.getChannelData(c); let low = 0; for (let i = 0; i < n; i++) { low += (random() * 2 - 1 - low) * .35; d[i] = low * pow(1 - i / n, 3.2); } }
  echo.buffer = tail; send.connect(echo); echo.connect(out);
  const pluck = (t, note, beatsLong, v) => { // 오르골 빗살: 맑은 바탕음에 빨리 사라지는 높은 배음을 얹는다
    const f = hz(note), high = min(1, (note - 50) / 36), len = 1.1 + 1.5 * (1 - high) + .35 * beatsLong, g = ctx.createGain(); g.connect(out); g.connect(send);
    for (const [k, a, l] of [[1, 1, 1], [2.004, .16, .5], [3.01, .13 * (1.3 - high), .34], [5.42, .05, .09]]) {
      if (f * k > 9000) continue; const o = ctx.createOscillator(), e = ctx.createGain(); o.frequency.value = f * k; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v * a * .2, t + .004); e.gain.exponentialRampToValueAtTime(.00008, t + len * l); o.connect(e); e.connect(g); o.start(t); o.stop(t + len * l + .02); if (k === 1) o.onended = () => g.disconnect();
    }
  };
  let start = null, i = 0;
  return {
    step() { // 조금 앞서 예약해 둔다. 소리가 멈춰 있는 동안에는 시계도 멈추므로 멈춘 자리에서 이어진다
      const now = ctx.currentTime; if (start == null) start = now + 1.6;
      for (;;) {
        if (i >= list.length) { i = 0; start += beats * BEAT + REST; }
        const [b, note, len, v] = list[i], slow = b > beats - 7 ? (b - beats + 7) ** 2 * .012 : 0, t = start + (b + slow) * BEAT; if (t > now + .35) return; i++;
        if (t > now - .25) pluck(Math.max(now, t) + random() * .008, note, len, v * (.93 + .1 * random())); // 오래 멈췄다 돌아오면 놓친 음은 건너뛴다
      }
    },
  };
}
export const notes = score; // 시험할 때 악보를 확인한다
