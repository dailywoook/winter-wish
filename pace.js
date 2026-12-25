// 그리는 양을 고른다. 0이 가장 많다. 해상도는 바꾸지 않는다. 화면이 실제로 느릴 때만 양을 줄이고, 여유가 있으면 다시 올린다
export const START = { fine: 0, coarse: 1 }, LOWEST = 2;

export function makePace(level) {
  const SLOW = 37, OKAY = 35, N = 30; // 한 장에 걸린 시간(ms)의 기준과 한 번에 재는 장수
  let gaps = [], skip = 45, bad = 0, calm = 0, top = 0, trial = null, stuck = false; // top: 이보다 올리지 않는다
  const move = to => { level = to; gaps = []; bad = calm = 0; skip = 10; return to; };
  return {
    get level() { return level; },
    hold(n = 10) { gaps = []; bad = 0; skip = Math.max(skip, n); }, // 장면을 준비하거나 바꾸는 동안은 재지 않는다
    // 한 장을 그릴 때마다 부른다. 단계를 바꿔야 하면 새 단계를, 아니면 null을 돌려준다
    note(gap, still) {
      if (skip > 0) { skip--; return null; }
      gaps.push(gap); if (gaps.length < N && gaps.reduce((a, b) => a + b) < 2400) return null;
      const s = gaps.sort((a, b) => a - b).slice(0, Math.ceil(gaps.length * .8)), t = s.reduce((a, b) => a + b) / s.length; gaps = []; // 가끔 튀는 긴 장은 뺀다
      if (trial?.down) { // 낮춰도 빨라지지 않았다면 그리는 양 때문이 아니므로 되돌리고 그대로 둔다
        const { from, was } = trial; trial = null; if (t > SLOW && t > was * .92) { top = from; stuck = true; return move(from); }
      }
      if (t > SLOW) {
        calm = 0; if (trial?.up) { top = level + 1; trial = null; return move(top); } // 올려 보니 느리면 바로 되돌리고 다시 올리지 않는다
        if (stuck || level >= LOWEST || ++bad < 2) return null;
        trial = { down: true, from: level, was: t }; return move(level + 1);
      }
      bad = 0; if (trial?.up && calm >= 2) trial = null;
      calm = t < OKAY ? calm + 1 : 0;
      if (level > top && calm >= 5 && still) { trial = { up: true }; return move(level - 1); }
      return null;
    },
  };
}
