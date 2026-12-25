// 아이폰 Safari의 맨 위 시계 자리. 화면에 고정된 캔버스는 그 뒤까지 그려지지 않고 단색 띠로 남는다
// 보통은 띠의 색을 풍경 맨 위의 색과 맞추고, 띠 아래로 번지게 해 경계가 보이지 않게 한다
// ?edge=1 시험판: 문서를 조금 길게 만들고 살짝 내려 두어, 캔버스가 띠와 아래 단추 뒤까지 실제로 이어지게 한다(iOS 26에서 알려진 방법. 기기에서 확인하기 전)
const ask = new URLSearchParams(location.search).get('edge');
const iphone = CSS.supports('-webkit-touch-callout', 'none'), long = ask === '1', band = !long && (iphone || ask === 'band');
const MORE = 90; // 캔버스가 위아래로 더 나오는 길이(px). 시계 자리보다 길어야 한다
const root = document.documentElement;

export function makeEdge(canvas) {
  if (long) {
    root.classList.add('long'); root.style.setProperty('--more', MORE + 'px');
    const back = () => { if (document.activeElement?.matches('textarea,input')) return; if (Math.abs(scrollY - MORE) > .5) scrollTo(0, MORE); }; // 글을 쓰는 동안에는 Safari가 옮긴 자리를 건드리지 않는다
    for (const n of ['scroll', 'resize', 'pageshow', 'focusout']) addEventListener(n, () => requestAnimationFrame(back), { passive: true }); back();
    return { frame() {} };
  }
  if (!band) return { frame() {} };
  const strip = document.createElement('div'); strip.id = 'edge'; strip.setAttribute('aria-hidden', 'true'); canvas.after(strip);
  const N = 16, small = document.createElement('canvas'); small.width = N; small.height = 1; const g = small.getContext('2d', { willReadFrequently: true }); let at = -1e9, now = null, shown = '';
  return {
    // 장면을 그린 바로 뒤에 부른다. 번지는 부분보다 아래의 한 줄을 0.3초마다 읽는다
    frame() {
      const t = performance.now(); if (t - at < 300 || !canvas.width) return; at = t;
      const k = canvas.height / canvas.clientHeight; g.drawImage(canvas, 0, 64 * k, canvas.width, 8 * k, 0, 0, N, 1);
      const d = g.getImageData(0, 0, N, 1).data, sum = [0, 0, 0]; for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) sum[c] += d[i * 4 + c] / N;
      now = now ? now.map((v, c) => v + (sum[c] - v) * .45) : sum;
      const color = `rgb(${now.map(Math.round).join()})`; if (color === shown) return; shown = color;
      strip.style.backgroundColor = strip.style.color = root.style.backgroundColor = document.body.style.backgroundColor = color;
    },
  };
}
