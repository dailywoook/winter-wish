// 아이폰 Safari의 맨 위 시계 자리. 화면에 고정된 캔버스는 그 뒤까지 그려지지 않고 단색 띠로 남는다
// iOS 26: 문서를 화면보다 조금 길게 만들고 살짝 내려 둔다. 고정하지 않은 캔버스는 시계와 아래 단추 뒤까지 실제로 그려진다
// 다른 iOS: 그 방법이 통하지 않아, 띠의 색을 풍경 맨 위의 색과 맞추고 띠 아래로 번지게 해 경계를 녹인다
// 미리 보기: ?edge=1은 길게, ?edge=band는 띠
const ask = new URLSearchParams(location.search).get('edge'), agent = navigator.userAgent, version = +(/Version\/(\d+)/.exec(agent)?.[1] ?? 0);
const iphone = CSS.supports('-webkit-touch-callout', 'none') && !navigator.standalone; // 홈 화면에 추가한 앱은 원래 끝까지 그려진다
const long = ask === '1' || ask !== 'band' && iphone && /iPhone/.test(agent) && version === 26, band = !long && (iphone || ask === 'band');
const MORE = 66; // 캔버스가 위아래로 더 나오는 길이(px). 시계 자리(가장 큰 것이 62)보다 길어야 한다
const root = document.documentElement;

export function makeEdge(canvas) {
  if (long) {
    root.classList.add('long'); root.style.setProperty('--more', MORE + 'px');
    const back = () => { if (document.activeElement?.matches('textarea,input')) return; if (Math.abs(scrollY - MORE) > .5) scrollTo(0, MORE); }; // 글을 쓰는 동안에는 Safari가 옮긴 자리를 건드리지 않는다
    for (const n of ['scroll', 'resize', 'pageshow', 'focusout']) addEventListener(n, () => requestAnimationFrame(back), { passive: true }); back();
    // 길어진 문서가 손가락을 따라 밀리지 않게 한다. 안에서 스크롤되는 목록과 글 칸, 시간 막대는 그대로 둔다
    const slides = e => { for (let el = e.target; el instanceof Element && el !== document.body; el = el.parentElement) if (el.matches('input[type=range]') || el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true; return false; };
    addEventListener('touchmove', e => { if (e.cancelable && !slides(e)) e.preventDefault(); }, { passive: false });
  }
  if (!long && !band) return { frame() {} };
  const strip = document.createElement('div'), meta = document.querySelector('meta[name=theme-color]'), from = long ? MORE + 4 : 64; strip.id = 'edge'; strip.setAttribute('aria-hidden', 'true'); if (band) canvas.after(strip);
  const N = 16, small = document.createElement('canvas'); small.width = N; small.height = 1; const g = small.getContext('2d', { willReadFrequently: true }); let at = -1e9, now = null, shown = '';
  return {
    // 장면을 그린 바로 뒤에 부른다. 맨 위의 한 줄(번지는 부분이 있으면 그 아래)을 0.3초마다 읽는다
    frame() {
      const t = performance.now(); if (t - at < 300 || !canvas.width) return; at = t;
      const k = canvas.height / canvas.clientHeight; g.drawImage(canvas, 0, from * k, canvas.width, 8 * k, 0, 0, N, 1);
      const d = g.getImageData(0, 0, N, 1).data, sum = [0, 0, 0]; for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) sum[c] += d[i * 4 + c] / N;
      now = now ? now.map((v, c) => v + (sum[c] - v) * .45) : sum;
      const color = `rgb(${now.map(Math.round).join()})`; if (color === shown) return; shown = color;
      strip.style.backgroundColor = strip.style.color = root.style.background = document.body.style.background = meta.content = color;
    },
  };
}
